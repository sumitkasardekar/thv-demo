{
  const root = document.documentElement;
  // design style switcher (kept for this viewer only)
  // Every style in D.styles is a <button data-style> in the THV bar picker (build.js stylePicker).
  const btns = [...document.querySelectorAll('[data-style]')].filter(b => b.tagName === 'BUTTON');
  const stName = document.querySelector('[data-stname]'), stCur = document.querySelector('[data-stcur]'), stPop = document.querySelector('[data-stpop]');
  const mark = () => {
    btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.style === root.dataset.style)));
    const on = btns.find(b => b.dataset.style === root.dataset.style);
    if (stName && on) stName.textContent = on.textContent;
    if (window.thvStyleFont) window.thvStyleFont(root.dataset.style);
  };
  window.thvStyleMark = mark;
  const popClose = (focus) => { if (!stPop || stPop.hidden) return; stPop.hidden = true; stCur.setAttribute('aria-expanded', 'false'); if (focus) stCur.focus(); };
  btns.forEach(b => b.addEventListener('click', () => {
    root.dataset.style = b.dataset.style;
    try { localStorage.setItem('thvStyle', b.dataset.style); } catch (e) {}
    mark(); popClose(true);
  }));
  mark();
  if (stCur && stPop) {
    const place = () => {
      const r = stCur.getBoundingClientRect(), w = stPop.offsetWidth;
      stPop.style.top = Math.round(r.bottom + 8) + 'px';
      stPop.style.left = Math.round(Math.max(8, Math.min(r.left, innerWidth - w - 8))) + 'px';
    };
    stCur.addEventListener('click', () => {
      if (!stPop.hidden) return popClose();
      stPop.hidden = false; stCur.setAttribute('aria-expanded', 'true'); place();
      (stPop.querySelector('[aria-pressed=true]') || stPop.querySelector('button')).focus();
    });
    addEventListener('resize', () => { if (!stPop.hidden) place(); });
    addEventListener('scroll', () => { if (!stPop.hidden) place(); }, { passive: true });
    document.querySelector('.tb') && document.querySelector('.tb').addEventListener('scroll', () => { if (!stPop.hidden) place(); }, { passive: true });
    document.addEventListener('click', e => { if (!stPop.hidden && !e.target.closest('.stsw')) popClose(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !stPop.hidden) popClose(true); });
  }

  // mobile menu
  const burger = document.querySelector('[data-burger]'), nav = document.querySelector('[data-nav]');
  if (burger) {
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
    });
    // Escape closes the open menu and puts focus back on the menu button
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape' || !nav.classList.contains('open')) return;
      nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); burger.focus();
    });
  }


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

  // sample forms: nothing is sent. Like a real site, an empty or incomplete form asks for the missing detail first.
  const nameOf = el => { const l = el.closest('label') || (el.id && document.querySelector('label[for="' + el.id + '"]')); const t = l ? [...l.childNodes].filter(n => n.nodeType === 3).map(n => n.nodeValue).join(' ').trim() : ''; return (t || el.getAttribute('aria-label') || el.placeholder || 'your details').replace(/\s*\(optional\)$/i, ''); };
  document.querySelectorAll('[data-form]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const msg = f.querySelector('.fmsg');
    const fields = [...f.querySelectorAll('input:not([type=hidden]):not([type=radio]):not([type=checkbox]):not([type=range]),textarea')].filter(x => !x.closest('[hidden],.hp'));
    let bad = fields.find(x => !x.checkValidity());
    if (!bad && fields.length && fields.every(x => !x.value.trim())) bad = fields.find(x => x.type === 'tel') || fields[0];
    let err = f.querySelector('.ferr');
    fields.forEach(x => x.removeAttribute('aria-invalid'));
    if (bad) {
      if (!err) { err = document.createElement('p'); err.className = 'ferr'; err.setAttribute('role', 'alert'); (msg || f.lastElementChild).before(err); }
      err.textContent = 'Please enter ' + (bad.type === 'tel' ? 'your phone number' : (t => t[0].toLowerCase() + t.slice(1))(nameOf(bad))) + ' first. This is a demo, so nothing is sent.';
      err.hidden = false; bad.setAttribute('aria-invalid', 'true'); bad.focus();
      if (msg) msg.hidden = true;
      return;
    }
    if (err) err.hidden = true;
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
// Enterprise menus first move their last links into a "More" list (no page is hidden); only if that is not enough
// does the burger take over.
(function(){const b=document.body,n=document.querySelector('.top .nav');if(!n)return;
const links=[...n.querySelectorAll(':scope>a')],ent=b.classList.contains('lv-enterprise');let more=null;
const over=()=>{const hd=n.parentNode;return n.scrollWidth>n.clientWidth+1||hd.scrollWidth>hd.clientWidth+1};
function restore(){if(more){more.remove();more=null}links.forEach(a=>n.appendChild(a))}
function build(){more=document.createElement('div');more.className='nmore';
 more.innerHTML='<button type="button" class="nmoreb" aria-expanded="false" aria-controls="nmorel">More <i class="bi bi-chevron-down" aria-hidden="true"></i></button><div class="nmorel" id="nmorel" hidden></div>';
 const btn=more.firstChild,list=more.lastChild,set=v=>{list.hidden=!v;btn.setAttribute('aria-expanded',String(v))};
 btn.addEventListener('click',()=>set(list.hidden));
 more.addEventListener('keydown',e=>{if(e.key==='Escape'&&!list.hidden){set(false);btn.focus();e.stopPropagation()}});
 more.addEventListener('focusout',e=>{if(!more.contains(e.relatedTarget))set(false)});
 document.addEventListener('click',e=>{if(more&&!more.contains(e.target))set(false)});
 return list;}
function fit(){restore();b.classList.remove('navfit');if(getComputedStyle(n).display==='none'||!over())return;
 if(ent){const list=build(),last=links[links.length-1];n.insertBefore(more,last);
  // move links into More from the end, keeping Home, the current page and the last link (Contact) in the bar
  const cand=links.slice(1,-1).filter(a=>!a.hasAttribute('aria-current')).reverse();
  for(const a of cand){if(!over())break;list.prepend(a)}
  if(over()&&!last.hasAttribute('aria-current')){list.append(last)}
  if(!over()&&list.children.length)return;
  restore();}
 b.classList.add('navfit')}
window.thvNavFit=fit;fit();addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit);})();
// Long single words in a hero heading (for example an uppercase temple name in the Bold style) never overflow:
// the heading steps its font size down until its longest word fits the column.
(function(){const hs=[...document.querySelectorAll('main h1')];if(!hs.length)return;
function fit(){hs.forEach(h=>{h.style.fontSize='';let n=0;while(h.scrollWidth>h.clientWidth&&n++<40){const f=parseFloat(getComputedStyle(h).fontSize);if(f<=20)break;h.style.fontSize=(f*0.95)+'px';}});}
fit();addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit);
new MutationObserver(fit).observe(document.documentElement,{attributes:true,attributeFilter:['data-style']});})();
// ---------- "Your name on it": shows this sample with the visitor's own business details ----------
// Kept only on this device, for this tab (sessionStorage). Nothing is sent anywhere.
{
  const root = document.documentElement, KEY = 'thvMe', ds = root.dataset;
  // The THV website (another domain) passes the visitor's choices in the link (?style=&me=) or, for the live preview,
  // by postMessage. Only display text is accepted, with length limits; it is kept in this browser only.
  const clean = v => {
    if (!v || typeof v !== 'object') return null;
    const t = (x, n) => String(x || '').replace(/[<>]/g, '').trim().slice(0, n);
    const o = { name: t(v.name, 40), city: t(v.city, 30), phone: String(v.phone || '').replace(/[^\d+ ]/g, '').slice(0, 16), color: /^#[0-9a-f]{6}$/i.test(v.color || '') ? v.color : '', color2: /^#[0-9a-f]{6}$/i.test(v.color2 || '') ? v.color2 : '', tag: t(v.tag, 60), font: /^[a-z]{3,10}$/.test(v.font || '') ? v.font : '' };
    return o.name ? o : null;
  };
  const store = v => { try { const c = clean(v); if (c) sessionStorage.setItem(KEY, JSON.stringify(c)); else sessionStorage.removeItem(KEY); } catch (e) {} };
  try {
    const q = new URLSearchParams(location.search);
    if (q.has('me') || q.has('style')) {
      const m = q.get('me');
      // a link carries only the name and colours, never a phone number or logo
      if (m !== null) { const v = m ? JSON.parse(decodeURIComponent(escape(atob(m.replace(/-/g, '+').replace(/_/g, '/'))))) : null; store(v && { name: v.name, color: v.color, color2: v.color2, font: v.font }); }
      q.delete('me'); q.delete('style');
      history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash);
    }
  } catch (e) {}
  const okOrigin = o => o === location.origin || /^https:\/\/(www\.)?theharsmitventures\.com$/.test(o) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o);
  addEventListener('message', e => {
    const d = e.data;
    if (!okOrigin(e.origin) || !d || d.thv !== 1) return;
    if (d.style && [...document.querySelectorAll('.stsw [data-style]')].some(b => b.dataset.style === d.style)) { root.dataset.style = d.style; if (window.thvStyleMark) window.thvStyleMark(); }
    if ('me' in d) { store(d.me); if (window.thvApplyMe) window.thvApplyMe(); }
  });
  if (ds.brand) {
    const COLORS = [['', 'Original'], ['#0B5394', 'Blue'], ['#0F766E', 'Teal'], ['#15803D', 'Green'], ['#B91C1C', 'Red'], ['#9D174D', 'Rose'], ['#6D28D9', 'Purple'], ['#B45309', 'Amber'], ['#1F2937', 'Charcoal']];
    const get = () => { try { const v = JSON.parse(sessionStorage.getItem(KEY) || 'null'); return v && v.name ? v : null; } catch (e) { return null; } };
    const rx = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const orig = new WeakMap(), origAttr = new WeakMap(), t0 = document.title;
    const shortOf = n => n.length <= 22 ? n : n.split(/\s+/).slice(0, 2).join(' ');
    const fmtPhone = p => { const d = String(p || '').replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, ''); return d.length === 10 ? '+91 ' + d.slice(0, 5) + ' ' + d.slice(5) : ''; };
    const skip = el => el.closest('.thvbar,.mepanel,.tdisc,.cmppanel,.lvinc,script,style,noscript');
    function swap(text, me) {
      if (!me) return text;
      let t = text;
      const pairs = [[ds.brand, me.name], [ds.short, shortOf(me.name)]];
      if (me.city) pairs.push([ds.city, me.city]);
      if (me.tag && ds.tag) pairs.push([ds.tag, me.tag]);
      const ph = fmtPhone(me.phone); if (ph) pairs.push([ds.phone, ph]);
      pairs.forEach(([a, b]) => { if (a && b && a !== b) t = t.replace(new RegExp('(^|[^\\w])' + rx(a) + '(?![\\w])', 'g'), (m, pre) => pre + b); });
      return t;
    }
    function apply() {
      const me = get();
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let n; (n = w.nextNode());) {
        if (!n.parentElement || skip(n.parentElement)) continue;
        if (!orig.has(n)) { if (!/\S/.test(n.nodeValue)) continue; orig.set(n, n.nodeValue); }
        const v = swap(orig.get(n), me); if (n.nodeValue !== v) n.nodeValue = v;
      }
      document.querySelectorAll('[alt],[aria-label],[placeholder],a[href^="tel:"]').forEach(el => {
        if (skip(el)) return;
        let o = origAttr.get(el); if (!o) { o = {}; ['alt', 'aria-label', 'placeholder'].concat(el.matches('a[href^="tel:"]') ? ['href'] : []).forEach(a => { if (el.hasAttribute(a)) o[a] = el.getAttribute(a); }); origAttr.set(el, o); }
        for (const a in o) {
          if (a === 'href') { const ph = me && fmtPhone(me.phone); el.setAttribute('href', ph ? 'tel:' + ph.replace(/\s/g, '') : o.href); }
          else el.setAttribute(a, swap(o[a], me));
        }
      });
      document.title = swap(t0, me);
      if (window.thvMineColors) window.thvMineColors(me);
      else if (me && me.color) { root.style.setProperty('--p', me.color); root.style.setProperty('--s', 'color-mix(in srgb, ' + me.color + ' 9%, #fff)'); }
      else { root.style.removeProperty('--p'); root.style.removeProperty('--s'); }
      const cd = document.getElementById('chatdata');
      if (cd) { try { if (!cd.dataset.o) cd.dataset.o = cd.textContent; const j = JSON.parse(cd.dataset.o); if (me) { j.brand = me.name; j.short = shortOf(me.name); if (me.city) j.city = me.city; } cd.textContent = JSON.stringify(j).replace(/</g, '\\u003c'); } catch (e) {} }
      const want = document.querySelector('.twant');
      if (want) { if (!want.dataset.o) want.dataset.o = want.href; const u = new URL(want.dataset.o); want.href = me ? u.origin + u.pathname + '?text=' + encodeURIComponent(u.searchParams.get('text') + ' My business: ' + me.name + (me.city ? ', ' + me.city : '') + '.') : want.dataset.o; }
      root.classList.toggle('isme', !!me);
      if (window.thvLangRe) window.thvLangRe();
      if (window.thvNavFit) window.thvNavFit();
    }
    window.thvApplyMe = apply;
    apply();
    addEventListener('storage', e => { if (e.key === KEY) apply(); });

    const btn = document.querySelector('[data-me]');
    if (btn && !window.THV_MINE) {
      const me0 = get() || {};
      const pan = document.createElement('div');
      pan.className = 'mepanel'; pan.hidden = true; pan.setAttribute('role', 'dialog'); pan.setAttribute('aria-label', 'See this sample with your business name');
      const e2 = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
      pan.innerHTML = '<form class="mef"><p class="meh"><b>See it with your business name</b><span>Only you see this. Nothing is sent or saved anywhere except this browser.</span></p>' +
        '<label>Business name<input name="name" maxlength="40" required autocomplete="organization" value="' + e2(me0.name) + '"></label>' +
        '<label>City<input name="city" maxlength="30" autocomplete="address-level2" value="' + e2(me0.city) + '"></label>' +
        '<label>Phone to show (optional)<input name="phone" type="tel" maxlength="16" autocomplete="tel" value="' + e2(me0.phone) + '"></label>' +
        '<fieldset><legend>Main colour</legend><div class="mesw">' + COLORS.map(([c, n]) => '<label title="' + n + '"><input type="radio" name="color" value="' + c + '"' + ((me0.color || '') === c ? ' checked' : '') + '><span style="--c:' + (c || 'var(--p)') + '">' + (c ? '' : '<i class="bi bi-arrow-counterclockwise"></i>') + '</span><em class="vh">' + n + '</em></label>').join('') + '</div></fieldset>' +
        '<div class="mebt"><button type="submit" class="meok">Show my website</button><button type="button" class="meno" data-meoff>Reset</button></div></form>';
      btn.closest('.thvbar').after(pan);
      const open = v => { pan.hidden = !v; btn.setAttribute('aria-expanded', String(v)); if (v) pan.querySelector('input').focus(); };
      btn.addEventListener('click', () => open(pan.hidden));
      pan.querySelector('form').addEventListener('submit', e => {
        e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)); for (const k in f) f[k] = String(f[k]).trim().slice(0, 40);
        if (!f.name) return e.target.elements.name.focus();
        try { sessionStorage.setItem(KEY, JSON.stringify(f)); } catch (x) {}
        apply(); open(false); btn.focus();
        window.va && window.va('event', { name: 'sample_personalised', data: { industry: ds.ind } });
      });
      pan.querySelector('[data-meoff]').addEventListener('click', () => { try { sessionStorage.removeItem(KEY); } catch (x) {} pan.querySelector('form').reset(); pan.querySelectorAll('input:not([type=radio])').forEach(i => { i.value = ''; }); apply(); open(false); btn.focus(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && !pan.hidden) { open(false); btn.focus(); } });
    }
  }
}
// ---------- level comparison, sample note and style hint (THV chrome) ----------
{
  const b = document.querySelector('[data-cmp]'), pan = document.querySelector('[data-cmppanel]');
  if (b && pan) {
    const open = v => { pan.hidden = !v; b.setAttribute('aria-expanded', String(v)); if (v) { const m = document.querySelector('.mepanel'); if (m) m.hidden = true; pan.querySelector('.cmpc.cur a, a').focus({ preventScroll: true }); window.va && window.va('event', { name: 'levels_compared' }); } };
    b.addEventListener('click', () => open(pan.hidden));
    pan.querySelector('[data-cmpx]').addEventListener('click', () => { open(false); b.focus(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !pan.hidden) { open(false); b.focus(); } });
  }
  const pop = document.querySelector('[data-pop]');
  if (pop && typeof pop.showModal === 'function' && !document.documentElement.classList.contains('framed')) {
    let seen = false; try { seen = sessionStorage.getItem('thvPop') === 'x'; } catch (e) {}
    const done = () => { try { sessionStorage.setItem('thvPop', 'x'); } catch (e) {} };
    if (!seen) { pop.showModal(); pop.querySelector('[data-popok]').focus({ preventScroll: true }); }
    pop.querySelector('[data-popok]').addEventListener('click', () => { pop.close(); });
    pop.addEventListener('close', done);
    pop.addEventListener('click', e => { if (e.target === pop) pop.close(); });
  }
  const d = document.querySelector('[data-disc]');
  if (d) {
    try { if (sessionStorage.getItem('thvDisc') === 'x') d.hidden = true; } catch (e) {}
    d.querySelector('[data-discx]').addEventListener('click', () => { d.hidden = true; try { sessionStorage.setItem('thvDisc', 'x'); } catch (e) {} });
  }
  const tip = document.createElement('div'); tip.className = 'stip'; tip.setAttribute('role', 'status'); tip.hidden = true; document.body.append(tip);
  let tt;
  document.querySelectorAll('.stsw [data-style]').forEach(x => x.addEventListener('click', () => { tip.textContent = x.textContent + ': ' + (x.dataset.note || '') + '.'; tip.hidden = false; clearTimeout(tt); tt = setTimeout(() => { tip.hidden = true; }, 3200); }));
}

