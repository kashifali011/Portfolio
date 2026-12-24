{
const $ = i => document.getElementById(i), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, wait = ms => new Promise(r => setTimeout(r, calm ? 0 : ms));
const small = new Set('a an the and or but nor for of in on at to with by from as per'.split(' '));
function check() {
  const v = $('tt').value.trim(), cnt = {}, stem = w => w.length > 3 && /[^s]s$/.test(w) ? w.slice(0, -1) : w; (v.toLowerCase().match(/[\p{L}\p{N}]+/gu) || []).forEach(w => { if (!small.has(w)) { w = stem(w); cnt[w] = (cnt[w] || 0) + 1 } });
  const rep = Object.entries(cnt).filter(e => e[1] > 2).map(e => `"${e[0]}" ${e[1]} times`), sym = [...new Set(v.match(/[!$?_{}^¬¦]/g) || [])], n = [...v].length;
  const rows = v ? [[n <= 200, `${n} of 200 characters used`], [!rep.length, rep.length ? `Repeated too often: ${rep.join(', ')}. The limit is two.` : 'No word appears more than twice'], [!sym.length, sym.length ? `Remove these symbols: ${sym.join(' ')}` : 'No blocked symbols'], [true, `A phone may show only the start: "${[...v].slice(0, 70).join('')}${n > 70 ? '...' : ''}"`, 'Note']] : [[false, 'Type or paste a title to check it', 'Empty']];
  $('tr').replaceChildren(...rows.map(r => { const li = document.createElement('li'), b = document.createElement('b'), s = document.createElement('span'); if (!r[0]) li.className = 'bad'; b.textContent = r[2] || (r[0] ? 'Pass' : 'Fix'); s.textContent = r[1]; li.append(b, s); return li }));
} $('tt').addEventListener('input', check); check();
}
