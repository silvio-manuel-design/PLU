/**
 * js/modules/export.js — Dokumentation & Abgabe (P205exp)
 *
 * „Meine Antworten" aus Reflexion + Checkliste + Quiz als gemeinsames
 * Kapitel-Beiblatt: kopieren, als .md-Datei laden oder eine Sektion drucken.
 * Liest Live-Text aus den Textareas (und flusht ihn vorab in storage.js),
 * damit auch der zuletzt getippte Satz vor der 400-ms-Debounce im Export steht.
 * Vorbild: js-classic-v2/js/modules/export.js (mit dynamischer Quiz-Fragezahl).
 */

import { get, set } from './storage.js';
import { t, getLanguage, onLangChange } from './i18n.js';
import { isReflectionOk } from './reflection.js';

function pad2(n) {
  return String(n).padStart(2, '0');
}

function stamp() {
  const d = new Date();
  const date = `${pad2(d.getDate())}.${pad2(d.getMonth() + 1)}.${d.getFullYear()}`;
  const time = `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  return `${date}, ${time}`;
}

function fileStamp() {
  const d = new Date();
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function pageScope(el) {
  return el.closest('main') || document;
}

function findReflectionRoot(fromEl) {
  const scope = pageScope(fromEl);
  return scope.querySelector('[data-component="hc-reflection"][data-export-chapter]')
    || document.querySelector('[data-component="hc-reflection"][data-export-chapter]');
}

function flushReflection(reflectRoot) {
  const key = reflectRoot.dataset.storageKey;
  const values = [...reflectRoot.querySelectorAll('textarea[data-reflect]')].map((a) => a.value);
  if (key) set(key, values);
  return values;
}

function readChapter(reflectRoot) {
  const values = flushReflection(reflectRoot);
  const checkKey = reflectRoot.dataset.exportChecklist || '';
  const quizKey = reflectRoot.dataset.exportQuiz || '';
  const scope = pageScope(reflectRoot);

  const questions = [...reflectRoot.querySelectorAll('.hc-reflection__item')].map((item, i) => {
    const label = item.querySelector('label');
    const span = [...item.querySelectorAll('span')].find(
      (s) => !s.classList.contains('hc-reflection__chip') && !s.classList.contains('hc-reflection__hint')
    );
    return {
      q: (label || span)?.textContent.trim() || '',
      a: typeof values[i] === 'string' ? values[i] : '',
    };
  });

  // Checkliste: Live-DOM hat immer die echte Gesamtzahl (auch wenn noch nie geklickt wurde)
  let checkItems = [];
  const list = checkKey
    ? scope.querySelector(`[data-component="hc-checklist"][data-storage-key="${CSS.escape(checkKey)}"]`)
    : null;
  if (list) {
    checkItems = [...list.querySelectorAll('input[type="checkbox"]')].map((box) => ({
      done: box.checked,
      text: (box.closest('label')?.querySelector('span') || box.closest('label'))?.textContent.trim() || '',
    }));
  } else if (checkKey) {
    const arr = get(checkKey, []);
    if (Array.isArray(arr)) checkItems = arr.map((v) => ({ done: Boolean(v), text: '' }));
  }
  const checkDone = checkItems.filter((c) => c.done).length;

  // Quiz: Punkte aus gespeichertem Ergebnis (nach „Prüfen"), Fragezahl live aus dem DOM
  const quizState = quizKey ? get(quizKey, null) : null;
  const quizDom = quizKey
    ? scope.querySelector(`[data-component="hc-quiz"][data-storage-key="${CSS.escape(quizKey)}"]`)
    : null;
  const domCount = quizDom ? quizDom.querySelectorAll('fieldset[data-correct]').length : 0;
  const quizTotal = domCount || (quizState && Array.isArray(quizState.answers) ? quizState.answers.length : 0);
  const quiz = quizState && typeof quizState.correct === 'number' && quizTotal > 0
    ? { correct: quizState.correct, total: quizTotal }
    : null;

  return {
    title: reflectRoot.dataset.exportTitle || '',
    questions,
    checkItems,
    check: { done: checkDone, total: checkItems.length },
    quiz,
  };
}

function buildText(chapter, opts) {
  const de = getLanguage() === 'de';
  const lines = [];
  lines.push('# PLU HTML & CSS V2 — ' + (de ? 'Meine Antworten' : 'My answers'));
  lines.push(`${de ? 'Kapitel' : 'Chapter'} ${opts.nr}: ${chapter.title}`);
  lines.push(`${de ? 'Exportiert am' : 'Exported on'}: ${stamp()}`);
  lines.push(de
    ? 'Name: ___________________________    Klasse: ________'
    : 'Name: ___________________________    Class: ________');
  lines.push('');
  lines.push('## ' + (de ? 'Reflexion' : 'Reflection'));
  lines.push('');
  chapter.questions.forEach((item, i) => {
    const ok = isReflectionOk(item.a);
    const count = item.a.trim().length;
    const status = ok
      ? `${t('ui.reflect.chipDone')} (${count} ${de ? 'Zeichen' : 'characters'})`
      : `${t('ui.reflect.chipOpen')} (${count} ${de ? 'Zeichen' : 'characters'})`;
    lines.push(`${i + 1}) ${item.q} [${status}]`);
    lines.push(item.a.trim() || (de ? '(nicht ausgefüllt)' : '(not filled in)'));
    lines.push('');
  });
  if (chapter.check.total > 0) {
    lines.push(`## ${de ? 'Checkliste' : 'Checklist'} (${chapter.check.done}/${chapter.check.total})`);
    lines.push('');
    chapter.checkItems.forEach((c) => {
      if (c.text) lines.push(`[${c.done ? 'x' : ' '}] ${c.text}`);
    });
    lines.push('');
  }
  if (chapter.quiz) {
    lines.push(`## Quiz (${chapter.quiz.correct}/${chapter.quiz.total} ${de ? 'richtig' : 'correct'})`);
  } else {
    lines.push(de ? '## Quiz: noch nicht ausgewertet' : '## Quiz: not checked yet');
  }
  return lines.join('\n');
}

