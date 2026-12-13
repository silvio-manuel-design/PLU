/**
 * js/data/nav.js — zentrale Navigationsdatenquelle (html-css-classic 2.0)
 *
 * EINZIGE Quelle für Header-Nav, Bottom-Bar und Kapitel-Sequenz.
 * Labels kommen ausschließlich aus den i18n-Dictionaries (Keys unten),
 * es gibt keine Hardcoded-Strings im Chrome (außer Marke „HTML & CSS V2").
 *
 * Struktur 1:1 nach js-classic-v2; Unterschiede (Konzept HB3/HB10):
 *   - 12 HTML/CSS-Kapitel, kein Kapitel 00 (Übersicht stattdessen in kapitel/index)
 *   - UEBUNGEN (Aufgabenblätter) und LABS getrennt (uebungen/ vs. labs/)
 *   - Abschluss: 1 Projekt statt 3; Arbeitsblätter als Infoseite
 */

export const CHAPTERS = [
  { nr: '01', slug: '01-html-elemente-semantik', slugEn: '01-html-elements-semantics', i18n: 'ui.ch.01', img: 'chapters/kap01/hc-kap01-hero-v1' },
  { nr: '02', slug: '02-grundgeruest-dateistruktur', slugEn: '02-page-structure-files', i18n: 'ui.ch.02', img: 'chapters/kap02/hc-kap02-hero-v1' },
  { nr: '03', slug: '03-css-grundlagen', slugEn: '03-css-basics', i18n: 'ui.ch.03', img: 'chapters/kap03/hc-kap03-hero-v1' },
  { nr: '04', slug: '04-farben-einheiten-vererbung', slugEn: '04-colors-units-inheritance', i18n: 'ui.ch.04', img: 'chapters/kap04/hc-kap04-hero-v1' },
  { nr: '05', slug: '05-box-modell', slugEn: '05-box-model', i18n: 'ui.ch.05', img: 'chapters/kap05/hc-kap05-hero-v1' },
  { nr: '06', slug: '06-links-navigation', slugEn: '06-links-navigation', i18n: 'ui.ch.06', img: 'chapters/kap06/hc-kap06-hero-v1' },
  { nr: '07', slug: '07-bilder-medien', slugEn: '07-images-media', i18n: 'ui.ch.07', img: 'chapters/kap07/hc-kap07-hero-v1' },
  { nr: '08', slug: '08-listen-selektoren', slugEn: '08-lists-selectors', i18n: 'ui.ch.08', img: 'chapters/kap08/hc-kap08-hero-v1' },
  { nr: '09', slug: '09-block-inline-display', slugEn: '09-block-inline-display', i18n: 'ui.ch.09', img: 'chapters/kap09/hc-kap09-hero-v1' },
  { nr: '10', slug: '10-flexbox-layout', slugEn: '10-flexbox-layout', i18n: 'ui.ch.10', img: 'chapters/kap10/hc-kap10-hero-v1' },
  { nr: '11', slug: '11-responsive-media-queries', slugEn: '11-responsive-media-queries', i18n: 'ui.ch.11', img: 'chapters/kap11/hc-kap11-hero-v1' },
  { nr: '12', slug: '12-tabellen-formulare', slugEn: '12-tables-forms', i18n: 'ui.ch.12', img: 'chapters/kap12/hc-kap12-hero-v1' },
];

