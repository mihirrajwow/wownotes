const BACKEND = "https://wownotes.onrender.com";

export async function onRequest({ request }) {
  const url = new URL(request.url);
  const req = new Request(BACKEND + url.pathname + url.search, request);
  req.headers.set("x-client-ip", request.headers.get("cf-connecting-ip") || "");
  return fetch(req, { redirect: "manual" });
}
