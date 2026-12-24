{
const $ = i => document.getElementById(i), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, wait = ms => new Promise(r => setTimeout(r, calm ? 0 : ms));
const LINES = [['Deposit received', 'Matched to client record', 900], ['Electricity', 'Actual invoice', -42.3], ['Water', 'Average, last complete month', -18.75], ['Wi-Fi', 'Supplier invoice', -35], ['Wi-Fi', 'Supplier invoice', -35, 'Same invoice number, removed'], ['Cleaning', 'Supplier invoice', -60]], eur = n => (n < 0 ? '-€' : '€') + Math.abs(n).toFixed(2);
const sum = skip => LINES.reduce((t, l) => t + (skip && l[3] ? 0 : l[2]), 0);
const reset = () => { $('dL').innerHTML = LINES.map(l => `<div><span>${l[0]}<small>${l[1]}</small></span><b>${eur(l[2])}</b></div>`).join(''); $('dT').textContent = eur(sum()); $('dN').textContent = 'Refund before checking'; $('dB').textContent = 'Run the check' };
let busy = false; $('dB').onclick = async () => { if (busy) return; if ($('dB').textContent === 'Start again') return reset(); busy = true; $('dB').textContent = 'Checking'; const rows = [...$('dL').children]; for (let i = 0; i < rows.length; i++) { rows[i].classList.add('now'); await wait(420); rows[i].classList.remove('now'); if (LINES[i][3]) { rows[i].classList.add('x'); rows[i].querySelector('small').textContent = LINES[i][3] } else rows[i].classList.add('ok') } $('dT').textContent = eur(sum(1)); $('dN').textContent = 'Correct refund'; $('dB').textContent = 'Start again'; busy = false }; reset();

}
