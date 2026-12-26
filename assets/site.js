{
const page = document.body.dataset.page;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.esc = esc;
window.waLink = (msg = 'Hi HOP, I want to grow my brand.') =>
  window.WHATSAPP ? `https://wa.me/${window.WHATSAPP}?text=${encodeURIComponent(msg)}` : window.INSTAGRAM;
window.logoHTML = (c, lg) => `<div class="logo${lg ? ' lg' : ''}"><img src="assets/clients/${c.slug}.jpg" alt="${esc(c.name)} logo" onerror="this.replaceWith(Object.assign(document.createElement('b'),{textContent:'${esc(c.name[0])}'}))"></div>`;

const links = [['index.html','Home','home'],['work.html','Work','work'],['influencers.html','Influencers','influencers'],['services.html','Services','services'],['about.html','About','about'],['contact.html','Contact','contact']];
document.body.insertAdjacentHTML('afterbegin', `<header class="top"><div class="in">
  <a href="index.html" aria-label="HOP Marketing Agency home"><img src="assets/hop-logo-white.png" alt="HOP Marketing Agency"></a>
  <button class="menu" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav id="nav">${links.map(([h,t,p]) => `<a href="${h}"${p === page ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
  <a class="btn" href="contact.html">Start a project</a></div></header>`);

const WA_DISPLAY = window.WHATSAPP ? '+' + window.WHATSAPP.replace(/^(\d{2})(\d{3})(\d+)$/, '$1 $2 $3') : '';
document.body.insertAdjacentHTML('beforeend', `<footer class="foot band"><div class="in">
  <div class="cols">
    <div><img src="assets/hop-logo-white.png" alt="HOP Marketing Agency"><p>Marketing and PR agency for brands that want to be talked about. Content, social media, Meta ads and a 1,000+ creator network.</p>
      <div class="soc"><a href="${window.INSTAGRAM}" target="_blank" rel="noopener">Instagram</a><a href="${window.waLink()}" target="_blank" rel="noopener">WhatsApp</a></div></div>
    <div><h4>Agency</h4>${links.map(([h,t]) => `<a href="${h}">${t}</a>`).join('')}</div>
    <div><h4>Services</h4><a href="services.html">Social media management</a><a href="services.html">Content production</a><a href="services.html">Meta ads</a><a href="influencers.html">Influencer marketing</a><a href="services.html">Brand launches</a></div>
    <div><h4>Get in touch</h4><a href="${window.waLink()}" target="_blank" rel="noopener">${WA_DISPLAY || 'WhatsApp'}</a><a href="${window.waLink('Hi HOP, I want to book an influencer.')}" target="_blank" rel="noopener">Book an influencer</a><a href="contact.html">Start a project</a><span>Karachi, Pakistan</span></div>
  </div>
  <div class="base"><span>© ${new Date().getFullYear()} HOP Marketing & PR Agency. All rights reserved.</span><span>21+ brands · 1,000+ creators · <a class="adm" href="admin.html" rel="nofollow">Admin</a></span></div></div></footer>
  <a class="wa" href="${window.waLink()}" target="_blank" rel="noopener" aria-label="Chat with HOP on WhatsApp"><svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .3-3.4-.7-2.9-1.2-4.7-4.1-4.8-4.3-.1-.2-1.2-1.6-1.2-3s.7-2.2 1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.2.2-.3.4-.1.7.2.3.8 1.4 1.8 2.2 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.3.7-.2l2 1c.3.1.5.2.6.3.1.2.1.8-.1 1.4z"/></svg></a>`);

const btn = document.querySelector('.menu'), nav = document.getElementById('nav');
btn.addEventListener('click', () => btn.setAttribute('aria-expanded', nav.classList.toggle('open')));

window.workCards = list => list.map(c => `<a class="work reveal" href="case.html?c=${c.slug}">
  <div class="top">${window.logoHTML(c)}<span class="more arrow">View case </span></div>
  <h3>${esc(c.name)}</h3><p class="tag">${esc(c.tag)} · ${esc(c.when)}</p>
  <div class="num">${esc(c.hero[0])}</div><p class="nl">${esc(c.hero[1])}</p>
  <div class="bottom"></div></a>`).join('');

// Logo bar: scrolls on its own; press and hold to pause, drag/swipe to move it, release to resume.
window.marquee = el => {
  const s = window.BRANDS.map(([slug, n]) => `<img class="bl" src="assets/clients/${slug}.jpg" alt="${esc(n)}" loading="lazy" draggable="false">`).join('');
  el.innerHTML = `<div class="track">${s}${s}</div>`;
  const track = el.firstChild, auto = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let x = 0, held = false, startX = 0, startOff = 0, last = performance.now();
  const wrap = () => { const half = track.scrollWidth / 2; if (half) { x %= half; if (x > 0) x -= half; } };
  const frame = t => { if (!held && auto) x -= (t - last) * 0.05; last = t; wrap(); track.style.transform = `translateX(${x}px)`; requestAnimationFrame(frame); };
  requestAnimationFrame(frame);
  el.addEventListener('pointerdown', e => { held = true; startX = e.clientX; startOff = x; el.setPointerCapture(e.pointerId); el.classList.add('held'); });
  el.addEventListener('pointermove', e => { if (held) x = startOff + (e.clientX - startX); });
  const up = () => { held = false; el.classList.remove('held'); };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
};


// Creator photo: assets/creators/<handle>.jpg (falls back to the initial if missing).
window.creatorCards = list => list.map((h, i) => `<a class="pc reveal" href="${window.waLink(`Hi HOP, I want to book @${h} for a collaboration.`)}" target="_blank" rel="noopener" style="--h:${(i * 37) % 360}">
  <span class="pc-ph"><b>${esc(h.replace(/[^a-z]/gi, '')[0].toUpperCase())}</b><img loading="lazy" src="assets/creators/${encodeURIComponent(h)}.jpg" alt="@${esc(h)}" onerror="this.remove()"></span>
  <span class="pc-body"><span class="pc-hd">@${esc(h)}</span><span class="pc-sub">Instagram creator · Karachi</span><span class="pc-btn">Book now</span></span></a>`).join('');
window.brandGrid = () => window.BRANDS.map(([s, n]) => `<div class="bg-item reveal"><img src="assets/clients/${s}.jpg" alt="${esc(n)}" loading="lazy"><span>${esc(n)}</span></div>`).join('');

// Brand tiles: campaign images if listed in data.js, plus one logo tile per brand.
// Brands with a case study link to it; the rest are static (not clickable). max = show only the first N (case-study brands first).
window.campTiles = max => {
  const caseOf = s => window.CASES.find(c => c.slug === s), tiles = [];
  for (const c of window.CASES) c.images.forEach(f => tiles.push(`<a class="camp reveal" href="case.html?c=${c.slug}"><img loading="lazy" src="assets/work/${c.slug}/${esc(f)}" alt="${esc(c.name)} campaign"><div class="cap">${esc(c.name)}</div></a>`));
  const brands = max ? [...window.BRANDS].sort((a, b) => !caseOf(a[0]) - !caseOf(b[0])) : window.BRANDS;
  brands.forEach(([s, n]) => { const c = caseOf(s);
    const inner = `<img loading="lazy" src="assets/clients/${s}.jpg" alt="${esc(n)} logo"><div class="cap"><b>${esc(n)}</b>${c ? `<span>${esc(c.hero[0])} ${esc(c.hero[1])}</span><span class="go">View case study &rarr;</span>` : ''}</div>`;
    tiles.push(c ? `<a class="camp lt reveal" href="case.html?c=${s}">${inner}</a>` : `<div class="camp lt static reveal">${inner}</div>`); });
  return tiles.slice(0, max || tiles.length).join('');
};

// Featured work cards (home): logo, headline result, link to the case study.
window.featCards = list => list.map(c => `<a class="fc reveal" href="case.html?c=${c.slug}">
  <img loading="lazy" src="assets/clients/${c.slug}.jpg" alt="${esc(c.name)} logo">
  <div class="fc-b"><span class="fc-t">${esc(c.tag)}</span><h3>${esc(c.name)}</h3>
  <div class="fc-n">${esc(c.hero[0])}</div><p>${esc(c.hero[1])}</p><span class="go">View case study &rarr;</span></div></a>`).join('');

// Service cards (home): icon, number, title, text, what's included.
const ICONS = [
  '<path d="M4 6h16v12H4z"/><path d="M4 10h16M9 6v12"/>',
  '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  '<path d="M4 19V5M4 19h16"/><path d="M7 15l4-4 3 3 5-6"/>',
  '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M3 19c.6-3.4 3-5 6-5s5.4 1.6 6 5M15 14.5c2.6 0 4.6 1.4 5 4.5"/>',
  '<path d="M12 3c3 2 5 5.5 5 9l-2 4H9l-2-4c0-3.5 2-7 5-9z"/><circle cx="12" cy="10" r="1.8"/><path d="M9 16l-2 4M15 16l2 4"/>',
  '<path d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.8z"/>'];
window.serviceCards = list => list.map(([h, p, l], k) => `<a class="sc reveal" href="services.html">
  <div class="sc-top"><span class="sc-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k % ICONS.length]}</svg></span><span class="sc-no">0${k + 1}</span></div>
  <h3>${h}</h3><p>${p}</p><ul>${l.slice(0, 3).map(x => `<li>${x}</li>`).join('')}</ul><span class="go">Learn more &rarr;</span></a>`).join('');

window.caseRows = list => list.map((c, i) => `<a class="crow reveal" href="case.html?c=${c.slug}">
  <span class="i">${String(i + 1).padStart(2, '0')}</span>
  <div><h3>${esc(c.name)}</h3><p>${esc(c.tag)} · ${esc(c.when)}</p></div>
  <div class="r"><b>${esc(c.hero[0])}</b><span>${esc(c.hero[1])}</span></div>
  <span class="btn ghost arrow" style="color:#fff">View </span></a>`).join('');

// Count-up for [data-to] numbers, e.g. data-to="795" data-suf="K+".
const countUp = el => {
  const to = +el.dataset.to, suf = el.dataset.suf || '', dec = +(el.dataset.dec || 0), t0 = performance.now();
  const step = t => { const p = Math.min(1, (t - t0) / 1400), v = to * (1 - (1 - p) ** 3);
    el.textContent = v.toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec}) + suf; if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
};

// Preloader (home only): counts to 100 then fades.
const loader = document.getElementById('loader');
if (loader) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || (() => { try { return sessionStorage.getItem('hopSeen'); } catch (e) { return 0; } })()) loader.remove();
  else { const b = loader.querySelector('b'); let n = 0;
    const tick = setInterval(() => { n = Math.min(100, n + 4); b.textContent = n + '%'; if (n === 100) { clearInterval(tick); loader.classList.add('done'); try { sessionStorage.setItem('hopSeen', 1); } catch (e) {} } }, 28); }
}

addEventListener('load', () => {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); e.target.querySelectorAll('[data-to]').forEach(countUp); if (e.target.dataset.to) countUp(e.target); io.unobserve(e.target); } }), {threshold: .12});
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
});
}
