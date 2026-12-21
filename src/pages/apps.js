// Mobile app demo: apps.html. Two phone frames (Android and iPhone) take the chosen industry's colours, icon, brand and services.
module.exports = ctx => {
  const { D, esc, waLink, ready, shell } = ctx;
  const inr = n => '₹' + Number(n).toLocaleString('en-IN');
  const U = require('../usd.js');   // ₹ / $ switch for the app prices
  const groups = {};
  D.industries.forEach(x => { if (ready[x.slug]) (groups[x.group] = groups[x.group] || []).push(x); });
  const modeOf = (I, g) => /^(order|start a tiffin)/i.test(I.cta) || (g === 'Retail' && !/^book/i.test(I.cta)) ? 'order' : /^(book|reserve|schedule|plan your visit)/i.test(I.cta) ? 'book' : 'enq';
  const data = {};
  for (const x of D.industries) {
    const I = ready[x.slug]; if (!I) continue;
    data[x.slug] = { n: x.name, g: x.group, b: I.brand, sh: I.short, c: I.city, i: I.icon, p: I.p, s: I.s, a: I.a, t: I.tagline, cta: I.cta, m: modeOf(I, x.group),
      cat: /Retail|Food|Online shops/.test(x.group) ? 'Catalogue' : 'Services', sv: I.services.slice(0, 6), of: (I.jobs || []).slice(0, 4), ot: I.extraTitle };
  }
  const opts = Object.entries(groups).map(([g, list]) => `<optgroup label="${esc(g)}">${list.map(x => `<option value="${x.slug}"${x.slug === 'clinic' ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</optgroup>`).join('');
  const phone = (os, name) => `<figure class="phw"><div class="ph ${os}" data-phone="${os}"><div class="ph-scr"><div class="ph-sb" aria-hidden="true"><span>${os === 'ios' ? '9:41' : '10:24'}</span>${os === 'ios' ? '<i class="ph-isl"></i>' : '<i class="ph-cam"></i>'}<span class="ph-ic"><i class="bi bi-reception-4"></i><i class="bi bi-wifi"></i><i class="bi bi-battery-full"></i></span></div><div class="ph-toast" data-toast role="status" aria-live="polite" hidden></div><div class="ph-app" data-app></div><nav class="ph-tabs" role="tablist" aria-label="${name} app tabs" data-tabs></nav>${os === 'ios' ? '<i class="ph-home" aria-hidden="true"></i>' : ''}</div></div><figcaption><i class="bi ${os === 'ios' ? 'bi-apple' : 'bi-android2'}" aria-hidden="true"></i> ${name}</figcaption></figure>`;
  const A = k => D.addons.find(a => a[0] === k);
  const card = k => { const [, icon, name, desc, price, , o = {}] = A(k); return `<article class="plan"><h3><i class="bi ${icon}" aria-hidden="true"></i> ${esc(name)}</h3><p class="best">${esc(desc)}</p><p class="amt">${o.from ? '<small>from </small>' : ''}${U.m(price, 'addon.' + k)}<small>${U.tax(' + GST', 'sp')}</small></p><p class="gst">${U.alt(`One-time, ${inr(Math.round(price * 1.18))} with 18% GST`, 'One-time')}</p>${o.note ? `<p class="excl"><i class="bi bi-info-circle" aria-hidden="true"></i> ${/₹/.test(o.note) ? U.alt(esc(o.note), esc(U.note(k, o.note))) : esc(o.note)}</p>` : ''}<div class="pbtn"><a class="hb gold" href="index.html#quote">Get a quote</a></div></article>`; };
  const steps = [
    ['bi-chat-square-text', 'Tell us what you need', 'Choose Android only, both stores or a custom app. Share your logo, colours and the screens you want.'],
    ['bi-phone', 'We build it', 'Your website becomes an app with your icon, a bottom menu and push notifications. Custom apps get the features agreed in your quotation.'],
    ['bi-check2-square', 'You test it on your phone', 'We send you a test version. Try it, tell us what to change, and we fix it.'],
    ['bi-shop', 'We publish it to the stores', 'We submit the app from your own Google Play and Apple developer accounts. Store review times are set by Google and Apple.']
  ];
  const body = `
<section class="aphero"><div class="w">
<p class="akick"><i class="bi bi-phone" aria-hidden="true"></i> Mobile apps for your business</p>
<h1>Your business, as an app on their phone</h1>
<p class="alead">Pick an industry and tap around two sample apps, one Android and one iPhone. Both use that business's colours, icon and services. All brands here are fictional.</p>
<div class="apbar"><label class="fd" for="aind"><span>Industry</span><select id="aind" data-ind>${opts}</select></label><button type="button" class="hb gold" data-push><i class="bi bi-bell" aria-hidden="true"></i> Send a test notification</button></div>
</div></section>
<section class="apstage" data-stage><div class="w">
<div class="phones">${phone('android', 'Android')}${phone('ios', 'iPhone')}</div>
<p class="afine"><i class="bi bi-info-circle" aria-hidden="true"></i> Sample apps for fictional businesses. Bookings, orders and enquiries here are not sent anywhere.</p>
</div></section>
<section class="aplist"><div class="w alg">
<div><h2>How it looks on the store</h2><p class="lead">Your app gets its own listing with your icon, name and screenshots. Switch between the two stores to see both.</p>
<div class="stsw2" role="group" aria-label="Store"><button type="button" data-store="play" aria-pressed="true"><i class="bi bi-google-play" aria-hidden="true"></i> Google Play</button><button type="button" data-store="apple" aria-pressed="false"><i class="bi bi-apple" aria-hidden="true"></i> App Store</button></div></div>
<div class="store play" data-listing>
<div class="sthead"><span class="sticon" data-sicon><i class="bi" aria-hidden="true"></i></span><div class="stt"><h3 data-sname>App</h3><p data-sdev></p><span class="stbadge">Sample</span></div></div>
<ul class="stmeta"><li><b data-scat></b><span>Category</span></li><li><b>Free</b><span>Price</span></li><li><b>Not live</b><span>Sample listing</span></li></ul>
<button type="button" class="stget" aria-disabled="true" data-sget>Install</button>
<p class="stmsg" data-smsg hidden>This is a sample listing, so there is nothing to install.</p>
<h4>Screenshots</h4>
<div class="shots" data-shots tabindex="0" role="region" aria-label="Sample screenshots"></div>
<h4>About this app</h4><p class="stabout" data-sabout></p>
</div>
</div></section>
<section class="pricing" id="prices"><div class="w">
<h2>App prices</h2>${U.sw()}<p class="lead">Fixed prices${U.tax(', plus 18% GST', 'i')}. Store developer fees are paid by you directly to Google and Apple.</p>
<div class="pgrid">${['app', 'appboth', 'appcustom'].map(card).join('')}</div>
<p class="exclbar"><i class="bi bi-exclamation-circle" aria-hidden="true"></i><span><b>Store fees are billed separately.</b> Apple charges USD 99 a year for its developer account. Google Play charges a one-time USD 25. These go straight to Apple and Google, not to us.</span></p>
</div></section>
<section class="apsteps"><div class="w">
<h2>How we deliver your app</h2>
<ol class="asteps">${steps.map(([i, h, p], k) => `<li><span class="asn">${k + 1}</span><i class="bi ${i}" aria-hidden="true"></i><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>
</div></section>
<section class="apcta"><div class="w acta"><div><h2>Want an app for your business?</h2><p>Tell us about your business and we will send a fixed quote.</p></div><div class="abtns"><a class="hb gold" href="index.html#quote">Get a quote</a><a class="hb line" href="${waLink('Hi THV, I saw the mobile app demo and want an app for my business.')}" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i> Ask on WhatsApp</a></div></div></section>
<noscript><p class="w afine">Turn on JavaScript to try the sample apps.</p></noscript>
<script type="application/json" id="appdata">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
  return [{ path: 'apps.html', html: shell.page({ title: 'Mobile app demo · The Harsmit Ventures', desc: `Try sample Android and iPhone apps for ${D.industries.length} industries, see a store listing, and check fixed app prices from The Harsmit Ventures.`, body, css: ['apps.css'], script: `${U.script}<script>(${client.toString()})()</script>` }) }];
};

// Runs in the browser (inlined into apps.html). Keep it self-contained.
function client() {
  const DATA = JSON.parse(document.getElementById('appdata').textContent);
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stage = $('[data-stage]'), sel = $('[data-ind]'), listing = $('[data-listing]');
  const ICONS = ['bi-stars', 'bi-lightning-charge', 'bi-gem', 'bi-award', 'bi-bookmark-heart', 'bi-patch-check'];
  const days = (() => { const out = [], d = new Date(); for (let k = 0; k < 4; k++) { const x = new Date(d.getTime() + k * 864e5); out.push(k === 0 ? 'Today' : k === 1 ? 'Tomorrow' : x.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric' })); } return out; })();
  let X = null;
  const tabsOf = X => [['home', 'Home', 'bi-house'], ['cat', X.cat, 'bi-grid'], ['go', X.m === 'order' ? 'Order' : X.m === 'book' ? 'Book' : 'Enquire', X.m === 'order' ? 'bi-bag' : X.m === 'book' ? 'bi-calendar-check' : 'bi-send'], ['off', 'Offers', 'bi-tag']];
  const chipRow = (name, list) => `<div class="pa-chips" role="radiogroup" aria-label="${esc(name)}">${list.map((t, k) => `<button type="button" role="radio" aria-checked="${k === 0}" class="pa-chip">${esc(t)}</button>`).join('')}</div>`;
  const screens = (X, os) => {
    const svc = X.sv.map((s, k) => ({ n: s[0], d: s[1], i: k === 0 ? X.i : ICONS[k % ICONS.length] }));
    const offer = X.of[0];
    const goLbl = X.m === 'order' ? 'Place order' : X.m === 'book' ? 'Confirm booking' : 'Send enquiry';
    const opts = svc.map(s => `<option>${esc(s.n)}</option>`).join('');
    const form = X.m === 'order'
      ? `<label class="pa-lb">Item<select data-svc>${opts}</select></label><div class="pa-lb">Quantity<div class="pa-qty"><button type="button" data-q="-1" aria-label="One less">-</button><output data-qv>1</output><button type="button" data-q="1" aria-label="One more">+</button></div></div><div class="pa-lb">Get it by${chipRow('Get it by', ['Home delivery', 'Store pickup'])}</div>`
      : X.m === 'book'
        ? `<label class="pa-lb">Service<select data-svc>${opts}</select></label><div class="pa-lb">Day${chipRow('Day', days)}</div><div class="pa-lb">Time${chipRow('Time', ['10:00 am', '12:30 pm', '4:00 pm', '6:30 pm'])}</div>`
        : `<label class="pa-lb">About<select data-svc>${opts}</select></label><label class="pa-lb">Message<textarea rows="2" placeholder="A line about what you need"></textarea></label><div class="pa-lb">Reply by${chipRow('Reply by', ['WhatsApp', 'Call'])}</div>`;
    return {
      home: `<div class="pa-bar"><span class="pa-logo"><i class="bi ${X.i}" aria-hidden="true"></i></span><b>${esc(X.sh)}</b><i class="bi bi-bell pa-bell" aria-hidden="true"></i></div>
<div class="pa-body"><p class="pa-hi">Welcome back</p><div class="pa-hero"><p>${esc(X.t)}</p><button type="button" class="pa-btn light" data-go="go">${esc(X.cta)}</button></div>
<h2 class="pa-h">Popular</h2><div class="pa-grid">${svc.slice(0, 4).map(s => `<button type="button" class="pa-tile" data-go="cat"><i class="bi ${s.i}" aria-hidden="true"></i><span>${esc(s.n)}</span></button>`).join('')}</div>
${offer ? `<button type="button" class="pa-offer" data-go="off"><i class="bi bi-tag-fill" aria-hidden="true"></i><span><b>${esc(offer[0])}</b><small>${esc(offer[2] || '')}</small></span><i class="bi bi-chevron-right" aria-hidden="true"></i></button>` : ''}</div>`,
      cat: `<div class="pa-bar"><b>${esc(X.cat)}</b><i class="bi bi-search pa-bell" aria-hidden="true"></i></div><div class="pa-body"><ul class="pa-list">${svc.map((s, k) => `<li><span class="pa-li"><i class="bi ${s.i}" aria-hidden="true"></i></span><span class="pa-lt"><b>${esc(s.n)}</b><small>${esc(s.d)}</small></span><button type="button" class="pa-mini" data-go="go" data-pick="${k}" aria-label="${esc((X.m === 'order' ? 'Order ' : X.m === 'book' ? 'Book ' : 'Ask about ') + s.n)}">${X.m === 'order' ? 'Add' : X.m === 'book' ? 'Book' : 'Ask'}</button></li>`).join('')}</ul></div>`,
      go: `<div class="pa-bar"><b>${esc(X.cta)}</b></div><div class="pa-body"><form class="pa-form" data-form>${form}<button type="submit" class="pa-btn">${goLbl}</button></form><div class="pa-done" data-done hidden><i class="bi bi-check-circle-fill" aria-hidden="true"></i><b>${X.m === 'order' ? 'Order placed' : X.m === 'book' ? 'Booking confirmed' : 'Enquiry sent'}</b><p>This is a sample app, so nothing was actually sent.</p><button type="button" class="pa-btn ghost" data-again>Start again</button></div></div>`,
      off: `<div class="pa-bar"><b>Offers</b></div><div class="pa-body"><div class="pa-me"><i class="bi bi-person-circle" aria-hidden="true"></i><span><b>Guest</b><small>Sample account</small></span></div><h2 class="pa-h">${esc(X.ot)}</h2>${X.of.length ? X.of.map(o => `<div class="pa-card"><b>${esc(o[0])}</b><small>${esc(o[1])}</small>${o[2] ? `<span class="pa-price">${esc(o[2])}</span>` : ''}</div>`).join('') : '<p class="pa-empty">New offers appear here.</p>'}</div>`
    };
  };
  const show = (ph, key) => {
    $$('[data-scr]', ph).forEach(s => { s.hidden = s.dataset.scr !== key; });
    $$('[role=tab]', ph).forEach(t => { const on = t.dataset.tab === key; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
    $('[data-app]', ph).scrollTop = 0;
  };
  const build = ph => {
    const os = ph.dataset.phone, S = screens(X, os), id = os + '-';
    $('[data-app]', ph).innerHTML = Object.entries(S).map(([k, h]) => `<section class="pa-scr" data-scr="${k}" id="${id}${k}" role="tabpanel" aria-label="${k}"${k === 'home' ? '' : ' hidden'}>${h}</section>`).join('');
    $('[data-tabs]', ph).innerHTML = tabsOf(X).map(([k, n, i]) => `<button type="button" role="tab" data-tab="${k}" aria-controls="${id}${k}"><i class="bi ${i}" aria-hidden="true"></i><span>${esc(n)}</span></button>`).join('');
    show(ph, 'home');
  };
  $$('[data-phone]').forEach(ph => {
    ph.addEventListener('click', e => {
      const t = e.target.closest('[data-tab],[data-go],[data-q],[data-again],.pa-chip,[data-toast]');
      if (!t) return;
      if (t.dataset.tab) return show(ph, t.dataset.tab);
      if (t.matches('[data-toast]')) { hideToast(ph); return show(ph, 'off'); }
      if (t.dataset.go) { show(ph, t.dataset.go); if (t.dataset.pick) $('[data-svc]', ph).selectedIndex = +t.dataset.pick; return; }
      if (t.dataset.q) { const o = $('[data-qv]', ph); o.textContent = Math.max(1, Math.min(20, +o.textContent + +t.dataset.q)); return; }
      if (t.matches('[data-again]')) { $('[data-form]', ph).hidden = false; $('[data-done]', ph).hidden = true; return; }
      if (t.matches('.pa-chip')) $$('.pa-chip', t.parentElement).forEach(c => c.setAttribute('aria-checked', String(c === t)));
    });
    ph.addEventListener('keydown', e => {
      const t = e.target.closest('[role=tab]'); if (!t || !/Arrow(Left|Right)/.test(e.key)) return;
      const tabs = $$('[role=tab]', ph), k = (tabs.indexOf(t) + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
      show(ph, tabs[k].dataset.tab); tabs[k].focus();
    });
    ph.addEventListener('submit', e => {
      e.preventDefault(); const f = e.target; f.hidden = true; $('[data-done]', ph).hidden = false;
      const svc = $('[data-svc]', f).value;
      toast(ph, X.m === 'order' ? ['Order update', `Your ${svc} order is confirmed. Sample only.`] : X.m === 'book' ? ['Booking confirmed', `${svc}: see you soon. Sample only.`] : ['Enquiry received', `We will reply about ${svc} shortly. Sample only.`]);
    });
  });
  const timers = new WeakMap();
  const hideToast = ph => { const t = $('[data-toast]', ph); t.classList.remove('in'); clearTimeout(timers.get(ph)); timers.set(ph, setTimeout(() => { t.hidden = true; }, reduce ? 0 : 300)); };
  const toast = (ph, [h, p]) => {
    const t = $('[data-toast]', ph); clearTimeout(timers.get(ph));
    t.innerHTML = `<button type="button" class="pt"><span class="pt-ic"><i class="bi ${X.i}" aria-hidden="true"></i></span><span class="pt-tx"><small>${esc(X.sh)} · now</small><b>${esc(h)}</b><span>${esc(p)}</span></span></button>`;
    t.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('in')));
    timers.set(ph, setTimeout(() => hideToast(ph), 5500));
  };
  const pushAll = () => {
    const o = X.of[0];
    const msgs = [o ? ['New offer', `${o[0]}${o[2] ? ', ' + o[2] : ''}. Tap to see it.`] : ['Hello from ' + X.sh, 'See what is new this week.'],
      X.m === 'order' ? ['Order update', 'Your order is out for delivery.'] : X.m === 'book' ? ['Reminder', `Your ${X.sv[0][0]} visit is tomorrow at 10:00 am.`] : ['New reply', 'We have answered your enquiry.']];
    $$('[data-phone]').forEach((ph, k) => toast(ph, msgs[k % 2]));
  };

  const store = () => {
    $('[data-sicon] i').className = 'bi ' + X.i;
    $('[data-sname]').textContent = X.b;
    $('[data-sdev]').textContent = X.b + ' (sample developer)';
    $('[data-scat]').textContent = X.g;
    $('[data-sabout]').textContent = `${X.t}. Browse ${X.cat.toLowerCase()}, ${X.m === 'order' ? 'order' : X.m === 'book' ? 'book' : 'send an enquiry'} in a few taps and get offers as notifications. ${X.b} is a fictional business made for this sample.`;
    const caps = [['Home', X.t, X.i], [X.cat, X.sv.slice(0, 3).map(s => s[0]).join(', '), 'bi-grid'], [X.cta, 'In a few taps', 'bi-calendar-check'], ['Offers', X.of[0] ? X.of[0][0] : 'Offers and alerts', 'bi-tag'], ['Alerts', 'Push notifications', 'bi-bell']];
    $('[data-shots]').innerHTML = caps.map(([h, p, i]) => `<figure class="shot2"><div class="sh2"><i class="bi ${i}" aria-hidden="true"></i><b>${esc(h)}</b><span>${esc(p)}</span><u></u><u></u><u></u></div></figure>`).join('');
    $('[data-smsg]').hidden = true;
  };
  $('[data-sget]').addEventListener('click', () => { $('[data-smsg]').hidden = false; });
  $$('[data-store]').forEach(b => b.addEventListener('click', () => {
    $$('[data-store]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    listing.classList.toggle('play', b.dataset.store === 'play'); listing.classList.toggle('apple', b.dataset.store === 'apple');
    $('[data-sget]').textContent = b.dataset.store === 'play' ? 'Install' : 'Get';
  }));

  const load = slug => {
    if (!DATA[slug]) slug = DATA.clinic ? 'clinic' : Object.keys(DATA)[0];
    X = DATA[slug]; sel.value = slug;
    [stage, listing].forEach(el => { el.style.setProperty('--p', X.p); el.style.setProperty('--s', X.s); el.style.setProperty('--a', X.a); });
    $$('[data-phone]').forEach(ph => { build(ph); clearTimeout(timers.get(ph)); const t = $('[data-toast]', ph); t.classList.remove('in'); t.hidden = true; }); store();
  };
  sel.addEventListener('change', () => {
    load(sel.value);
    const u = new URL(location.href); u.searchParams.set('i', sel.value); history.replaceState(null, '', u);
    setTimeout(pushAll, reduce ? 0 : 600);
  });
  $('[data-push]').addEventListener('click', pushAll);
  load(new URLSearchParams(location.search).get('i') || 'clinic');
  setTimeout(pushAll, 1400);
}
