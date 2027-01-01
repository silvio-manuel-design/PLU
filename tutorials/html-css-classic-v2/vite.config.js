import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import * as path from 'node:path';
import { cpSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { defineConfig } from 'vite';

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: '/tutorials/html-css-classic-v2/',
  // Dev-Quirk: Vite prependet base auf srcset-/img-URLs, die bereits mit base
  // beginnen → doppelter Pfad im Dev-Served HTML. Der Build bleibt korrekt
  // (einfache Pfade im dist). Diese Middleware normalisiert nur den Dev-Server.
  plugins: [
    {
      name: 'hc-dev-base-dedup',
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          if (req.url?.startsWith('/tutorials/html-css-classic-v2/tutorials/html-css-classic-v2/')) {
            req.url = req.url.replace(
              '/tutorials/html-css-classic-v2/tutorials/html-css-classic-v2/',
              '/tutorials/html-css-classic-v2/'
            );
          }
          next();
        });
      },
    },
    {
      // assets/ (Hero-Bilder + Kapitel-Medien) in den Build kopieren —
      // sonst fehlen sie im dist (werden per absolutem Pfad referenziert)
      name: 'hc-copy-assets',
      closeBundle() {
        cpSync(resolve(__dirname, 'assets'), resolve(__dirname, 'dist/assets'), { recursive: true });
      },
    },
    (() => {
      /* Vite wertet <link rel="alternate" href="..."> als Asset-Referenz
         und biegt sie auf assets/<name>-<hash>.html um (SEO- und Switcher-Bruch).
         Fix: hrefs in den gebauten Seiten auf den relativen Originalpfad
         zurückdrehen und die unverarbeiteten HTML-Duplikate entfernen.
         Umsetzung als closeBundle (fs): Vite schreibt die fertigen HTML-Seiten
         erst NACH generateBundle — das Bundle dient nur der HASH→Original-Auflösung.
         IIFE: Plugin-Kontext ist hook-lokal, Bundle-Referenz per Closure sichern. */
      let htmlOrig = null; // assets/x-HASH.html → originalFileName (dist-relativ)
      return {
        name: 'hc-hreflang-restore',
        apply: 'build',
        generateBundle(_opts, bundle) {
          /* Mapping VOR dem Löschen aufbauen (Duplikate verschwinden sonst
             aus dem Bundle, bevor closeBundle sie auflösen kann). */
          htmlOrig = new Map();
          for (const [fileName, chunk] of Object.entries(bundle)) {
            const origs = chunk.originalFileNames ||
              (chunk.originalFileName ? [chunk.originalFileName] : []);
            for (const o of origs) {
              if (o.endsWith('.html')) htmlOrig.set(fileName, o);
            }
          }
          for (const [fileName] of Object.entries(bundle)) {
            if (/^assets\/[^/]+-[^/]+\.html$/.test(fileName)) {
              delete bundle[fileName];
            }
          }
        },
        closeBundle() {
          if (!htmlOrig || !htmlOrig.size) return;
          const asPosix = (p) => p.split(path.sep).join(path.posix.sep);
          const toRel = (fromDistRel, toDistRel) =>
            path.posix.relative(path.posix.dirname(fromDistRel), toDistRel);
          const walk = (dir) => {
            const out = [];
            for (const ent of readdirSync(dir, { withFileTypes: true })) {
              const full = path.join(dir, ent.name);
              if (ent.isDirectory()) out.push(...walk(full));
              else if (ent.name.endsWith('.html')) out.push(full);
            }
            return out;
          };
          const distDir = resolve(__dirname, 'dist');
          for (const file of walk(distDir)) {
            const rel = asPosix(path.relative(distDir, file));
            let src = readFileSync(file, 'utf8');
            const fixed = src.replace(
              /(<link[^>]*rel="alternate"[^>]*href=")([^"]+)(")/g,
              (m, pre, href, post) => {
                const hit = href.match(/\/assets\/[^/]+\.html$/);
                if (!hit) return m;
                const hashed = `assets/${hit[0].split('/assets/')[1]}`;
                const orig = htmlOrig.get(hashed);
                return orig ? pre + toRel(rel, orig) + post : m;
              }
            );
            if (fixed !== src) writeFileSync(file, fixed);
          }
        },
      };
    })(),
  ],
  server: {
    port: 5174,
    open: false,
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        homeEn: resolve(__dirname, 'index-en.html'),
        kapitelIndex: resolve(__dirname, 'kapitel/index.html'),
        kapitelIndexEn: resolve(__dirname, 'kapitel/index-en.html'),
        info: resolve(__dirname, 'info.html'),
        infoEn: resolve(__dirname, 'info-en.html'),
        vscode: resolve(__dirname, 'vscode.html'),
        vscodeEn: resolve(__dirname, 'vscode-en.html'),
        kiGrundlagen: resolve(__dirname, 'ki-grundlagen.html'),
        kiGrundlagenEn: resolve(__dirname, 'ki-grundlagen-en.html'),
        bibliothek: resolve(__dirname, 'bibliothek.html'),
        bibliothekEn: resolve(__dirname, 'bibliothek-en.html'),
        arbeitsblaetter: resolve(__dirname, 'arbeitsblaetter.html'),
        arbeitsblaetterEn: resolve(__dirname, 'arbeitsblaetter-en.html'),
        lexikon: resolve(__dirname, 'lexikon.html'),
        'lexikon-en': resolve(__dirname, 'lexikon-en.html'),
        spielwiese: resolve(__dirname, 'spielwiese.html'),
        'spielwiese-en': resolve(__dirname, 'spielwiese-en.html'),
        kap01: resolve(__dirname, 'kapitel/01-html-elemente-semantik.html'),
        'kap01-en': resolve(__dirname, 'kapitel/01-html-elements-semantics.html'),
        kap02: resolve(__dirname, 'kapitel/02-grundgeruest-dateistruktur.html'),
        'kap02-en': resolve(__dirname, 'kapitel/02-page-structure-files.html'),
        kap03: resolve(__dirname, 'kapitel/03-css-grundlagen.html'),
        'kap03-en': resolve(__dirname, 'kapitel/03-css-basics.html'),
        kap04: resolve(__dirname, 'kapitel/04-farben-einheiten-vererbung.html'),
        'kap04-en': resolve(__dirname, 'kapitel/04-colors-units-inheritance.html'),
        kap05: resolve(__dirname, 'kapitel/05-box-modell.html'),
        'kap05-en': resolve(__dirname, 'kapitel/05-box-model.html'),
        kap06: resolve(__dirname, 'kapitel/06-links-navigation.html'),
        'kap06-en': resolve(__dirname, 'kapitel/06-links-and-navigation.html'),
        kap07: resolve(__dirname, 'kapitel/07-bilder-medien.html'),
        'kap07-en': resolve(__dirname, 'kapitel/07-images-media.html'),
        kap08: resolve(__dirname, 'kapitel/08-listen-selektoren.html'),
        'kap08-en': resolve(__dirname, 'kapitel/08-lists-selectors.html'),
        kap09: resolve(__dirname, 'kapitel/09-block-inline-display.html'),
        'kap09-en': resolve(__dirname, 'kapitel/09-block-inline-and-display.html'),
        kap10: resolve(__dirname, 'kapitel/10-flexbox-layout.html'),
        'kap10-en': resolve(__dirname, 'kapitel/10-flexbox-and-layout.html'),
        kap11: resolve(__dirname, 'kapitel/11-responsive-media-queries.html'),
        'kap11-en': resolve(__dirname, 'kapitel/11-responsive-and-media-queries.html'),
        kap12: resolve(__dirname, 'kapitel/12-tabellen-formulare.html'),
        'kap12-en': resolve(__dirname, 'kapitel/12-tables-forms.html'),
      },
    },
  },
});
