{
/* Your links. They show up in Contact. Format: ['text','https://...'] */
const CONTACT = [['aidyalley@gmail.com', 'mailto:aidyalley@gmail.com'], ['LinkedIn', 'https://www.linkedin.com/in/alley-aidy-a3638a332'], ['Behance', 'https://www.behance.net/alleyaidy']];
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, wait = ms => new Promise(r => setTimeout(r, calm ? 0 : ms));
$('#links').innerHTML = CONTACT.map(([n, u], i) => `<a href="${u}"${u.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${n}</a>`).join('');

/* ---------- pages ---------- */
const PAGES = ['home', 'aywana', 'linked', 'pill', 'roadster', 'aru', 'noos', 'rhino', 'about', 'contact'], page = k => $('#p-' + k), scrollTop0 = y => { window.lenis ? window.lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y); };
let at = null, busy = false; const parse = () => { const h = location.hash.slice(1); return PAGES.includes(h) ? h : 'home'; };
/* the title picture gets exactly the box that the flying sticker lands in */
const titles = () => { if (!window.__title) return; $$('.ttk').forEach(i => { const t = __title(i.dataset.k); i.style.setProperty('--tw', t.w + 'px'); i.parentNode.style.setProperty('--th', t.h0 + 'px'); i.parentNode.style.setProperty('--ct', t.y - t.h0 / 2 + 'px'); }); }; addEventListener('resize', titles);
function show(k, focus) {
  titles(); PAGES.forEach(p => page(p).hidden = p !== k); at = k; root.classList.toggle('athome', k === 'home'); root.classList.toggle('oncontact', k === 'contact');
  $$('video').forEach(v => { if (!page(k).contains(v)) v.pause(); });
  document.title = (k === 'home' ? '' : page(k).querySelector('.nm').textContent + ', ') + 'Alley Aidy portfolio'; root.style.setProperty('--bg', '#000'); page(k).querySelectorAll('.used').forEach(e => e.classList.remove('used'));
  scrollTop0(0); window.lenis && window.lenis.resize(); window.ScrollTrigger && ScrollTrigger.refresh(); if (k === 'home' && window.__mat) __mat(); head();
  if (focus) $('#main').focus({ preventScroll: true });
}
const fade = $('#fade');
async function go(k, from) {
  if (busy) return; if (k === at) { window.lenis ? window.lenis.scrollTo(0, { duration: 1.1 }) : scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); return; }
  busy = true; const P = page(k), im = P.querySelector('.ttk');
  try {
    const dec = im ? Promise.race([im.decode().catch(() => 0), wait(500)]) : 0;
    if (from && from.dataset.k && at === 'home' && window.__leave && await __leave(k)) { await dec; P.classList.add('pre1'); show(k, true); await wait(30); P.classList.remove('pre1'); return; }
    await dec; const src = from && from.dataset.k && !calm && window.__title && from.querySelector('img');
    if (src) { /* the sticker you pressed travels to the top while the page behind it goes dark */ const a = src.getBoundingClientRect(), s = Math.min(a.width / SZ(src)[0], a.height / SZ(src)[1]), w = SZ(src)[0] * s, h = SZ(src)[1] * s, t = __title(k), f = src.cloneNode(); f.className = 'fly'; f.style.cssText = `width:${t.w}px;height:${t.h}px`; f.removeAttribute('loading'); document.body.append(f); f.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 80 }); window.__nxt && __nxt(); setTimeout(() => from.style.visibility = 'hidden', 80); fade.classList.add('on');
      await f.animate([{ transform: `translate(${a.left + (a.width - w) / 2}px,${a.top + (a.height - h) / 2}px) scale(${w / t.w})` }, { transform: `translate(${t.x - t.w / 2}px,${t.y - t.h / 2}px) scale(1)` }], { duration: 430, easing: 'cubic-bezier(.65,0,.2,1)', fill: 'forwards' }).finished; P.classList.add('pre1'); show(k, true); from.style.visibility = ''; fade.style.transition = 'none'; fade.classList.remove('on'); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); fade.style.transition = ''; f.remove(); P.classList.remove('pre1'); return; }
    fade.classList.add('on'); await wait(230); show(k, true); await wait(50); fade.classList.remove('on');
  } finally { busy = false; const p = parse(); if (p !== at) go(p); }
}
const SZ = i => [i.naturalWidth || 1, i.naturalHeight || 1];
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a || e.metaKey || e.ctrlKey) return; const h = a.getAttribute('href').slice(1); if (h === 'main') return; e.preventDefault(); if (busy) return; if (location.hash.slice(1) !== (h === 'home' ? '' : h)) { mine = true; location.hash = h === 'home' ? '' : h; setTimeout(() => mine = false, 60); } go(h, a.closest('.nx,#mat') ? a : null); });
let mine = false; addEventListener('hashchange', () => { if (mine) return; const k = parse(); if (k !== at) go(k); });
/* the name at the top makes room once you scroll into a page */
const head = () => root.classList.toggle('lgt', at !== 'home' && scrollY > innerHeight * .5); addEventListener('scroll', head, { passive: true });
try { history.scrollRestoration = 'manual'; } catch (e) {}

