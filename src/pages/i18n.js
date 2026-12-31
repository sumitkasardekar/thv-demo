// Localised hubs for the top Indian languages: /hi, /bn, /mr, /te, /ta, /gu, /ur, /kn, /or, /ml, plus /hi/grocery (a Hindi sample website).
// Words live in src/i18n/<code>.js; every price comes from data.js so the languages never disagree.
// A language is built only when its file exists (see src/chrome.js); `node src/i18n/check.js <code>` checks a file against hi.js.
const C = require('../chrome.js');
const LANGS = C.LANGS.filter(l => l.code !== 'en').map(l => Object.assign({ dir: l.dir || '' }, require(`../i18n/${l.code}.js`)));

module.exports = ctx => {
  const out = LANGS.map(L => ({ path: `${L.code}/index.html`, html: hubPage(ctx, L) }));
  const g = groceryHi(ctx);
  if (g) out.push({ path: 'hi/grocery/index.html', html: g });
  return out;
};

const inr = n => '₹' + Number(n).toLocaleString('en-IN');
// ₹ / $ switch (src/usd.js): prices are written as markers (U.mk) and switch in the browser; words come from L.usd.
const U = require('../usd.js');
const warn = m => console.warn('[i18n] ' + m);


// ---------------- localised hub ----------------
function hubPage(ctx, L) {
  const { D, esc, waLink, ready, shell } = ctx;
  if (!L.usd) warn(`${L.code}: usd words missing, English used`);
  const UW = U.words(L.usd);
  const t = (obj, k, fb) => { if (obj && obj[k] !== undefined) return obj[k]; warn(`${L.code}: missing "${k}"`); return fb; };
  const P = Object.fromEntries(D.plans.map(p => [p.key, p]));
  const small = D.plans.filter(p => p.group === 'small'), big = D.plans.filter(p => p.group === 'business');
  const lowP = D.plans.reduce((a, p) => p.price < a.price ? p : a), from = U.mk(lowP.price, 'plan.' + lowP.key);
  // Text that may hold prices and GST wording: in dollars the GST wording becomes the short tax line.
  const tx = (x, skip) => U.tx(esc, x, skip);
  const list = D.industries.filter(x => ready[x.slug]);
  const groups = [...new Set(list.map(x => x.group))];
  const first = ready.grocery ? 'grocery' : list[0].slug;
  const planFor = { basic: 'essential', mid: 'growth', enterprise: 'enterprise' };
  const extA = 'target="_blank" rel="noopener"';
  const indName = x => esc(x.name) + (L.gloss[x.slug] ? ` (${esc(L.gloss[x.slug])})` : '');
  const sampleHref = L.code === 'hi' ? 'grocery/index.html' : '../hi/grocery/index.html';

  // Hero with the industry picker.
  const opts = groups.map(g => `<optgroup label="${esc(t(L.groups, g, g))}" data-g="${esc(g)}">${list.filter(x => x.group === g).map(x => `<option value="${x.slug}"${x.slug === first ? ' selected' : ''}>${indName(x)}</option>`).join('')}</optgroup>`).join('');
  const lvName = l => `${D.levels[l].name} (${esc(L.levels.items[l].pages)})`;
  const hero = `<section class="intro i-hero" id="samples"><div class="w ig">
<div><p class="kick">${tx(L.hero.kick(list.length, from))}</p><h1>${esc(L.hero.h1)}</h1><p class="hline">${esc(L.hero.line)}</p><p>${tx(L.hero.p(from))}</p>
<div class="ibtns"><a class="hb wa2" href="${waLink(L.waMain)}" ${extA}><i class="bi bi-whatsapp"></i> ${esc(L.cta.wa)}</a><a class="hb line" href="#prices">${esc(L.hero.prices)}</a></div></div>
<form class="finder ipick" data-ipick aria-label="${esc(L.pick.h)}"><p class="ipick-h">${esc(L.pick.h)}</p>
<label class="fd"><span>${esc(L.pick.cat)}</span><select data-cat><option value="">${esc(L.pick.all)} (${list.length})</option>${groups.map(g => `<option value="${esc(g)}">${esc(t(L.groups, g, g))} (${list.filter(x => x.group === g).length})</option>`).join('')}</select></label>
<label class="fd"><span>${esc(L.pick.ind)}</span><select data-ind>${opts}</select></label>
<label class="fd"><span>${esc(L.pick.sty || 'Design style')}</span><select data-sty>${[...new Set(D.styles.map(x => x.tier))].map(tr => `<optgroup label="${esc((D.styleTiers[tr] || {}).name || tr)}">${D.styles.filter(x => x.tier === tr).map(x => `<option value="${x.key}">${esc(x.name)}</option>`).join('')}</optgroup>`).join('')}</select></label>
<label class="fd"><span>${esc(L.pick.lvl)}</span><select data-lvl>${Object.keys(D.levels).map(l => `<option value="${l}">${lvName(l)}</option>`).join('')}</select></label>
<a class="hb gold" data-go href="../${first}/basic/index.html">${esc(L.pick.go)} <i class="bi bi-box-arrow-up-right"></i></a>
<p class="ipnote"><i class="bi bi-info-circle"></i> ${esc(L.pick.note)}</p>
</form></div></section>`;

  // Made for your business, not generated: the same proof points and steps as the English home page.
  const M = L.made, MI = ['bi-file-earmark-text', 'bi-camera', 'bi-tools', 'bi-phone', 'bi-people'], HI = ['bi-ear', 'bi-pencil', 'bi-brush', 'bi-display', 'bi-hand-thumbs-up'];
  const made = `<section class="made" id="not-generated" aria-labelledby="made-h"><div class="w"><div class="madeh"><p class="kick2">${esc(M.kick)}</p><h2 id="made-h">${esc(M.h)}</h2></div>
<ul class="mgrid">${M.items.map(([h, d], i) => `<li><i class="bi ${MI[i]}" aria-hidden="true"></i><h3>${esc(h)}</h3><p>${esc(d)}</p></li>`).join('')}</ul></div></section>
<section class="mhow" id="how-we-build" aria-labelledby="mhow-h"><div class="w"><div class="madeh"><h2 id="mhow-h">${esc(M.stepsH)}</h2></div>
<ol class="mstep">${M.steps.map(([h, d], i) => `<li><span class="msn">${i + 1}</span><i class="bi ${HI[i]}" aria-hidden="true"></i><h3>${esc(h)}</h3><p>${esc(d)}</p></li>`).join('')}</ol></div></section>`;

  const sampleBox = `<section class="isample"><div class="w"><div class="isbox"><span class="isicon" aria-hidden="true"><i class="bi bi-basket"></i></span><div><p class="iskick">${esc(L.sampleBox.kick)}</p><h2>${esc(L.sampleBox.h)}</h2><p>${esc(L.sampleBox.p)}</p></div><a class="hb pri" href="${sampleHref}" lang="hi">${esc(L.sampleBox.btn)} <i class="bi bi-arrow-right"></i></a></div></div></section>`;

  const levels = `<section class="ilevels" id="levels"><div class="w"><h2>${esc(L.levels.h)}</h2><p class="lead">${esc(L.levels.lead)}</p><div class="lvgrid">${Object.keys(D.levels).map(l => {
    const T = L.levels.items[l], pl = P[planFor[l]];
    return `<article class="lv"><div class="lvb"><h3>${esc(D.levels[l].name)}</h3><p class="pr">${U.m(pl.price, 'plan.' + pl.key)} <small>${U.tax('+ GST', 'i')}${esc(L.levels.from)}</small></p><p class="pg">${esc(T.pages)}</p><p>${esc(T.blurb)}</p><ul>${T.features.map(f => `<li><i class="bi bi-check2"></i>${esc(f)}</li>`).join('')}</ul>${l === 'basic' ? `<p class="mini"><i class="bi bi-info-circle"></i> ${tx(L.levels.starterNote(from))}</p>` : ''}<div class="lvbtn"><a class="hb ghost" data-lvopen="${l}" href="../${first}/${l}/index.html">${esc(L.levels.open)} <i class="bi bi-box-arrow-up-right"></i></a></div></div></article>`;
  }).join('')}</div></div></section>`;

  const planCard = p => {
    const T = L.plans[p.key] || {};
    if (!L.plans[p.key]) warn(`${L.code}: plan ${p.key} not translated`);
    const tag = p.tag ? (T.tag || p.tag) : '';
    return `<article class="plan${tag ? ' hot' : ''}">${tag ? `<p class="ptag">${esc(tag)}</p>` : ''}<h3>${esc(p.name)}</h3><p class="best">${esc(T.best || p.best)}</p>
<p class="amt">${U.m(p.price, 'plan.' + p.key)}<small>${U.tax(' + GST', 'i')}</small></p><p class="gst">${U.alt(esc(L.pricing.withGst('\uE010')).replace('\uE010', U.pin(p.price, 'plan.' + p.key, 1.18)), esc(UW.oneTime) + U.tax('', 'sp'))}</p><p class="excl"><i class="bi bi-info-circle"></i> ${esc(L.pricing.planExcl)}</p>
<ul class="meta"><li><i class="bi bi-files"></i>${esc(T.pages || p.pages)}</li><li><i class="bi bi-calendar3"></i>${esc(T.days || p.days)}</li></ul>
<ul class="feat">${(T.features || p.features).map(f => `<li><i class="bi bi-check2"></i>${esc(f)}</li>`).join('')}</ul>
<div class="pbtn"><a class="hb ${tag ? 'gold' : 'pri'}" href="${waLink(L.pricing.waPlan(p.name, inr(p.price)))}" ${extA}><i class="bi bi-whatsapp"></i> ${esc(L.pricing.ask)}</a></div></article>`;
  };
  const terms = D.terms.map(x => t(L.terms.items, x, x));
  const pricing = `<section class="pricing" id="prices"><div class="w">
<div class="ptop"><div><h2>${esc(L.pricing.h)}</h2><p class="lead">${esc(L.pricing.lead)}</p></div>${U.sw('pphsw', UW)}<p class="exclbar"><i class="bi bi-exclamation-circle"></i><span><b>${esc(L.pricing.exclB)}</b> ${esc(L.pricing.excl)}</span></p></div>
<div class="pgrp"><div class="pgh"><h3>${esc(L.pricing.smallH)}</h3><p>${esc(L.pricing.smallP)}</p></div><div class="pgrid">${small.map(planCard).join('')}</div></div>
<div class="pgrp"><div class="pgh"><h3>${esc(L.pricing.bigH)}</h3><p>${esc(L.pricing.bigP)}</p></div><div class="pgrid">${big.map(planCard).join('')}</div></div>
<div class="howpay" id="terms"><h3><i class="bi bi-shield-check"></i> ${esc(L.terms.h)}</h3><ul>${terms.map(x => `<li>${tx(x)}</li>`).join('')}</ul></div>
${U.taxBox(esc, undefined, UW)}
</div></section>`;

  // Kits: fixed bundle price, and what the same things cost one by one.
  const AD = Object.fromEntries(D.addons.map(a => [a[0], a]));
  const adName = k => { const T = L.addons.items[k]; if (!T) warn(`${L.code}: add-on ${k} not translated`); return T ? T[0] : (AD[k] ? AD[k][2] : k); };
  const kits = `<section class="ikits" id="kits"><div class="w"><h2>${esc(L.kits.h)}</h2><p class="lead">${esc(L.kits.lead)}</p><div class="kgrid">${D.kits.map(k => {
    const pl = P[k.plan], worth = pl.price + k.adds.reduce((s, a) => s + (AD[a] && typeof AD[a][4] === 'number' ? AD[a][4] : 0), 0);
    return `<article class="kit"><span class="kic" aria-hidden="true"><i class="bi ${k.icon}"></i></span><h3>${esc(k.name)}</h3><p class="kbest">${esc(t(L.kits.items, k.key, k.best))}</p><p class="amt">${U.m(k.price, 'kit.' + k.key)}<small>${U.tax(' + GST', 'i')}</small></p>${worth > k.price ? `<p class="kworth">${tx(L.kits.worth(U.mk(worth, U.price(pl.price, 'plan.' + pl.key) + k.adds.reduce((s, a) => s + (AD[a] && typeof AD[a][4] === 'number' ? U.price(AD[a][4], 'addon.' + a) : 0), 0), ['plan.' + pl.key, ...k.adds.filter(a => AD[a] && typeof AD[a][4] === 'number').map(a => 'addon.' + a)].join('+'))))}</p>` : ''}<p class="kincl">${esc(L.kits.incl)}</p><ul class="feat">${[L.kits.plan(pl.name), ...k.adds.map(adName)].map(x => `<li><i class="bi bi-check2"></i>${esc(x)}</li>`).join('')}</ul><a class="hb line" href="${waLink(L.kits.waKit(k.name, inr(k.price)))}" ${extA}><i class="bi bi-whatsapp"></i> ${esc(L.pricing.ask)}</a></article>`;
  }).join('')}</div><p class="small">${tx(L.kits.note)}</p></div></section>`;

  // Add-on price list, grouped like the English quote builder.
  const UN = L.addons.units;
  const addonPrice = a => {
    const [k, , , , price, unit, o = {}] = a;
    const u = UN[unit] || unit;
    if (price === 'plan') return L.addons.planBased(U.mk(small[0][k], 'plan.' + small[0].key + '.' + k), U.mk(big[0][k], 'plan.' + big[0].key + '.' + k), u);
    const amt = o.from ? L.addons.from(U.mk(price, 'addon.' + k)) : U.mk(price, 'addon.' + k);
    return `${amt}, ${o.setup ? L.addons.setup : u}${o.yr ? ` + ${U.mk(o.yr, 'addon.' + k + '.yr')} ${UN['per year']}` : ''}`;
  };
  const addonRow = a => {
    const [k, ic, n, d, price, , o = {}] = a;
    const T = L.addons.items[k] || [n, d];
    if (o.note && T[2] === undefined) warn(`${L.code}: note for add-on ${k} not translated`);
    let note = T[2] !== undefined ? T[2] : o.note;
    if (typeof note === 'function') note = note(inr(price));
    const noteHtml = note && /₹/.test(note) ? U.noteAlt(esc, k, note) : note ? tx(note) : '';
    return `<li class="iad"><span class="iaic" aria-hidden="true"><i class="bi ${ic}"></i></span><div><h4>${esc(T[0])}</h4><p>${esc(T[1])}</p>${note ? `<p class="inote"><i class="bi bi-info-circle"></i> ${noteHtml}</p>` : ''}${o.min && P[o.min] ? `<p class="ineed">${esc(L.addons.min(P[o.min].name))}</p>` : ''}</div><p class="iap">${esc(addonPrice(a))}</p></li>`;
  };
  const seen = new Set();
  const grouped = D.addonGroups.map(([g, keys]) => { keys.forEach(k => seen.add(k)); return [t(L.addons.groups, g, g), keys.filter(k => AD[k] && !(AD[k][6] || {}).proposed).map(k => AD[k])]; });
  // Add-ons with a proposed price (data.js `proposed: 1`) are left out of translated pages until the price is approved.
  const rest = D.addons.filter(a => !seen.has(a[0]) && !(a[6] || {}).proposed);
  if (rest.length) grouped.push(['+', rest]);
  const addons = `<section class="iadds" id="addons"><div class="w"><h2>${esc(L.addons.h)}</h2><p class="lead">${tx(L.addons.lead)}</p><div class="iagrid">${grouped.map(([g, arr]) => `<div class="iag"><h3>${esc(g)}</h3><ul>${arr.map(addonRow).join('')}</ul></div>`).join('')}</div></div></section>`;

  const cta = `<section class="icta"><div class="w"><div class="ictab"><div><h2>${esc(L.cta.h)}</h2><p>${esc(L.cta.p)}</p></div><div class="ibtns"><a class="hb wa2" href="${waLink(L.waMain)}" ${extA}><i class="bi bi-whatsapp"></i> ${esc(L.cta.wa)}</a><a class="hb gold" href="../index.html#quote" hreflang="en">${esc(L.cta.quote)} <i class="bi bi-arrow-right"></i></a></div><p class="small">${tx(L.cta.quoteNote)} ${tx(L.foot)}</p></div></div></section>`;

  const script = `<script>{const $=s=>document.querySelector(s),cat=$('[data-cat]'),ind=$('[data-ind]'),lvl=$('[data-lvl]'),sty=$('[data-sty]'),go=$('[data-go]'),STK=${JSON.stringify(D.styles.map(x => x.key))};
const all=[...ind.querySelectorAll('option')].map(o=>({v:o.value,t:o.textContent,g:o.parentNode.dataset.g,gl:o.parentNode.label}));
function upd(){if(!ind.value)return;const LU={basic:'essential',mid:'growth',enterprise:'enterprise'},q='?style='+sty.value;try{localStorage.setItem('thvStyle',sty.value)}catch(e){}go.href='__SAMPLES__/'+ind.value+'/'+LU[lvl.value]+q;document.querySelectorAll('[data-lvopen]').forEach(a=>a.href='__SAMPLES__/'+ind.value+'/'+(LU[a.dataset.lvopen]||a.dataset.lvopen)+q)}
try{const s0=localStorage.getItem('thvStyle');if(STK.includes(s0))sty.value=s0}catch(e){}
function fill(){const g=cat.value,keep=ind.value;ind.innerHTML='';[...new Set(all.map(a=>a.g))].filter(x=>!g||x===g).forEach(x=>{const og=document.createElement('optgroup');og.label=all.find(a=>a.g===x).gl;og.dataset.g=x;all.filter(a=>a.g===x).forEach(a=>og.append(new Option(a.t,a.v)));ind.append(og)});if(all.some(a=>a.v===keep&&(!g||a.g===g)))ind.value=keep;upd()}
cat.addEventListener('change',fill);ind.addEventListener('change',upd);lvl.addEventListener('change',upd);sty.addEventListener('change',upd);$('[data-ipick]').addEventListener('submit',e=>e.preventDefault());upd()}</script>`;

  const site = D.site.replace(/\/$/, '');
  const SEO = require('../websites-seo.js'), FAQ = SEO.faq(D, L.faq, true);
  const head = `${U.metaNote(esc, UW)}<link rel="stylesheet" href="/assets/i18n.css">${C.alternates(site)}${SEO.jsonld(D, { lang: L.code, url: `${SEO.WWW}/websites/${L.code}`, crumb: L.name, items: FAQ })}`;
  const html = shell.page({
    title: L.title, desc: L.desc(list.length), depth: 1, lang: L.code, dir: L.dir, nav: L.nav, canonical: `${site}/${L.code}`, head,
    talk: L.talk, talkHref: waLink(L.waTalk),
    body: hero + made + sampleBox + levels + pricing + kits + addons + SEO.faqSection(esc, L.faq.h, FAQ, (a, i) => tx(a, i >= FAQ.length - 4)) + cta, script: U.script + script
  });
  return html;
}

