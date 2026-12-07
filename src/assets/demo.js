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
