// Mobile app demo: apps.html. Two phone frames (Android and iPhone) take the chosen industry's colours, icon, brand and services.
module.exports = ctx => {
  const { D, esc, waLink, ready, shell } = ctx;
  const inr = n => '₹' + Number(n).toLocaleString('en-IN');
  const groups = {};
  D.industries.forEach(x => { if (ready[x.slug]) (groups[x.group] = groups[x.group] || []).push(x); });
  const modeOf = (I, g) => /^(order|start a tiffin)/i.test(I.cta) || (g === 'Retail' && !/^book/i.test(I.cta)) ? 'order' : /^(book|reserve|schedule|plan your visit)/i.test(I.cta) ? 'book' : 'enq';
  const data = {};
  for (const x of D.industries) {
    const I = ready[x.slug]; if (!I) continue;
    data[x.slug] = { n: x.name, g: x.group, b: I.brand, sh: I.short, c: I.city, i: I.icon, p: I.p, s: I.s, a: I.a, t: I.tagline, cta: I.cta, m: modeOf(I, x.group),
      cat: /Retail|Food/.test(x.group) ? 'Catalogue' : 'Services', sv: I.services.slice(0, 6), of: (I.jobs || []).slice(0, 4), ot: I.extraTitle };
  }
  const opts = Object.entries(groups).map(([g, list]) => `<optgroup label="${esc(g)}">${list.map(x => `<option value="${x.slug}"${x.slug === 'clinic' ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</optgroup>`).join('');
  const phone = (os, name) => `<figure class="phw"><div class="ph ${os}" data-phone="${os}"><div class="ph-scr"><div class="ph-sb" aria-hidden="true"><span>${os === 'ios' ? '9:41' : '10:24'}</span>${os === 'ios' ? '<i class="ph-isl"></i>' : '<i class="ph-cam"></i>'}<span class="ph-ic"><i class="bi bi-reception-4"></i><i class="bi bi-wifi"></i><i class="bi bi-battery-full"></i></span></div><div class="ph-toast" data-toast role="status" aria-live="polite" hidden></div><div class="ph-app" data-app></div><nav class="ph-tabs" role="tablist" aria-label="${name} app tabs" data-tabs></nav>${os === 'ios' ? '<i class="ph-home" aria-hidden="true"></i>' : ''}</div></div><figcaption><i class="bi ${os === 'ios' ? 'bi-apple' : 'bi-android2'}" aria-hidden="true"></i> ${name}</figcaption></figure>`;
  const A = k => D.addons.find(a => a[0] === k);
  const card = k => { const [, icon, name, desc, price, , o = {}] = A(k); return `<article class="plan"><h3><i class="bi ${icon}" aria-hidden="true"></i> ${esc(name)}</h3><p class="best">${esc(desc)}</p><p class="amt">${o.from ? '<small>from </small>' : ''}${inr(price)}<small> + GST</small></p><p class="gst">One-time, ${inr(Math.round(price * 1.18))} with 18% GST</p>${o.note ? `<p class="excl"><i class="bi bi-info-circle" aria-hidden="true"></i> ${esc(o.note)}</p>` : ''}<div class="pbtn"><a class="hb gold" href="index.html#quote">Get a quote</a></div></article>`; };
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
<h2>App prices</h2><p class="lead">Fixed prices, plus 18% GST. Store developer fees are paid by you directly to Google and Apple.</p>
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
  return [{ path: 'apps.html', html: shell.page({ title: 'Mobile app demo · The Harsmit Ventures', desc: 'Try sample Android and iPhone apps for 84 industries, see a store listing, and check fixed app prices from The Harsmit Ventures.', body, css: ['apps.css'], script: `<script>(${client.toString()})()</script>` }) }];
};
