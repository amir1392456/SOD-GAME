
const headers = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store"
};

function reply(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...headers, ...extra }
  });
}

function b64(bytes) {
  let s = "";
  for (const x of new Uint8Array(bytes)) s += String.fromCharCode(x);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function sign(value, secret) {
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
  );
  return b64(await crypto.subtle.sign(
    "HMAC", key, new TextEncoder().encode(value)
  ));
}

async function createSession(secret) {
  const expires = Date.now() + 8 * 60 * 60 * 1000;
  const payload = b64(new TextEncoder().encode(JSON.stringify({ expires })));
  return payload + "." + await sign(payload, secret);
}

async function isAdmin(request, secret) {
  const cookie = request.headers.get("Cookie") || "";
  const token = cookie.split(";")
    .map(x => x.trim())
    .find(x => x.startsWith("sod_session="))
    ?.slice("sod_session=".length);

  if (!token) return false;

  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;

  const expected = await sign(payload, secret);
  if (signature.length !== expected.length) return false;

  const a = new TextEncoder().encode(signature);
  const b = new TextEncoder().encode(expected);
  if (!crypto.subtle.timingSafeEqual) return false;

  if (!crypto.subtle.timingSafeEqual(a, b)) return false;

  try {
    const data = JSON.parse(
      new TextDecoder().decode(
        Uint8Array.from(atob(payload.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0))
      )
    );
    return data.expires > Date.now();
  } catch {
    return false;
  }
}

function cookie(value, maxAge) {
  return `sod_session=${value}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${maxAge}`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;

    if (path === "/api/health") {
      return reply({ success: true, message: "SOD server is running" });
    }

    if (path === "/api/login" && method === "POST") {
      const body = await request.json().catch(() => ({}));

      if (!env.ADMIN_PASSWORD || !env.SESSION_SECRET) {
        return reply({ error: "Server secrets are not configured" }, 500);
      }

      if (typeof body.password !== "string" ||
          body.password !== env.ADMIN_PASSWORD) {
        return reply({ error: "رمز ورود اشتباه است" }, 401);
      }

      const token = await createSession(env.SESSION_SECRET);
      return reply({ success: true }, 200, {
        "Set-Cookie": cookie(token, 28800)
      });
    }

    if (path === "/api/logout" && method === "POST") {
      return reply({ success: true }, 200, {
        "Set-Cookie": cookie("", 0)
      });
    }

    if (path === "/api/me" && method === "GET") {
      return reply({
        authenticated: await isAdmin(request, env.SESSION_SECRET || "")
      });
    }

    if (path === "/api/games" && method === "GET") {
      const result = await env.DB.prepare(
        "SELECT * FROM games ORDER BY created_at DESC"
      ).all();
      return reply({ success: true, games: result.results });
    }

    const match = path.match(/^\/api\/games\/(\d+)$/);

    if (path === "/api/games" && method === "POST" ||
        match && (method === "PUT" || method === "DELETE")) {
      if (!await isAdmin(request, env.SESSION_SECRET || "")) {
        return reply({ error: "ورود مدیر لازم است" }, 401);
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

      const values = [
        body.title.trim(),
        body.description || "",
        body.cover_url || "",
        JSON.stringify(Array.isArray(body.gallery) ? body.gallery : []),
        body.aparat_url || "",
        body.download_url || "",
        body.category || ""
      ];

      if (method === "POST") {
        const result = await env.DB.prepare(`
          INSERT INTO games
          (title, description, cover_url, gallery, aparat_url, download_url, category)
          VALUES (?, ?, ?, ?, ?, ?, ?)
        `).bind(...values).run();

        return reply({ success: true, id: result.meta.last_row_id }, 201);
      }

      await env.DB.prepare(`
        UPDATE games SET
        title=?, description=?, cover_url=?, gallery=?,
        aparat_url=?, download_url=?, category=?
        WHERE id=?
      `).bind(...values, Number(match[1])).run();

      return reply({ success: true });
    }

    return env.ASSETS.fetch(request);
  }
};
