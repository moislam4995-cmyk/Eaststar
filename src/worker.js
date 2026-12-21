export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health" && request.method === "GET") {
      try {
        const result = await env.DB.prepare("SELECT 1 AS connected").first();
        return Response.json({
          status: "ok",
          database: result?.connected === 1 ? "connected" : "unavailable"
        });
      } catch {
        return Response.json(
          { status: "error", database: "unavailable" },
          { status: 503 }
        );
      }
    }

    return env.ASSETS.fetch(request);
  }
};
