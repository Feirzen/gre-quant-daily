/* Cloudflare server code for this app. The same small file lives in every app.

   It does two things:
   1. Serves the app's own files (everything except the folders listed in .assetsignore).
   2. Passes anything under /_fh/ to the Flag Hub through a private link (a "service
      binding" named HUB in wrangler.jsonc). That's how the settings gear (/_fh/kit.js)
      and flags reach the Hub without a GitHub key saved in the browser.

   Only requests under /_fh/ ever run this code; every other file is served directly.
   The Flag Hub itself decides who may send flags (only you, signed in). */

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/_fh/")) {
      if (!env.HUB) return new Response("Flag Hub isn't linked to this app yet.", { status: 503 });
      return env.HUB.fetch(request);
    }
    return env.ASSETS.fetch(request);
  },
};