export const LABS = [
  { nr: '01', slug: 'lab-01-erste-seite', slugEn: 'lab-01-first-page', i18n: 'ui.lab.01', mins: '30', img: 'labs/lab01/hc-lab01-hero-v1', req: 6 },
  { nr: '02', slug: 'lab-02-projektordner', slugEn: 'lab-02-project-folders', i18n: 'ui.lab.02', mins: '30', img: 'labs/lab02/hc-lab02-hero-v1', req: 6 },
  { nr: '03', slug: 'lab-03-style-deine-seite', slugEn: 'lab-03-style-your-page', i18n: 'ui.lab.03', mins: '30', img: 'labs/lab03/hc-lab03-hero-v1', req: 6 },
  { nr: '04', slug: 'lab-04-farben-typo', slugEn: 'lab-04-colors-typography', i18n: 'ui.lab.04', mins: '30', img: 'labs/lab04/hc-lab04-hero-v1', req: 6 },
  { nr: '05', slug: 'lab-05-box-modell', slugEn: 'lab-05-box-model', i18n: 'ui.lab.05', mins: '30', img: 'labs/lab05/hc-lab05-hero-v1', req: 6 },
  { nr: '06', slug: 'lab-06-navigation', slugEn: 'lab-06-navigation', i18n: 'ui.lab.06', mins: '30', img: 'labs/lab06/hc-lab06-hero-v1', req: 6 },
  { nr: '07', slug: 'lab-07-galerie', slugEn: 'lab-07-gallery', i18n: 'ui.lab.07', mins: '30', img: 'labs/lab07/hc-lab07-hero-v1', req: 6 },
  { nr: '08', slug: 'lab-08-listen-grid', slugEn: 'lab-08-lists-grid', i18n: 'ui.lab.08', mins: '30', img: 'labs/lab08/hc-lab08-hero-v1', req: 6 },
  { nr: '09', slug: 'lab-09-display', slugEn: 'lab-09-display', i18n: 'ui.lab.09', mins: '35', img: 'labs/lab09/hc-lab09-hero-v1', req: 6 },
  { nr: '10', slug: 'lab-10-flexbox-karteikarten', slugEn: 'lab-10-flashcard-flex', i18n: 'ui.lab.10', mins: '35', img: 'labs/lab10/hc-lab10-hero-v1', req: 6 },
  { nr: '11', slug: 'lab-11-responsive-section', slugEn: 'lab-11-responsive-section', i18n: 'ui.lab.11', mins: '35', img: 'labs/lab11/hc-lab11-hero-v1', req: 6 },
  { nr: '12', slug: 'lab-12-anmeldeformular', slugEn: 'lab-12-signup-form', i18n: 'ui.lab.12', mins: '40', img: 'labs/lab12/hc-lab12-hero-v1', req: 6 },
];

/* Übungsblätter (uebungen/) — verstandesorientiert, Classic-Format (HB10) */
export const UEBUNGEN = [
  { nr: '01', slug: '01-html-elemente-aufgaben', slugEn: '01-html-elements-exercises', i18n: 'ui.sheet.01' },
  { nr: '02', slug: '02-grundgeruest-aufgaben', slugEn: '02-page-structure-exercises', i18n: 'ui.sheet.02' },
  { nr: '03', slug: '03-css-grundlagen-aufgaben', slugEn: '03-css-basics-exercises', i18n: 'ui.sheet.03' },
  { nr: '04', slug: '04-farben-einheiten-aufgaben', slugEn: '04-colors-units-exercises', i18n: 'ui.sheet.04' },
  { nr: '05', slug: '05-box-modell-aufgaben', slugEn: '05-box-model-exercises', i18n: 'ui.sheet.05' },
  { nr: '06', slug: '06-links-navigation-aufgaben', slugEn: '06-links-navigation-exercises', i18n: 'ui.sheet.06' },
  { nr: '07', slug: '07-bilder-medien-aufgaben', slugEn: '07-images-media-exercises', i18n: 'ui.sheet.07' },
  { nr: '08', slug: '08-listen-selektoren-aufgaben', slugEn: '08-lists-selectors-exercises', i18n: 'ui.sheet.08' },
  { nr: '09', slug: '09-block-inline-aufgaben', slugEn: '09-block-inline-exercises', i18n: 'ui.sheet.09' },
  { nr: '10', slug: '10-flexbox-aufgaben', slugEn: '10-flexbox-exercises', i18n: 'ui.sheet.10' },
  { nr: '11', slug: '11-responsive-aufgaben', slugEn: '11-responsive-exercises', i18n: 'ui.sheet.11' },
  { nr: '12', slug: '12-tabellen-formulare-aufgaben', slugEn: '12-tables-forms-exercises', i18n: 'ui.sheet.12' },
];

