
const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store"
};

function reply(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...JSON_HEADERS, ...extra }
  });
}

function b64(bytes) {
  let s = "";
  for (const x of new Uint8Array(bytes)) s += String.fromCharCode(x);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function unb64(value) {
  const s = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = s + "=".repeat((4 - s.length % 4) % 4);
  return Uint8Array.from(atob(padded), c => c.charCodeAt(0));
}

async function sign(value, secret) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  return b64(await crypto.subtle.sign(
    "HMAC", key, new TextEncoder().encode(value)
  ));
}

function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function createSession(secret) {
  const payload = b64(new TextEncoder().encode(JSON.stringify({
    expires: Date.now() + 8 * 60 * 60 * 1000
  })));

  return payload + "." + await sign(payload, secret);
}

async function isAdmin(request, secret) {
  if (!secret) return false;

  const cookie = request.headers.get("Cookie") || "";
  const token = cookie.split(";")
    .map(x => x.trim())
    .find(x => x.startsWith("sod_session="))
    ?.slice("sod_session=".length);

  if (!token) return false;

  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;

  const expected = await sign(payload, secret);
  if (!safeEqual(signature, expected)) return false;

  try {
    const data = JSON.parse(new TextDecoder().decode(unb64(payload)));
    return data.expires > Date.now();
  } catch {
    return false;
  }
}

function sessionCookie(value, maxAge) {
  return `sod_session=${value}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${maxAge}`;
}

function sameOrigin(request) {
  const origin = request.headers.get("Origin");
  return origin && origin === new URL(request.url).origin;
}

function cleanString(value, maxLength = 20000) {
  return String(value ?? "").trim().slice(0, maxLength);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;

    if (path === "/api/health" && method === "GET") {
      return reply({
        success: true,
        message: "SOD server is running"
      });
    }

    if (path === "/api/login" && method === "POST") {
      if (!sameOrigin(request)) {
        return reply({ error: "درخواست نامعتبر است" }, 403);
      }

      const body = await request.json().catch(() => ({}));

      if (!env.ADMIN_PASSWORD || !env.SESSION_SECRET) {
        return reply({ error: "تنظیمات سرور کامل نیست" }, 500);
      }

      if (typeof body.password !== "string" ||
          body.password !== env.ADMIN_PASSWORD) {
        return reply({ error: "رمز ورود اشتباه است" }, 401);
      }

      const token = await createSession(env.SESSION_SECRET);

      return reply({ success: true }, 200, {
        "Set-Cookie": sessionCookie(token, 28800)
      });
    }

    if (path === "/api/logout" && method === "POST") {
      if (!sameOrigin(request)) {
        return reply({ error: "درخواست نامعتبر است" }, 403);
      }

      return reply({ success: true }, 200, {
        "Set-Cookie": sessionCookie("", 0)
      });
    }

    if (path === "/api/me" && method === "GET") {
      return reply({
        authenticated: await isAdmin(request, env.SESSION_SECRET)
      });
    }

    if (path === "/api/games" && method === "GET") {
      const result = await env.DB.prepare(
        "SELECT * FROM games ORDER BY is_featured DESC, created_at DESC"
      ).all();

      return reply({
        success: true,
        games: result.results
      });
    }

    const match = path.match(/^\/api\/games\/(\d+)$/);

    const isWrite =
      (path === "/api/games" && method === "POST") ||
      (match && ["PUT", "DELETE"].includes(method));

    if (isWrite) {
      if (!sameOrigin(request)) {
        return reply({ error: "درخواست نامعتبر است" }, 403);
      }

      if (!await isAdmin(request, env.SESSION_SECRET)) {
        return reply({ error: "ابتدا وارد حساب مدیر شوید" }, 401);
      }

      if (method === "DELETE") {
        await env.DB.prepare(
          "DELETE FROM games WHERE id = ?"
        ).bind(Number(match[1])).run();

        return reply({ success: true });
      }

      const body = await request.json().catch(() => ({}));

      if (typeof body.title !== "string" || !body.title.trim()) {
        return reply({ error: "عنوان بازی الزامی است" }, 400);
      }

      const isFeatured =
        body.is_featured === true || body.is_featured === 1 ? 1 : 0;

      const isPaid =
        body.is_paid === true || body.is_paid === 1 ? 1 : 0;

      const persianSiteUrl = cleanString(body.persian_site_url, 2000);

      const values = [
        body.title.trim(),
        cleanString(body.description),
        cleanString(body.cover_url, 2000),
        JSON.stringify(
          Array.isArray(body.gallery) ? body.gallery : []
        ),
        cleanString(body.aparat_url, 2000),
        cleanString(body.download_url, 2000),
        cleanString(body.category, 100),
        isFeatured,
        isPaid,
        persianSiteUrl
      ];

      if (method === "POST") {
        const result = await env.DB.prepare(`
          INSERT INTO games
          (
            title, description, cover_url, gallery,
            aparat_url, download_url, category,
            is_featured, is_paid, persian_site_url
          )
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).bind(...values).run();

        return reply({
          success: true,
          id: result.meta.last_row_id
        }, 201);
      }

      await env.DB.prepare(`
        UPDATE games SET
          title=?,
          description=?,
          cover_url=?,
          gallery=?,
          aparat_url=?,
          download_url=?,
          category=?,
          is_featured=?,
          is_paid=?,
          persian_site_url=?
        WHERE id=?
      `).bind(...values, Number(match[1])).run();

      return reply({ success: true });
    }

    if (path === "/admin" || path === "/admin/") {
      return env.ASSETS.fetch(
        new Request(new URL("/admin.html", request.url), request)
      );
    }

    return env.ASSETS.fetch(request);
  }
};
