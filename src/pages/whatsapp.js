// whatsapp.html: WhatsApp automation demo. Chat scripts live in assets/svc.js; price comes from D.addons.
const { fmt } = require('./services.js');

module.exports = ctx => {
  const { D, esc, waLink, ready, shell } = ctx;
  const wa = D.addons.find(a => a[0] === 'waauto') || [];
  const o = wa[6] || {};
  const U = require('../usd.js');   // ₹ / $ switch
  const price = typeof wa[4] === 'number' ? `${U.m(wa[4], 'addon.waauto')}${o.setup ? ' setup' : ''}${U.tax(' + GST', 'sp')}` : '';
  const brand = (slug, fb) => (ready && ready[slug] && ready[slug].brand) || fb;
  const inds = [
    ['restaurant', 'Restaurant', 'bi-cup-hot', brand('restaurant', 'Sample Café')],
    ['clinic', 'Clinic', 'bi-heart-pulse', brand('clinic', 'Sample Clinic')],
    ['retail', 'Retail shop', 'bi-shop', brand('fashion', 'Sample Store')],
    ['coaching', 'Coaching class', 'bi-mortarboard', brand('coaching', 'Sample Classes')]
  ];

  const body = `
<section class="intro sv-sub"><div class="w">
<p class="kick">Demo: nothing is sent</p>
<h1>Reply on WhatsApp in seconds, even when you are busy</h1>
<p>Tap the buttons in the phone to chat like a customer. The auto-replies, bookings and order updates below are what we set up for you on the official WhatsApp Business API. This is a demo with sample text: no message leaves this page.</p>
</div></section>

<section class="wa-sec" id="wa-app" aria-labelledby="wa-h"><div class="w">
<h2 id="wa-h" class="vh">WhatsApp automation demo</h2>
<div class="wa-ind" role="group" aria-label="Choose a type of business">
${inds.map(([v, n, i, b], k) => `<button type="button" class="chip" data-ind="${v}" data-brand="${esc(b)}" aria-pressed="${k === 0}"><i class="bi ${i}" aria-hidden="true"></i> ${esc(n)}</button>`).join('')}
</div>
<div class="wa-g">
<div class="phone-col">
<div class="waphone">
<div class="ph-top"><span class="ph-av" aria-hidden="true"><i class="bi bi-shop" id="wa-av"></i></span><span class="ph-who"><b id="wa-brand">Business</b><small id="wa-status">Business account · Demo</small></span><span class="sample-pill">Demo</span></div>
<div class="ph-chat" id="wa-chat" role="log" aria-live="polite" aria-label="Demo chat" tabindex="0"></div>
<div class="ph-qr" id="wa-qr" role="group" aria-label="Quick replies"></div>
</div>
<button type="button" class="hb line wa-restart" id="wa-restart"><i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i> Restart chat</button>
</div>

<div class="owner">
<p class="kick2">What you, the owner, see</p>
<div class="ow-card"><h3><i class="bi bi-lightning-charge" aria-hidden="true"></i> Auto-reply rules <span class="sample-pill">Sample</span></h3>
<p class="ow-sub">Turn rules on or off. In this demo the switches only change this screen.</p>
<ul class="rules" id="wa-rules"></ul></div>

<div class="ow-card"><h3><i class="bi bi-inbox" aria-hidden="true"></i> Live activity <span class="sample-pill">Demo</span></h3>
<p class="ow-sub">Each tap in the phone shows up here, the way new chats and leads would reach you.</p>
<ul class="feed" id="wa-feed" aria-live="polite"><li class="feed-empty">Tap a button in the phone to start.</li></ul></div>

<div class="ow-card"><h3><i class="bi bi-megaphone" aria-hidden="true"></i> Broadcast list example <span class="sample-pill">Sample</span></h3>
<div class="bc"><div class="bc-h"><b id="bc-list">Regular customers</b><small id="bc-count">Sample list of 240 contacts who said yes to updates</small></div>
<div class="bc-msg" id="bc-msg">Message</div>
<button type="button" class="hb pri bc-send" id="bc-send"><i class="bi bi-send" aria-hidden="true"></i> Send broadcast</button>
<p class="bc-out" id="bc-out" aria-live="polite"></p></div>
<p class="ow-sub">Broadcasts go only to people who agreed to get messages from you, using templates approved by Meta.</p></div>

<div class="ow-card wa-cost"><h3><i class="bi bi-currency-rupee" aria-hidden="true"></i> What it costs</h3>
${U.sw()}<p class="sv-price"><b>${price}</b><span>One-time</span></p>
<p class="sv-note"><i class="bi bi-info-circle" aria-hidden="true"></i> ${esc(o.note || 'Meta charges per WhatsApp conversation, billed separately.')} Meta's rates depend on the type of message and are paid to Meta, not to THV.</p></div>
</div>
</div>
</div></section>

<section class="sv-cta"><div class="w sv-ctab">
<div><h2>Want WhatsApp to answer for you?</h2><p>We write the replies with you, set up the rules and connect bookings and orders to your website.</p></div>
<div class="sv-ctabtn"><a class="hb gold" href="index.html#quote"><i class="bi bi-calculator" aria-hidden="true"></i> Get a quote</a><a class="hb sv-ghost" href="services.html"><i class="bi bi-grid" aria-hidden="true"></i> All CRM and app add-ons</a></div>
</div></section>`;

  return [{ path: 'whatsapp.html', html: shell.page({ title: 'WhatsApp automation demo: auto-replies, bookings and broadcasts | THV', desc: 'Try a WhatsApp automation demo for restaurants, clinics, shops and coaching classes. See auto-replies, booking flows and broadcast lists. No message is sent.', body, css: ['svc.css'], canonical: D.site + '/whatsapp.html', script: U.script + '<script src="assets/svc.js" defer></script>' }) }];
};
