{
const $ = i => document.getElementById(i), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, wait = ms => new Promise(r => setTimeout(r, calm ? 0 : ms));
const msg = () => `Hello Kashif, this is ${$('mN').value.trim()}. I need help with: ${$('mW').value}. ${$('mD').value.trim()}`.trim(), wa = () => $('mG').href = 'https://wa.me/923159167218?text=' + encodeURIComponent(msg()); $('mF').addEventListener('input', () => { wa(); $('mE').textContent = '' }); $('mF').onsubmit = e => { e.preventDefault(); $('mG').click() }; $('mG').onclick = e => { wa(); if (!$('mN').value.trim()) { e.preventDefault(); $('mE').textContent = 'Write your name first.'; $('mN').focus() } }; wa();
}
