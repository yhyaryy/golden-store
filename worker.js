export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({
        status: "ok",
        service: "golden-store-worker",
        message: "Worker يعمل بنجاح"
      });
    }

    return env.ASSETS.fetch(request);
  }
};