/* ---------- films play while they are on screen ---------- */
$$('.film video, .clip video').forEach(v => { const b = v.nextElementSibling; let off = calm, vis = false; const say = () => { b.textContent = off ? 'Play' : 'Pause'; b.setAttribute('aria-label', off ? 'Play the video' : 'Pause the video'); }; say(); const run = () => v.play().catch(e => { if (e.name !== 'AbortError') { off = true; say(); } else setTimeout(() => { if (vis && !off && v.paused) run(); }, 400); });
  b.onclick = () => { off = !off; say(); off ? v.pause() : run(); }; new IntersectionObserver(e => { vis = e[e.length - 1].isIntersecting; vis && !off ? run() : v.pause(); }, { threshold: .15 }).observe(v); });

/* ---------- the sketchbooks: closed cover first, click or drag to turn, back cover last ---------- */
{
  const im = (k, a) => `<img src="img/${k}.webp" alt="${a}" loading="lazy" draggable="false">`, st = l => l.map(([k, x, y, w, r]) => `<img class="bst" src="img/${k}.webp" alt="" draggable="false" style="left:${x}%;top:${y}%;width:${w}%;rotate:${r}deg">`).join('');
  const BOOKS = {
    aywana: { front: [['k-aywana', 11, 4, 80, -4], ['s-smack', 50, 36, 43, 7], ['s-btn', 12, 37, 30, -7], ['s-racket', 13, 65, 22, -12], ['s-aywa', 37, 67, 41, 4], ['s-60', 73, 72, 21, 9]], back: [['k-contact', 9, 8, 60, -5], ['s-60', 58, 41, 27, 10], ['s-smack', 11, 58, 42, -8]],
      pages: [im('k0', 'First shapes, all drawn around one round button'), im('k1', 'Notes and shapes, some with a QR code'), im('k2', 'Cameras, play signs and an avocado'), im('k4', 'Shaded oval button with a play sign'), im('k3', 'A hexagonal button'), im('k7', 'A round button that turns 45 degrees'), im('k5', 'A mushroom stem, a ball in a rounded square, and column mounts'), im('k6', 'Sections through the ball, support and base')],
      say: ['', 'First shapes, all around a round button.', 'Cameras, play signs, QR codes and an avocado.', 'A round one with a play sign, and the hexagon from the mock-up.', 'One that turns 45 degrees, then the ball, which is the one we kept.', 'How the ball pushes the switch.', ''] },
    linked: { front: [['k-linked', 10, 5, 81, -3], ['s-gear', 57, 32, 33, 8], ['s-click', 13, 33, 38, -6], ['s-tools', 25, 60, 58, 3], ['s-225', 9, 80, 29, -8], ['s-shh', 70, 80, 23, 8]], back: [['k-rhino', 10, 10, 70, 4], ['s-shh', 13, 36, 36, -8], ['s-gear', 50, 58, 32, 12]],
      pages: [im('sl4', 'Stretchy toy men that hold hands, next to loose sketches of how they grip'), im('sl3', 'A toothed wheel, two toothed discs pressed together, and a pair of triangles'), im('sl7', 'Pen sketch of a toothed wheel and the toothed ring that grips it'), im('sl1', 'Two triangles with their catches marked on every side'), im('sl5', 'Six triangles meeting at one point') + im('sl6', 'Two groups of triangles, one flat and one folding'), im('sl2', 'A whole wall of triangles, with three metal joints')],
      say: ['', 'Toys that hold hands, and ways to grip a panel.', 'Teeth that grip each other.', 'Where the joints go, and how the triangles meet.', 'A whole wall of them.', ''] } };
  const one = matchMedia('(max-width:800px)');
  $$('.book').forEach(el => { const B = BOOKS[el.dataset.b], sec = el.parentElement, box = el.querySelector('.leaves'), [back, say, fwd] = sec.querySelector('.bk').children, P = B.pages, N = P.length / 2 + 2, F = [`<div class="bcv">${st(B.front)}</div>`, '<div class="bin"></div>', ...P.map(x => `<div class="bpg">${x}</div>`), '<div class="bin"></div>', `<div class="bcv bbk">${st(B.back)}</div>`];
    for (let i = 0; i < N; i++) { const l = document.createElement('div'); l.className = 'leaf' + (i === 0 || i === N - 1 ? ' hard' : ''); l.innerHTML = F[2 * i] + F[2 * i + 1]; l.children[1].classList.add('bkp'); box.append(l); }
    const L = [...box.children], cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)); let at = 0, pos = 0, raf = 0, lift = 0;
    /* on a wide screen one step is one leaf. On a phone one step is one page, so half the steps only slide across */
    const max = () => one.matches ? 2 * N - 1 : N, draw = v => { pos = v; const m = one.matches, T = L.map((_, i) => cl(m ? v - 2 * i : v - i)); T[0] = Math.max(T[0], lift); const h = v % 2; box.style.setProperty('--a', T[0]); box.style.setProperty('--b', T[N - 1]); box.style.transform = m ? `translateX(${-50 * (h <= 1 ? 1 - h : h - 1)}%)` : `translateX(${-25 * (1 - T[0]) + 25 * T[N - 1]}%)`;
      L.forEach((l, i) => { const t = T[i], s = Math.sin(t * Math.PI); l.style.transform = `translateZ(${((1 - t) * (N - i) + t * (i + 1)) * 1.1 + s * 3}px) rotateY(${-180 * t}deg) skewY(${-s * (l.classList.contains('hard') ? 0 : 1.6)}deg)`; l.style.setProperty('--s', s.toFixed(3)); }); };
    const tell = () => { const n = one.matches ? Math.ceil(at / 2) : at; L.forEach((l, i) => { l.children[0].setAttribute('aria-hidden', i !== n); l.children[1].setAttribute('aria-hidden', i !== n - 1); }); say.textContent = B.say[n] || ''; back.disabled = at === 0; fwd.textContent = at === 0 ? 'Open it' : at === max() ? 'Start again' : 'Turn page'; };
    const to = (v, ms) => { at = cl(v, 0, max()); tell(); cancelAnimationFrame(raf); const a = pos, d = at - a; lift = 0; if (calm || !d) return draw(at); const D = ms || 720 + 160 * Math.min(4, Math.abs(d) - 1), t0 = performance.now(), f = t => { const k = cl((t - t0) / D), e = k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2; draw(a + d * (ms ? 1 - (1 - k) ** 3 : e)); if (k < 1) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); };
    const step = d => { sec.classList.add('used'); to(at === max() && d > 0 ? 0 : at + d); }; back.onclick = () => step(-1); fwd.onclick = () => step(1);
    let g = null; el.addEventListener('pointerdown', e => { if (e.button) return; const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width; let d = one.matches ? (x < .3 ? -1 : 1) : x < .5 ? -1 : 1; if (at === 0) d = 1; if (at === max()) d = -1; g = { x: e.clientX, y: e.clientY, d, w: r.width, m: false, t: e.timeStamp, from: at }; });
    el.addEventListener('pointermove', e => { if (!g) return; const dx = e.clientX - g.x; if (!g.m) { if (Math.abs(dx) < 7) return; if (Math.abs(e.clientY - g.y) > Math.abs(dx) * 1.3) { g = null; return; } g.m = true; g.d = dx < 0 ? 1 : -1; el.setPointerCapture(e.pointerId); el.classList.add('drag'); cancelAnimationFrame(raf); lift = 0; draw(g.from); } const k = cl(-g.d * dx / (g.w * (one.matches ? .8 : .72))); g.k = k; draw(cl(g.from + g.d * k, 0, max())); });
    const up = e => { if (!g) return; const q = g; g = null; el.classList.remove('drag'); if (!q.m) { if (e.type === 'pointerup') step(q.d); return; } sec.classList.add('used'); const quick = e.timeStamp - q.t < 260 && q.k > .08; to(q.from + (q.k > .34 || quick ? q.d : 0), 420); }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    /* the cover lifts a little when you point at it, and once by itself, so you can see it opens */
    let lt = 0, lr = 0; const lifts = v => { lt = v; cancelAnimationFrame(lr); const f = () => { if (at || g || pos) { return; } lift += (lt - lift) * .12; if (Math.abs(lt - lift) < .0006) lift = lt; draw(0); if (lift !== lt) lr = requestAnimationFrame(f); }; f(); }; if (!calm) { el.addEventListener('pointerenter', e => e.pointerType === 'mouse' && lifts(.09)); el.addEventListener('pointerleave', () => lifts(0)); new IntersectionObserver((x, o) => { if (x[0].isIntersecting) { o.disconnect(); setTimeout(() => lifts(.13), 350); setTimeout(() => lifts(0), 1050); } }, { threshold: .6 }).observe(el); }
    sec.addEventListener('keydown', e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft' && at) step(-1); }); one.addEventListener('change', () => { at = pos = 0; draw(0); tell(); }); draw(0); tell(); });
}
/* ---------- sketch over model ---------- */
{ const w = $('#wipe'), r = $('#wr'), set = () => w.style.setProperty('--w', r.value + '%'); r.oninput = set; set(); }
/* ---------- drag the assembly guide ---------- */
$$('.rail').forEach(r => { let x = null, m = 0; r.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') { x = e.clientX; m = r.scrollLeft; r.setPointerCapture(e.pointerId); r.style.scrollSnapType = 'none'; } }); r.addEventListener('pointermove', e => { if (x !== null) r.scrollLeft = m - (e.clientX - x); }); const up = () => { if (x !== null) { x = null; r.style.scrollSnapType = ''; } }; r.addEventListener('pointerup', up); r.addEventListener('pointercancel', up); });
window.__start = () => { show(parse()); };
}
