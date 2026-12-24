{
const $ = i => document.getElementById(i), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, wait = ms => new Promise(r => setTimeout(r, calm ? 0 : ms));
const num = i => Math.max(0, parseFloat($(i).value) || 0);
function ads() { const s = num('aS'), im = num('aI'), c = num('aC'), o = num('aO'), r = num('aR'), m = num('aM'), pc = (a, b, d = 1) => b ? (a / b * 100).toFixed(d) + '%' : 'n/a', dv = (a, b) => b ? (a / b).toFixed(2) : 'n/a', profit = r * m / 100 - s;
  $('aX').innerHTML = [['Click rate (CTR)', pc(c, im, 2)], ['Cost per click', dv(s, c)], ['Orders per click', pc(o, c)], ['ACOS', pc(s, r)], ['ROAS', dv(r, s)], ['Profit after ads', profit.toFixed(2)]].map(x => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('');
  $('aY').textContent = !r ? 'No sales recorded yet, so profit cannot be judged.' : profit >= 0 ? `Your margin is ${m}% and ads take ${pc(s, r)} of sales, so this campaign makes money.` : `Ads take ${pc(s, r)} of sales but your margin is only ${m}%, so each sale loses money. Lower the cost per click or improve the page.` } $('adTool').addEventListener('input', ads); ads();

}
