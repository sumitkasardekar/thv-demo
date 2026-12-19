// crm.html: clickable CRM demo. Sample leads and scripts live in assets/svc.js; prices come from D.addons.
const { fmt } = require('./services.js');
const CP = require('./crmplans.js').PLANS;

module.exports = ctx => {
  const { D, esc, waLink, ready, shell } = ctx;
  const ad = k => D.addons.find(a => a[0] === k) || [];
  const lite = ad('crmlite');
  const price = a => (typeof a[4] === 'number' ? `${a[6] && a[6].from ? 'From ' : ''}${fmt(a[4])}${a[6] && a[6].setup ? ' setup' : ''} + GST` : '');
  const brand = (slug, fb) => (ready && ready[slug] && ready[slug].brand) || fb;
  const inds = [
    ['clinic', 'Clinic', brand('clinic', 'Sample Clinic')],
    ['realestate', 'Real estate', brand('realestate', 'Sample Developers')],
    ['coaching', 'Coaching class', brand('coaching', 'Sample Classes')],
    ['manufacturing', 'Manufacturing', brand('manufacturing', 'Sample Engineering')],
    ['retail', 'Retail store', brand('appliances', 'Sample Store')],
    ['salon', 'Salon', brand('salon', 'Sample Salon')]
  ];

  const body = `
<section class="intro sv-sub"><div class="w">
<p class="kick">Clickable demo</p>
<h1>See every lead, every stage, every follow-up</h1>
<p>This is how a simple CRM looks once we set it up for you. Pick your type of business, move leads between stages and open any lead to see its details. All names and numbers below are sample data.</p>
</div></section>

<section class="crm" id="crm-app" aria-labelledby="crm-h"><div class="ww">
<h2 id="crm-h" class="vh">CRM demo</h2>
<div class="crm-bar">
<label class="fd crm-ind"><span>Your type of business</span><select id="crm-ind">${inds.map(([v, n, b]) => `<option value="${v}" data-brand="${esc(b)}">${esc(n)}</option>`).join('')}</select></label>
<div class="crm-stats" aria-live="polite">
<div><span>Leads</span><b id="st-n">0</b></div>
<div><span>Open pipeline</span><b id="st-open">₹0</b></div>
<div><span>Won</span><b id="st-won">₹0</b></div>
<div><span>Win rate</span><b id="st-rate">0%</b></div>
</div>
<button type="button" class="hb line crm-reset" id="crm-reset"><i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i> Reset demo</button>
</div>
<p class="sample-tag"><i class="bi bi-info-circle" aria-hidden="true"></i> Sample data. These people and businesses are made up for this demo. Nothing you do here is saved or sent.</p>
<p class="crm-hint"><span class="hint-drag"><i class="bi bi-arrows-move" aria-hidden="true"></i> Drag cards between columns, or </span>use <b>Next stage</b> and <b>Move to</b> on each card. Swipe sideways to see all stages.</p>
<div class="board-wrap" tabindex="0" role="region" aria-label="Pipeline board, scrolls sideways"><div class="board" id="crm-board"><noscript><p>Turn on JavaScript to use the demo.</p></noscript></div></div>

<div class="crm-row">
<div class="crm-panel"><h3><i class="bi bi-bar-chart" aria-hidden="true"></i> Where leads come from</h3><p class="crm-psub">Sample data, updates with your business type.</p><div id="crm-src"></div></div>
<div class="crm-panel"><h3><i class="bi bi-bell" aria-hidden="true"></i> Today's follow-ups</h3><p class="crm-psub">One tap opens WhatsApp with the message ready. No number is filled in, and nothing is sent by this demo.</p><ul class="fu" id="crm-fu" aria-live="polite"></ul></div>
</div>
</div></section>

<dialog class="drawer" id="crm-drawer" aria-labelledby="dr-name">
<div class="dr-in">
<div class="dr-head"><div><p class="dr-k">Lead details <span class="sample-pill">Sample</span></p><h3 id="dr-name">Lead</h3></div><button type="button" class="ib" id="dr-close" aria-label="Close lead details"><i class="bi bi-x-lg" aria-hidden="true"></i></button></div>
<div id="dr-body"></div>
</div>
</dialog>

<section class="crm-cmp" aria-labelledby="cmp-h"><div class="w">
<p class="kick2">THV CRM plans</p><h2 id="cmp-h">One flat price for up to 10 users</h2>
<p class="lead">This demo shows the pipeline. THV CRM adds quotes, invoices, team roles, reports and more, set up for your industry.</p>
<div class="tbl-wrap" role="region" aria-label="THV CRM plans compared" tabindex="0"><table class="cmp-t">
<thead><tr><th scope="col">Plan</th><th scope="col">For</th><th scope="col">A month, billed yearly</th></tr></thead>
<tbody>${CP.map(p => `<tr><th scope="row">${esc(p.name)}</th><td data-l="For">${esc(p.tag)}</td><td data-l="Price"><b>${fmt(p.flat)}</b><small>Up to 10 users, then ${fmt(p.extra)} a user</small></td></tr>`).join('')}</tbody>
</table></div>
<p class="small">Prices are plus 18% GST, with a one-time setup fee. <a href="crm-plans.html">See all plans, modules, add-ons and a price comparison</a>. Prefer no monthly fee? We can set up a free CRM for you with <a href="services.html#svc-crmlite">CRM Lite</a>, ${esc(price(lite))}.</p>
</div></section>

<section class="sv-cta"><div class="w sv-ctab">
<div><h2>Want this for your business?</h2><p>We set up the CRM, connect it to your website and WhatsApp, and show your team how to use it.</p></div>
<div class="sv-ctabtn"><a class="hb gold" href="index.html#quote"><i class="bi bi-calculator" aria-hidden="true"></i> Get a quote</a><a class="hb sv-ghost" href="${waLink('Hi THV, I tried the CRM demo and want to know more.')}" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i> Ask on WhatsApp</a></div>
</div></section>`;

  return [{ path: 'crm.html', html: shell.page({ title: 'CRM demo: see your leads in one pipeline | THV', desc: 'Try a clickable CRM demo for clinics, real estate, coaching, manufacturing, retail and salons. Move leads, see follow-ups and compare CRM Lite and CRM Pro prices.', body, css: ['svc.css'], canonical: D.site + '/crm.html', script: '<script src="assets/svc.js" defer></script>' }) }];
};
