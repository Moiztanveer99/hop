{
const page = document.body.dataset.page;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.esc = esc;
window.waLink = (msg = 'Hi HOP, I want to grow my brand.') =>
  window.WHATSAPP ? `https://wa.me/${window.WHATSAPP}?text=${encodeURIComponent(msg)}` : window.INSTAGRAM;
window.logoHTML = (c, lg) => `<div class="logo${lg ? ' lg' : ''}"><img src="assets/clients/${c.slug}.png" alt="${esc(c.name)} logo" onerror="this.replaceWith(Object.assign(document.createElement('b'),{textContent:'${esc(c.name[0])}'}))"></div>`;

const links = [['index.html','Home','home'],['work.html','Work','work'],['services.html','Services','services'],['about.html','About','about'],['contact.html','Contact','contact']];
document.body.insertAdjacentHTML('afterbegin', `<header class="top"><div class="in">
  <a href="index.html" aria-label="HOP Marketing Agency home"><img src="assets/hop-logo-white.png" alt="HOP Marketing Agency"></a>
  <button class="menu" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav id="nav">${links.map(([h,t,p]) => `<a href="${h}"${p === page ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
  <a class="btn" href="contact.html">Start a project</a></div></header>`);

document.body.insertAdjacentHTML('beforeend', `<footer class="foot band"><div class="in">
  <div class="cols">
    <div><img src="assets/hop-logo-white.png" alt="HOP Marketing Agency"><p>Marketing and PR for brands that want to be talked about. Based in Karachi.</p></div>
    <div><h4>Pages</h4>${links.map(([h,t]) => `<a href="${h}">${t}</a>`).join('')}</div>
    <div><h4>Work</h4>${window.CASES.slice(0,5).map(c => `<a href="case.html?c=${c.slug}">${esc(c.name)}</a>`).join('')}</div>
    <div><h4>Contact</h4><a href="${window.waLink()}" target="_blank" rel="noopener">WhatsApp</a><a href="${window.INSTAGRAM}" target="_blank" rel="noopener">Instagram</a></div>
  </div>
  <div class="base"><span>© ${new Date().getFullYear()} HOP Marketing & PR Agency</span><span>Karachi, Pakistan</span></div></div></footer>
  <a class="wa" href="${window.waLink()}" target="_blank" rel="noopener" aria-label="Chat with HOP on WhatsApp"><svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .3-3.4-.7-2.9-1.2-4.7-4.1-4.8-4.3-.1-.2-1.2-1.6-1.2-3s.7-2.2 1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.2.2-.3.4-.1.7.2.3.8 1.4 1.8 2.2 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.3.7-.2l2 1c.3.1.5.2.6.3.1.2.1.8-.1 1.4z"/></svg></a>`);

const btn = document.querySelector('.menu'), nav = document.getElementById('nav');
btn.addEventListener('click', () => btn.setAttribute('aria-expanded', nav.classList.toggle('open')));

window.workCards = list => list.map(c => `<a class="work reveal" href="case.html?c=${c.slug}">
  <div class="top">${window.logoHTML(c)}<span class="more arrow">View case </span></div>
  <h3>${esc(c.name)}</h3><p class="tag">${esc(c.tag)} · ${esc(c.when)}</p>
  <div class="num">${esc(c.hero[0])}</div><p class="nl">${esc(c.hero[1])}</p>
  <div class="bottom"></div></a>`).join('');

window.marquee = el => { const s = window.CASES.map(c => `<span>${esc(c.name)}</span>`).join(''); el.innerHTML = `<div class="track">${s}${s}</div>`; };

addEventListener('load', () => {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), {threshold: .12});
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
});
}
