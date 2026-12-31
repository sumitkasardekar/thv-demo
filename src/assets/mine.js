// "Make it mine": the visitor sees a sample (or the studio at /make-it-mine) as their own website.
// PRIVACY: everything stays on the visitor's device. The logo is read with FileReader and kept in sessionStorage
// (thvMeLogo), the details in sessionStorage (thvMe): both go when the tab closes, or at once with Erase my details.
// Nothing is uploaded, sent or tracked.
// A share link carries only the business name, colours, industry, level and style: never the logo or phone.
// Loaded before demo.js, which swaps the name, city and phone in the page text (window.thvApplyMe).
window.THV_MINE = 1;
(function () {
  const root = document.documentElement, ds = root.dataset, KEY = 'thvMe', LOGO = 'thvMeLogo';
  const LS = {
    get: k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { sessionStorage.setItem(k, v); return true; } catch (e) { return false; } },
    del: k => { try { sessionStorage.removeItem(k); } catch (e) {} }
  };
  // Earlier versions kept these in localStorage, which outlives the visit: remove any copy left on this device.
  try { localStorage.removeItem(KEY); localStorage.removeItem(LOGO); } catch (e) {}
  // "Open full screen" on the studio is a plain link (pop-up and ad blockers allow it). A plain link does not carry this tab's
  // sessionStorage, so the studio hands the details over once in localStorage (key thvMeHand). The new tab takes them here and
  // deletes the copy at once; the studio also deletes it after 30 seconds if no tab opened. It never leaves the device.
  const HAND = 'thvMeHand', clean = p => String(p || '').replace(/\/+$/, '');
  try {
    const h = JSON.parse(localStorage.getItem(HAND) || 'null');
    if (h && window.top === window) {
      localStorage.removeItem(HAND);
      if (Date.now() - h.t < 30000 && clean(h.p) === clean(location.pathname) && !sessionStorage.getItem(KEY)) {
        if (h.me) sessionStorage.setItem(KEY, h.me); if (h.logo) sessionStorage.setItem(LOGO, h.logo);
      }
    }
  } catch (e) {}
  function hand(path) {
    try {
      const me = sessionStorage.getItem(KEY); if (!me) return;
      localStorage.setItem(HAND, JSON.stringify({ t: Date.now(), p: path, me, logo: sessionStorage.getItem(LOGO) || '' }));
      setTimeout(() => { try { localStorage.removeItem(HAND); } catch (e) {} }, 30000);
    } catch (e) {}
  }
  let memLogo = '';   // used when the browser will not store the logo (private window, full storage)
  const getMe = () => { try { const v = JSON.parse(LS.get(KEY) || 'null'); return v && v.name ? v : null; } catch (e) { return null; } };
  const getRaw = () => { try { return JSON.parse(LS.get(KEY) || 'null') || {}; } catch (e) { return {}; } };
  const okLogo = v => typeof v === 'string' && /^data:image\/(png|jpeg|svg\+xml|webp);base64,[a-z0-9+/=]+$/i.test(v);
  const getLogo = () => { const v = LS.get(LOGO); return okLogo(v) ? v : (okLogo(memLogo) ? memLogo : ''); };
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const e2 = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const hexOk = v => /^#[0-9a-f]{6}$/i.test(v || '');

  // The studio opened from the main site's finder carries the business name typed there: keep it in this tab.
  try {
    const q = new URLSearchParams(location.search), m = q.get('me');
    if (m && /\/make-it-mine/.test(location.pathname)) {
      const v = JSON.parse(decodeURIComponent(escape(atob(m.replace(/-/g, '+').replace(/_/g, '/')))));
      const t = x => String(x || '').replace(/[<>]/g, '').trim().slice(0, 40), o = { name: t(v && v.name) };
      if (o.name && !LS.get(KEY)) { if (hexOk(v.color)) o.color = v.color; if (hexOk(v.color2)) o.color2 = v.color2; if (/^[a-z]{3,10}$/.test(v.font || '')) o.font = v.font; LS.set(KEY, JSON.stringify(o)); }
      q.delete('me'); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : ''));
    }
  } catch (e) {}
  // A link opened from a share carries someone else's name: their logo is not ours to show.
  try { if (new URLSearchParams(location.search).has('me')) { LS.del(LOGO); } } catch (e) {}

  // ---------- details passed in from the finder on the main site (www.theharsmitventures.com/websites) ----------
  // Only these sites may pass a logo or details in: the main site, the demo site and a local test server.
  // Nothing here is uploaded: the finder's page sends it to this page inside the visitor's own browser.
  const okOrigin = o => o === location.origin || /^https:\/\/(www\.|demo\.)?theharsmitventures\.com$/.test(o) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o);
  const MAXLOGO = 700000;   // a data URL after readLogo shrinks the picture; anything bigger is not ours
  const cleanMe = v => {
    if (!v || typeof v !== 'object') return null;
    const o = {}, n = String(v.name || '').replace(/[<>]/g, '').trim().slice(0, 40);
    if (n) o.name = n; if (hexOk(v.color)) o.color = v.color; if (hexOk(v.color2)) o.color2 = v.color2; if (/^[a-z]{3,10}$/.test(v.font || '')) o.font = v.font;
    return Object.keys(o).length ? o : null;
  };
  const logoIn = v => okLogo(v) && v.length < MAXLOGO;
  const fromFinder = (() => { try { return /\/make-it-mine/.test(location.pathname) && new URLSearchParams(location.search).get('from') === 'finder'; } catch (e) { return false; } })();
  addEventListener('message', e => {
    const d = e.data;
    if (!d || typeof d !== 'object' || !okOrigin(e.origin)) return;
    // 1. the live preview on the finder: this sample shows the visitor's logo (name, colours, font and style go through demo.js)
    if (d.thv === 1 && 'logo' in d && window.top !== window) {
      if (logoIn(d.logo)) { memLogo = d.logo; LS.set(LOGO, d.logo); } else if (!d.logo) { memLogo = ''; LS.del(LOGO); }
      if (ds.brand) extras();
    }
    // 2. a preview frame is asked to hand the details to the studio tab that is about to open. Same site, so the new tab reads
    //    this storage: kept for 30 seconds at most, then deleted (the studio deletes it at once when it takes it).
    if (d.thvHand === 1 && d.path === '/make-it-mine' && window.top !== window) {
      try {
        const m = cleanMe(d.me), L = logoIn(d.logo) ? d.logo : '';
        if (m || L) { localStorage.setItem(HAND, JSON.stringify({ t: Date.now(), p: d.path, me: m ? JSON.stringify(m) : '', logo: L })); setTimeout(() => { try { localStorage.removeItem(HAND); } catch (x) {} }, 30000); }
      } catch (x) {}
    }
    // 3. the studio opened by the finder asked its opener for the details; the finder answers once
    if (d.thvHand === 1 && !d.path && fromFinder && e.source && e.source === window.opener) {
      const m = cleanMe(d.me);
      if (m) { const o = Object.assign(getRaw(), m); LS.set(KEY, JSON.stringify(o)); }
      if (logoIn(d.logo)) { memLogo = d.logo; LS.set(LOGO, d.logo); }
      if (m || logoIn(d.logo)) dispatchEvent(new Event('thv:hand'));
    }
  });
  // The studio says "ready" to the finder that opened it, only on the allowed sites. No opener (closed, or the browser cut the
  // link between the tabs): the studio simply works without the logo.
  if (fromFinder && window.opener) {
    let ref = ''; try { ref = new URL(document.referrer).origin; } catch (e) {}
    [...new Set([ref, 'https://www.theharsmitventures.com', 'https://theharsmitventures.com', 'https://demo.theharsmitventures.com', location.origin])].filter(o => o && okOrigin(o))
      .forEach(o => { try { window.opener.postMessage({ thvReady: 1 }, o); } catch (e) {} });
  }

  // ---------- colour maths: every visitor colour is moved until text on it reads at 4.5:1 or better ----------
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const hex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const lum = h => { const c = rgb(h).map(v => v / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
  const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const mix = (a, b, t) => { const A = rgb(a), B = rgb(b); return hex(A.map((v, i) => v + (B[i] - v) * t)); };
  const toward = (h, to, bg, min) => { let c = h; for (let i = 0; i < 40 && cr(c, bg) < min; i++) c = mix(c, to, .07); return c; };
  const hue = h => { const [r, g, b] = rgb(h).map(v => v / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; if (!d) return 0; let x = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return (x * 60 + 360) % 360; };
  function palette(c1, c2) {
    const p = toward(c1, '#000000', '#ffffff', 4.6);            // buttons with white text, headings on white
    const a = toward(c2 || c1, '#000000', '#ffffff', 4.6);      // accent buttons with white text
    let s = mix(p, '#ffffff', .91); while (lum(s) < .78) s = mix(s, '#ffffff', .3);   // soft band tint
    const ink = toward(mix(p, '#0b0f17', .86), '#000000', '#ffffff', 12);              // body text
    const al = toward(a, '#ffffff', '#151a22', 4.6);            // accent as text on the Bold style's dark cards
    const pl = toward(p, '#ffffff', '#151a22', 4.6);
    return { p, a, s, ink, al, pl, moved: p.toLowerCase() !== c1.toLowerCase() || a.toLowerCase() !== (c2 || c1).toLowerCase() };
  }
  // Called by demo.js each time it applies the visitor's details.
  // ---------- fonts: a heading and text pair from Google Fonts, loaded only when picked ----------
  // [name, heading font, text font, how it looks in plain words]. Keys: 3 to 10 lowercase letters (they travel in share links).
  const FONTS = {
    elegant: ['Elegant', 'Playfair Display', 'Lato', 'Classic and graceful, like a luxury magazine'],
    luxury: ['Luxury', 'Cormorant Garamond', 'Lato', 'Thin and refined, for jewellery, fashion and hotels'],
    royal: ['Royal', 'Cinzel', 'Lato', 'Carved capital letters, grand and traditional, for temples, heritage and weddings'],
    classic: ['Traditional', 'Merriweather', 'Source Sans 3', 'Trustworthy and serious, like a newspaper'],
    calm: ['Calm', 'Lora', 'Source Sans 3', 'Gentle and caring, for clinics, wellness and counselling'],
    editorial: ['Editorial', 'DM Serif Display', 'DM Sans', 'Bold headlines with a magazine feel'],
    modern: ['Modern', 'Poppins', 'Poppins', 'Clean and round, a modern startup look'],
    geometric: ['Geometric', 'Outfit', 'Outfit', 'Fresh and simple shapes, for new-age brands'],
    minimal: ['Minimal', 'Inter', 'Inter', 'Plain and neutral, lets your photos and content speak'],
    corporate: ['Corporate', 'IBM Plex Sans', 'IBM Plex Sans', 'Formal and structured, for firms, factories and B2B'],
    strong: ['Strong', 'Montserrat', 'Inter', 'Bold and confident, made for big headlines'],
    sporty: ['Sporty', 'Oswald', 'Inter', 'Tall and energetic, for gyms, sports and events'],
    tech: ['Tech', 'Space Grotesk', 'Inter', 'Sharp and futuristic, for tech, apps and startups'],
    friendly: ['Friendly', 'Nunito', 'Nunito', 'Soft and rounded, warm and welcoming'],
    gentle: ['Gentle', 'Quicksand', 'Quicksand', 'Light and rounded, calm and modern'],
    stylish: ['Stylish', 'Josefin Sans', 'Lato', 'Light, airy and stylish, for salons and boutiques'],
    playful: ['Playful', 'Baloo 2', 'Baloo 2', 'Fun and bubbly, for kids, food and parties'],
    hindi: ['Hindi friendly', 'Mukta', 'Mukta', 'Clear and easy to read in English and Hindi']
  };
  function applyFont(me) {
    const st = root.style, f = me && FONTS[me.font];
    if (!f) { st.removeProperty('--hf'); st.removeProperty('--mine-bf'); root.classList.remove('mine-f'); return; }
    let l = document.getElementById('mineFont');
    const href = 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(f[1]) + ':wght@500;700;800' + (f[2] !== f[1] ? '&family=' + encodeURIComponent(f[2]) + ':wght@400;600' : '') + '&display=swap';
    if (!l) { l = document.createElement('link'); l.id = 'mineFont'; l.rel = 'stylesheet'; document.head.appendChild(l); }
    if (l.href !== href) l.href = href;
    st.setProperty('--hf', "'" + f[1] + "'"); st.setProperty('--mine-bf', "'" + f[2] + "'"); root.classList.add('mine-f');
  }
  window.thvMineColors = me => {
    applyFont(me);
    const st = root.style;
    if (me && hexOk(me.color)) {
      const P = palette(me.color, hexOk(me.color2) ? me.color2 : '');
      st.setProperty('--p', P.p); st.setProperty('--a', P.a); st.setProperty('--s', P.s); st.setProperty('--ink', P.ink);
      st.setProperty('--mine-al', P.al); st.setProperty('--mine-pl', P.pl); root.classList.add('mine-c');
    } else { ['--p', '--a', '--s', '--ink', '--mine-al', '--mine-pl'].forEach(v => st.removeProperty(v)); root.classList.remove('mine-c'); }
  };

  // ---------- logo: read in the browser, shrunk, colours sampled with a canvas ----------
  const loadImg = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  function readLogo(file) {
    return new Promise((ok, no) => {
      if (!file) return no('none');
      if (!/^image\/(png|jpeg|svg\+xml|webp)$/.test(file.type)) return no('Please choose a PNG, JPG, SVG or WebP file.');
      if (file.size > 3 * 1024 * 1024) return no('That file is over 3 MB. Please choose a smaller logo.');
      const fr = new FileReader();
      fr.onerror = () => no('This file could not be read. Please try another one.');
      fr.onload = async () => {
        try {
          const raw = String(fr.result), im = await loadImg(raw);
          const w = im.naturalWidth || 320, h = im.naturalHeight || 320, k = Math.min(1, 360 / Math.max(w, h));
          let out = raw;
          if (file.type !== 'image/svg+xml' || raw.length > 150000) {
            const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
            c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); out = c.toDataURL('image/png');
          }
          ok({ src: out, colours: sample(im) });
        } catch (e) { no('This file could not be read as an image. Please try another one.'); }
      };
      fr.readAsDataURL(file);
    });
  }
  function sample(im) {
    try {
      const n = 56, c = document.createElement('canvas'); c.width = c.height = n;
      const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, n, n);
      const d = x.getImageData(0, 0, n, n).data, B = {};
      for (let i = 0; i < d.length; i += 4) {
        if (d[i + 3] < 160) continue;
        const r = d[i], g = d[i + 1], b = d[i + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b), sat = mx ? (mx - mn) / mx : 0;
        if (mn > 232) continue;                                   // paper white around the logo
        const k = (r >> 5) + ',' + (g >> 5) + ',' + (b >> 5), o = B[k] || (B[k] = { n: 0, r: 0, g: 0, b: 0, s: 0 });
        o.n++; o.r += r; o.g += g; o.b += b; o.s += sat;
      }
      const L = Object.values(B).map(o => ({ hex: hex([o.r / o.n, o.g / o.n, o.b / o.n]), sat: o.s / o.n, n: o.n })).map(o => Object.assign(o, { sc: o.n * (.2 + o.sat) })).sort((a, b) => b.sc - a.sc);
      if (!L.length) return null;
      const main = L.find(o => o.sat > .28) || L[0];
      const acc = L.find(o => o !== main && o.sat > .25 && Math.min(Math.abs(hue(o.hex) - hue(main.hex)), 360 - Math.abs(hue(o.hex) - hue(main.hex))) > 35)
        || L.find(o => o !== main && cr(o.hex, main.hex) > 1.6) || main;
      return [main.hex, acc.hex];
    } catch (e) { return null; }
  }

  // ---------- applying the extras demo.js does not do: logo, WhatsApp number, Get this website ----------
  const skip = el => el.closest('.thvbar,.mepanel,.mpanel,.mreveal,.tdisc,.cmppanel,.tnudge');
  const digits = p => { const d = String(p || '').replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, ''); return d.length === 10 ? '91' + d : ''; };
  const LVN = { basic: 'Essential', mid: 'Growth', enterprise: 'Enterprise' }, LVP = { basic: 'essential', mid: 'growth', enterprise: 'enterprise' };
  const lvOf = () => (document.body.className.match(/\blv-(basic|mid|enterprise)\b/) || [])[1] || 'mid';
  // Style names come from data.js through the page: the studio and the finder set window.THV_STYLES, a sample has its style buttons.
  const STN = new Proxy({}, { get: (o, k) => { if (typeof k !== 'string' || !/^[a-z]{3,12}$/.test(k)) return undefined; const S = window.THV_STYLES || {}; if (S[k]) return S[k].name || S[k]; const b = document.querySelector('.stsw [data-style="' + k + '"]'); return b ? b.textContent.trim() : k[0].toUpperCase() + k.slice(1); } });
  function extras() {
    const me = getMe(), logo = me ? getLogo() : '';
    document.querySelectorAll('.logo').forEach(a => {
      if (skip(a)) return; const sp = a.querySelector('span'); if (!sp) return;
      let im = sp.querySelector('img.mlogo');
      if (logo) { if (!im) { im = document.createElement('img'); im.className = 'mlogo'; im.alt = ''; im.decoding = 'async'; sp.append(im); } if (im.getAttribute('src') !== logo) im.src = logo; a.classList.add('haslogo'); }
      else { if (im) im.remove(); a.classList.remove('haslogo'); }
    });
    const wa = me && digits(me.phone);
    document.querySelectorAll('a[href^="https://wa.me/"]').forEach(a => {
      if (skip(a)) return;
      if (!a.dataset.mo) a.dataset.mo = a.getAttribute('href');
      a.setAttribute('href', wa ? a.dataset.mo.replace(/^https:\/\/wa\.me\/\d+/, 'https://wa.me/' + wa) : a.dataset.mo);
    });
    root.classList.toggle('mine-logo', !!logo);
    // a longer name or a logo can push the menu: let demo.js re-check whether it fits or needs the menu button
    requestAnimationFrame(() => dispatchEvent(new Event('resize')));
  }
  function apply() { if (window.thvApplyMe) window.thvApplyMe(); else window.thvMineColors(getMe()); extras(); }

  // ---------- share link, enquiry links, picture download ----------
  const enc = o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  function shareUrl(path, style) {
    const me = getMe(), u = new URL(path || location.pathname, location.origin);
    u.searchParams.set('style', style || ds.style || 'classic');
    if (me) { const o = { name: me.name }; if (hexOk(me.color)) o.color = me.color; if (hexOk(me.color2)) o.color2 = me.color2; if (FONTS[me.font]) o.font = me.font; u.searchParams.set('me', enc(o)); }
    return u.href;
  }
  const WA = '919712188122';
  function getLinks(ind, slug, lv, style) {
    const me = getMe();
    const text = `Hi THV, I tried "Make it mine" on your sample websites. I would like a ${ind} website at the ${LVN[lv]} level in the ${STN[style || 'classic']} style.` + (me ? ` My business: ${me.name}.` : '') + (me && hexOk(me.color) ? ` My colours: ${me.color}${hexOk(me.color2) ? ' and ' + me.color2 : ''}.` : '');
    return { quote: `/pricing?plan=${LVP[lv]}&i=${encodeURIComponent(slug)}#quote`, wa: `https://wa.me/${WA}?text=${encodeURIComponent(text)}` };
  }
  async function picture(doc) {
    doc = doc || document;
    const me = getMe(); if (!me) return null;
    const cs = (doc.defaultView || window).getComputedStyle(doc.documentElement), v = n => (cs.getPropertyValue(n) || '').trim();
    const P = hexOk(v('--p')) ? v('--p') : '#0B1F3A', A = hexOk(v('--a')) ? v('--a') : P, S = hexOk(v('--s')) ? v('--s') : '#f3f5f8', INK = hexOk(v('--ink')) ? v('--ink') : '#111827';
    const txt = s => { const el = doc.querySelector(s); return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; };
    const tagline = me.tag || txt('.hero .kick') || '', lead = txt('.hero .lead');
    const cta = txt('.hero .btns .btn.pri') || txt('.hcta') || 'Contact us';
    const svcs = [...doc.querySelectorAll('main .card h3, main .pcard h3, main .srow h3, main .ptile h3')].map(e => e.textContent.trim()).filter(Boolean).slice(0, 3);
    const nav = [...doc.querySelectorAll('.top .nav a')].map(a => a.textContent.trim()).slice(0, 5);
    const W = 1200, H = 1500, c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d'), F = 'Inter, "Segoe UI", system-ui, sans-serif';
    const wrap = (s, max, size, weight, y0, x0, lh, lines) => { x.font = `${weight} ${size}px ${F}`; const w = String(s).split(/\s+/); let line = '', y = y0, n = 0; for (let i = 0; i < w.length; i++) { const t = line ? line + ' ' + w[i] : w[i]; if (x.measureText(t).width > max && line) { x.fillText(line, x0, y); y += lh; line = w[i]; if (++n >= lines - 1) { line = w.slice(i).join(' '); while (x.measureText(line + '...').width > max && line.length) line = line.slice(0, -1); if (line !== w.slice(i).join(' ')) line += '...'; break; } } else line = t; } x.fillText(line, x0, y); return y + lh; };
    const rr = (X, Y, w, h, r, fill) => { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); x.fillStyle = fill; x.fill(); };
    x.fillStyle = '#e9edf3'; x.fillRect(0, 0, W, H);
    rr(40, 40, W - 80, H - 80, 22, '#ffffff');
    x.fillStyle = '#f1f3f6'; x.fillRect(40, 62, W - 80, 40); rr(40, 40, W - 80, 44, 22, '#f1f3f6');
    ['#ff5f57', '#febc2e', '#28c840'].forEach((col, i) => { x.beginPath(); x.arc(76 + i * 24, 72, 7, 0, 7); x.fillStyle = col; x.fill(); });
    rr(170, 58, 600, 28, 14, '#ffffff'); x.fillStyle = '#5b6577'; x.font = `500 15px ${F}`; x.fillText((me.name.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'yourbusiness') + '.in', 190, 78);
    // header
    let lx = 80; const logo = getLogo();
    if (logo) { try { const im = await loadImg(logo), k = Math.min(56 / im.height, 160 / im.width); x.drawImage(im, 80, 126, im.width * k, im.height * k); lx = 80 + im.width * k + 16; } catch (e) {} }
    else { rr(80, 126, 52, 52, 10, P); lx = 148; }
    x.fillStyle = INK; x.font = `800 28px ${F}`; let nm = me.name; while (x.measureText(nm).width > 560 - lx && nm.length > 3) nm = nm.slice(0, -1); x.fillText(nm, lx, 162);
    x.font = `500 17px ${F}`; x.fillStyle = '#4c5563'; let nx = 720; nav.slice(0, 4).forEach(t => { if (nx + x.measureText(t).width < 1060) { x.fillText(t, nx, 160); nx += x.measureText(t).width + 26; } });
    // hero
    const g = x.createLinearGradient(40, 210, W - 40, 760); g.addColorStop(0, P); g.addColorStop(1, mix(P, '#000000', .35)); x.fillStyle = g; x.fillRect(40, 210, W - 80, 560);
    x.fillStyle = 'rgba(255,255,255,.85)'; let y = tagline ? wrap(tagline.toUpperCase(), 980, 18, 700, 290, 100, 26, 2) + 10 : 290;
    x.fillStyle = '#ffffff'; y = wrap(me.name, 1000, 72, 800, y + 50, 100, 80, 2);
    x.fillStyle = 'rgba(255,255,255,.9)'; y = wrap(lead, 900, 24, 400, y + 6, 100, 36, 3);
    rr(100, Math.min(y + 14, 680), 300, 62, 12, A); x.fillStyle = '#fff'; x.font = `700 21px ${F}`; let ct = cta; while (x.measureText(ct).width > 260 && ct.length > 3) ct = ct.slice(0, -1); x.fillText(ct, 126, Math.min(y + 14, 680) + 39);
    rr(420, Math.min(y + 14, 680), 260, 62, 12, 'rgba(255,255,255,.16)'); x.fillStyle = '#fff'; x.fillText('WhatsApp us', 456, Math.min(y + 14, 680) + 39);
    // services
    x.fillStyle = INK; x.font = `800 34px ${F}`; x.fillText('Our services', 100, 850);
    (svcs.length ? svcs : ['Service one', 'Service two', 'Service three']).forEach((t, i) => { const X = 100 + i * 340; rr(X, 890, 320, 220, 16, S); rr(X + 24, 914, 48, 48, 10, P); x.fillStyle = INK; wrap(t, 270, 23, 700, 1000, X + 24, 30, 3); });
    // contact band
    rr(100, 1160, W - 200, 150, 18, mix(P, '#000000', .15));
    x.fillStyle = '#fff'; x.font = `800 30px ${F}`; x.fillText('Talk to ' + (me.name.length > 30 ? me.name.slice(0, 30) + '...' : me.name), 140, 1222);
    x.font = `500 22px ${F}`; x.fillText([me.city, me.phone].filter(Boolean).join('  ·  ') || 'Call or WhatsApp us', 140, 1266);
    x.fillStyle = '#5b6577'; x.font = `500 17px ${F}`; x.fillText('A preview of how your website could look, made in your browser by The Harsmit Ventures.', 100, 1390);
    return new Promise(ok => { try { c.toBlob(b => ok(b), 'image/png'); } catch (e) { ok(null); } });
  }
  async function download(doc, btn) {
    const me = getMe(); if (!me) return;
    const old = btn ? btn.innerHTML : '';
    if (btn) { btn.disabled = true; btn.textContent = 'Making your picture...'; }
    const b = await picture(doc);
    if (btn) { btn.disabled = false; btn.innerHTML = old; }
    if (!b) return;
    const u = URL.createObjectURL(b), a = document.createElement('a');
    a.href = u; a.download = (me.name.replace(/[^\w ]+/g, '').trim().replace(/\s+/g, '-') || 'my') + '-website-preview.png';
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000);
  }

  // ---------- "Your website is ready": reveal with confetti (no motion when reduced motion is on) ----------
  function reveal() {
    const me = getMe(); if (!me) return;
    document.querySelectorAll('.mreveal').forEach(r => r.remove());
    const r = document.createElement('div'); r.className = 'mreveal'; r.setAttribute('role', 'status');
    const logo = getLogo();
    r.innerHTML = `<div class="mrcard">${logo ? `<img src="${logo}" alt="">` : '<i class="bi bi-stars" aria-hidden="true"></i>'}<p><b>This is your future website</b><span>${e2(me.name)}${me.city ? ', ' + e2(me.city) : ''}</span></p><button type="button" aria-label="Close"><i class="bi bi-x-lg" aria-hidden="true"></i></button></div>`;
    document.body.append(r);
    const close = () => { r.classList.add('out'); setTimeout(() => r.remove(), 300); };
    r.querySelector('button').addEventListener('click', close); setTimeout(close, 4200);
    if (reduce()) return;
    const cv = document.createElement('canvas'); cv.className = 'mconf'; cv.setAttribute('aria-hidden', 'true'); document.body.append(cv);
    const dpr = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
    const x = cv.getContext('2d'); x.scale(dpr, dpr);
    const cs = getComputedStyle(root), cols = [cs.getPropertyValue('--p').trim() || '#0B1F3A', cs.getPropertyValue('--a').trim() || '#C89930', '#E2B85A', '#ffffff', '#22c55e'];
    const N = Math.min(140, Math.round(innerWidth / 8)), bits = Array.from({ length: N }, () => ({ x: innerWidth / 2 + (Math.random() - .5) * 120, y: innerHeight * .35, vx: (Math.random() - .5) * 13, vy: -Math.random() * 12 - 4, s: 5 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - .5) * .3, c: cols[Math.random() * cols.length | 0] }));
    const t0 = performance.now();
    const tick = t => {
      x.clearRect(0, 0, innerWidth, innerHeight);
      bits.forEach(b => { b.vy += .32; b.vx *= .99; b.x += b.vx; b.y += b.vy; b.r += b.vr; x.save(); x.translate(b.x, b.y); x.rotate(b.r); x.fillStyle = b.c; x.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2); x.restore(); });
      if (t - t0 < 2200) requestAnimationFrame(tick); else cv.remove();
    };
    requestAnimationFrame(tick);
  }

  // ---------- the form: used in the sample panel and in the studio ----------
  function form(host, opt) {
    const me = getRaw();
    host.innerHTML = `<form class="mform" novalidate>
<div class="mpriv"><i class="bi bi-shield-lock" aria-hidden="true"></i><span>Your logo and details never leave your device. Nothing is uploaded or saved by us. Close this page or tap Erase and they are gone.</span><button type="button" class="mbtn ml merase" data-clear><i class="bi bi-eraser" aria-hidden="true"></i> Erase my details</button></div>
<label class="mf">Business name<input name="name" maxlength="40" required autocomplete="organization" placeholder="For example, Patil Dental Care" value="${e2(me.name)}"></label>
<label class="mf">Tagline <small>(optional)</small><input name="tag" maxlength="60" placeholder="For example, Gentle care for the whole family" value="${e2(me.tag)}"></label>
<div class="mrow"><label class="mf">City<input name="city" maxlength="30" autocomplete="address-level2" value="${e2(me.city)}"></label>
<label class="mf">Phone or WhatsApp<input name="phone" type="tel" maxlength="16" autocomplete="tel" inputmode="tel" placeholder="98xxx xxxxx" value="${e2(me.phone)}"></label></div>
<div class="mf mlogo"><span>Your logo <small>(PNG, JPG, SVG or WebP)</small></span><div class="mlrow"><span class="mlprev" data-lprev aria-hidden="true"><i class="bi bi-image"></i></span><label class="mbtn mfile"><input type="file" name="logo" accept="image/png,image/jpeg,image/svg+xml,image/webp,.png,.jpg,.jpeg,.svg,.webp"><i class="bi bi-upload" aria-hidden="true"></i> <span data-lbl>Choose logo</span></label><button type="button" class="mbtn ml" data-lrm hidden>Remove</button></div><p class="mmsg" data-lmsg role="status"></p></div>
<fieldset class="mf mcol"><legend>Brand colours</legend><div class="mcrow">
<label class="mcp"><input type="color" name="color" value="${hexOk(me.color) ? me.color : '#0b5394'}"><span>Main</span></label>
<label class="mcp"><input type="color" name="color2" value="${hexOk(me.color2) ? me.color2 : (hexOk(me.color) ? me.color : '#c89930')}"><span>Accent</span></label>
<button type="button" class="mbtn ml" data-fromlogo disabled><i class="bi bi-magic" aria-hidden="true"></i> From my logo</button><button type="button" class="mbtn ml" data-orig>Sample colours</button></div>
<p class="mmsg" data-cmsg role="status">${hexOk(me.color) ? 'Your colours are on. Text is kept easy to read.' : 'The sample colours are on. Pick yours or take them from your logo.'}</p></fieldset>
<label class="mf">Font style<select name="font"><option value="">Sample font</option>${Object.keys(FONTS).map(k => `<option value="${k}"${me.font === k ? ' selected' : ''}>${FONTS[k][0]}: ${FONTS[k][3]}</option>`).join('')}</select><small>Each font's look is described in the list. Used for headings and text on your website.</small></label>
<div class="mact"><button type="submit" class="mbtn mpri"><i class="bi bi-stars" aria-hidden="true"></i> See my future website</button></div>
<div class="mget"><a class="mbtn mgold" data-get href="/pricing#quote" target="_blank" rel="noopener">I want this website <i class="bi bi-arrow-right" aria-hidden="true"></i></a><a class="mbtn mwa" data-getwa href="https://wa.me/${WA}" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i> Ask THV on WhatsApp</a><p class="mfine">Opens THV's own enquiry form or WhatsApp with your industry, level, style and colours. Your contact details go only if you type and send them yourself.</p></div>
<div class="mmore" data-more hidden><button type="button" class="mbtn ml" data-png><i class="bi bi-download" aria-hidden="true"></i> Download a picture</button><button type="button" class="mbtn ml" data-share><i class="bi bi-link-45deg" aria-hidden="true"></i> Copy share link</button>
<p class="mmsg" data-smsg role="status"></p><p class="mfine">A share link carries only your business name, colours, industry, level and style. Your logo and phone number stay with you.</p></div>
</form>`;
    const f = host.querySelector('form'), el = n => f.elements[n];
    const q = s => f.querySelector(s);
    let logoCols = null, colourSet = hexOk(me.color), t;
    const lprev = () => { const L = getLogo(); q('[data-lprev]').innerHTML = L ? `<img src="${L}" alt="">` : '<i class="bi bi-image"></i>'; q('[data-lrm]').hidden = !L; q('[data-lbl]').textContent = L ? 'Change logo' : 'Choose logo'; };
    const more = () => { q('[data-more]').hidden = !getMe(); };
    const save = () => {
      const o = {};
      ['name', 'tag', 'city'].forEach(k => { const v = el(k).value.replace(/[<>]/g, '').trim(); if (v) o[k] = v.slice(0, k === 'tag' ? 60 : 40); });
      const ph = el('phone').value.replace(/[^\d+ ]/g, '').trim().slice(0, 16); if (ph) o.phone = ph;
      if (colourSet) { o.color = el('color').value; o.color2 = el('color2').value; }
      if (FONTS[el('font').value]) o.font = el('font').value;
      if (o.name) LS.set(KEY, JSON.stringify(o)); else LS.del(KEY);
      if (!o.name && !LS.get(KEY)) { /* nothing to show without a name */ }
      more(); if (opt && opt.change) opt.change(); else apply();
    };
    const soon = () => { clearTimeout(t); t = setTimeout(save, 120); };
    f.addEventListener('change', e => { if (e.target.tagName === 'SELECT') soon(); });
    f.addEventListener('input', e => { if (e.target.type === 'file') return; if (e.target.type === 'color') { colourSet = true; colourMsg(); } soon(); });
    const colourMsg = () => {
      const m = q('[data-cmsg]');
      if (!colourSet) { m.textContent = 'The sample colours are on. Pick yours or take them from your logo.'; return; }
      const P = palette(el('color').value, el('color2').value);
      m.textContent = P.moved ? 'Your colours are on. We made them a little deeper so text stays easy to read.' : 'Your colours are on. Text is kept easy to read.';
    };
    el('logo').addEventListener('change', async e => {
      const file = e.target.files && e.target.files[0], msg = q('[data-lmsg]'); if (!file) return;
      msg.textContent = 'Reading your logo in this browser...';
      try {
        const r = await readLogo(file);
        memLogo = r.src; const kept = LS.set(LOGO, r.src);
        logoCols = r.colours; q('[data-fromlogo]').disabled = !logoCols;
        if (logoCols) { el('color').value = logoCols[0]; el('color2').value = logoCols[1]; colourSet = true; colourMsg(); }
        msg.textContent = (kept ? 'Logo added. It stays on your device until you close this page or tap Erase.' : 'Logo added for now. It goes when you close this page or tap Erase.') + (logoCols ? ' Colours taken from your logo.' : '');
        lprev(); save();
      } catch (err) { msg.textContent = typeof err === 'string' && err !== 'none' ? err : 'This file could not be read. Please try another one.'; }
      e.target.value = '';
    });
    q('[data-lrm]').addEventListener('click', () => { LS.del(LOGO); memLogo = ''; logoCols = null; q('[data-fromlogo]').disabled = true; q('[data-lmsg]').textContent = 'Logo removed.'; lprev(); save(); });
    q('[data-fromlogo]').addEventListener('click', () => { if (!logoCols) return; el('color').value = logoCols[0]; el('color2').value = logoCols[1]; colourSet = true; colourMsg(); save(); });
    q('[data-orig]').addEventListener('click', () => { colourSet = false; colourMsg(); save(); });
    q('[data-clear]').addEventListener('click', () => {
      LS.del(KEY); LS.del(LOGO); memLogo = ''; logoCols = null; colourSet = false; f.reset();
      ['name', 'tag', 'city', 'phone', 'font'].forEach(k => { el(k).value = ''; }); el('color').value = '#0b5394'; el('color2').value = '#c89930';
      q('[data-fromlogo]').disabled = true; q('[data-lmsg]').textContent = ''; q('[data-smsg]').textContent = ''; colourMsg(); lprev(); more();
      q('[data-cmsg]').textContent = 'Erased. Your name, logo, details and colours are gone from this page.';
      if (opt && opt.change) opt.change(); else apply();
      el('name').focus();
    });
    f.addEventListener('submit', e => {
      e.preventDefault(); clearTimeout(t); save();
      if (!el('name').value.trim()) { el('name').focus(); q('[data-cmsg]').textContent = 'Please type your business name first.'; return; }
      if (opt && opt.done) opt.done(); reveal();
    });
    q('[data-png]').addEventListener('click', e => download(opt && opt.doc ? opt.doc() : document, e.currentTarget));
    q('[data-share]').addEventListener('click', async () => {
      const u = opt && opt.share ? opt.share() : shareUrl(), m = q('[data-smsg]');
      try { await navigator.clipboard.writeText(u); m.textContent = 'Link copied. It has your name and colours, never your logo or phone.'; }
      catch (x) { m.innerHTML = 'Copy this link: <input readonly class="mlink" value="' + e2(u) + '">'; const i = m.querySelector('input'); i.focus(); i.select(); }
    });
    lprev(); more();
    return { form: f, links: L => { q('[data-get]').href = L.quote; q('[data-getwa]').href = L.wa; }, refresh: () => { lprev(); more(); } };
  }

  window.THVMine = { hand, getMe, getLogo, apply, extras, form, reveal, picture, download, shareUrl, getLinks, palette, cr, FONTS, readLogo, okLogo, okOrigin, cleanMe };

  // ---------- on a sample page: the "Make it mine" panel ----------
  if (ds.brand) {
    document.addEventListener('DOMContentLoaded', () => {
      // demo.js has run: wrap its apply so the logo and WhatsApp number follow every change
      const base = window.thvApplyMe;
      if (base && !base.mine) { window.thvApplyMe = Object.assign(() => { base(); extras(); }, { mine: 1 }); }
      extras();
      addEventListener('storage', e => { if (e.key === LOGO || e.key === KEY) extras(); });
      const btn = document.querySelector('[data-me]'); if (!btn) return;
      const pan = document.createElement('section');
      pan.className = 'mpanel'; pan.hidden = true; pan.id = 'mpanel'; pan.setAttribute('aria-labelledby', 'mpanelh');
      pan.innerHTML = `<div class="mph"><h2 id="mpanelh">Make it mine</h2><p>See this sample as your own website.</p><button type="button" class="mx" data-mx aria-label="Close"><i class="bi bi-x-lg" aria-hidden="true"></i></button></div><div data-mhost></div><a class="mstudio" href="/make-it-mine?i=${encodeURIComponent(location.pathname.split('/')[1] || '')}&amp;l=${lvOf()}"><i class="bi bi-phone" aria-hidden="true"></i> Try other industries and see it on a phone, tablet and laptop</a>`;
      (document.querySelector('.thvbar') || document.body.firstElementChild).after(pan);
      btn.setAttribute('aria-controls', 'mpanel');
      const slug = location.pathname.split('/')[1] || '';
      const F = form(pan.querySelector('[data-mhost]'), { change: () => { apply(); links(); }, done: () => { if (innerWidth < 1100) open(false); } });
      const links = () => F.links(getLinks(ds.ind || 'business', slug, lvOf(), ds.style));
      links();
      new MutationObserver(links).observe(root, { attributes: true, attributeFilter: ['data-style'] });
      const open = v => {
        pan.hidden = !v; btn.setAttribute('aria-expanded', String(v)); root.classList.toggle('mine-open', v);
        dispatchEvent(new Event('resize'));   // the header menu re-checks whether it fits next to the docked panel
        if (v) { const c = document.querySelector('[data-cmppanel]'); if (c && !c.hidden) c.hidden = true; links(); F.refresh(); pan.querySelector('input').focus({ preventScroll: true }); }
      };
      btn.addEventListener('click', () => open(pan.hidden));
      pan.querySelector('[data-mx]').addEventListener('click', () => { open(false); btn.focus(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && !pan.hidden) { open(false); btn.focus(); } });
      try { if (new URLSearchParams(location.search).get('mine') === '1') open(true); } catch (e) {}
    });
  }
})();

// Home hero text stays in view beside the tall finder: start it just below whatever header is stuck at the top
// (the main site's header is taller than this page's own), and only when the text fits the screen, so nothing is covered or cut off.
(function () {
  var t = document.querySelector('.intro .ig > div:first-child');
  if (!t) return;
  function fit() {
    var hb = 0;
    document.querySelectorAll('header, nav, [class*="header"], [class*="topbar"], [class*="subnav"], .wmn').forEach(function (h) {
      if (t.contains(h) || h.contains(t)) return;
      var s = getComputedStyle(h);
      if (s.position !== 'sticky' && s.position !== 'fixed') return;
      var r = h.getBoundingClientRect();
      if (!r.height || r.width < innerWidth / 2) return;
      hb = Math.max(hb, (parseFloat(s.top) || 0) + r.height);
    });
    var top = hb + 24, z = t.currentCSSZoom || 1;
    // sticky top is in the page's own (possibly zoomed) units, the header is measured on screen
    t.style.setProperty('--stk', Math.round(top / z) + 'px');
    t.classList.toggle('nostk', t.getBoundingClientRect().height + top + 16 > innerHeight);
  }
  fit();
  addEventListener('resize', fit);
  addEventListener('load', fit);
  setTimeout(fit, 1200);
})();
