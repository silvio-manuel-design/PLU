/**
 * js/modules/boxviz.js — Box-Modell-Visualizer (P204)
 * TEMPLATE-KERN (P204): fürs Klonen backend/grafik 1:1 übernehmen
 *
 * Vertrag: [data-component="hc-boxviz"] mit
 *   input[type=range][data-bv="w|p|b|m"] + output[data-bv-out=…],
 *   [data-bv-box] (Preview-Root, bekommt Inline-CSS-Vars),
 *   [data-bv-readout] (<code> im <pre>), [data-bv-copy]
 */

const DEFAULTS = { w: 160, p: 24, b: 4, m: 16 };
const MAX = { w: 320, p: 48, b: 16, m: 48 };

function readout(vars) {
  return `.karte {
  width: ${vars.w}px;
  padding: ${vars.p}px;
  border: ${vars.b}px solid #e34f26;
  margin: ${vars.m}px;
}`;
}

export function initBoxviz() {
  document.querySelectorAll('[data-component="hc-boxviz"]').forEach((root) => {
    const box = root.querySelector('[data-bv-box]');
    const out = root.querySelector('[data-bv-readout]');
    const copy = root.querySelector('[data-bv-copy]');
    if (!box || !out) return;

    const sliders = [...root.querySelectorAll('input[type="range"][data-bv]')];
    const vars = { ...DEFAULTS };

    function apply() {
      box.style.setProperty('--bv-w', `${vars.w}px`);
      box.style.setProperty('--bv-p', `${vars.p}px`);
      box.style.setProperty('--bv-b', `${vars.b}px`);
      box.style.setProperty('--bv-m', `${vars.m}px`);
      sliders.forEach((s) => {
        const o = root.querySelector(`[data-bv-out="${s.dataset.bv}"]`);
        if (o) o.textContent = `${vars[s.dataset.bv]}px`;
      });
      out.textContent = readout(vars);
    }

    sliders.forEach((s) => {
      s.max = String(MAX[s.dataset.bv]);
      s.value = String(DEFAULTS[s.dataset.bv]);
      s.addEventListener('input', () => {
        vars[s.dataset.bv] = Number(s.value);
        apply();
      });
    });

    if (copy) {
      copy.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(out.textContent);
        } catch {
          const range = document.createRange();
          range.selectNodeContents(out);
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
        }
      });
    }

    apply();
  });
}
