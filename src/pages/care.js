// /care: what happens after your website goes live. Only facts already published elsewhere on the site.
module.exports = ctx => {
  const { D, esc, waLink, shell } = ctx;
  const SITE = D.site.replace(/\/+$/, '');
  const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
  const small = D.plans.find(p => p.group === 'small'), big = D.plans.find(p => p.group === 'business');
  const amc = D.addons.find(a => a[0] === 'amc');
  const U = require('../usd.js');   // ₹ / $ switch
  const mS = U.m(small.amc, 'plan.' + small.key + '.amc'), mB = U.m(big.amc, 'plan.' + big.key + '.amc');

  const STEPS = [
    ['bi-rocket-takeoff', 'Go-live day', 'We launch your website, check it on phones and computers, and share the links and logins you need.'],
    ['bi-key', 'You own it', 'Your domain is bought in your name, so your web address stays yours.'],
    ['bi-tools', 'Yearly care, if you want it', `${amc ? esc(amc[3]) : 'Updates, backups and small changes.'} ${mS} a year for small business plans, ${mB} for business plans${U.tax(', plus GST', 'i')}.`],
    ['bi-pencil-square', 'Bigger changes', 'New pages, sections or features after go-live are quoted separately, at a fixed price, before we start.']
  ];
  const INC = [
    ['bi-arrow-repeat', 'Updates', 'We keep your website and its parts up to date.'],
    ['bi-cloud-check', 'Backups', 'Regular backups, so your website can be restored if something goes wrong.'],
    ['bi-pencil', 'Up to 12 small changes a year', 'New photos, prices, timings, offers or a few lines of text.'],
    ['bi-headset', 'A real person to talk to', 'Message us on WhatsApp or call during office hours.']
  ];

  const body = `<section class="cm-hero"><div class="w hsplit"><div><p class="kick">After go-live</p><h1>We do not disappear <em>after launch.</em></h1>
<p class="lead">Your website needs small changes as your business grows. Here is what happens after it goes live, and what yearly care includes.</p>
<div class="cm-cta"><a class="hb gold" href="/pricing?add=amc#quote">Add yearly care to my quote</a><a class="hb line" href="#reach">How to reach us</a></div></div>
<aside class="hx" aria-labelledby="ca-tl-h"><h2 class="hxh" id="ca-tl-h">From launch onwards</h2><ol class="hxl">${STEPS.map(([ic, t, d]) => `<li class="hxr"><span class="hxi" aria-hidden="true"><i class="bi ${ic}"></i></span><span><b class="hxt">${esc(t)}</b><p>${d}</p></span><span></span></li>`).join('')}</ol></aside></div></section>
<section class="cm-sec alt"><div class="w"><h2>What yearly care includes</h2><div class="ca-g">${INC.map(([ic, t, d]) => `<div class="cm-c"><i class="bi ${ic}" aria-hidden="true"></i><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>
<div class="cursw-row l">${U.sw()}</div><div class="ca-pr"><div><small>Small business plans</small><b>${mS}<span> a year${U.tax(' + GST', 'sp')}</span></b></div><div><small>Business plans</small><b>${mB}<span> a year${U.tax(' + GST', 'sp')}</span></b></div></div>
<p class="small">Yearly care is optional. Hosting and domain are separate yearly costs, shown in your proposal.</p></div></section>
<section class="cm-sec" id="reach"><div class="w"><h2>How to reach us</h2><ul class="ca-reach"><li><i class="bi bi-whatsapp" aria-hidden="true"></i><div><b>WhatsApp or email</b><span>We reply within 2 working hours on working days.</span></div></li><li><i class="bi bi-telephone" aria-hidden="true"></i><div><b>Calls</b><span>Monday to Saturday, 10 am to 7 pm IST.</span></div></li></ul>
<div class="cm-cta"><a class="hb gold" href="/pricing?add=amc#quote">Add yearly care to my quote</a><a class="hb line" href="${waLink('Hi THV, I have a question about care after my website goes live.')}" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i> Ask on WhatsApp</a></div></div></section>`;

  return [{ path: 'care.html', html: shell.page({ title: 'Website care after go-live: updates, backups and changes · The Harsmit Ventures', desc: `What happens after your website goes live: yearly care from ${inr(small.amc)} + GST with updates, backups and up to 12 small changes a year.`, body, css: ['compare.css'], canonical: SITE + '/care', script: U.script }) }];
};