export /* P202b: EN-Varianten der Infoseiten (Navigation + Sprachswitch). */
const INFO_PAGES = [
  { slug: 'info', slugEn: 'info-en', i18n: 'ui.nav.infoAbout' },
  { slug: 'vscode', slugEn: 'vscode-en', i18n: 'ui.nav.vscode' },
  { slug: 'ki-grundlagen', slugEn: 'ki-grundlagen-en', i18n: 'ui.nav.kiBasics' },
  { slug: 'bibliothek', slugEn: 'bibliothek-en', i18n: 'ui.nav.library' },
  { slug: 'arbeitsblaetter', slugEn: 'arbeitsblaetter-en', i18n: 'ui.nav.worksheets' },
];

/* Base aus Vite (Test-Builds: vite build --base=/) — Fallback für statisches Serving. */
export const BASE = import.meta.env.BASE_URL === '/'
  ? '/tutorials/html-css-classic-v2'
  : import.meta.env.BASE_URL.replace(/\/$/, '');

export const NAV = {
  main: [
    {
      id: 'chapters',
      url: `${BASE}/kapitel/01-html-elemente-semantik.html`,
      i18n: 'ui.nav.chapters',
      children: [
        { id: 'chapters-overview', url: `${BASE}/kapitel/`, urlEn: `${BASE}/kapitel/index-en.html`, i18n: 'ui.nav.chaptersOverview' },
        ...CHAPTERS.map((ch) => ({
          id: `ch-${ch.nr}`,
          url: `${BASE}/kapitel/${ch.slug}.html`,
          urlEn: `${BASE}/kapitel/${ch.slugEn}.html`,
          nr: ch.nr,
          i18n: ch.i18n,
        })),
      ],
    },
    { id: 'lexikon', url: `${BASE}/lexikon.html`, i18n: 'ui.nav.lexikon' },
    {
      id: 'exercises',
      url: `${BASE}/uebungen/`,
      i18n: 'ui.nav.exercises',
      children: [
        { id: 'exercises-overview', url: `${BASE}/uebungen/`, urlEn: `${BASE}/uebungen/index-en.html`, i18n: 'ui.nav.exercisesOverview' },
        ...UEBUNGEN.map((sheet) => ({
          id: `sheet-${sheet.nr}`,
          url: `${BASE}/uebungen/${sheet.slug}.html`,
          urlEn: `${BASE}/uebungen/${sheet.slugEn}.html`,
          nr: sheet.nr,
          i18n: sheet.i18n,
        })),
      ],
    },
    {
      id: 'labs',
      url: `${BASE}/labs/`,
      i18n: 'ui.nav.labs',
      children: [
        { id: 'labs-overview', url: `${BASE}/labs/`, urlEn: `${BASE}/labs/index-en.html`, i18n: 'ui.nav.labsOverview' },
        ...LABS.map((lab) => ({
          id: `lab-${lab.nr}`,
          url: `${BASE}/labs/${lab.slug}.html`,
          urlEn: `${BASE}/labs/${lab.slugEn}.html`,
          nr: lab.nr,
          i18n: lab.i18n,
        })),
      ],
    },
    {
      id: 'capstone',
      url: `${BASE}/abschluss/`,
      urlEn: `${BASE}/abschluss/index-en.html`,
      i18n: 'ui.nav.capstone',
      children: [
        { id: 'capstone-overview', url: `${BASE}/abschluss/`, urlEn: `${BASE}/abschluss/index-en.html`, i18n: 'ui.nav.capstoneOverview' },
        { id: 'cap-briefing', url: `${BASE}/abschluss/aufgabenstellung.html`, urlEn: `${BASE}/abschluss/aufgabenstellung-en.html`, i18n: 'ui.abs.briefing' },
      ],
    },
    {
      id: 'info',
      url: `${BASE}/info.html`,
      i18n: 'ui.nav.info',
      children: INFO_PAGES.map((p) => ({
        id: `info-${p.slug}`,
        url: `${BASE}/${p.slug}.html`,
        urlEn: `${BASE}/${p.slugEn}.html`,
        i18n: p.i18n,
      })),
    },
  ],
  chaptersMeta: CHAPTERS,
  infoPages: INFO_PAGES,
};