// Enterprise photo hero: header sits see-through over the photo until the page scrolls
(function(){const b=document.body,t=document.querySelector('.top');if(!t||!b.classList.contains('lv-enterprise')||!b.classList.contains('has-ph')||!b.classList.contains('pg-home'))return;const f=()=>t.classList.toggle('solid',scrollY>40);f();addEventListener('scroll',f,{passive:true});})();

// Level nudge (THV chrome): after half the page, suggest the next level once per visit
(function(){const n=document.querySelector('[data-nudge]');if(!n||document.documentElement.classList.contains('framed'))return;try{if(sessionStorage.getItem('thvNudge')==='x')return}catch(e){}
const f=()=>{const h=document.documentElement;if(scrollY+innerHeight>h.scrollHeight*.5){n.hidden=false;removeEventListener('scroll',f)}};addEventListener('scroll',f,{passive:true});
n.querySelector('[data-nudgex]').addEventListener('click',()=>{n.hidden=true;try{sessionStorage.setItem('thvNudge','x')}catch(e){}});})();

// ---------- level features (Growth and Enterprise samples) ----------
{
  const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
  // Catalogue: filter buttons and a search box, all in the browser
  document.querySelectorAll('[data-catalog]').forEach(w => {
    const items = [...w.querySelectorAll('.ctit')], q = w.querySelector('[data-q]'), cnt = w.querySelector('[data-ctc]'), empty = w.querySelector('[data-empty]');
    let f = 'all';
    const run = () => {
      const t = (q.value || '').trim().toLowerCase(); let n = 0;
      items.forEach(it => { const ok = (f === 'all' || it.dataset.cat === f) && (!t || it.dataset.t.includes(t)); it.hidden = !ok; if (ok) n++; });
      cnt.textContent = n + ' of ' + items.length + ' items shown'; empty.hidden = n > 0;
    };
    w.querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', () => {
      f = b.dataset.f; w.querySelectorAll('[data-f]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); run();
    }));
    q.addEventListener('input', run);
  });
  // Sample estimate: worked out here, nothing is sent
  document.querySelectorAll('[data-qcalc]').forEach(w => {
    const base = JSON.parse(w.dataset.base), s = w.querySelector('[data-qs]'), n = w.querySelector('[data-qn]'), out = w.querySelector('[data-qo]');
    const run = () => {
      const qty = Math.min(50, Math.max(1, parseInt(n.value, 10) || 1));
      const sp = +((w.querySelector('input[type=radio]:checked') || {}).value || 1);
      const ex = [...w.querySelectorAll('[data-qx]:checked')].reduce((a, c) => a + +c.dataset.qx, 0);
      const v = base[+s.value] * qty * sp * (1 + ex);
      out.textContent = inr(Math.round(v * .9 / 100) * 100) + ' to ' + inr(Math.round(v * 1.1 / 100) * 100);
    };
    w.querySelectorAll('[data-qd]').forEach(b => b.addEventListener('click', () => { n.value = Math.min(50, Math.max(1, (parseInt(n.value, 10) || 1) + +b.dataset.qd)); run(); }));
    w.querySelectorAll('select,input').forEach(i => { i.addEventListener('input', run); i.addEventListener('change', run); });
    run();
  });
  // "Compare all three levels" in the level strip opens the Compare panel
  document.querySelectorAll('[data-cmpopen]').forEach(b => b.addEventListener('click', () => {
    const c = document.querySelector('[data-cmp]'); if (!c) return;
    if (c.getAttribute('aria-expanded') !== 'true') c.click();
    scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }));
  // Language switch (Enterprise demo): menu and main headings in English or Hindi. Kept for this tab only.
  const g = document.querySelector('[data-langsw]');
  if (g) {
    const els = [...document.querySelectorAll('[data-hi]')];
    let cur = 'en';
    const set = (l, quiet) => {
      cur = l;
      els.forEach(e => { if (e.dataset.en === undefined) e.dataset.en = e.textContent; e.textContent = l === 'hi' ? e.dataset.hi : e.dataset.en; if (l === 'hi') e.lang = 'hi'; else e.removeAttribute('lang'); });
      g.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
      document.documentElement.classList.toggle('lang-hi', l === 'hi');
      try { sessionStorage.setItem('thvLang', l); } catch (e) {}
      if (l === 'en' && !quiet && window.thvApplyMe) window.thvApplyMe();
      if (window.thvNavFit) window.thvNavFit();
    };
    window.thvLangRe = () => { if (cur === 'hi') { els.forEach(e => { if (e.textContent !== e.dataset.hi) e.dataset.en = e.textContent; }); set('hi', true); } };
    g.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => set(b.dataset.lang)));
    let l0 = 'en'; try { l0 = sessionStorage.getItem('thvLang') || 'en'; } catch (e) {}
    if (l0 === 'hi') set('hi', true);
  }
}
// Long single words in a page heading (a long brand name, an uppercase Bold heading) never break mid-word or overflow:
// the heading steps its font size down until its longest word fits the column.
(function(){if(window.thvH1Fit)return;window.thvH1Fit=1;const hs=[...document.querySelectorAll('main h1')];if(!hs.length)return;
function fit(){hs.forEach(h=>{h.style.fontSize='';let n=0;while(h.scrollWidth>h.clientWidth&&n++<40){const f=parseFloat(getComputedStyle(h).fontSize);if(f<=20)break;h.style.fontSize=(f*0.95)+'px';}});}
fit();addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit);
new MutationObserver(fit).observe(document.documentElement,{attributes:true,attributeFilter:['data-style']});})();
// Keyboard focus is never left hidden under the sticky header or the floating corner items (invite card, level tip,
// chat and WhatsApp buttons): the page scrolls the focused control clear of them, adding room at the end if needed.
(function(){
  const SEL = '.top,.thvai,.tnudge,.wafloat,.chatbub,.chatpanel';
  const shown = el => { if (!el.getClientRects().length) return false; const s = getComputedStyle(el); return s.visibility !== 'hidden' && (s.position === 'fixed' || s.position === 'sticky'); };
  let extra = 0;
  const clear = el => {
    if (!el || el === document.body || el === document.documentElement || el.matches('main')) return;
    const r = el.getBoundingClientRect(); if (!r.width && !r.height) return;
    let dy = 0;
    document.querySelectorAll(SEL).forEach(o => {
      if (o.contains(el) || !shown(o)) return;
      const q = o.getBoundingClientRect();
      if (r.left >= q.right || r.right <= q.left || r.top >= q.bottom || r.bottom <= q.top) return;
      if (q.top > innerHeight / 2) dy = Math.max(dy, r.bottom - q.top + 12); // item near the bottom: scroll the page up
      else if (dy <= 0) dy = Math.min(dy, r.top - q.bottom - 12);             // sticky header: scroll the page down
    });
    if (!dy) return;
    const room = document.documentElement.scrollHeight - innerHeight - scrollY;
    if (dy > room) { extra += Math.ceil(dy - room); document.body.style.paddingBottom = extra + 'px'; }
    scrollBy({ top: dy, behavior: 'instant' });
  };
  // wait for the browser's own scroll-into-view (smooth scrolling) to settle, then check
  document.addEventListener('focusin', e => {
    const el = e.target; let moved = false;
    const onScroll = () => { moved = true; };
    const run = () => { if (document.activeElement === el) clear(el); };
    addEventListener('scroll', onScroll, { passive: true }); addEventListener('scrollend', run);
    setTimeout(() => { if (!moved || !('onscrollend' in window)) run(); }, 120);
    // a slow smooth scroll ends later: keep checking at each scroll end for a few seconds
    setTimeout(() => { removeEventListener('scroll', onScroll); removeEventListener('scrollend', run); run(); }, 4000);
  });
})();
// Moving client list: a pause button (also pauses on hover and keyboard focus, and never moves under reduced motion)
document.querySelectorAll('.mqp').forEach(b => b.addEventListener('click', () => {
  const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(on));
  b.closest('.marq').classList.toggle('paused', on);
  b.setAttribute('aria-label', on ? 'Play the moving list' : 'Pause the moving list');
  b.innerHTML = '<i class="bi bi-' + (on ? 'play' : 'pause') + '-fill" aria-hidden="true"></i>';
}));

