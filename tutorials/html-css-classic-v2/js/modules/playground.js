/**
 * js/modules/playground.js — HTML+CSS-Live-Editor (P204)
 * TEMPLATE-KERN (P204): fürs Klonen backend/grafik 1:1 übernehmen
 *
 * Vertrag: [data-component="hc-playground"] mit
 *   [data-pg-tab="html|css"] 2 Tabs, [data-pg-pane="html|css"] 2 Panes,
 *   textarea[data-pg-code="html|css"], [data-pg-run], [data-pg-reset],
 *   iframe[data-pg-frame][sandbox=""]
 * Sicherheit: sandbox="" → kein JS im iframe (kein allow-scripts).
 */

const STARTER_HTML = `<h1>Hallo, Web!</h1>
<p>Das ist <strong>meine</strong> erste Seite.</p>
<ul>
  <li>HTML lernen</li>
  <li>CSS stylen</li>
</ul>`;

const STARTER_CSS = `body {
  font-family: system-ui, sans-serif;
  padding: 1rem;
  background: #13151b;
  color: #f2f3f5;
}

h1 {
  color: #e34f26;
}

ul {
  border: 2px dashed #2dd4bf;
  padding: 1rem 1rem 1rem 2rem;
  border-radius: 0.5rem;
}`;

function buildSrcdoc(html, css) {
  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
${css}
</style>
</head>
<body>
${html}
</body>
</html>`;
}

export function initPlaygrounds() {
  document.querySelectorAll('[data-component="hc-playground"]').forEach((root) => {
    const tabs = [...root.querySelectorAll('[data-pg-tab]')];
    const panes = [...root.querySelectorAll('[data-pg-pane]')];
    const taHtml = root.querySelector('[data-pg-code="html"]');
    const taCss = root.querySelector('[data-pg-code="css"]');
    const run = root.querySelector('[data-pg-run]');
    const reset = root.querySelector('[data-pg-reset]');
    const frame = root.querySelector('[data-pg-frame]');
    if (!taHtml || !taCss || !frame || !run || !reset) return;

    const initialHtml = taHtml.value.trim() ? taHtml.value : STARTER_HTML;
    const initialCss = taCss.value.trim() ? taCss.value : STARTER_CSS;
    taHtml.value = initialHtml;
    taCss.value = initialCss;

    function selectTab(name) {
      tabs.forEach((tab) => {
        const on = tab.dataset.pgTab === name;
        tab.classList.toggle('is-active', on);
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
      });
      panes.forEach((pane) => {
        pane.hidden = pane.dataset.pgPane !== name;
      });
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => selectTab(tab.dataset.pgTab));
      tab.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const next = tabs[(tabs.indexOf(tab) + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        next.focus();
        selectTab(next.dataset.pgTab);
      });
    });

    function execute() {
      frame.srcdoc = buildSrcdoc(taHtml.value, taCss.value);
    }

    run.addEventListener('click', execute);
    reset.addEventListener('click', () => {
      taHtml.value = initialHtml;
      taCss.value = initialCss;
      execute();
      taHtml.focus();
    });

    selectTab('html');
    execute();
  });
}
