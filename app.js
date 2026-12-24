(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const motion = root.classList.contains('js') && window.gsap && window.ScrollTrigger && window.SplitText;
if (!motion) root.classList.remove('js');

/* ---------- platform parts ---------- */
const parts = [
  ['Personalities', '', 'Three ways to bargain', 'Every agent has a configurable personality: aggressive, collaborative or risk-averse. It shapes how the agent opens, counters and gives ground.', 'LLM APIs, Prompt engineering'],
  ['LLM engine', 'My part', 'Answers the system can trust', 'The orchestrator runs each turn. My LLM engine replies in structured outputs, and a rule-based fallback takes over when it needs to.', 'Structured outputs, Python, Fallback rules'],
  ['Live arena', '', 'Watch it, or join in', 'AI against AI as a simulation, or a person against AI as practice, with voice input and a live AI coach.', 'React, Voice input'],
  ['Deadlocks', 'My part', 'Getting agents unstuck', 'It spots repeated positions, stalls, repeated rejections and the round limit, then a four-step ladder resolves them. In a 30-run benchmark, all 19 deadlocks ended in agreement.', 'Benchmark, pytest'],
  ['Dossier', '', 'A report after every deal', 'Each negotiation ends with a resolution quality score, a sentiment timeline and personalised coaching.', 'Scoring, Coaching'],
  ['Dashboard', 'My part', 'Progress across sessions', 'A performance dashboard with KPIs, charts and filters. Sign-in and history are saved in SQLite.', 'React, SQLite']
];
const tabs = $('.tabs'), panel = $('#panel'), pill = $('.pill');
tabs.insertAdjacentHTML('beforeend', parts.map((p, i) => `<button type="button" role="tab" id="tab${i}" aria-controls="panel">${p[0]}</button>`).join(''));
const btns = $$('button', tabs);
let current = -1;
const place = () => { const b = btns[current]; pill.style.cssText = `--x:${b.offsetLeft}px;--y:${b.offsetTop}px;--w:${b.offsetWidth}px;--hh:${b.offsetHeight}px`; };
const fill = p => panel.innerHTML = `${p[1] ? `<p class="mine">${p[1]}</p>` : ''}<h4>${p[2]}</h4><p>${p[3]}</p><p class="with">${p[4]}</p>`;
function open(i) {
  if (i === current) return;
  const first = current < 0, dir = i > current ? 1 : -1;
  current = i;
  btns.forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; });
  panel.setAttribute('aria-labelledby', 'tab' + i);
  place(); fill(parts[i]);
  if (motion && !first) gsap.fromTo(panel.children, { y: 26 * dir, opacity: 0 }, { y: 0, opacity: 1, duration: .5, stagger: .05, ease: 'power3.out', overwrite: true });
}
btns.forEach((b, i) => {
  b.onclick = () => open(i);
  b.onkeydown = e => {
    const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    e.preventDefault(); const n = (i + d + parts.length) % parts.length; open(n); btns[n].focus();
  };
});
open(1);
new ResizeObserver(place).observe(tabs);

/* ---------- copy email ---------- */
$('#copy').onclick = async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText('sathishthirumani123@gmail.com'); b.textContent = 'Email copied'; }
  catch { getSelection().selectAllChildren($('#mail')); b.textContent = 'Email selected'; }
  setTimeout(() => b.textContent = 'Copy email', 2000);
};

