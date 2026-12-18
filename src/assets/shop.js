// Online shop demo (Growth and Enterprise shop samples): cart, quick view, filter, sort, search, wishlist,
// recently viewed and a demo checkout. Everything stays in this browser (localStorage). Nothing is sent anywhere:
// no request is made, no order is placed and no payment is taken.
(function () {
  const el = document.getElementById('shopdata');
  if (!el) return;
  let S; try { S = JSON.parse(el.textContent); } catch (e) { return; }
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
  const h = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const P = {}; S.p.forEach((p, i) => { p.i = i; P[p.id] = p; });
  const ent = S.lv === 'enterprise', MAXQ = 10;
  const KEY = 'thvShop:' + S.slug;

  // ---------- state, kept in this browser only ----------
  const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || '{}'); return { cart: v.cart && typeof v.cart === 'object' ? v.cart : {}, wish: Array.isArray(v.wish) ? v.wish : [], recent: Array.isArray(v.recent) ? v.recent : [] }; } catch (e) { return { cart: {}, wish: [], recent: [] }; } };
  let st = load();
  Object.keys(st.cart).forEach(id => { const q = parseInt(st.cart[id], 10); if (!P[id] || !(q > 0)) delete st.cart[id]; else st.cart[id] = Math.min(MAXQ, q); });
  st.wish = st.wish.filter(id => P[id]); st.recent = st.recent.filter(id => P[id]);
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  addEventListener('storage', e => { if (e.key === KEY) { st = load(); renderAll(); } });

  const lines = () => Object.keys(st.cart).filter(id => P[id]).map(id => ({ p: P[id], q: st.cart[id] }));
  const count = () => lines().reduce((a, l) => a + l.q, 0);
  const subtotal = () => lines().reduce((a, l) => a + l.p.p * l.q, 0);
  const waHref = text => 'https://wa.me/' + S.wa + '?text=' + encodeURIComponent(text);
  const orderText = extra => {
    const L = lines();
    if (!L.length) return 'Hi ' + S.short + ', I want to place an order.';
    return 'Hi ' + S.short + ', I want to order:\n' + L.map(l => l.q + ' x ' + l.p.n + ' (' + inr(l.p.p * l.q) + ')').join('\n') + '\nSubtotal: ' + inr(subtotal()) + (extra || '') + '\n(Sample prices from your demo shop.)';
  };
  const thumb = p => p.ph ? '<img src="' + h(p.ph) + '" alt="" width="560" height="373" loading="lazy" decoding="async">' : '<span class="spic"><i class="bi ' + h(p.ic) + '" aria-hidden="true"></i></span>';

  // ---------- toast ----------
  const toast = $('[data-toast]'); let tt;
  const say = (msg, act) => {
    if (!toast) return;
    toast.innerHTML = '<span>' + h(msg) + '</span>' + (act ? '<button type="button" data-cartopen>View cart</button>' : '');
    toast.hidden = false; clearTimeout(tt); tt = setTimeout(() => { toast.hidden = true; }, 3500);
  };

  // ---------- dialogs ----------
  const opener = new WeakMap();
  const openD = (d, from) => { if (!d) return; if (from) opener.set(d, from); if (!d.open) { if (d.showModal) d.showModal(); else d.setAttribute('open', ''); } };
  const closeD = d => { if (d && d.open) d.close(); };
  $$('dialog.sdrw, dialog.sqv').forEach(d => {
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-drwx]')) closeD(d); });
    d.addEventListener('close', () => { const o = opener.get(d); if (o && document.contains(o)) o.focus({ preventScroll: true }); });
  });
  const cartD = $('[data-drw="cart"]'), wishD = $('[data-drw="wish"]'), qvD = $('[data-qvd]');

  // ---------- cart ----------
  const setQty = (id, q) => { q = Math.max(0, Math.min(MAXQ, q | 0)); if (q) st.cart[id] = q; else delete st.cart[id]; save(); renderAll(); };
  const add = (id, q) => { if (!P[id]) return; setQty(id, (st.cart[id] || 0) + (q || 1)); say(P[id].n + ' added to your cart.', true); };
  function renderCart() {
    const n = count();
    $$('[data-cartn]').forEach(b => { b.textContent = n; b.hidden = !n; });
    $$('[data-cartopen].shb').forEach(b => b.setAttribute('aria-label', 'Cart, ' + n + (n === 1 ? ' item' : ' items')));
    const list = $('[data-cartlist]'); if (!list) return;
    const L = lines();
    list.innerHTML = L.length ? '<ul class="scl">' + L.map(l => '<li class="sci" data-line="' + l.p.id + '"><span class="scim">' + thumb(l.p) + '</span><div class="scit"><b>' + h(l.p.n) + '</b><span class="small">' + inr(l.p.p) + ' each</span>' +
      '<div class="sqty"><button type="button" data-q="-1" aria-label="One less ' + h(l.p.n) + '"><i class="bi bi-dash-lg" aria-hidden="true"></i></button><output aria-label="Quantity of ' + h(l.p.n) + '" data-qn>' + l.q + '</output><button type="button" data-q="1" aria-label="One more ' + h(l.p.n) + '"' + (l.q >= MAXQ ? ' disabled' : '') + '><i class="bi bi-plus-lg" aria-hidden="true"></i></button></div></div>' +
      '<div class="scir"><b data-lt>' + inr(l.p.p * l.q) + '</b><button type="button" class="srm" data-rm aria-label="Remove ' + h(l.p.n) + '"><i class="bi bi-trash3" aria-hidden="true"></i> Remove</button></div></li>').join('') + '</ul>'
      : '<div class="sempty"><i class="bi bi-bag" aria-hidden="true"></i><p>Your cart is empty.</p><a class="btn sec" href="shop.html">Browse the shop</a></div>';
    const sub = $('[data-subtotal]'); if (sub) sub.textContent = inr(subtotal());
    const foot = $('[data-cartfoot]'); if (foot) foot.hidden = !L.length;
    $$('[data-waorder]').forEach(a => { a.href = waHref(orderText()); });
  }
  document.addEventListener('click', e => {
    const t = e.target.closest('button, a'); if (!t) return;
    if (t.matches('[data-add]')) { add(t.dataset.add, 1); return; }
    if (t.matches('[data-cartopen]')) { e.preventDefault(); if (toast) toast.hidden = true; closeD(qvD); closeD(wishD); renderCart(); openD(cartD, t.classList.contains('shb') ? t : $('[data-cartopen].shb')); return; }
    if (t.matches('[data-wishopen]')) { closeD(cartD); renderWish(); openD(wishD, t); return; }
    if (t.matches('[data-qv]')) { quick(t.dataset.qv, t); return; }
    if (t.matches('[data-wish]')) { toggleWish(t.dataset.wish); return; }
    const line = t.closest('[data-line]');
    if (line && t.matches('[data-q]')) { setQty(line.dataset.line, (st.cart[line.dataset.line] || 0) + +t.dataset.q); const nb = $('[data-line="' + line.dataset.line + '"] [data-q="' + t.dataset.q + '"]'); if (nb && !nb.disabled) nb.focus(); else if (cartD) $('.sdrwh .sx', cartD).focus(); return; }
    if (line && t.matches('[data-rm]')) { const nm = P[line.dataset.line].n; setQty(line.dataset.line, 0); if (cartD && cartD.open) $('.sdrwh .sx', cartD).focus(); say(nm + ' removed from your cart.'); return; }
    const wl = t.closest('[data-wline]');
    if (wl && t.matches('[data-wadd]')) { add(wl.dataset.wline, 1); return; }
    if (wl && t.matches('[data-wrm]')) { toggleWish(wl.dataset.wline); if (wishD) $('.sdrwh .sx', wishD).focus(); return; }
  });

  // ---------- wishlist (Enterprise) ----------
  function toggleWish(id) {
    const on = !st.wish.includes(id);
    st.wish = on ? [id, ...st.wish] : st.wish.filter(x => x !== id); save(); renderAll();
    say(P[id].n + (on ? ' saved to your wishlist.' : ' removed from your wishlist.'));
  }
  function renderWish() {
    $$('[data-wish]').forEach(b => { const on = st.wish.includes(b.dataset.wish); b.setAttribute('aria-pressed', String(on)); b.innerHTML = '<i class="bi bi-heart' + (on ? '-fill' : '') + '" aria-hidden="true"></i>'; });
    const n = st.wish.length;
    $$('[data-wishn]').forEach(b => { b.textContent = n; b.hidden = !n; });
    $$('[data-wishopen]').forEach(b => b.setAttribute('aria-label', 'Wishlist, ' + n + (n === 1 ? ' item' : ' items')));
    const list = $('[data-wishlist]'); if (!list) return;
    list.innerHTML = n ? '<ul class="scl">' + st.wish.map(id => P[id]).map(p => '<li class="sci" data-wline="' + p.id + '"><span class="scim">' + thumb(p) + '</span><div class="scit"><b>' + h(p.n) + '</b><span class="small">' + inr(p.p) + '</span></div><div class="scir"><button type="button" class="btn pri sm" data-wadd>Add to cart</button><button type="button" class="srm" data-wrm aria-label="Remove ' + h(p.n) + ' from wishlist"><i class="bi bi-x-lg" aria-hidden="true"></i> Remove</button></div></li>').join('') + '</ul>'
      : '<div class="sempty"><i class="bi bi-heart" aria-hidden="true"></i><p>Your wishlist is empty. Tap the heart on any product to save it here.</p></div>';
  }

  // ---------- quick view ----------
  let qid = null, qn = 1;
  function quick(id, from) {
    const p = P[id]; if (!p || !qvD) return; qid = id; qn = 1;
    $('[data-qvimg]', qvD).innerHTML = p.ph ? '<img src="' + h(p.ph) + '" alt="' + h(p.n) + '" width="560" height="373">' : '<span class="spic"><i class="bi ' + h(p.ic) + '" aria-hidden="true"></i></span>';
    $('[data-qvcat]', qvD).textContent = p.c;
    $('[data-qvname]', qvD).textContent = p.n;
    $('[data-qvdesc]', qvD).textContent = p.d;
    $('[data-qvprice]', qvD).innerHTML = '<p class="spp"><b>' + inr(p.p) + '</b>' + (p.m > p.p ? ' <s>' + inr(p.m) + '</s> <span class="spoff">' + Math.round((1 - p.p / p.m) * 100) + '% off</span>' : '') + '</p>';
    $('[data-qvn]', qvD).textContent = qn;
    $('[data-qvwa]', qvD).href = waHref('Hi ' + S.short + ', I want to order: ' + p.n + ' (' + inr(p.p) + ', sample price from your demo shop).');
    const w = $('[data-qvwish]', qvD); if (w) w.setAttribute('aria-pressed', String(st.wish.includes(id)));
    if (ent) { st.recent = [id, ...st.recent.filter(x => x !== id)].slice(0, 6); save(); renderRecent(); }
    openD(qvD, from);
  }
  if (qvD) {
    $$('[data-qvq]', qvD).forEach(b => b.addEventListener('click', () => { qn = Math.max(1, Math.min(MAXQ, qn + +b.dataset.qvq)); $('[data-qvn]', qvD).textContent = qn; }));
    $('[data-qvadd]', qvD).addEventListener('click', () => { const id = qid; closeD(qvD); add(id, qn); });
    const w = $('[data-qvwish]', qvD); if (w) w.addEventListener('click', () => { toggleWish(qid); w.setAttribute('aria-pressed', String(st.wish.includes(qid))); });
  }

  // ---------- recently viewed (Enterprise) ----------
  function renderRecent() {
    $$('[data-recent]').forEach(sec => {
      const list = st.recent.map(id => P[id]).filter(Boolean);
      sec.hidden = !list.length;
      $('[data-recentlist]', sec).innerHTML = list.map(p => '<button type="button" class="srv" data-qv="' + p.id + '"><span class="scim">' + thumb(p) + '</span><span><b>' + h(p.n) + '</b><span class="small">' + inr(p.p) + '</span></span></button>').join('');
    });
  }

  // ---------- shop page: filter, sort and search ----------
  $$('[data-shop]').forEach(w => {
    const g = $('.sgrid', w), cards = $$('.spc', g), cnt = $('[data-sc]', w), empty = $('[data-se]', w), q = $('[data-sq]', w), sort = $('[data-ss]', w);
    let f = 'all';
    try { const c = new URLSearchParams(location.search).get('cat'); if (c && $('[data-sf="' + c + '"]', w)) f = c; } catch (e) {}
    const run = () => {
      const t = q ? q.value.trim().toLowerCase() : ''; let n = 0;
      cards.forEach(c => { const ok = (f === 'all' || c.dataset.cat === f) && (!t || t.split(/\s+/).every(x => c.dataset.t.includes(x))); c.hidden = !ok; if (ok) n++; });
      const by = sort.value, key = c => by === 'n' ? $('h3', c).textContent : +(by === 'i' ? c.dataset.i : c.dataset.price);
      cards.slice().sort((a, b) => { const x = key(a), y = key(b); const r = typeof x === 'string' ? x.localeCompare(y) : x - y; return (by === 'pd' ? -r : r) || a.dataset.i - b.dataset.i; }).forEach(c => g.append(c));
      cnt.textContent = n + ' of ' + cards.length + ' products shown'; empty.hidden = n > 0;
    };
    $$('[data-sf]', w).forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.sf === f));
      b.addEventListener('click', () => { f = b.dataset.sf; $$('[data-sf]', w).forEach(x => x.setAttribute('aria-pressed', String(x === b))); run(); });
    });
    sort.addEventListener('change', run);
    if (q) { q.addEventListener('input', run); if (location.hash === '#search') setTimeout(() => q.focus(), 50); }
    cards.forEach(c => c.classList.add('in'));
    run();
  });

  // ---------- demo checkout (Enterprise): nothing is placed, charged or sent ----------
  const co = $('[data-checkout]');
  let coupon = '';
  function renderCheckout() {
    if (!co) return;
    const L = lines(), box = $('[data-sumlist]', co), sub = subtotal();
    box.innerHTML = L.length ? '<ul class="scl sum">' + L.map(l => '<li class="sci"><span class="scim">' + thumb(l.p) + '</span><div class="scit"><b>' + h(l.p.n) + '</b><span class="small">Qty ' + l.q + ' x ' + inr(l.p.p) + '</span></div><div class="scir"><b>' + inr(l.p.p * l.q) + '</b></div></li>').join('') + '</ul>'
      : '<div class="sempty"><p>Your cart is empty. Add a few products to see the demo checkout.</p><a class="btn sec" href="shop.html">Browse the shop</a></div>';
    const disc = coupon && sub ? Math.round(sub * S.coupon.pct / 100) : 0;
    const shipFee = !L.length || sub - disc >= S.ship.free ? 0 : S.ship.fee;
    const set = (k, v) => { $('[data-t="' + k + '"]', co).textContent = v; };
    set('sub', inr(sub)); set('disc', disc ? '- ' + inr(disc) : inr(0)); set('ship', !L.length ? inr(0) : shipFee ? inr(shipFee) : 'Free'); set('tot', inr(sub - disc + shipFee));
    co.dataset.total = sub - disc + shipFee;
    $$('[data-waorder]', co).forEach(a => { a.href = waHref(orderText((disc ? '\nCoupon ' + S.coupon.code + ': - ' + inr(disc) : '') + '\nShipping: ' + (shipFee ? inr(shipFee) : 'Free') + '\nTotal: ' + inr(sub - disc + shipFee))); });
  }
  if (co) {
    const cf = $('[data-coup]', co), cmsg = $('[data-cmsg]', co);
    cf.addEventListener('submit', e => {
      e.preventDefault();
      const v = $('[data-cin]', co).value.trim().toUpperCase();
      if (v === S.coupon.code) { coupon = v; cmsg.textContent = 'Sample code ' + v + ' applied: ' + S.coupon.pct + '% off this demo order.'; }
      else { coupon = ''; cmsg.textContent = v ? 'This code does not work on the demo. Try ' + S.coupon.code + '.' : 'Type a code, for example ' + S.coupon.code + '.'; }
      renderCheckout();
    });
    const pin = $('[data-pin]', co), del = $('[data-del]', co);
    const est = () => {
      const v = pin.value.replace(/\D/g, '');
      if (v !== pin.value) pin.value = v;
      if (v.length < 6) { del.innerHTML = '<i class="bi bi-truck" aria-hidden="true"></i> Enter your 6-digit pin code to see a sample delivery estimate.'; return; }
      if (!/^[1-9]/.test(v)) { del.innerHTML = '<i class="bi bi-exclamation-circle" aria-hidden="true"></i> Pin codes start with a digit from 1 to 9.'; return; }
      const near = S.ship.pin && v[0] === String(S.ship.pin);
      del.innerHTML = '<i class="bi bi-truck" aria-hidden="true"></i> Sample estimate: delivery in ' + (near ? '2 to 3' : '4 to 7') + ' working days to ' + v + '. Cash on delivery fee on a real shop: ' + inr(S.ship.cod) + '.';
    };
    pin.addEventListener('input', est);
    const form = $('[data-cof]', co), err = $('[data-coerr]', co), done = $('[data-done]', co);
    form.addEventListener('submit', e => {
      e.preventDefault();
      const f = form.elements, miss = [];
      if (!f.name.value.trim()) miss.push('your name');
      if (f.phone.value.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '').length !== 10) miss.push('a 10-digit mobile number');
      if (!f.addr.value.trim()) miss.push('your address');
      if (!/^[1-9]\d{5}$/.test(f.pin.value)) miss.push('a 6-digit pin code');
      if (!f.city.value.trim()) miss.push('your city');
      if (!lines().length) miss.push('at least one product in your cart');
      if (miss.length) { err.textContent = 'Please add ' + miss.join(', ') + '.'; err.hidden = false; done.hidden = true; return; }
      err.hidden = true; done.hidden = false; done.focus();
      done.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  }

  function renderAll() { renderCart(); renderWish(); renderRecent(); renderCheckout(); }
  renderAll();
})();
