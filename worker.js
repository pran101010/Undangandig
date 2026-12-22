import { onRequest } from "./functions/index-tamu.js";

export default {
  fetch(request, env) {
    const url = new URL(request.url);
    const asli = url.pathname;
    if (asli === "/") url.pathname = "/index.html";
    if (asli === "/index-tamu") url.pathname = "/index-tamu.html";
    const req = url.pathname === asli ? request : new Request(url, request);
    const next = () => env.ASSETS.fetch(req);
    return url.pathname === "/index-tamu.html" ? onRequest({ request: req, next }) : next();
  },
};
