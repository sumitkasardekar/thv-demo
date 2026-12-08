// 24x7 chat assistant demo for enterprise samples. Answers only from this sample's FAQs and services; nothing is sent anywhere.
(() => {
  const src = document.getElementById('chatdata');
  if (!src) return;
  let C;
  try { C = JSON.parse(src.textContent); } catch (e) { return; }
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // preview bundle (all pages in one file): point the dashboard link at the live site
  if (document.querySelector('[data-page]')) document.querySelectorAll('[data-dash]').forEach(a => { a.href = C.site + '/dashboard.html?i=' + C.slug; a.target = '_blank'; a.rel = 'noopener'; });

  // ---------- knowledge: FAQs first, then services ----------
  const STOP = new Set('a an the i me my we our you your is are am do does did can could will would should to of in on at for from by with and or but if it its this that these those be been was were have has had what which who whom how when where why there here any some about please tell know want need get give much many more most there yes no not ok okay hi hello hey also just like than then so too very'.split(' '));
  const stem = w => w.length < 4 ? w : w.replace(/ies$/, 'y').replace(/s$/, '').replace(/(ing|ed)$/, '').replace(/e$/, '').replace(/(.)\1$/, '$1');
  const toks = s => String(s).toLowerCase().replace(/[^a-z0-9ऀ-૿ ]+/g, ' ').split(/\s+/).filter(w => w.length > 1 && !STOP.has(w)).map(stem);
  const SYN = { price: ['cost', 'rate', 'charge', 'fee', 'rs', 'rupee', 'expensive', 'cheap'], time: ['timing', 'hour', 'open', 'close', 'when', 'today', 'sunday'], deliver: ['delivery', 'ship', 'home'], book: ['appointment', 'slot', 'reserve', 'booking'], where: ['location', 'address', 'branch', 'near', 'map'] };
  const expand = list => { const out = new Set(list); list.forEach(w => Object.entries(SYN).forEach(([k, vs]) => { const all = [k, ...vs].map(stem); if (all.includes(w)) all.forEach(x => out.add(x)); })); return [...out]; };
  const KB = [
    ...C.faqs.map(([q, a]) => ({ q, a, qt: new Set(expand(toks(q))), at: new Set(toks(a)) })),
    ...C.services.map(([n, d]) => ({ q: n, a: n + ': ' + d, qt: new Set(expand(toks(n))), at: new Set(toks(d)), svc: 1 }))
  ];
  const best = text => {
    const t = expand(toks(text));
    if (!t.length) return null;
    let top = null, score = 0;
    KB.forEach(k => {
      let s = 0;
      t.forEach(w => { if (k.qt.has(w)) s += 2; else if (k.at.has(w)) s += 1; });
      s = s / Math.sqrt(k.qt.size + 1);
      if (s > score) { score = s; top = k; }
    });
    return score >= 0.7 ? top : null;
  };

  // ---------- UI ----------
  const bub = document.createElement('button');
  bub.type = 'button'; bub.className = 'chatbub';
  bub.setAttribute('aria-label', 'Chat with the ' + C.short + ' assistant');
  bub.setAttribute('aria-expanded', 'false'); bub.setAttribute('aria-controls', 'chatpanel');
  bub.innerHTML = '<i class="bi bi-chat-dots-fill" aria-hidden="true"></i><span class="cdot" aria-hidden="true"></span><span class="ctip" aria-hidden="true">Questions? Ask us 24x7</span>';
  const panel = document.createElement('section');
  panel.className = 'chatpanel'; panel.id = 'chatpanel'; panel.hidden = true;
  panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', C.short + ' chat assistant');
  panel.innerHTML = `<div class="chead"><span class="cav"><i class="bi ${esc(C.icon)}" aria-hidden="true"></i></span><div><b>${esc(C.brand)}</b><small>Assistant, here 24x7</small></div><button type="button" class="cclose" aria-label="Close chat"><i class="bi bi-x-lg" aria-hidden="true"></i></button></div>
<div class="clog" role="log" aria-live="polite" aria-label="Conversation"></div>
<form class="cform"><label class="csr" for="chatq">Type your question</label><input id="chatq" type="text" autocomplete="off" placeholder="Type your question" maxlength="200"><button class="csend" type="submit" aria-label="Send"><i class="bi bi-send-fill" aria-hidden="true"></i></button></form>
<p class="cnote2"><i class="bi bi-info-circle" aria-hidden="true"></i><span>Demo assistant, answers from this sample's FAQs. Nothing you type is sent or stored.</span></p>`;
  document.body.append(bub, panel);
  const log = panel.querySelector('.clog'), form = panel.querySelector('.cform'), input = panel.querySelector('#chatq');

  const scroll = () => { log.scrollTop = log.scrollHeight; };
  const add = (html, who = 'bot') => { const p = document.createElement('div'); p.className = 'cmsg ' + who; p.innerHTML = html; log.append(p); scroll(); return p; };
  const chips = (items) => {
    const box = document.createElement('div'); box.className = 'cchips';
    items.forEach(it => {
      const b = document.createElement(it.href ? 'a' : 'button');
      b.className = 'cchip' + (it.cls ? ' ' + it.cls : '');
      if (it.href) { b.href = it.href; b.target = '_blank'; b.rel = 'noopener'; } else b.type = 'button';
      b.innerHTML = (it.icon ? `<i class="bi ${it.icon}" aria-hidden="true"></i>` : '') + esc(it.t);
      if (it.go) b.addEventListener('click', it.go);
      box.append(b);
    });
    log.append(box); scroll(); return box;
  };
  let busy = false;
  const reply = (fn) => {
    busy = true;
    const t = document.createElement('div'); t.className = 'cmsg bot ctyping'; t.setAttribute('aria-label', 'Assistant is typing'); t.innerHTML = '<i></i><i></i><i></i>';
    log.append(t); scroll();
    setTimeout(() => { t.remove(); busy = false; fn(); }, reduce ? 250 : 750);
  };
  const waChip = { t: 'Chat on WhatsApp', icon: 'bi-whatsapp', cls: 'wa', href: C.wa };
  const callChip = { t: 'Request a call back', icon: 'bi-telephone', go: () => callForm() };
  const suggest = (skip) => {
    const qs = C.faqs.map(f => f[0]).filter(q => q !== skip).slice(0, 4);
    chips(qs.map(q => ({ t: q, go: () => ask(q) })).concat(skip ? [callChip] : []));
  };
  const callForm = () => {
    if (log.querySelector('.ccall:not(.done)')) { log.querySelector('.ccall input').focus(); return; }
    const f = document.createElement('form'); f.className = 'ccall';
    const id = 'cph' + Date.now();
    f.innerHTML = `<label for="${id}">Leave your number and we will call you</label><div class="crow"><input id="${id}" type="tel" inputmode="tel" autocomplete="tel" placeholder="Mobile number" required pattern="[0-9+ ]{8,15}"><button type="submit">Call me</button></div>`;
    f.addEventListener('submit', e => {
      e.preventDefault(); f.classList.add('done');
      f.querySelectorAll('input,button').forEach(x => { x.disabled = true; });
      reply(() => { add(`Thanks! This is a sample website, so your number was <b>not sent</b> anywhere. On a real ${esc(C.short)} website, the team would get it at once and call you back.`); suggest(); });
    });
    log.append(f); scroll(); f.querySelector('input').focus();
  };
  const ask = (text) => {
    if (busy) return;
    text = String(text).trim().slice(0, 200);
    if (!text) return;
    add(esc(text), 'me');
    const hit = best(text);
    reply(() => {
      if (hit) {
        add((hit.svc ? '' : `<span class="cq">${esc(hit.q)}</span>`) + esc(hit.a));
        chips([{ t: 'Ask something else', icon: 'bi-chat', go: () => { suggest(hit.q); } }, callChip, waChip]);
      } else {
        add(`Sorry, I could not find that in our answers. Leave your number and we will call you, or chat with the ${esc(C.short)} team on WhatsApp. You can also call ${esc(C.phone)}.`);
        chips([callChip, waChip]);
      }
    });
  };
  let started = false;
  const start = () => {
    if (started) return; started = true;
    add(`Hi! Welcome to <b>${esc(C.brand)}</b>. I can answer common questions any time of day. What would you like to know?`);
    suggest();
  };
  const open = () => {
    if (!panel.hidden) return;
    panel.hidden = false; bub.setAttribute('aria-expanded', 'true'); bub.classList.add('seen');
    start(); setTimeout(() => input.focus({ preventScroll: true }), 30);
  };
  const close = () => {
    if (panel.hidden) return;
    panel.hidden = true; bub.setAttribute('aria-expanded', 'false');
    if (location.hash === '#chat') history.replaceState(null, '', location.pathname + location.search);
    bub.focus();
  };
  bub.addEventListener('click', () => panel.hidden ? open() : close());
  panel.querySelector('.cclose').addEventListener('click', close);
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  form.addEventListener('submit', e => { e.preventDefault(); const v = input.value; input.value = ''; ask(v); });
  const fromHash = () => { if (location.hash === '#chat' && !root.classList.contains('framed')) open(); };
  addEventListener('hashchange', fromHash); fromHash();
})();
