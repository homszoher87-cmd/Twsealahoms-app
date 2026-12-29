const CACHE = "tawsela-v1";
const FILES = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png"];
self["addEventListener"]("install", function(event) {
  event["waitUntil"](caches["open"](CACHE)["then"](function(cache) {
    return cache["addAll"](FILES);
  }));
  self["skipWaiting"]();
});
self["addEventListener"]("activate", function(event) {
  event["waitUntil"](caches["keys"]()["then"](function(keys) {
    return Promise["all"](keys["map"](function(key) {
      if (key !== CACHE) return caches["delete"](key);
    }));
  }));
  self["clients"]["claim"]();
});
self["addEventListener"]("fetch", function(event) {
  if (event["request"]["method"] !== "GET") return;
  event["respondWith"](fetch(event["request"])["catch"](function() {
    return caches["match"](event["request"]);
  }));
});