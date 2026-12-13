/**
 * js/modules/flexdemo.js — Flexbox-Demo (P204)
 * TEMPLATE-KERN (P204): fürs Klonen backend/grafik 1:1 übernehmen
 *
 * Vertrag: [data-component="hc-flexdemo"] mit
 *   Chip-Gruppen button[data-fd="direction|wrap|justify|align"][data-value],
 *   input[type=range][data-fd="gap"], [data-fd-stage] (Preview-Root),
 *   [data-fd-readout], [data-fd-copy]
 */

const DEFAULTS = {
  direction: 'row',
  wrap: 'nowrap',
  justify: 'flex-start',
  align: 'stretch',
  gap: 12,
};

export function initFlexdemo() {
  document.querySelectorAll('[data-component="hc-flexdemo"]').forEach((root) => {
    const stage = root.querySelector('[data-fd-stage]');
    const out = root.querySelector('[data-fd-readout]');
    const copy = root.querySelector('[data-fd-copy]');
    if (!stage || !out) return;

    const state = { ...DEFAULTS };
    const chips = [...root.querySelectorAll('button[data-fd]')];
    const gap = root.querySelector('input[type="range"][data-fd="gap"]');

    function readout() {
      return `.liste {
  display: flex;
  flex-direction: ${state.direction};
  flex-wrap: ${state.wrap};
  justify-content: ${state.justify};
  align-items: ${state.align};
  gap: ${state.gap}px;
}`;
    }

    function apply() {
      stage.style.setProperty('--fd-direction', state.direction);
      stage.style.setProperty('--fd-wrap', state.wrap);
      stage.style.setProperty('--fd-justify', state.justify);
      stage.style.setProperty('--fd-align', state.align);
      stage.style.setProperty('--fd-gap', `${state.gap}px`);
      out.textContent = readout();
    }

    chips.forEach((chip) => {
      const group = chip.dataset.fd;
      const isOn = state[group] === chip.dataset.value;
      chip.classList.toggle('is-active', isOn);
      chip.setAttribute('aria-pressed', String(isOn));
      chip.addEventListener('click', () => {
        state[group] = chip.dataset.value;
        chips.filter((c) => c.dataset.fd === group).forEach((c) => {
          const on = c === chip;
          c.classList.toggle('is-active', on);
          c.setAttribute('aria-pressed', String(on));
        });
        apply();
      });
    });

    if (gap) {
      gap.value = String(DEFAULTS.gap);
      gap.addEventListener('input', () => {
        state.gap = Number(gap.value);
        const o = root.querySelector('[data-fd-gap-out]');
        if (o) o.textContent = `${state.gap}px`;
        apply();
      });
    }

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
