{ /* CV: one set of facts, shown on the page and written into a text PDF */
const CV = {
  name: 'Kashif Ali', role: 'Deposit Operations, E-Commerce, Marketing and Video Ads',
  contact: ['Islamabad, Pakistan', '+92 315 916 7218', 'kshifali011@gmail.com', 'linkedin.com/in/kashif-ali-811a29226'],
  sum: 'Software engineering graduate with 4+ years in digital marketing and e-commerce, now working in deposit operations and reconciliation for a room-housing company in Spain. Strong in invoice checks, Amazon listings and PPC, and advanced Excel. Works remotely with teams in Spain and the USA.',
  vid: ['Video Ads and UGC-Style Content (client work, 2026)', 'Researched, scripted and edited vertical ads for Dubai Tech Services (UAE) and Reaixo (USA), plus Urdu story reels and the trailer for the novel A Matter of Wife or Debt.'],
  proj: ['E-Commerce Dashboard (personal project)', 'Full-stack dashboard for products, orders and users, built with MongoDB, Express.js, React.js and Node.js, with REST APIs, JWT sign-in and role-based navigation.'],
  edu: [['BS Software Engineering', 'IQRA University, Islamabad Campus', 'December 2021'], ['FSc Pre-Engineering', 'Civil Aviation Authority Model College, Karachi', 'June 2015'], ['Matriculation', 'Al-Syed Public School, Karachi', 'June 2013']],
  lang: 'Urdu (native), Pashto (native), English (basic)'
};
const li = a => '<ul>' + a.map(x => `<li>${x}</li>`).join('') + '</ul>';
if (document.getElementById('sheet')) document.getElementById('sheet').innerHTML = `<header><div><h2>${CV.name}</h2><p>${CV.role}</p></div><svg viewBox="0 0 126 100" aria-hidden="true"><use href="#ka"/></svg></header><p class="m">${CV.contact.join(', ')}</p><h3>Professional summary</h3><p>${CV.sum}</p><h3>Work experience</h3>${JOBS.map(j => `<h4>${j[1]}</h4><p class="m">${j[2]}. ${j[0]}</p>${li(j[3])}`).join('')}<h3>Skills</h3>${li(SKILLS.map(s => `<strong>${s[0]}:</strong> ${s[1]}`))}<h3>Projects</h3><h4>${CV.vid[0]}</h4><p>${CV.vid[1]}</p><h4>${CV.proj[0]}</h4><p>${CV.proj[1]}</p><h3>Education</h3>${li(CV.edu.map(e => `<strong>${e[0]}</strong>, ${e[1]}, ${e[2]}`))}<h3>Languages</h3><p>${CV.lang}</p>`;

function make() {
  const d = new jspdf.jsPDF({ unit: 'pt', format: 'a4' }), L = 46, R = 550, B = 818; let y = 56; d.setProperties({ title: 'Kashif Ali, CV', author: 'Kashif Ali' });
  const need = h => { if (y + h > B) { d.addPage(); y = 58 } }, ink = c => d.setTextColor(...c), K = [10, 21, 48], G = [86, 91, 102], A = [160, 116, 32];
  const text = (s, o = {}) => { const z = o.z || 9; d.setFont('helvetica', o.b ? 'bold' : 'normal'); d.setFontSize(z); const x = L + (o.in || 0), rows = d.splitTextToSize(s, R - x); rows.forEach((r, i) => { need(z * 1.27); ink(o.c || K); d.setFont('helvetica', o.b ? 'bold' : 'normal'); d.setFontSize(z); if (o.dot && !i) d.text('\u2022', x - 11, y); d.text(r, x, y); y += z * 1.27 }); y += o.gap || 0 };
  const h = s => { need(34); y += 4; d.setFont('helvetica', 'bold'); d.setFontSize(12); ink(K); d.text(s, L, y); d.setDrawColor(...K); d.setLineWidth(1); d.line(L, y + 5, R, y + 5); y += 16 };
  const poly = (p, c) => { const k = .42, X = R - 126 * k, Y = 30; d.setFillColor(...c); d.lines(p.slice(1).map((q, i) => [(q[0] - p[i][0]) * k, (q[1] - p[i][1]) * k]), X + p[0][0] * k, Y + p[0][1] * k, [1, 1], 'F', true) };
  poly([[0, 0], [16, 0], [16, 100], [0, 100]], K); poly([[60, 0], [80, 0], [16, 74], [16, 50]], K); poly([[43, 43], [72, 100], [52, 100], [31, 57]], K); poly([[80, 0], [126, 100], [105, 100], [69, 12.7]], A);
  text(CV.name, { z: 24, b: 1 }); y -= 9; text(CV.role, { z: 11.5, c: A, b: 1, gap: 3 }); text(CV.contact.join('  |  '), { z: 9.5, c: G });
  h('Professional Summary'); text(CV.sum); h('Work Experience');
  JOBS.forEach(j => { need(62); text(j[1], { b: 1, z: 11 }); text(j[2] + '  |  ' + j[0], { c: G, z: 9.5, gap: 2 }); j[3].forEach(x => text(x, { in: 13, dot: 1, gap: 1 })); y += 3 });
  h('Skills'); SKILLS.forEach(s => text(s[0] + ': ' + s[1], { in: 13, dot: 1, gap: 1 })); h('Projects'); text(CV.vid[0], { b: 1, z: 10.5 }); text(CV.vid[1], { gap: 3 }); text(CV.proj[0], { b: 1, z: 11 }); text(CV.proj[1]);
  h('Education'); CV.edu.forEach(e => text(e.join(', '), { in: 13, dot: 1, gap: 1 })); h('Languages'); text(CV.lang); return d;
}
const inC = !!window.claude?.use, dl = inC ? window.claude.use('downloads').catch(() => null) : null; let lib;
const load = () => window.jspdf ? Promise.resolve() : lib ??= new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'; s.onload = ok; s.onerror = () => { lib = null; no() }; document.head.append(s) });
window.makeCV = async () => { await load(); return make() };
const msg = (b, t) => { const m = document.getElementById('cvMsg'); if (m) m.textContent = t; if (!b.dataset.l) b.dataset.l = b.textContent; b.textContent = t.length < 14 ? t : b.dataset.l; clearTimeout(b.t); b.t = setTimeout(() => b.textContent = b.dataset.l, 2500) };
document.querySelectorAll('[data-cv]').forEach(b => { b.addEventListener('pointerenter', () => load().catch(() => { }), { once: true }); b.onclick = async () => {
  const name = 'Kashif-Ali-Resume.pdf';
  try { await load(); const data = make().output('blob'); if (inC) { const d = await dl; if (!d) { msg(b, 'Downloads are off in this view. The CV is shown on the CV page.'); location.hash = 'resume'; return } await d.save({ filename: name, data }) } else { const a = document.createElement('a'); a.href = URL.createObjectURL(data); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9e3) } msg(b, 'CV saved') } catch { msg(b, 'Try again') }
} });
}
