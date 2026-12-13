/**
 * js/modules/img-fallback.js — Hero-Bild-Platzhalter (P202)
 *
 * Bilder der HB18-Pipeline liegen noch nicht vor. Bilder mit
 * [data-hc-fallback], deren Raster-Dateien fehlen, werden auf das
 * Platzhalter-SVG umgebogen — kein Broken-Image im Hero.
 * Feuert im Capture-Phase (error bubbelt nicht).
 * Sobald die echten Bilder ausgeliefert werden, greift der Fallback nie.
 */

/* dataset-Key für das Merker-Attribut data-hc-fallback-src (DOMStringMap
   ohne data-Präfix — ein Key NAMENS 'data-hc-fallback-src' ist ungültig
   und wirft beim Setzen einen SyntaxError). */
const FALLBACK_SRC = 'hcFallbackSrc';

function toPlaceholder(img) {
  if (img.dataset[FALLBACK_SRC]) return;
  img.dataset[FALLBACK_SRC] = 'true';
  img.removeAttribute('srcset');
  img.removeAttribute('sizes');
  const sources = img.closest('picture')?.querySelectorAll('source');
  sources?.forEach((s) => s.remove());
  img.src = '/tutorials/html-css-classic-v2/assets/img/placeholder.svg';
}

export function initImgFallback() {
  document.addEventListener('error', (event) => {
    const img = event.target;
    if (!(img instanceof HTMLImageElement)) return;
    if (!img.hasAttribute('data-hc-fallback')) return;
    toPlaceholder(img);
  }, true);
  /* P202: Fehler, die VOR der Listener-Registrierung eintraten (z. B. Hero
     mit fetchpriority=high) oder ohne error-Event bleiben (undekodierbarer
     Source-Response), nachträglich einfangen — sonst Broken-Image.
     Eager-Bilder sind nach window load final; lazy Bilder fängt der
     Capture-Listener, wenn ihr Fehler später eintritt. */
  const scanFailed = () => {
    document.querySelectorAll('img[data-hc-fallback]').forEach((img) => {
      if (img.complete && img.naturalWidth === 0) toPlaceholder(img);
    });
  };
  /* Eager-Bilder sind nach load final; da der Hero-Scheitern-Pfad kein
     error-Event wirft und der Final-Zeitpunkt variieren kann (load hängt
     ggf. an anderen Ressourcen), den Scan nach load intervalliert
     wiederholen, bis alle Fallback-Bilder entweder geladen oder ersetzt
     sind. Sobald echte Bilder ausgeliefert werden, stoppt der Scan sofort
     (alle Bilder complete + naturalWidth > 0). */
  const allHandled = () =>
    [...document.querySelectorAll('img[data-hc-fallback]')].every(
      (img) => img.dataset[FALLBACK_SRC] === 'true' || (img.complete && img.naturalWidth > 0)
    );
  let scans = 0;
  window.addEventListener('load', () => {
    scanFailed();
    const timer = setInterval(() => {
      scanFailed();
      if (allHandled() || ++scans >= 12) clearInterval(timer);
    }, 500);
  });
}
