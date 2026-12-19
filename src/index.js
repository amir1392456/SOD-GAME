
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({
        success: true,
        message: "SOD server is running"
      });
    }

    return env.ASSETS.fetch(request);
  }
};