// ---------- Animated design style (data-style=motion): scroll progress, reveal on every section, counters, stat strip ----------
// Runs only while the motion style is on; everything is skipped when the visitor prefers reduced motion.
(function(){
  const root = document.documentElement, reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let on = false, io = null, bar = null, strip = null, onScroll = null;
  const main = document.querySelector('main');
  const numRx = /^(\D{0,2})([\d,]+(?:\.\d+)?)(.*)$/;
  function count(el) {
    if (el.dataset.mvc || el.matches('[data-n]') || el.querySelector('[data-n]')) return; el.dataset.mvc = '1';
    const t0txt = el.textContent, m = t0txt.trim().match(numRx);
    if (!m) return;
    const raw = m[2].replace(/,/g, ''), end = parseFloat(raw), dec = (raw.split('.')[1] || '').length, comma = m[2].includes(',');
    if (!isFinite(end) || end === 0) return;
    const start = /^(19|20)\d\d$/.test(raw) ? end - 30 : 0, t0 = performance.now(), dur = 1400;
    const fmt = v => { const s = v.toFixed(dec); return comma ? Number(s).toLocaleString('en-IN', { minimumFractionDigits: dec, maximumFractionDigits: dec }) : s; };
    const tick = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = m[1] + fmt(start + (end - start) * e) + m[3]; if (k < 1 && on) requestAnimationFrame(tick); else el.textContent = t0txt; };
    requestAnimationFrame(tick);
  }
  function start() {
    if (on || reduce.matches || !main) return; on = true;
    bar = document.createElement('div'); bar.className = 'mvbar'; bar.setAttribute('aria-hidden', 'true'); document.body.append(bar);
    onScroll = () => { const h = document.documentElement; bar.style.setProperty('--mvp', String(Math.min(1, scrollY / Math.max(1, h.scrollHeight - innerHeight)))); };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    // stat strip after the hero: hero stats, or the first service names
    const hero = main.querySelector('.hero'), stats = [...document.querySelectorAll('.hero .stats>div')];
    const items = stats.length ? stats.map(d => { const b = d.querySelector('b'), sp = d.querySelector('span'); return [b ? b.textContent : '', sp ? sp.textContent : '']; })
      : [...main.querySelectorAll('.card h3, .mcard b, .mcard h3, .phcard h3, .ctit h3, .spc h3')].slice(0, 6).map(h => ['', h.textContent]);
    if (hero && items.length) {
      strip = document.createElement('div'); strip.className = 'mvstrip'; strip.setAttribute('aria-hidden', 'true');
      const one = items.map(([b, t]) => '<span>' + (b ? '<b></b>' : '') + '<em></em></span>').join('');
      strip.innerHTML = '<div class="mvt">' + one + one + '</div><button type="button" class="mqp" aria-label="Pause moving strip" tabindex="-1"><i class="bi bi-pause-fill"></i></button>';
      strip.querySelectorAll('.mvt>span').forEach((s, i) => { const [b, t] = items[i % items.length]; if (s.querySelector('b')) s.querySelector('b').textContent = b; s.querySelector('em').textContent = t; s.querySelector('em').style.fontStyle = 'normal'; });
      const p = strip.querySelector('.mqp'); p.addEventListener('click', () => { const x = strip.classList.toggle('paused'); p.innerHTML = '<i class="bi bi-' + (x ? 'play' : 'pause') + '-fill"></i>'; });
      hero.after(strip);
    }
    // reveal every section and card that has no reveal of its own; count numbers up as they come into view
    const els = [...main.querySelectorAll(':scope>section:not(.hero), :scope>div:not(.hero):not(.mvstrip), .sh, .card, .phcard, .ctit, .more-c, .phabout>*, .faq>details, .steps>li, .galg figure')].filter(e => !e.classList.contains('rv') && !e.closest('.hero'));
    els.forEach((e, i) => { e.classList.add('mvr'); if (!e.style.getPropertyValue('--d')) e.style.setProperty('--d', (i % 4) * 70 + 'ms'); });
    const nums = [...document.querySelectorAll('.stats b, .bstats b, .phfloat b')];
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(es => es.forEach(x => { if (!x.isIntersecting) return; const t = x.target; io.unobserve(t); if (t.classList.contains('mvr')) t.classList.add('in'); else count(t); }), { threshold: .12 });
      els.forEach(e => { if (e.getBoundingClientRect().top < innerHeight) e.classList.add('in'); else io.observe(e); });
      nums.forEach(n => io.observe(n));
    } else els.forEach(e => e.classList.add('in'));
    document.querySelectorAll('.rv').forEach(e => { if (e.getBoundingClientRect().top < innerHeight) e.classList.add('in'); });
  }
  function stop() {
    if (!on) return; on = false;
    if (io) io.disconnect(); io = null;
    if (onScroll) removeEventListener('scroll', onScroll);
    if (bar) bar.remove(); if (strip) strip.remove(); bar = strip = null;
    document.querySelectorAll('.mvr').forEach(e => e.classList.remove('mvr', 'in'));
    document.querySelectorAll('[data-mvc]').forEach(e => delete e.dataset.mvc);
  }
  const sync = () => (root.dataset.style === 'motion' && !reduce.matches) ? start() : stop();
  sync();
  new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['data-style'] });
  if (reduce.addEventListener) reduce.addEventListener('change', sync);
})();
