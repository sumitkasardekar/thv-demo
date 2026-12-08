{
  const root = document.documentElement;
  // design style switcher (kept for this viewer only)
  const btns = [...document.querySelectorAll('[data-style]')].filter(b => b.tagName === 'BUTTON');
  const mark = () => btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.style === root.dataset.style)));
  btns.forEach(b => b.addEventListener('click', () => {
    root.dataset.style = b.dataset.style;
    try { localStorage.setItem('thvStyle', b.dataset.style); } catch (e) {}
    mark();
  }));
  mark();

  // mobile menu
  const burger = document.querySelector('[data-burger]'), nav = document.querySelector('[data-nav]');
  if (burger) burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });


  // preview bundle: all pages live in one file, switched by #name
  const pages = [...document.querySelectorAll('[data-page]')];
  if (pages.length) {
    const show = () => {
      let h = location.hash.slice(1);
      if (!pages.some(p => p.dataset.page === h)) h = 'home';
      pages.forEach(p => { p.hidden = p.dataset.page !== h; });
      document.querySelectorAll('.nav a, .foot a').forEach(a => a.getAttribute('href') === '#' + h ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
      document.title = pages.find(p => p.dataset.page === h).dataset.title;
      window.scrollTo(0, 0);
      if (nav) nav.classList.remove('open');
    };
    addEventListener('hashchange', show); show();
    document.querySelectorAll('[data-lvl]').forEach(a => a.addEventListener('click', () => { a.href = a.getAttribute('href').split('#')[0] + location.hash; }));
  }
  // reveal on scroll
  const items = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    items.forEach(el => io.observe(el));
  } else items.forEach(el => el.classList.add('in'));

  // count-up numbers in the hero (mid and enterprise)
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.body.classList.contains('lv-basic') && !reduce) {
    document.querySelectorAll('.hero .num[data-n]').forEach(el => {
      const raw = el.dataset.n, m = raw.match(/^([\d,]+)(.*)$/);
      if (!m) return;
      const end = parseInt(m[1].replace(/,/g, ''), 10), tail = m[2], t0 = performance.now(), dur = 1200;
      const tick = t => { const k = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
        el.textContent = v.toLocaleString('en-IN') + tail; if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
  }

  // carousel buttons and arrow keys
  document.querySelectorAll('[data-car]').forEach(car => {
    const box = car.parentElement, step = dir => car.scrollBy({ left: dir * car.clientWidth * .8, behavior: reduce ? 'auto' : 'smooth' });
    box.querySelector('[data-prev]')?.addEventListener('click', () => step(-1));
    box.querySelector('[data-next]')?.addEventListener('click', () => step(1));
    car.tabIndex = 0;
    car.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });
  });

  // sample forms: nothing is sent
  document.querySelectorAll('[data-form]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const msg = f.querySelector('.fmsg');
    if (msg) msg.hidden = false;
  }));
}
// ---------- industry signature tools ----------
{
  const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
  const fmt = (v, f, u) => { if (typeof v === 'number' && !isFinite(v)) v = 0; const s = f === 'inr' ? inr(v) : f === 'num' ? Math.round(v).toLocaleString('en-IN') : f === 'dec' ? (Math.round(v * 10) / 10).toLocaleString('en-IN') : String(v); return u ? s + ' ' + u : s; };
  document.querySelectorAll('[data-calc]').forEach(w => {
    const outs = JSON.parse(w.dataset.calc), ins = [...w.querySelectorAll('[data-in]')];
    const ids = [...new Set(ins.map(i => i.dataset.in))];
    const fns = outs.map(o => { try { return new Function(...ids, 'o', '"use strict";return (' + o.e + ')'); } catch (e) { return () => ''; } });
    const run = () => {
      const v = {};
      ids.forEach(id => { const el = ins.filter(i => i.dataset.in === id); const x = el[0].type === 'radio' ? (el.find(r => r.checked) || el[0]).value : el[0].value; v[id] = x !== '' && !isNaN(x) ? +x : x; });
      ins.filter(i => i.type === 'range').forEach(i => { const s = w.querySelector('[data-show="' + i.dataset.in + '"]'); if (s) s.textContent = (i.dataset.pre || '') + (+i.value).toLocaleString('en-IN') + (i.dataset.unit ? ' ' + i.dataset.unit : ''); });
      const res = []; outs.forEach((o, k) => { let r; try { r = fns[k](...ids.map(id => v[id]), res); } catch (e) { r = ''; } res[k] = r; w.querySelector('[data-out="' + k + '"]').textContent = fmt(r, o.f, o.u); });
    };
    ins.forEach(i => i.addEventListener('input', run)); run();
  });
  const filt = (w, sel) => w.querySelectorAll('.tabs [data-filter]').forEach(b => b.addEventListener('click', () => {
    w.querySelectorAll('.tabs [data-filter]').forEach(x => x.setAttribute('aria-selected', String(x === b)));
    w.querySelectorAll(sel).forEach(c => { c.hidden = b.dataset.filter !== '-1' && c.dataset.cat !== b.dataset.filter; });
  }));
  document.querySelectorAll('[data-menu]').forEach(w => {
    filt(w, '.mcard');
    const bar = w.querySelector('.mbar'), cnt = w.querySelector('[data-count]');
    w.querySelectorAll('.madd').forEach(b => b.addEventListener('click', () => {
      const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(on));
      b.innerHTML = on ? '<i class="bi bi-check-lg"></i>' : '<i class="bi bi-plus-lg"></i>'; b.closest('.mcard').classList.toggle('picked', on);
      const n = w.querySelectorAll('.madd[aria-pressed=true]').length; cnt.textContent = n; bar.hidden = !n;
    }));
  });
  document.querySelectorAll('[data-gal]').forEach(w => filt(w, '.gtile'));
  document.querySelectorAll('[data-tabsw]').forEach(w => w.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => {
    w.querySelectorAll('[data-tab]').forEach(x => x.setAttribute('aria-selected', String(x === b)));
    w.querySelectorAll('[data-panel]').forEach(p => { p.hidden = p.dataset.panel !== b.dataset.tab; });
  })));
  document.querySelectorAll('[data-quiz]').forEach(w => {
    const steps = [...w.querySelectorAll('[data-step]')], bar = w.querySelector('.qprog i'); let votes = [], at = 0;
    const go = i => { at = i; steps.forEach((s, k) => { s.hidden = k !== i; }); w.querySelectorAll('[data-res]').forEach(r => { r.hidden = true; }); bar.style.width = (i / steps.length * 100) + '%'; };
    steps.forEach(s => s.querySelectorAll('[data-r]').forEach(b => b.addEventListener('click', () => {
      votes.push(+b.dataset.r);
      if (at + 1 < steps.length) return go(at + 1);
      const tally = {}; votes.forEach(v => { tally[v] = (tally[v] || 0) + 1; });
      const best = Object.keys(tally).sort((a, b2) => tally[b2] - tally[a] || votes.lastIndexOf(+b2) - votes.lastIndexOf(+a))[0];
      steps.forEach(x => { x.hidden = true; }); bar.style.width = '100%';
      const r = w.querySelector('[data-res="' + best + '"]'); if (r) r.hidden = false;
    })));
    w.querySelectorAll('[data-again]').forEach(b => b.addEventListener('click', () => { votes = []; go(0); }));
  });
  document.querySelectorAll('[data-track]').forEach(w => w.querySelector('form').addEventListener('submit', e => {
    e.preventDefault(); const t = w.querySelector('.tline'); t.hidden = false; t.classList.remove('go'); void t.offsetWidth; t.classList.add('go');
  }));
}
// Collapse the menu into the burger when its links would not fit.
(function(){const b=document.body,n=document.querySelector('.top .nav');if(!n)return;
function fit(){b.classList.remove('navfit');if(getComputedStyle(n).display==='none')return;const hd=n.parentNode;if(n.scrollWidth>n.clientWidth+1||hd.scrollWidth>hd.clientWidth+1)b.classList.add('navfit')}
fit();addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit);})();
