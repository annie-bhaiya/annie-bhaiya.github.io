// Leave assets, API requests and embedded pages to their own repositories.
self.addEventListener("fetch", event => {
  const { request } = event;
  if (request.method !== "GET" || request.mode !== "navigate" ||
      request.destination !== "document" || new URL(request.url).origin !== self.location.origin) return;

  event.respondWith(fetch(request).then(response =>
    response.status === 404
      ? Response.redirect("https://www.youtube.com/watch?v=dQw4w9WgXcQ", 302)
      : response
  ));
});
