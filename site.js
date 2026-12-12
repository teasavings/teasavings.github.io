'use strict';
const form = document.querySelector('[data-calculator]');
if (form) {
  const result = form.querySelector('[data-result]');
  const update = () => {
    const fields = ['price', 'shipping', 'cups'].map(name => form.querySelector(`[name="${name}"]`));
    if (fields.some(el => el.value.trim() === '')) { result.textContent = 'Enter all three figures to estimate the cost per cup.'; return; }
    const [price, shipping, cups] = fields.map(el => Number(el.value));
    if (![price, shipping, cups].every(Number.isFinite) || price < 0 || shipping < 0 || cups <= 0) { result.textContent = 'Use non-negative costs and a cup count greater than zero.'; return; }
    const dEl = form.querySelector('[name="discount"]'); const d = dEl && dEl.value.trim() !== '' ? Number(dEl.value) : 0;
    if (!Number.isFinite(d) || d < 0 || d > 100) { result.textContent = 'Use a discount between 0 and 100 per cent, or leave it blank.'; return; }
    result.textContent = `${((price * (1 - d / 100) + shipping) / cups).toFixed(2)} per cup, in the same currency as your inputs.`;
  };
  form.addEventListener('input', update);
  form.addEventListener('submit', event => { event.preventDefault(); update(); });
}

const copyBtn = document.getElementById('copy-code');
if (copyBtn) {
  const status = document.getElementById('copy-status'), codeEl = document.getElementById('promo-code');
  const ok = () => { copyBtn.textContent = 'Copied'; status.textContent = `Code ${copyBtn.dataset.code} copied. Paste it at checkout.`; setTimeout(() => { copyBtn.textContent = 'Copy code'; }, 2500); };
  const fallback = () => { const r = document.createRange(); r.selectNodeContents(codeEl); const s = getSelection(); s.removeAllRanges(); s.addRange(r); let done = false; try { done = document.execCommand('copy'); } catch (e) {} if (done) ok(); else status.textContent = 'Code selected. Press Ctrl+C (or Cmd+C) to copy.'; };
  copyBtn.addEventListener('click', () => { try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(copyBtn.dataset.code).then(ok, fallback); return; } } catch (e) {} fallback(); });
}
