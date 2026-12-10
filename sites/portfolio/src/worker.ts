interface Env {
  ASSETS: { fetch(request: Request | string | URL): Promise<Response> };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.hostname.endsWith(".workers.dev")) {
      return Response.redirect(
        `https://francastell.com${url.pathname}${url.search}`,
        301,
      );
    }

    // The AIOps landing lives on its own worker (sites/aiops). Keep the old
    // path as a permanent redirect so existing links and search results work.
    if (url.pathname === "/aiops" || url.pathname === "/aiops/") {
      return Response.redirect("https://aiops.francastell.com/", 301);
    }

    return env.ASSETS.fetch(request);
  },
};