/* ---------- nav ---------- */
const nav = $('#nav'), menu = $('.menu');
const toggle = v => { nav.classList.toggle('open', v); menu.setAttribute('aria-expanded', v); menu.textContent = v ? 'Close' : 'Menu'; };
menu.onclick = () => toggle(!nav.classList.contains('open'));
$$('a', nav).forEach(a => a.addEventListener('click', () => toggle(false)));
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { toggle(false); menu.focus(); } });
let lastY = scrollY;
const onScroll = () => {
  const y = scrollY;
  nav.classList.toggle('solid', y > innerHeight - 72);
  if (Math.abs(y - lastY) > 6) { nav.classList.toggle('away', y > lastY && y > innerHeight * .6); lastY = y; }
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const links = $$('.nav nav a');
const spy = new IntersectionObserver(es => es.forEach(e => { const a = links.find(l => l.hash === '#' + e.target.id); a && a.classList.toggle('on', e.isIntersecting); }), { rootMargin: '-45% 0px -54%' });
['about', 'projects', 'experience', 'skills'].forEach(id => spy.observe(document.getElementById(id)));

if (!motion) return;

/* ---------- motion ---------- */
gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.defaults({ ease: 'expo.out' });
ScrollTrigger.config({ ignoreMobileResize: true });
if (window.Lenis) {
  const lenis = new Lenis({ lerp: .085, anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* opening: points gather into the portrait while the name comes up */
function hero() {
  root.classList.add('go-hero');
  const split = new SplitText('.ln>span', { type: 'chars' });
  gsap.timeline({ onComplete: () => split.revert() })
    .from(split.chars, { yPercent: 118, duration: 1.7, stagger: .035 }, .7)
    .from('.intro>*', { y: 30, opacity: 0, duration: 1.4, stagger: .12 }, 1.5)
    .from('.nav>*', { opacity: 0, duration: 1.2, ease: 'power2.out' }, 1.5);
}

const wipe = (sel, start = 'top 84%') => $$(sel).forEach(h => SplitText.create(h, { type: 'lines', mask: 'lines', linesClass: 'l', autoSplit: true, onSplit: s => gsap.from(s.lines, { yPercent: 130, duration: 1.5, stagger: .12, scrollTrigger: { trigger: h, start, once: true } }) }));

function type() {
  wipe('.h,.end h2');
  SplitText.create('.say', { type: 'words', onSplit: s => gsap.fromTo(s.words, { opacity: .13 }, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: '.say', start: 'top 74%', end: 'bottom 46%', scrub: .5 } }) });
}

/* hero leaves: the name slides apart as the portrait breaks up */
gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 25%', scrub: .5 } })
  .to('.ln:first-child', { xPercent: -28, opacity: 0 }, 0).to('.ln:last-child', { xPercent: 28, opacity: 0 }, 0).to('.intro', { y: -70, opacity: 0, duration: .3 }, 0);

/* the dive: captions change as the points become screen, API, database */
{
  const st = $$('.steps li');
  gsap.set(st, { opacity: 0, y: 50 });
  const tl = gsap.timeline({ defaults: { ease: 'power2.out' }, scrollTrigger: { trigger: '.dive', start: 'top 45%', end: 'bottom bottom', scrub: .5 } });
  st.forEach((li, i) => { tl.to(li, { opacity: 1, y: 0, duration: .3 }, i + .12); if (i < 3) tl.to(li, { opacity: 0, y: -50, duration: .26, ease: 'power2.in' }, i + .82); });
  tl.to({}, { duration: .2 }, 3.9);
}

/* project captions: in from depth, hold, away */
$$('.scene').forEach(sc => {
  const kids = [...$('.copy', sc).children];
  gsap.timeline({ scrollTrigger: { trigger: sc, start: 'top 45%', end: 'bottom 60%', scrub: .5 } })
    .fromTo(kids, { opacity: 0, y: 70 }, { opacity: 1, y: 0, duration: .24, stagger: .025, ease: 'power2.out' }, 0)
    .to(kids, { opacity: 0, y: -60, duration: .16, stagger: .012, ease: 'power2.in' }, .8);
});

gsap.from('.nums dd', { yPercent: 70, opacity: 0, duration: 1.4, stagger: .1, scrollTrigger: { trigger: '.nums', start: 'top 86%', once: true } });
gsap.from('.parts', { y: 110, rotationX: 16, opacity: 0, transformPerspective: 1300, transformOrigin: '50% 0', duration: 1.6, scrollTrigger: { trigger: '.parts', start: 'top 90%', once: true } });

/* a light runs along each row as it arrives */
$$('.jobs>li').forEach(li => {
  gsap.fromTo(li, { '--p': 0 }, { '--p': 1, ease: 'none', scrollTrigger: { trigger: li, start: 'top 88%', end: 'top 42%', scrub: .5 } });
  gsap.from(li.children, { y: 60, opacity: 0, duration: 1.3, stagger: .1, scrollTrigger: { trigger: li, start: 'top 82%', once: true } });
});
gsap.from('.edu>div', { y: 40, opacity: 0, duration: 1.2, stagger: .1, scrollTrigger: { trigger: '.edu', start: 'top 88%', once: true } });

/* tool names cross like end credits */
$$('.reel p').forEach((p, i) => gsap.fromTo(p, { xPercent: i ? -38 : 0 }, { xPercent: i ? 0 : -38, ease: 'none', scrollTrigger: { trigger: '.reel', start: 'top bottom', end: 'bottom top', scrub: .6 } }));
gsap.from('.areas li', { y: 50, opacity: 0, duration: 1.2, stagger: .07, scrollTrigger: { trigger: '.areas', start: 'top 84%', once: true } });

window.motionReady = true;
Promise.race([document.fonts.load('600 20px Archivo'), new Promise(r => setTimeout(r, 1200))]).then(async () => { hero(); type(); ScrollTrigger.refresh(); if (window.startScene) await startScene(); });
})();
