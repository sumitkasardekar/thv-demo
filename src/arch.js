// Layout families: each industry group gets its own hero, header treatment, section layouts and artwork,
// and a second variant inside the group so neighbouring industries do not look alike.
module.exports = ({ D, esc, waLink, scene, sec, head2, cards }) => {
  const FAM = { 'Retail': 'shop', 'Healthcare': 'care', 'Food & Hospitality': 'menu', 'Property': 'estate', 'Professional': 'editorial', 'Education': 'campus', 'Lifestyle': 'studio', 'Industry & B2B': 'industrial', 'Services': 'service' };
  FAM['Online shops'] = 'shop'; // online-shop template, see src/shop.js
  Object.assign(FAM, { 'Technology & Startups': 'editorial', 'Creators & Personal Brands': 'studio', 'Media & Entertainment': 'studio', 'Travel & Tourism': 'menu', 'Agriculture': 'industrial', 'Automotive': 'shop' }); // new categories, 31 Dec 2026
  FAM['Events & Communities'] = 'editorial'; // networking clubs, founder meetups, conferences; some samples pick another family in src/sig
  const pos = {};
  D.industries.forEach(x => { pos[x.group] = (pos[x.group] || 0); x._v = pos[x.group]++ % 2; });
  const meta = slug => D.industries.find(x => x.slug === slug) || { group: 'Services', _v: 0 };
  const famOf = I => (I.look && I.look.family) || FAM[meta(I.slug).group] || 'service';
  const grp = I => meta(I.slug).group;
  // Groups added in Dec 2026 borrow a family's layout but not its wording (no "Practice areas" or "members" for them).
  const BORROWED = new Set(['Technology & Startups', 'Creators & Personal Brands', 'Media & Entertainment', 'Travel & Tourism', 'Agriculture', 'Automotive', 'Events & Communities']);
  // Only memberships say "members": gyms, yoga, martial arts, dance and similar.
  const MEMBERS = /gym|yoga|martial|dance|fitness|club|sports|swim|kidsactivity/;
  const native = (I, f) => FAM[grp(I)] === f && !BORROWED.has(grp(I));
  const statStrip = I => `<div class="astrip"><div class="wrap">${I.stats.slice(0, 3).map(([n, l]) => `<span><b>${esc(n)}</b> ${esc(l.toLowerCase())}</span>`).join('')}</div></div>`;
  const varOf = I => (I.look && I.look.v !== undefined) ? I.look.v : meta(I.slug)._v;

  const MSG = `<p class="fmsg" role="status" hidden>Thank you. On a real website this goes straight to the owner's email and WhatsApp.</p>`;
  const opts = I => I.services.map(x => `<option>${esc(x[0])}</option>`).join('');
  // Optional per-industry hero form fields (I.qform: [{ name, label, type: 'select' | 'text' | 'number' | 'tel', options?, mode?, auto?, req? }]).
  // A select without options lists the industry's services. Industries without qform keep the default fields.
  const qfields = I => I.qform ? I.qform.map(f => `<label>${esc(f.label)}${f.type === 'select' ? `<select name="${esc(f.name)}">${f.options ? f.options.map(o => `<option>${esc(o)}</option>`).join('') : opts(I)}</select>` : `<input name="${esc(f.name)}" type="${esc(f.type || 'text')}"${f.mode ? ` inputmode="${esc(f.mode)}"` : ''}${f.auto ? ` autocomplete="${esc(f.auto)}"` : ''}${f.req ? ' required' : ''}>`}</label>`).join('') : '';
  const wa = I => `<a class="btn sec" href="${waLink(`Hi ${I.short}, I saw your website`)}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> WhatsApp us</a>`;
  const cta = I => `<a class="btn pri" href="contact.html">${esc(I.cta)}</a>`;
  const stats = (I, cls = 'stats') => `<div class="${cls}">${I.stats.map(([n, l]) => `<div><b class="num" data-n="${esc(n)}">${esc(n)}</b><span>${esc(l)}</span></div>`).join('')}</div>`;
  const rv = i => `rv" style="--d:${i * 60}ms`;
  const two = n => String(n + 1).padStart(2, '0');
  const ICONS = ['bi-stars', 'bi-bag-check', 'bi-tag', 'bi-truck', 'bi-gift', 'bi-shield-check'];

  // ---------- artwork (inline SVG, coloured by the industry palette) ----------
  const art = {
    skyline: () => `<svg class="art" viewBox="0 0 600 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${[[0, 120, 70], [80, 60, 60], [150, 150, 90], [250, 30, 70], [330, 110, 80], [420, 70, 60], [490, 140, 110]].map(([x, y, w], i) => `<rect x="${x}" y="${y}" width="${w}" height="${260 - y}" style="fill:${i % 2 ? 'var(--p)' : 'color-mix(in srgb,var(--p) 70%,#fff)'};opacity:${.55 + (i % 3) * .15}"/>${Array.from({ length: Math.floor((240 - y) / 26) }, (_, r) => `<rect x="${x + 12}" y="${y + 14 + r * 26}" width="${w - 24}" height="8" style="fill:#fff;opacity:.35"/>`).join('')}`).join('')}</svg>`,
    blueprint: () => `<svg class="art" viewBox="0 0 400 300" aria-hidden="true"><g style="fill:none;stroke:currentColor;stroke-width:1.5;opacity:.55"><circle cx="200" cy="150" r="110"/><circle cx="200" cy="150" r="70"/><circle cx="200" cy="150" r="18"/>${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, c = Math.cos(a), s = Math.sin(a); return `<line x1="${200 + c * 70}" y1="${150 + s * 70}" x2="${200 + c * 110}" y2="${150 + s * 110}"/>`; }).join('')}<rect x="20" y="20" width="360" height="260" stroke-dasharray="6 6"/><line x1="0" y1="150" x2="400" y2="150" stroke-dasharray="2 6"/><line x1="200" y1="0" x2="200" y2="300" stroke-dasharray="2 6"/></g></svg>`,
    blob: () => `<svg class="art" viewBox="0 0 400 400" aria-hidden="true"><path d="M318 96c41 45 52 121 19 176s-103 92-170 80S41 289 34 222 64 92 121 60s156-9 197 36z" style="fill:var(--s)"/><circle cx="300" cy="80" r="34" style="fill:var(--a);opacity:.85"/><circle cx="86" cy="320" r="18" style="fill:var(--p)"/><path d="M60 120c40-30 80 30 120 0s80 30 120 0" style="fill:none;stroke:var(--p);stroke-width:5;stroke-linecap:round"/></svg>`,
    plate: () => `<svg class="art" viewBox="0 0 400 400" aria-hidden="true"><g style="fill:none;stroke:currentColor;opacity:.25">${[180, 150, 120].map(r => `<circle cx="200" cy="200" r="${r}" stroke-width="1.2"/>`).join('')}</g><circle cx="200" cy="200" r="96" style="fill:var(--a);opacity:.9"/><circle cx="200" cy="200" r="60" style="fill:none;stroke:#fff;stroke-width:2;opacity:.6"/></svg>`,
    pulse: () => `<svg class="art" viewBox="0 0 400 120" aria-hidden="true"><path d="M0 70h120l18-40 24 80 22-60 14 20h202" style="fill:none;stroke:var(--a);stroke-width:4;stroke-linecap:round;stroke-linejoin:round"/></svg>`,
    rings: () => `<svg class="art" viewBox="0 0 300 300" aria-hidden="true"><circle cx="150" cy="150" r="130" style="fill:none;stroke:var(--a);stroke-width:18;stroke-dasharray:500 400;opacity:.9"/><circle cx="150" cy="150" r="95" style="fill:none;stroke:var(--p);stroke-width:10;stroke-dasharray:300 300"/><circle cx="150" cy="150" r="60" style="fill:var(--s)"/></svg>`,
  };

  // ---------- strip above the header ----------
  const strip = I => {
    const f = famOf(I);
    if ((f === 'shop' || f === 'care' || f === 'industrial') && !native(I, f)) return statStrip(I);
    if (f === 'shop') return `<div class="astrip"><div class="wrap"><span><i class="bi bi-truck"></i> Home delivery across ${esc(I.city)}</span><span><i class="bi bi-shield-check"></i> Genuine products with bill</span><span><i class="bi bi-clock"></i> Open 7 days</span></div></div>`;
    if (f === 'care') return `<div class="astrip"><div class="wrap"><span><i class="bi bi-telephone"></i> Appointments: ${esc(D.thvPhone)}</span><span><i class="bi bi-clock"></i> Mon to Sat, 9 am to 8 pm</span></div></div>`;
    if (f === 'industrial') return `<div class="astrip"><div class="wrap"><span>ISO-style quality process</span><span>Pan-India dispatch</span><span>Datasheets on request</span></div></div>`;
    return '';
  };

  // ---------- heroes ----------
  const shopHero = (I, lv) => `<section class="hero h-shop"><div class="wrap"><div class="banner ${varOf(I) ? 'flip' : ''}">
<div class="htext"><p class="kick">${esc(I.tagline)}</p><h1>${esc(I.brand)}</h1><p class="lead">${esc(I.intro)}</p><div class="btns">${cta(I)}${wa(I)}</div></div>
<div class="tiles">${I.segments.slice(0, 4).map(([t], i) => `<a class="tile t${i}" href="contact.html"><i class="bi ${i === 0 ? I.icon : ICONS[i]}"></i><span>${esc(t)}</span></a>`).join('')}</div></div>
${lv !== 'basic' ? stats(I, 'stats chips') : ''}</div></section>`;

  const careHero = (I, lv) => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], slots = ['10:00 am', '11:30 am', '4:00 pm', '6:30 pm'];
    return `<section class="hero h-care"><div class="wrap hgrid ${varOf(I) ? 'flip' : ''}">
<div class="htext"><p class="kick"><i class="bi ${I.icon}"></i> ${esc(I.tagline)}</p><h1>${esc(I.brand)}</h1><p class="lead">${esc(I.intro)}</p>
<ul class="badges"><li><i class="bi bi-shield-plus"></i>Qualified team</li><li><i class="bi bi-calendar-check"></i>Book by phone or WhatsApp</li><li><i class="bi bi-geo-alt"></i>${esc(I.city)}</li></ul>${art.pulse()}</div>
<form class="appt" data-form novalidate><h2>${esc(I.cta)}</h2><label>For<select name="s">${opts(I)}</select></label>
<fieldset><legend>Day</legend><div class="chips">${days.map((d, i) => `<label class="chip"><input type="radio" name="d" value="${d}"${i ? '' : ' checked'}><span>${d}</span></label>`).join('')}</div></fieldset>
<fieldset><legend>Time</legend><div class="chips">${slots.map((d, i) => `<label class="chip"><input type="radio" name="t" value="${d}"${i ? '' : ' checked'}><span>${d}</span></label>`).join('')}</div></fieldset>
<label>Phone<input name="p" type="tel" required autocomplete="tel"></label><button class="btn pri wide" type="submit">Confirm request</button>${MSG}</form></div>
${lv !== 'basic' ? `<div class="wrap">${stats(I, 'stats line')}</div>` : ''}</section>`;
  };

  const menuHero = (I, lv) => `<section class="hero h-menu ${varOf(I) ? 'flip' : ''}">${art.plate()}<div class="wrap">
<p class="kick">${esc(I.tagline)}</p><h1>${esc(I.brand)}</h1><p class="lead">${esc(I.intro)}</p>
<form class="rbar" data-form novalidate><label>Looking for<select name="s">${opts(I)}</select></label><label>When<select name="w"><option>Today</option><option>Tomorrow</option><option>This weekend</option><option>Pick a date later</option></select></label><label>Phone<input name="p" type="tel" required autocomplete="tel"></label><button class="btn pri" type="submit">${esc(I.cta)}</button>${MSG}</form>
${lv !== 'basic' ? stats(I, 'stats dots') : ''}</div></section>`;

  const estateHero = (I, lv) => `<section class="hero h-estate ${varOf(I) ? 'flip' : ''}">${art.skyline()}<div class="wrap">
<div class="htext"><p class="kick">${esc(I.tagline)}</p><h1>${esc(I.brand)}</h1><p class="lead">${esc(I.intro)}</p><div class="btns">${cta(I)}${wa(I)}</div></div></div>
<div class="wrap"><form class="ebar${I.qform ? ' q' + I.qform.length : ''}" data-form novalidate>${qfields(I) || `<label>Interested in<select name="s">${opts(I)}</select></label><label>Area in ${esc(I.city)}<input name="a" autocomplete="address-level2"></label><label>Phone<input name="p" type="tel" required autocomplete="tel"></label>`}<button class="btn pri" type="submit">${esc(I.cta)}</button>${MSG}</form>
${lv !== 'basic' ? stats(I, 'stats line') : ''}</div></section>`;

  const editorialHero = (I, lv) => `<section class="hero h-ed"><div class="wrap edgrid ${varOf(I) ? 'flip' : ''}">
<div class="htext"><p class="kick">${esc(I.tagline)}</p><h1>${esc(I.brand)}</h1><p class="lead">${esc(I.intro)}</p><div class="btns">${cta(I)}${wa(I)}</div></div>
<form class="consult" data-form novalidate><p class="ctag">${native(I, 'editorial') ? ((D.noPriceEstimate || []).includes(I.slug) ? 'Book a first meeting' : 'Free first consultation') : 'Quick enquiry'}</p><label>Your name<input name="n" autocomplete="name"></label><label>${native(I, 'editorial') ? 'Matter' : 'Looking for'}<select name="s">${opts(I)}</select></label><label>Phone<input name="p" type="tel" required autocomplete="tel"></label><button class="btn pri wide" type="submit">${esc(I.cta)}</button>${MSG}</form></div>
${lv !== 'basic' ? `<div class="wrap">${stats(I, 'stats rule')}</div>` : ''}</section>`;

  const campusHero = (I, lv) => `<section class="hero h-campus"><div class="wrap hgrid ${varOf(I) ? 'flip' : ''}">
<div class="htext"><p class="kick">${native(I, 'campus') ? '<span>Admissions open</span> ' : ''}${esc(I.tagline)}</p><h1>${esc(I.brand)}</h1><p class="lead">${esc(I.intro)}</p><div class="btns">${cta(I)}${wa(I)}</div></div>
<form class="finder" data-form novalidate><h2>Find your ${esc(I.segTitle.toLowerCase().replace(/^shop by /, ''))}</h2><div class="opts">${I.segments.slice(0, 4).map(([t, d], i) => `<label class="opt"><input type="radio" name="s" value="${esc(t)}"${i ? '' : ' checked'}><span><b>${esc(t)}</b><small>${esc(d)}</small></span></label>`).join('')}</div>
<label>Phone<input name="p" type="tel" required autocomplete="tel"></label><button class="btn pri wide" type="submit">${esc(I.cta)}</button>${MSG}</form></div>
${lv !== 'basic' ? `<div class="wrap">${stats(I, 'stats chips')}</div>` : ''}</section>`;

  const studioHero = (I, lv) => `<section class="hero h-studio ${varOf(I) ? 'flip' : ''}"><div class="wrap sgrid">
<div class="sart">${art.blob()}<span class="sicon"><i class="bi ${I.icon}"></i></span></div>
<div class="htext"><p class="kick">${esc(I.tagline)}</p><h1>${esc(I.brand)}</h1><p class="lead">${esc(I.intro)}</p>
<form class="pbar" data-form novalidate><select name="s" aria-label="Service">${opts(I)}</select><input name="p" type="tel" required autocomplete="tel" placeholder="Your phone" aria-label="Phone"><button class="btn pri" type="submit">${esc(I.cta)}</button>${MSG}</form></div></div>
${lv !== 'basic' ? `<div class="wrap">${stats(I, 'stats chips')}</div>` : ''}</section>`;

  const industrialHero = (I, lv) => `<section class="hero h-ind">${art.blueprint()}<div class="wrap hgrid ${varOf(I) ? 'flip' : ''}">
<div class="htext"><p class="kick">${esc(I.name)} · ${esc(I.city)}</p><h1>${esc(I.brand)}</h1><p class="lead">${esc(I.tagline)}. ${esc(I.intro)}</p><div class="btns">${cta(I)}<a class="btn ghost" href="contact.html"><i class="bi bi-file-earmark-pdf"></i> Company profile</a></div></div>
<form class="rfq" data-form novalidate><h2>Request for quotation</h2><label>Product or service<select name="s">${opts(I)}</select></label><div class="qrow"><label>Company<input name="c" autocomplete="organization"></label><label>Quantity or size<input name="q"></label></div><label>Phone<input name="p" type="tel" required autocomplete="tel"></label><button class="btn pri wide" type="submit">${esc(I.cta)}</button>${MSG}</form></div>
<div class="specbar"><div class="wrap">${stats(I, 'stats spec')}</div></div></section>`;

  const serviceHero = (I, lv) => `<section class="hero h-svc"><div class="wrap hgrid ${varOf(I) ? 'flip' : ''}">
<div class="htext"><p class="kick">${esc(I.tagline)}</p><h1>${esc(I.brand)}</h1><p class="lead">${esc(I.intro)}</p>
<ul class="ticks">${I.services.slice(0, 3).map(x => `<li><i class="bi bi-check2"></i>${esc(x[0])}</li>`).join('')}</ul><div class="btns">${cta(I)}${wa(I)}</div>
${lv !== 'basic' ? stats(I) : ''}</div>${scene(I, lv)}</div></section>`;

  const HERO = { shop: shopHero, care: careHero, menu: menuHero, estate: estateHero, editorial: editorialHero, campus: campusHero, studio: studioHero, industrial: industrialHero, service: serviceHero };

  // ---------- services ----------
  const services = (I, lv, svc, bare) => {
    const f = famOf(I), h = bare ? '' : head2('Our services', I.tagline);
    switch (f) {
      case 'shop': return sec('', h + `<div class="ptiles${svc.length % 3 ? '' : ' big'}">${svc.map(([t, d], i) => `<div class="ptile ${rv(i)}"><span class="pimg"><i class="bi ${i === 0 ? I.icon : ICONS[i % ICONS.length]}"></i></span><h3>${esc(t)}</h3><p>${esc(d)}</p><a href="${waLink(`Hi ${I.short}, please share the price for ${t}`)}" target="_blank" rel="noopener">Ask price <i class="bi bi-arrow-right"></i></a></div>`).join('')}</div>`);
      case 'care': return sec('', h + `<div class="clinlist">${svc.map(([t, d], i) => `<a class="crow ${rv(i)}" href="contact.html"><span class="cic"><i class="bi ${i % 2 ? 'bi-heart-pulse' : I.icon}"></i></span><span><b>${esc(t)}</b><small>${esc(d)}</small></span><i class="bi bi-chevron-right"></i></a>`).join('')}</div>`);
      case 'menu': return sec('', (bare ? '' : `<div class="sh rv center"><p class="kick">What we serve</p><h2>Our services</h2></div>`) + `<div class="menulist">${svc.map(([t, d], i) => `<div class="mi ${rv(i)}"><div class="mh"><b>${esc(t)}</b><i></i>${i < 2 ? '<span>Popular</span>' : ''}</div><p>${esc(d)}</p></div>`).join('')}</div>`);
      case 'estate': return sec('', h + `<div class="zig">${svc.map(([t, d], i) => `<div class="zrow ${rv(i)}"><span class="znum">${two(i)}</span><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div><a class="btn sec sm" href="contact.html">Enquire</a></div>`).join('')}</div>`);
      case 'editorial': return sec('', (bare ? '' : `<div class="edhead rv"><p class="kick">${native(I, 'editorial') ? 'Practice areas' : 'What we offer'}</p><h2>${native(I, 'editorial') ? 'How we help' : 'Our services'}</h2></div>`) + `<ol class="numlist">${svc.map(([t, d], i) => `<li class="${rv(i)}"><span>${two(i)}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol>`);
      case 'campus': return sec('', h + `<div class="grid${svc.length % 3 ? '' : ' three'}">${svc.map(([t, d], i) => `<div class="card course ${rv(i)}"><span class="band-top"></span><i class="bi ${I.icon}"></i><h3>${esc(t)}</h3><p>${esc(d)}</p><span class="tag">New batch this month</span></div>`).join('')}</div>`);
      case 'studio': return sec('', h + `<div class="hscroll">${svc.map(([t, d], i) => `<div class="scard ${rv(i)}"><b>${two(i)}</b><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>`);
      case 'industrial': return sec('', h + `<div class="spec">${svc.map(([t, d], i) => `<div class="srow ${rv(i)}"><code>${esc(I.short.slice(0, 2).toUpperCase())}-${two(i)}</code><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div><a href="contact.html"><i class="bi bi-file-earmark-text"></i> Datasheet</a></div>`).join('')}</div>`);
      default: return sec('', h + cards(svc, 'bi-check2-circle', svc.length > 4 ? 'three' : ''));
    }
  };

  // ---------- segments ----------
  const segments = (I, bare) => {
    const f = famOf(I), h = bare ? '' : head2(I.segTitle);
    switch (f) {
      case 'shop': return sec('alt', h + `<div class="cats">${I.segments.map(([t, d], i) => `<a class="cat ${rv(i)}" href="contact.html"><span><i class="bi ${ICONS[i % ICONS.length]}"></i></span><b>${esc(t)}</b><small>${esc(d)}</small></a>`).join('')}</div>`);
      case 'care': return sec('alt', h + `<div class="grid three">${I.segments.map(([t, d], i) => `<div class="card dept ${rv(i)}"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>`);
      case 'estate': return sec('alt', h + `<div class="ptiles big">${I.segments.map(([t, d], i) => `<div class="etile e${i % 3} ${rv(i)}"><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></div>`).join('')}</div>`);
      case 'editorial': return sec('alt', h + `<dl class="deflist">${I.segments.map(([t, d], i) => `<div class="${rv(i)}"><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>`);
      case 'studio': return sec('alt', h + `<div class="pills desc">${I.segments.map(([t, d], i) => `<div class="pill ${rv(i)}"><b>${esc(t)}</b><small>${esc(d)}</small></div>`).join('')}</div>`);
      case 'industrial': return sec('alt', h + `<div class="sqgrid">${I.segments.map(([t, d], i) => `<div class="${rv(i)}"><small>${two(i)}</small><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>`);
      case 'menu': return sec('alt', (bare ? '' : `<div class="sh rv center"><h2>${esc(I.segTitle)}</h2></div>`) + `<div class="grid three">${I.segments.map(([t, d], i) => `<div class="card msegc ${rv(i)}"><i class="bi ${I.icon}"></i><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>`);
      default: return sec('alt', h + cards(I.segments, 'bi-arrow-right-circle', 'three'));
    }
  };

  // ---------- reviews ----------
  const reviews = (I, lv) => {
    const f = famOf(I), car = lv === 'enterprise';
    const item = ([q, w], i) => {
      if (f === 'shop') return `<figure class="card quote stars ${rv(i)}"><span aria-label="5 out of 5">★★★★★</span><blockquote>${esc(q)}</blockquote><figcaption>${esc(w)}</figcaption></figure>`;
      if (f === 'menu' || f === 'studio') return `<figure class="bigq ${rv(i)}"><blockquote>“${esc(q)}”</blockquote><figcaption>${esc(w)}</figcaption></figure>`;
      if (f === 'editorial' || f === 'estate' || f === 'industrial') return `<figure class="pullq ${rv(i)}"><blockquote>${esc(q)}</blockquote><figcaption>${esc(w)}</figcaption></figure>`;
      if (f === 'care' || f === 'campus') return `<figure class="card quote avatar ${rv(i)}"><span class="av">${esc(w.trim()[0])}</span><blockquote>${esc(q)}</blockquote><figcaption>${esc(w)}</figcaption></figure>`;
      return `<figure class="card quote ${rv(i)}"><blockquote>“${esc(q)}”</blockquote><figcaption>${esc(w)}</figcaption></figure>`;
    };
    const wrapCls = car ? 'carousel' : ({ menu: 'qstack', studio: 'qstack', editorial: 'qcols', estate: 'qcols', industrial: 'qcols' }[f] || 'grid');
    const head = f === 'menu' || f === 'studio' ? `<div class="sh rv center"><h2>What guests say</h2></div>`.replace('guests', f === 'studio' ? (native(I, 'studio') && MEMBERS.test(I.slug) ? 'members' : 'clients') : grp(I) !== 'Food & Hospitality' ? 'customers' : 'guests') : head2('What customers say');
    return sec(f === 'studio' ? 'dark' : '', head + `<div class="${wrapCls}" ${car ? 'data-car' : ''}>${I.reviews.map(item).join('')}</div>${car ? '<div class="carbtn"><button type="button" data-prev aria-label="Previous review"><i class="bi bi-arrow-left"></i></button><button type="button" data-next aria-label="Next review"><i class="bi bi-arrow-right"></i></button></div>' : ''}<p class="note">Sample reviews for this demo website.</p>`);
  };

  return { famOf, varOf, strip, hero: (I, lv) => HERO[famOf(I)](I, lv), services, segments, reviews };
};