function downloadFile(text, nr) {
  const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `plu-html-css-kap${nr}-${fileStamp()}.md`;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function copyText(text, noteEl, nr) {
  clearTimeout(noteEl._hcTimer);
  try {
    await navigator.clipboard.writeText(text);
    noteEl.textContent = t('ui.export.copied');
  } catch {
    // Fallback: Datei laden statt Fehlermeldung
    downloadFile(text, nr);
    noteEl.textContent = t('ui.export.unsupported');
  }
  noteEl._hcTimer = setTimeout(() => { noteEl.textContent = ''; }, 2500);
}

function buildButtons(reflectRoot, nr, mount) {
  if (mount.querySelector('[data-export-copy]')) return;

  const note = document.createElement('span');
  note.className = 'hc-export-note';
  note.setAttribute('aria-live', 'polite');

  const copyBtn = document.createElement('button');
  copyBtn.type = 'button';
  copyBtn.className = 'hc-button hc-button--outline hc-button--sm';
  copyBtn.dataset.exportCopy = '';
  copyBtn.dataset.i18n = 'ui.export.copy';
  copyBtn.textContent = t('ui.export.copy');

  const fileBtn = document.createElement('button');
  fileBtn.type = 'button';
  fileBtn.className = 'hc-button hc-button--ghost hc-button--sm';
  fileBtn.dataset.exportFile = '';
  fileBtn.dataset.i18n = 'ui.export.file';
  fileBtn.textContent = t('ui.export.file');

  copyBtn.addEventListener('click', () => {
    copyText(buildText(readChapter(reflectRoot), { nr }), note, nr);
  });
  fileBtn.addEventListener('click', () => {
    downloadFile(buildText(readChapter(reflectRoot), { nr }), nr);
  });

  mount.append(copyBtn, fileBtn, note);
  onLangChange(() => {
    copyBtn.textContent = t('ui.export.copy');
    fileBtn.textContent = t('ui.export.file');
  });
}

export function initExport() {
  document.querySelectorAll('[data-component="hc-reflection"][data-export-chapter]').forEach((reflectRoot) => {
    const nr = reflectRoot.dataset.exportChapter;
    const scope = pageScope(reflectRoot);
    const mounts = [...scope.querySelectorAll('[data-export-actions]')];
    if (mounts.length) {
      mounts.forEach((mount) => buildButtons(reflectRoot, nr, mount));
    } else {
      const p = document.createElement('p');
      p.className = 'hc-reflection__actions';
      p.dataset.exportActions = '';
      (reflectRoot.parentElement || reflectRoot).append(p);
      buildButtons(reflectRoot, nr, p);
    }
  });
}

function cleanupPrint(state) {
  if (state.done) return;
  state.done = true;
  document.querySelectorAll('.is-print-keep').forEach((n) => n.classList.remove('is-print-keep'));
  document.documentElement.classList.remove('is-print-root');
  state.nodes.forEach((n) => n.remove());
}

export function initPrintActions() {
  document.querySelectorAll('[data-print]').forEach((btn) => {
    if (btn.dataset.printBound === '1') return;
    btn.dataset.printBound = '1';
    btn.addEventListener('click', () => {
      const target = btn.closest('section') || btn.closest('.hc-band, .hc-band--alt');
      if (!target) return;
      const de = getLanguage() === 'de';
      const reflectRoot = findReflectionRoot(btn);
      if (reflectRoot) flushReflection(reflectRoot);

      const nodes = [];
      const head = document.createElement('div');
      head.className = 'hc-print-doc-head';
      const strong = document.createElement('strong');
      strong.textContent = `PLU HTML & CSS V2 — ${de ? 'Kapitel' : 'Chapter'} ${reflectRoot?.dataset.exportChapter || ''}: ${reflectRoot?.dataset.exportTitle || ''}`;
      const meta = document.createElement('div');
      meta.textContent = `${de ? 'Datum' : 'Date'}: ${fileStamp().split('-').reverse().join('.')}`;
      const name = document.createElement('div');
      name.textContent = de
        ? 'Name: ___________________________    Klasse: ________'
        : 'Name: ___________________________    Class: ________';
      head.append(strong, meta, name);
      target.prepend(head);
      nodes.push(head);

      target.querySelectorAll('textarea[data-reflect]').forEach((area) => {
        const ans = document.createElement('div');
        ans.className = 'hc-print-answer';
        ans.textContent = area.value.trim() || (de ? '(nicht ausgefüllt)' : '(not filled in)');
        area.after(ans);
        nodes.push(ans);
      });

      const state = { done: false, nodes };
      let el = target;
      while (el && el.nodeType === 1) {
        el.classList.add('is-print-keep');
        el = el.parentElement;
      }
      document.documentElement.classList.add('is-print-root');
      window.addEventListener('afterprint', () => cleanupPrint(state), { once: true });
      setTimeout(() => cleanupPrint(state), 60000);

      window.print();
    });
  });
}
