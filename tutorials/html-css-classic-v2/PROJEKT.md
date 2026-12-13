# PROJEKT — html-css-classic-v2

**Relaunch von `tutorials/html-css-classic/`** im Stil von js-classic-v2.
Zielgruppe: 1. Klassen HTL / Fachschule, keine Vorkenntnisse.
Konzept: `_steuerung_plu\KONZEPT-html-css-v2.md` (Beschlüsse HB1–HB15).
Die alte `html-css-classic/` bleibt bis Relaunch-Freigabe durch Martin live und unangetastet.

## Tech-Stack

| Bereich | Entscheidung |
|---|---|
| Build | Vite 7 (MPA), `base '/tutorials/html-css-classic-v2/'` |
| CSS | ITCSS + `@layer` (10 Layer), BEM mit Prefix `hc-` (+ `o-*`, `u-*`, `is-*`, `has-*`) |
| Farben | Dark-first, OKLCH, Override via `html[data-theme="light"]` (light-dark() verworfen — Edge) |
| JS | Vanilla ES-Module, **0 Inline-Scripts**, deklarativ via `data-*` |
| Fonts | lokal via Fontsource: Inter (Text), Poppins (Display), JetBrains Mono (Code) |
| Breakpoints | 360 / 768 / 1024 / 1440 |
| i18n | Zwei-System: Langtexte = eigene HTML-Dateien (DE/EN + hreflang/canonical); UI-Chrome = `data-i18n`-Dicts `js/i18n/{de,en}.js`, localStorage-Key `plu-language` (plattformweit, gleicher Key wie js-classic-v2) |

## Befehle

```bash
npm install
npm run dev      # http://localhost:5174/tutorials/html-css-classic-v2/
npm run build    # → dist/ (assets/ wird mitkopiert, hreflang wird restored)
```

## Verträge (verbindlich)

- **Site-Chrome:** jede Seite enthält `<div data-component="hc-site-chrome"></div>` als erstes
  Element im Body; gerendert aus `js/data/nav.js` (EINZIGE Nav-Quelle). Kommt mit P201.
- **Fortschritt:** localStorage `hc-progress`, Änderungen feuern `plu:progress`-Event.
- **Bilder:** `<picture>` mit AVIF/WebP/JPG, Raster 768/1440/2560, `loading="lazy"`, Alt-Pflicht.
- **Video:** YouTube-Fassade `hc-media-embed` (Consent-Klick, kein Autoload).
- **Inhalts-Regeln:** 0 Verweise auf Sammlerseiten (MDN kuratiert, 2–3 Links je Kapitel als „Vertiefen"-Card);
  Lexikon-Seite statt externer Glossar-Links; KI-Prompt-Training in jedem Kapitel;
  Zusammenfassung (5 Kernaussagen) + Didaktische Pause je Kapitel; kein Gendern; du-Form.
- **QA je Paket:** 0 Inline-Scripts/Handler, 0 Emojis im Chrome, DE/EN-Paare vollständig,
  hreflang gegenseitig konsistent, Kontrast AA, `vite build` sauber.

## Ordner

```
css/        ITCSS-Hub html-css-classic.css + 00-settings … 09-utilities
js/         entry-global.js, entry-chapter.js, data/nav.js, i18n/, modules/
kapitel/    01–12, je DE+EN + index/index-en (Übersicht, js-classic-v2-Muster) · uebungen/
labs/ musterloesungen/ abschluss/ arbeitsblaetter/ · assets/{img,media,pdfs}
lexikon.html · index.html + index-en.html
```

> Übersichtsseite = Ersatz für das frühere Kapitel 00 (Beschluss 12.12.,
> HB3): Willkommens-Block + 12 Kapitelkarten; Kurs startet mit Kapitel 01.

## Paket-Log

| Paket | Inhalt | Status |
|---|---|---|
| P200 | Fundament: Build, ITCSS-Core, Tokens, Smoke, PROJEKT.md | gemergt |
| P201 | Site-Chrome (nav.js, Header/Nav/Footer/Bottom-Bar, i18n-Engine, Theme) | gemergt |
| P202 | Landingpage DE/EN + Kapitel-Übersicht DE/EN (Hero, Lernkarten, Stepper, Media-Embed-Platz) | gemergt |
| P202b | Infoseiten DE/EN: info, vscode, ki-grundlagen, bibliothek, arbeitsblaetter (Slim-Hero, Terms, MDN statt Sammlerseiten, nav.js urlEn) | offen |
| P203 | Content-Modell (Lernschritte) + Kapitel 01 Pilot DE/EN | geplant |
| P204 | hc-playground, Visualizer, Lexikon | geplant |
| P205–P207 | Kapitel 01–12 (01–05 / 06–09 / 10–12) | geplant |
| P208 | Übungen + Labs + Musterlösungen | geplant |
| P209 | Abschlussprojekt + Arbeitsblätter/print | geplant |
| P210 | Feinschliff, a11y/hreflang-Sweeps, Deploy-Readiness | geplant |

## Klon-Hinweis (Template-Kern, für backend/grafik)

Beim Klonen dieses Fundaments ersetzen: Ordnername, `base` (vite.config + dedup-Middleware),
Package-Name, Prefix `hc-` → eigener Prefix, Akzentfarben in `hc-tokens.css` (Semantik-Block),
Dev-Port. Nicht ersetzen: Layer-Reihenfolge, Theme-Modell, Token-Namen, Verträge.