// ---------------- Hindi sample website: DailyBasket Supermart (fictional) ----------------
function groceryHi(ctx) {
  const { ready, demoPage, waLink, esc } = ctx;
  const base = ready.grocery;
  if (!base) { warn('grocery industry missing, hi/grocery skipped'); return null; }
  const G = require('../i18n/grocery-hi.js');
  const I = Object.assign({ slug: 'grocery', name: base.name }, G, { look: G.look || base.look, sig: G.sig || base.sig });
  let h = demoPage(I, 'basic', 'home');
  // The English "What this level includes" strip is THV chrome for the English samples; this Hindi page leaves it out.
  h = h.replace(/<aside class="lvinc"[\s\S]*?<\/aside>\n?/, '');
  const EN = '../../grocery/basic/';
  const order = waLink('नमस्ते DailyBasket, मुझे सामान ऑर्डर करना है।');
  const navHi = `<a href="index.html" aria-current="page">होम</a><a href="${EN}about.html" hreflang="en">हमारे बारे में</a><a href="${EN}services.html" hreflang="en">सेवाएँ</a><a href="${EN}contact.html" hreflang="en">संपर्क</a>`;

  // [what, replacement]: strings must match the English output once; a miss is reported, never fatal.
  const swap = (from, to, all) => {
    const hit = typeof from === 'string' ? h.includes(from) : from.test(h);
    if (!hit) { warn(`hi/grocery: not found: ${from}`); return; }
    if (typeof from === 'string') h = all ? h.split(from).join(to) : h.replace(from, to);
    else h = h.replace(from, to);
  };
  swap('<html lang="en"', '<html lang="hi"');
  swap('</head>', '<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="../../assets/i18n.css"><link rel="alternate" hreflang="en" href="../../grocery/basic/index.html"></head>');
  swap(/<body class="/, '<body class="i18n-demo ');
  // THV bar
  swap('href="../../index.html#grocery"><i class="bi bi-arrow-left"></i> All samples', 'href="../index.html#samples"><i class="bi bi-arrow-left"></i> सभी samples');
  swap(/href="\.\.\/(basic|mid|enterprise)\//g, 'href="../../grocery/$1/', true);
  swap(/<nav class="lvsw"[\s\S]*?<\/nav>/, `<nav class="lvsw" aria-label="भाषा"><a href="${EN}index.html" lang="en" hreflang="en">English</a><a href="index.html" aria-current="true">हिन्दी</a></nav>`);
  swap('aria-label="Design style"', 'aria-label="डिज़ाइन स्टाइल"');
  swap('data-style="classic">Classic<', 'data-style="classic">सादा<');
  swap('data-style="modern">Modern<', 'data-style="modern">मॉडर्न<');
  swap('data-style="bold">Bold<', 'data-style="bold">डार्क<');
  swap('>I want this website<', '>मुझे ऐसी website चाहिए<');
  swap(/(<div class="thvbar">[\s\S]*?<\/a><\/div><\/div>)/, '$1<p class="i18n-fict"><i class="bi bi-info-circle"></i> यह एक काल्पनिक sample website है। DailyBasket Supermart असली दुकान नहीं है, दाम और reviews सिर्फ़ उदाहरण हैं।</p>');
  // strip, header and nav
  swap('Home delivery across बेंगलुरु', 'पूरे बेंगलुरु में होम डिलीवरी');
  swap('Genuine products with bill', 'असली सामान, पक्के बिल के साथ');
  swap('Open 7 days', 'हफ़्ते के सातों दिन खुला');
  swap('aria-label="Menu"', 'aria-label="मेन्यू"');
  swap(/(<nav class="nav" data-nav>)[\s\S]*?(<\/nav>)/, `$1${navHi}$2`);
  swap(/(<h3>Pages<\/h3>)[\s\S]*?(<\/div>)/, `<h3>पेज</h3>${navHi.replace(' aria-current="page"', '')}$2`);
  swap('<h3>Contact</h3>', '<h3>संपर्क</h3>');
  // body chrome
  swap('</i> WhatsApp us</a>', '</i> WhatsApp कीजिए</a>', true);
  swap('<h2>Our services</h2>', '<h2>हमारी सेवाएँ</h2>');
  swap('>Ask price <i', '>भाव पूछें <i', true);
  // The photo 'About' block (premium.js) replaces 'Why choose us' when the sample has photos.
  if (h.includes('<h2>Why choose us</h2>')) swap('<h2>Why choose us</h2>', '<h2>हमें क्यों चुनें</h2>');
  // premium.js links 'Our story' to about.html next to the page; there is no Hindi About page, so open the English one.
  if (h.includes('href="about.html">Our story<')) swap('href="about.html">Our story<', `href="${EN}about.html" hreflang="en">हमारी कहानी<`);
  swap('aria-selected="true">All<', 'aria-selected="true">सभी<');
  swap('<b data-count>0</b> selected', '<b data-count>0</b> चुने गए');
  swap(/aria-label="Add ([^"]+)"/g, 'aria-label="$1 जोड़ें"');
  swap(`<h2>${esc(I.cta)} today</h2>`, `<h2>आज ही ${esc(I.cta)}</h2>`);
  swap(/<p>Call or WhatsApp ([^<]+) and we reply within working hours\.<\/p>/, '<p>कॉल या WhatsApp कीजिए: $1। दुकान के समय में हम जवाब देते हैं।</p>');
  // footer
  swap(/© 2026 ([^<]+?) \(sample\) · Website by The Harsmit Ventures/, '© 2026 $1 (sample) · Website: The Harsmit Ventures');
  swap('Fictional sample. Reviews, figures and names are examples, and forms on this page do not send or store anything.', 'काल्पनिक sample। Reviews, आँकड़े और नाम सिर्फ़ उदाहरण हैं, और इस पेज के form कुछ भी भेजते या सेव नहीं करते।');
  swap('>Disclaimer</a>', '>Disclaimer (English)</a>');
  // Buttons and tiles that pointed at contact.html now open WhatsApp with a Hindi order message.
  swap('href="contact.html"', `href="${order}" target="_blank" rel="noopener"`, true);
  // WhatsApp messages built in English by the shared engine.
  h = h.replace(/https:\/\/wa\.me\/\d+\?text=([^"]*)/g, (m, q) => {
    const s = decodeURIComponent(q);
    let r;
    if (/^Hi THV, I saw the /.test(s)) r = 'नमस्ते THV, मैंने DailyBasket की हिन्दी sample website देखी। मुझे अपने बिज़नेस के लिए ऐसी website चाहिए।';
    else if (/^Hi DailyBasket, I saw your website$/.test(s)) r = 'नमस्ते DailyBasket, मैंने आपकी website देखी।';
    else if ((r = s.match(/^Hi DailyBasket, please share the price for (.+)$/))) r = `नमस्ते DailyBasket, कृपया ${r[1]} के दाम बताइए।`;
    else if (/^Hi /.test(s)) { warn('hi/grocery: English WhatsApp text left: ' + s); return m; }
    else return m;
    return waLink(r);
  });
  if (/[–—]/.test(h)) warn('hi/grocery: dash character in output');
  return h;
}
