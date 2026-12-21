// Owner dashboard demo: dashboard.html?i=<slug>. Sample numbers are generated from the industry slug, so they stay the same on every visit.
module.exports = ctx => {
  const { D, esc, waLink, ready, shell, PAGES, label } = ctx;
  const inr = n => '₹' + Number(n).toLocaleString('en-IN');
  const U = require('../usd.js');   // ₹ / $ switch
  const groups = {};
  D.industries.forEach(x => { if (ready[x.slug]) (groups[x.group] = groups[x.group] || []).push(x); });
  const lastPart = (s, city, keepSingle) => { const parts = String(s).split(',').map(x => x.trim()).filter(x => x && x.toLowerCase() !== city.toLowerCase()); return parts.length > 1 || (keepSingle && parts.length) ? parts[parts.length - 1] : ''; };
  const data = {};
  for (const x of D.industries) {
    const I = ready[x.slug]; if (!I) continue;
    const areas = [...new Set([
      ...(I.locations || []).map(l => lastPart(l[1], I.city, true)),
      ...(I.reviews || []).map(r => lastPart(r[1], I.city)),
      ...(I.cases || []).map(c => lastPart(c[0], I.city))
    ].filter(a => a && a.length < 28 && /^[A-Z]/.test(a) && !/\d{3}| in |firm|people|company|^(Primary|Europe)$/i.test(a)))].slice(0, 5);
    const lbl = k => label ? label(I, k) : k;
    const pages = (PAGES ? PAGES.enterprise : ['home', 'services', 'contact']).map(lbl);
    data[x.slug] = { n: x.name, g: x.group, b: I.brand, sh: I.short, c: I.city, i: I.icon, p: I.p, s: I.s, a: I.a, ar: areas, pg: pages, v: (D.roi[x.group] || { visits: 900 }).visits, e: (D.roi[x.group] || { enq: 3 }).enq };
  }
  const dash = D.addons.find(a => a[0] === 'dash');
  const [, dIcon, dName, dDesc, dPrice] = dash;
  const opts = Object.entries(groups).map(([g, list]) => `<optgroup label="${esc(g)}">${list.map(x => `<option value="${x.slug}"${x.slug === 'clinic' ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</optgroup>`).join('');
  const C = ready.clinic || Object.values(ready)[0];
  const tile = (k, icon, name) => `<div class="kpi" data-k="${k}"><p class="kl"><i class="bi ${icon}" aria-hidden="true"></i>${name}</p><p class="kv" data-v>0</p><p class="kd" data-d>&nbsp;</p><svg class="ksp" data-sp viewBox="0 0 100 28" preserveAspectRatio="none" aria-hidden="true"></svg></div>`;
  const body = `
<section class="dhero"><div class="w">
<p class="dflag"><i class="bi bi-exclamation-diamond-fill" aria-hidden="true"></i> Sample data for a fictional business</p>
<div class="dhg"><div><p class="dkick"><i class="bi ${dIcon}" aria-hidden="true"></i> ${esc(dName)} demo</p><h1>See your website's results on one screen</h1><p class="dlead">Visitors, enquiries, calls and WhatsApp clicks, where they came from and which pages they read. This is what the owner of a sample business would see. Pick an industry to try it.</p></div>
<div class="dpick"><label class="fd" for="dind"><span>Industry</span><select id="dind" data-ind>${opts}</select></label><div class="drange" role="group" aria-label="Date range"><button type="button" data-r="7" aria-pressed="false">7 days</button><button type="button" data-r="30" aria-pressed="true">30 days</button><button type="button" data-r="90" aria-pressed="false">90 days</button></div></div></div>
</div></section>
<section class="dwrap" data-dash style="--p:${C.p};--s:${C.s};--a:${C.a}"><div class="w">
<div class="dapp">
<div class="dtop"><span class="dlogo"><i class="bi ${C.icon}" data-icon aria-hidden="true"></i></span><div class="dtt"><b data-brand>${esc(C.brand)}</b><small><span data-city>${esc(C.city)}</span> · <span data-rlabel>Last 30 days</span></small></div><span class="dsample">Sample</span></div>
<div class="kpis">${tile('vis', 'bi-people', 'Visitors')}${tile('enq', 'bi-envelope-paper', 'Enquiries')}${tile('call', 'bi-telephone', 'Calls')}${tile('wa', 'bi-whatsapp', 'WhatsApp clicks')}${tile('conv', 'bi-graph-up-arrow', 'Conversion')}</div>
<div class="dcard dchart"><div class="dch"><h2>Visitors and enquiries</h2><ul class="dleg" aria-hidden="true"><li><i class="l1"></i>Visitors</li><li><i class="l2"></i>Enquiries</li></ul></div>
<div class="chartbox" data-chart><svg data-svg role="img" aria-labelledby="chartdesc"><title id="chartdesc">Daily visitors and enquiries</title></svg><div class="ctipd" data-tip hidden></div></div><p class="csr" data-summary></p></div>
<div class="dgrid">
<div class="dcard"><h2>Enquiries by source</h2><ul class="bars" data-src></ul></div>
<div class="dcard"><h2>Top pages</h2><ol class="tpages" data-pages></ol></div>
<div class="dcard"><h2>Enquiries by area</h2><ul class="bars" data-areas></ul></div>
<div class="dcard"><h2>Devices</h2><div class="dev" data-dev></div></div>
</div>
<p class="dfine"><i class="bi bi-info-circle" aria-hidden="true"></i> All numbers on this screen are made up for a fictional sample business. On your own dashboard they come from your website's analytics and enquiry forms.</p>
</div>
</div></section>
<section class="dprice"><div class="w dpg">
<div><h2>Get the owner dashboard</h2><p class="lead">One screen with your visitors, enquiries, calls, WhatsApp clicks and top pages. Open it on your phone or laptop whenever you want to see how the website is doing.</p>
<ul class="dlist"><li><i class="bi bi-check2-circle" aria-hidden="true"></i> Set up on your own website, with your own data</li><li><i class="bi bi-check2-circle" aria-hidden="true"></i> Counts calls and WhatsApp taps, not just page views</li><li><i class="bi bi-check2-circle" aria-hidden="true"></i> Simple charts, no marketing jargon</li></ul></div>
<article class="plan hot dplan"><p class="ptag">Free with Growth and Enterprise</p><h3><i class="bi ${dIcon}" aria-hidden="true"></i> ${esc(dName)}</h3><p class="best">${esc(dDesc)}</p>${U.sw()}<p class="amt">${U.m(dPrice, 'addon.dash')}<small>${U.alt(' + GST, one-time', ' One-time.')}${U.tax('', 'sp')}</small></p><p class="gst">Included free with the Growth (${U.m(D.plans.find(p => p.key === 'growth').price, 'plan.growth')}) and Enterprise plans</p><div class="pbtn"><a class="hb gold" href="index.html#quote">Get a quote</a><a class="hb line" href="${waLink('Hi THV, I saw the owner dashboard demo and want to know more.')}" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i> Ask on WhatsApp</a></div></article>
</div></section>
<noscript><p class="w dfine">Turn on JavaScript to see the sample charts.</p></noscript>
<script type="application/json" id="dashdata">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
  return [{ path: 'dashboard.html', html: shell.page({ title: 'Owner dashboard demo · The Harsmit Ventures', desc: `Try a sample owner dashboard: visitors, enquiries, calls, WhatsApp clicks and top pages for a fictional business, in ${D.industries.length} industries.`, body, css: ['dash.css'], script: U.script + '<script src="assets/dash.js" defer></script>' }) }];
};
