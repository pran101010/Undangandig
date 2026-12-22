import { onRequest } from "./functions/index-tamu.js";

export default {
  fetch(request, env) {
    return onRequest({ request, next: () => env.ASSETS.fetch(request) });
  },
};
