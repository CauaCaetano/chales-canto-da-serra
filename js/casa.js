// O canto tocado cresce. Tocar de novo volta aos quatro.
const q = document.querySelector('.c-quatro');
if (q) { const bs = [...q.children]; bs.forEach((b, i) => b.addEventListener('click', () => { const ja = q.dataset.i === String(i); if (ja) delete q.dataset.i; else q.dataset.i = i; bs.forEach((x, n) => x.setAttribute('aria-pressed', !ja && n === i)); })); }
