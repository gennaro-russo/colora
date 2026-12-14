// © 2026 Gennaro Russo · Tutti i diritti riservati.
// Service worker: salva il gioco sul dispositivo per usarlo offline.
// Cambia VERSION a ogni aggiornamento dei file per far scaricare la nuova versione.
const VERSION = "colora-v12";
const FILES = [
  "./", "./index.html", "./manifest.webmanifest",
  "./icons/apple-touch-icon.png", "./icons/icon-192.png",
  "./icons/icon-512.png", "./icons/icon-maskable-512.png",
  "./styles/theme.css", "./styles/games.css",
  "./styles/fonts/baloo-2-latin-500-normal.woff2", "./styles/fonts/baloo-2-latin-700-normal.woff2", "./styles/fonts/baloo-2-latin-800-normal.woff2",
  "./puzzles/albero-natale.jpg",
  "./puzzles/castello.jpg",
  "./puzzles/dinosauro.jpg",
  "./puzzles/fattoria.jpg",
  "./puzzles/giardino.jpg",
  "./puzzles/gufo.jpg",
  "./puzzles/mare.jpg",
  "./puzzles/pupazzo.jpg",
  "./puzzles/slitta.jpg",
  "./puzzles/spazio.jpg",
  "./puzzles/treno.jpg",
  "./puzzles/zenzero.jpg"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request, {ignoreSearch: true}).then(hit => hit || fetch(e.request).then(res => {
      if (res.ok && new URL(e.request.url).origin === location.origin) {
        const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match("./index.html")))
  );
});
