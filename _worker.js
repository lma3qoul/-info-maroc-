export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/visits") {
      let count = 1;
      try {
        if (env.VIEWS_KV) {
          const raw = await env.VIEWS_KV.get("total_visits");
          count = (parseInt(raw || "0", 10) || 0) + 1;
          await env.VIEWS_KV.put("total_visits", String(count));
        }
      } catch (e) {
        count = 1;
      }
      return new Response(JSON.stringify({ count }), {
        headers: {
          "content-type": "application/json; charset=UTF-8",
          "cache-control": "no-store, no-cache, must-revalidate"
        }
      });
    }

    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response("Not Found", { status: 404 });
  }
};
