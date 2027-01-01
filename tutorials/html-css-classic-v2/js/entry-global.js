/**
 * entry-global.js — globaler Einstieg (html-css-classic 2.0)
 *
 * - Fonts (Inter/Poppins/JetBrains Mono) und Icons (Phosphor) LOKAL — kein CDN.
 * - i18n-Engine: DE-Fallback, Browser-Erkennung, localStorage-Key `plu-language`
 *   (PLU-weit konsistent, gleicher Key wie js-classic-v2).
 * - Theme via modules/theme.js (persistiert `hc-theme`, Dark first).
 * - Site-Chrome via modules/navigation.js bei
 *   `<div data-component="hc-site-chrome"></div>` (einziger Chrome-Vertrag).
 * Weitere Module (Kapitel-Komponenten, Playground, Lexikon, …) kommen
 * mit P203/P204 und erweitern diesen Entry bzw. entry-chapter.js.
 * Landingpage/Übersicht (P202): Lernkarten, Media-Embed, Bild-Platzhalter.
 */

import '@fontsource-variable/inter/index.css';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import '@fontsource-variable/jetbrains-mono/index.css';
import '@phosphor-icons/web/regular';

import { initI18n } from './modules/i18n.js';
import { initTheme } from './modules/theme.js';
import { initNavigation } from './modules/navigation.js';
import { initBackToTop } from './modules/back-to-top.js';
import { initLcards } from './modules/lcard.js';
import { initMediaEmbed } from './modules/media-embed.js';
import { initImgFallback } from './modules/img-fallback.js';
import { initPlaygrounds } from './modules/playground.js';
import { initBoxviz } from './modules/boxviz.js';
import { initFlexdemo } from './modules/flexdemo.js';
import { initLexikon } from './modules/lexikon.js';
import { initQuiz } from './modules/quiz.js';
import { initChecklist } from './modules/checklist.js';
import { initReflection } from './modules/reflection.js';
import { initCodeBlocks } from './modules/code-block.js';
import { initScrollSpy } from './modules/scroll-spy.js';
import { initExport, initPrintActions } from './modules/export.js';
import de from './i18n/de.js';
import en from './i18n/en.js';

initI18n(de, en);
initTheme();
initNavigation();
initBackToTop();
initLcards();
initMediaEmbed();
initImgFallback();
initPlaygrounds();
initBoxviz();
initFlexdemo();
initLexikon();
initQuiz();
initChecklist();
initReflection();
initCodeBlocks();
initScrollSpy();
initExport();
initPrintActions();
/* P202: Fortschrittszeile der Kapitel-Übersicht (Befund im Vorbild: Modul war
   nie eingebunden — bei hc ab jetzt korrekt verdrahtet). */
import './modules/lab-progress.js';
