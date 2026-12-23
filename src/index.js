export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isWww = url.hostname === "www.jakemspringer.com";
    const isApex = url.hostname === "jakemspringer.com";
    // wrangler dev serves http://jakemspringer.com and does not set cf-ray.
    const onCloudflare = request.headers.has("cf-ray");
    if (isWww || (isApex && url.protocol === "http:" && onCloudflare)) {
      url.protocol = "https:";
      url.hostname = "jakemspringer.com";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
