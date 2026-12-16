// Online shop template: one layout for every online-shop industry. An industry uses it when its content file has
// `shop: true` and a `products` list. Everything is built from that content file, so a new shop needs no code.
//
// Content file, on top of the normal fields (see src/validate.js):
//   shop: true
//   products: [{ name, cat, price, mrp?, desc, badge?, ph?, icon? }, ...]   at least 12, across 3 or more categories.
//     cat   one of the `segments` names (the segments are the shop's categories)
//     price sample price in rupees (a number); mrp: optional higher "was" price
//     ph    optional photo number (src/ph/<slug>/<n>.webp); without it the card shows `icon` or the category icon
//     The first 8 products are featured on the home page.
//   catIcons: optional, one Bootstrap icon per segment
//   ship: optional { free: free-shipping threshold, fee: shipping fee, cod: cash on delivery fee, pin: first digit of
//         the shop's pin code region } (sample numbers for the demo cart and checkout)
//
// What each level shows (the level strip text lives in D.shopLevels in data.js):
//   Essential   home (hero, featured categories, 8 featured products, about), about, contact. Order on WhatsApp, no cart.
//   Growth      + shop page with category filter and sort, quick view, demo cart (this browser only), offers banner,
//               reviews, FAQ, offers and blog pages.
//   Enterprise  + search, wishlist, recently viewed, demo checkout (no order is placed, no payment is taken),
//               coupon field demo, bulk and gifting enquiry, plus the Enterprise extras from levels.js.
// Nothing on a shop page is sent anywhere: the cart, wishlist and recently viewed live in this browser's localStorage.
const PAGES = {
  basic: ['home', 'about', 'contact'],
  mid: ['home', 'shop', 'about', 'extra', 'faq', 'blog', 'contact'],
  enterprise: ['home', 'shop', 'checkout', 'about', 'cases', 'extra', 'locations', 'careers', 'blog', 'faq', 'contact']
};
// Linked from the footer, the home page and the cart, so the header menu stays short.
const FOOTONLY = ['checkout', 'catalogue', 'careers', 'cases', 'locations'];
const SHIP = { free: 999, fee: 79, cod: 49, pin: '' };
const COUPON = { code: 'WELCOME10', pct: 10 };

const factory = ({ D, esc, waLink, sec, head2, PR, A, SG, LVL, faq }) => {
  const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
  const slugify = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48);
  const NOTE = 'Sample prices for this demo shop.';
  const ICONS = ['bi-stars', 'bi-bag-check', 'bi-tag', 'bi-gift', 'bi-heart', 'bi-box-seam'];
  const catIcon = (I, i) => (I.catIcons && I.catIcons[i]) || ICONS[i % ICONS.length];
  const cats = I => I.segments.map(([n, d], i) => ({ key: 'c' + i, name: n, desc: d, icon: catIcon(I, i), n: I.products.filter(p => p.cat === n).length })).filter(c => c.n);
  const CACHE = new WeakMap();
  function products(I) {
    if (CACHE.has(I)) return CACHE.get(I);
    const names = I.segments.map(s => s[0]);
    const out = I.products.map((p, i) => {
      const ci = names.indexOf(p.cat);
      return Object.assign({}, p, { id: slugify(p.name), i, ck: 'c' + ci, icon: p.icon || catIcon(I, ci), photo: p.ph && PR.has(I) ? p.ph : 0 });
    });
    CACHE.set(I, out);
    return out;
  }
  const ship = I => Object.assign({}, SHIP, I.ship || {});
  // same rule as premium.js: a sample with fewer photos reuses them in turn
  const phN = (I, n) => { const c = PR.count(I.slug); return n <= c ? n : ((n - 1) % c) + 1; };
  const off = p => p.mrp && p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;
  const waOrder = (I, p) => waLink(`Hi ${I.short}, I want to order: ${p.name} (${inr(p.price)}, sample price from your demo shop).`);
  const priceHtml = p => `<p class="spp"><b>${inr(p.price)}</b>${p.mrp && p.mrp > p.price ? ` <s aria-label="MRP ${inr(p.mrp)}">${inr(p.mrp)}</s> <span class="spoff">${off(p)}% off</span>` : ''}</p>`;
  const pic = (I, p, sizes) => p.photo ? PR.img(I, p.photo, '', sizes || '(max-width:600px) 50vw, 300px') : `<span class="spic" aria-hidden="true"><i class="bi ${esc(p.icon)}"></i></span>`;

  // ---------- product card ----------
  function card(I, p, lv, i = 0) {
    const ent = lv === 'enterprise';
    const acts = lv === 'basic'
      ? `<a class="btn pri sm wide" href="${waOrder(I, p)}" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i> Order on WhatsApp</a>`
      : `<button type="button" class="btn pri sm" data-add="${p.id}"><i class="bi bi-bag-plus" aria-hidden="true"></i> Add to cart</button><button type="button" class="btn sec sm" data-qv="${p.id}" aria-label="Quick view: ${esc(p.name)}">Quick view</button>`;
    return `<article class="spc rv" style="--d:${(i % 4) * 60}ms" data-pid="${p.id}" data-cat="${p.ck}" data-price="${p.price}" data-i="${p.i}" data-t="${esc((p.name + ' ' + p.cat + ' ' + p.desc).toLowerCase())}">
<div class="spimg">${pic(I, p)}${p.badge ? `<span class="spbadge">${esc(p.badge)}</span>` : ''}${ent ? `<button type="button" class="spwish" data-wish="${p.id}" aria-pressed="false" aria-label="Save ${esc(p.name)} to wishlist"><i class="bi bi-heart" aria-hidden="true"></i></button>` : ''}</div>
<div class="spb"><p class="spcat">${esc(p.cat)}</p><h3>${esc(p.name)}</h3><p class="spd">${esc(p.desc)}</p>${priceHtml(p)}<div class="spa">${acts}</div></div></article>`;
  }
  const grid = (I, list, lv) => `<div class="sgrid">${list.map((p, i) => card(I, p, lv, i)).join('')}</div>`;

  // ---------- home page pieces ----------
  const strip = I => {
    const s = ship(I);
    return `<div class="astrip"><div class="wrap"><span><i class="bi bi-truck" aria-hidden="true"></i> Free shipping above ${inr(s.free)}</span><span><i class="bi bi-cash-coin" aria-hidden="true"></i> Cash on delivery</span><span><i class="bi bi-arrow-repeat" aria-hidden="true"></i> Easy returns</span></div></div>`;
  };
  function hero(I, lv) {
    const C = cats(I);
    const tile = (c, i) => lv === 'basic'
      ? `<a class="tile t${i}" href="${waLink(`Hi ${I.short}, please share your ${c.name} range.`)}" target="_blank" rel="noopener"><i class="bi ${c.icon}" aria-hidden="true"></i><span>${esc(c.name)}</span></a>`
      : `<a class="tile t${i}" href="shop.html?cat=${c.key}"><i class="bi ${c.icon}" aria-hidden="true"></i><span>${esc(c.name)}</span></a>`;
    const main = lv === 'basic' ? `<a class="btn pri" href="#products">See featured products</a>` : `<a class="btn pri" href="shop.html"><i class="bi bi-bag" aria-hidden="true"></i> Shop now</a>`;
    const wa = `<a class="btn sec" href="${waLink(`Hi ${I.short}, I saw your online shop`)}" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i> Order on WhatsApp</a>`;
    const stats = lv !== 'basic' ? `<div class="stats chips">${I.stats.map(([n, l]) => `<div><b class="num" data-n="${esc(n)}">${esc(n)}</b><span>${esc(l)}</span></div>`).join('')}</div>` : '';
    return `<section class="hero h-shop sh-hero"><div class="wrap"><div class="banner ${A.varOf(I) ? 'flip' : ''}">
<div class="htext"><p class="kick">${esc(I.tagline)}</p><h1>${esc(I.brand)}</h1><p class="lead">${esc(I.intro)}</p><div class="btns">${main}${wa}</div></div>
<div class="tiles">${C.slice(0, 4).map(tile).join('')}</div></div>${stats}</div></section>`;
  }
  function categories(I, lv) {
    const C = cats(I);
    const item = (c, i) => {
      const inner = `<span class="scati"><i class="bi ${c.icon}" aria-hidden="true"></i></span><b>${esc(c.name)}</b><small>${esc(c.desc)}</small>${lv === 'basic' ? '' : `<em>${c.n} products</em>`}`;
      return lv === 'basic'
        ? `<a class="scat rv" style="--d:${i * 50}ms" href="${waLink(`Hi ${I.short}, please share your ${c.name} range.`)}" target="_blank" rel="noopener">${inner}</a>`
        : `<a class="scat rv" style="--d:${i * 50}ms" href="shop.html?cat=${c.key}">${inner}</a>`;
    };
    return sec('alt scats-band', head2('Shop by category', lv === 'basic' ? 'Tap a category and we send you photos and prices on WhatsApp.' : `${I.products.length} products across ${C.length} categories.`) + `<div class="scats">${C.map(item).join('')}</div>`);
  }
  function featured(I, lv) {
    const list = products(I).slice(0, 8);
    const more = lv === 'basic'
      ? `<div class="btns center"><a class="btn sec" href="${waLink(`Hi ${I.short}, please share your full catalogue.`)}" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i> Ask for the full catalogue</a></div>`
      : `<div class="btns center"><a class="btn sec" href="shop.html">See all ${I.products.length} products <i class="bi bi-arrow-right" aria-hidden="true"></i></a></div>`;
    return `<section class="band sfeat-band" id="products"><div class="wrap">${head2('Featured products', lv === 'basic' ? 'Tap Order on WhatsApp and we confirm the price, size and delivery in the chat.' : 'Add to your cart or open a quick view.')}${grid(I, list, lv)}<p class="note snote"><i class="bi bi-info-circle" aria-hidden="true"></i> ${NOTE}</p>${more}</div></section>`;
  }
  const offerBar = I => {
    const [t, d, w] = I.jobs[0];
    return `<section class="soffer" aria-label="Current offer"><div class="wrap soffw"><i class="bi bi-tags" aria-hidden="true"></i><p><b>${esc(t)}:</b> ${esc(d)}. <span>${esc(w)}.</span></p><a class="btn light sm" href="${esc(I.extraPage)}.html">See all offers</a></div></section>`;
  };
  const why = I => sec('', head2(`Why shop with ${I.short}`) + `<div class="swhy">${I.services.map(([t, d], i) => `<div class="card rv" style="--d:${i * 50}ms"><i class="bi ${['bi-truck', 'bi-cash-coin', 'bi-arrow-repeat', 'bi-scissors', 'bi-camera-video', 'bi-gift'][i % 6]}" aria-hidden="true"></i><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>`);
  const recent = () => `<section class="band srecent" data-recent hidden><div class="wrap"><div class="sh"><h2>Recently viewed</h2><p>Kept in this browser only, so you can pick up where you left off.</p></div><div class="srl" data-recentlist></div></div></section>`;
  function bulk(I) {
    const MSG = `<p class="fmsg" role="status" hidden>Thank you. On a real website this goes straight to the owner's email and WhatsApp. This demo does not send anything.</p>`;
    return sec('alt sbulk-band', `<div class="sbulk"><div class="rv"><p class="kick">Bulk and gifting</p><h2>Order for an event or your team</h2><p class="lead">Weddings, festivals, office gifts or resale: tell us how many pieces you need and ${esc(I.short)} sends a quote with packing options.</p><ul class="phticks"><li><i class="bi bi-check2-circle" aria-hidden="true"></i>Special rates on larger orders</li><li><i class="bi bi-check2-circle" aria-hidden="true"></i>Gift wrap and name cards</li><li><i class="bi bi-check2-circle" aria-hidden="true"></i>Delivery to many addresses</li></ul></div>
<form class="form rv" data-form novalidate><div class="qrow"><label>Your name<input name="n" required autocomplete="name"></label><label>Phone number<input name="p" type="tel" required autocomplete="tel"></label></div><div class="qrow"><label>Occasion<select name="o"><option>Wedding or family function</option><option>Office or client gifts</option><option>Festival</option><option>Return gifts</option><option>For resale</option></select></label><label>How many pieces?<input name="q" type="number" min="5" inputmode="numeric" placeholder="25"></label></div><label>Budget per piece<select name="b"><option>Up to ₹500</option><option>₹500 to ₹1,500</option><option>₹1,500 to ₹5,000</option><option>Above ₹5,000</option></select></label><label>What would you like?<textarea name="m" rows="3"></textarea></label><button class="btn pri" type="submit">Ask for a bulk quote</button>${MSG}</form></div>`);
  }
  const ctaBand = (I, lv) => `<section class="band cta"><div class="wrap ctaw"><div><h2>Need help choosing?</h2><p>WhatsApp ${esc(D.thvPhone)} and our team helps you pick, with photos and videos.</p></div><div class="btns"><a class="btn light" href="${waLink(`Hi ${I.short}, I need help choosing from your shop`)}" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i> Order on WhatsApp</a>${lv === 'basic' ? `<a class="btn ghost" href="contact.html">Contact us</a>` : `<a class="btn ghost" href="shop.html">Browse the shop</a>`}</div></div></section>`;
  const pageHead = (t, p) => `<section class="phead"><div class="wrap"><h1>${esc(t)}</h1>${p ? `<p class="lead">${esc(p)}</p>` : ''}</div></section>`;
  const faqBlock = (I, n) => sec('', head2('Shipping, returns and payment') + faq(I, n));

  // ---------- shop page ----------
  function shopPage(I, lv) {
    const ent = lv === 'enterprise', C = cats(I), n = I.products.length;
    const tools = `<div class="stools"><div class="sfil" role="group" aria-label="Filter by category">${[{ key: 'all', name: 'All' }, ...C].map((c, i) => `<button type="button" data-sf="${c.key}" aria-pressed="${i === 0}">${esc(c.name)}</button>`).join('')}</div>
<div class="sopts">${ent ? `<label class="ssearch"><span class="vh">Search products</span><i class="bi bi-search" aria-hidden="true"></i><input type="search" data-sq id="search" placeholder="Search products" autocomplete="off"></label>` : ''}<label class="ssort">Sort by<select data-ss><option value="i">Featured</option><option value="pa">Price: low to high</option><option value="pd">Price: high to low</option><option value="n">Name: A to Z</option></select></label></div></div>`;
    return `<section class="band sshop" data-shop><div class="wrap">${tools}<p class="scount" role="status" aria-live="polite" data-sc>${n} of ${n} products shown</p>${grid(I, products(I), lv)}<p class="ctempty" data-se hidden>No products match. Try another word or pick All.</p><p class="note snote"><i class="bi bi-info-circle" aria-hidden="true"></i> ${NOTE}</p></div></section>`;
  }

  // ---------- checkout (Enterprise): a demo, nothing is placed, charged or sent ----------
  const STATES = ['Andhra Pradesh', 'Assam', 'Bihar', 'Delhi', 'Goa', 'Haryana', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Odisha', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal', 'Other'];
  function checkout(I) {
    const s = ship(I);
    return `<section class="band sco-band"><div class="wrap"><div class="sco" data-checkout>
<form class="form scof" data-cof novalidate><h2>Delivery address</h2>
<div class="qrow"><label>Full name<input name="name" required autocomplete="name"></label><label>Mobile number<input name="phone" type="tel" required autocomplete="tel" inputmode="numeric" maxlength="14"></label></div>
<label>House, street and area<textarea name="addr" rows="2" required autocomplete="street-address"></textarea></label>
<div class="qrow"><label>Pin code<input name="pin" required inputmode="numeric" maxlength="6" autocomplete="postal-code" data-pin></label><label>City<input name="city" required autocomplete="address-level2"></label></div>
<label>State<select name="state" autocomplete="address-level1">${STATES.map(x => `<option>${esc(x)}</option>`).join('')}</select></label>
<p class="sdel" data-del role="status" aria-live="polite"><i class="bi bi-truck" aria-hidden="true"></i> Enter your pin code to see a sample delivery estimate.</p>
<fieldset class="spay"><legend>Payment</legend><p>On a real shop, customers pay here by UPI, card, net banking or cash on delivery through the payment gateway add-on. This demo has no payment step and asks for no card or bank details.</p></fieldset>
<p class="serr" data-coerr role="alert" hidden></p>
<button class="btn pri wide" type="submit"><i class="bi bi-bag-check" aria-hidden="true"></i> Place demo order</button></form>
<aside class="ssum" aria-labelledby="ssum-h"><h2 id="ssum-h">Order summary</h2><div data-sumlist></div>
<form class="scoup" data-coup novalidate><label>Coupon code<span class="scoupr"><input name="c" autocomplete="off" data-cin placeholder="WELCOME10"><button type="submit" class="btn sec sm">Apply</button></span></label><p class="small" data-cmsg role="status" aria-live="polite">Sample code for this demo: ${COUPON.code} (${COUPON.pct}% off).</p></form>
<dl class="stot"><div><dt>Subtotal</dt><dd data-t="sub">${inr(0)}</dd></div><div><dt>Coupon</dt><dd data-t="disc">${inr(0)}</dd></div><div><dt>Shipping</dt><dd data-t="ship">${inr(0)}</dd></div><div class="tot"><dt>Total</dt><dd data-t="tot">${inr(0)}</dd></div></dl>
<p class="small">Free shipping above ${inr(s.free)}. ${NOTE}</p></aside>
<div class="sdone" data-done role="alert" hidden tabindex="-1"><i class="bi bi-info-circle-fill" aria-hidden="true"></i><h2>This is a demo shop. No order is placed and no payment is taken.</h2><p>On a real website, this is where the customer pays and the owner gets the order on email and WhatsApp. Nothing was sent or saved anywhere except this browser.</p><div class="btns"><a class="btn pri" data-waorder href="${waLink(`Hi ${I.short}, I want to place an order.`)}" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i> Order on WhatsApp instead</a><a class="btn sec" href="shop.html">Back to the shop</a></div></div>
</div></div></section>`;
  }

  // ---------- inner pages ----------
  function about(I, lv) {
    return pageHead('About ' + I.short, I.intro) + sec('', `<div class="two"><div class="rv"><h2>Our story</h2><p>${esc(I.brand)} started with one simple idea: ${esc(I.tagline.charAt(0).toLowerCase() + I.tagline.slice(1))}. We work directly with makers, check every piece and pack each order by hand in ${esc(I.city)}.</p><p>Every customer gets clear prices, quick replies on WhatsApp and a real person to talk to.</p></div><div class="stats big rv">${I.stats.map(([n, l]) => `<div><b class="num">${esc(n)}</b><span>${esc(l)}</span></div>`).join('')}</div></div>`)
      + (lv === 'basic' ? '' : sec('alt', head2('How ordering works') + `<ol class="steps">${I.steps.map(([t, d], i) => `<li class="rv" style="--d:${i * 80}ms"><b>${i + 1}</b><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol>`))
      + why(I) + ctaBand(I, lv);
  }
  function contact(I, lv) {
    const MSG = `<p class="fmsg" role="status" hidden>Thank you. On a real website this goes straight to the owner's email and WhatsApp.</p>`;
    const form = `<form class="form" data-form novalidate><label>Your name<input name="n" required autocomplete="name"></label><label>Phone number<input name="p" type="tel" required autocomplete="tel"></label><label>How can we help?<select name="s"><option>Help choosing a product</option><option>Order status</option><option>Return or exchange</option><option>Bulk or gifting order</option><option>Something else</option></select></label><label>Message<textarea name="m" rows="3"></textarea></label><button class="btn pri" type="submit">Send message</button>${MSG}</form>`;
    const addr = I.locations[0][1];
    return pageHead('Contact us', 'Questions about a product, an order or a bulk order? Call, WhatsApp or send the form.') + sec('', `<div class="two"><div class="rv"><h2>Reach us</h2><ul class="clist"><li><i class="bi bi-telephone-fill"></i><a href="tel:+919712188122">${esc(D.thvPhone)}</a></li><li><i class="bi bi-whatsapp"></i><a href="${waLink(`Hi ${I.short}`)}" target="_blank" rel="noopener">WhatsApp ${esc(D.thvPhone)}</a></li><li><i class="bi bi-envelope-fill"></i>${esc(D.thvEmail)}</li><li><i class="bi bi-geo-alt-fill"></i>${lv === 'basic' ? `<a href="${LVL.mapsHref(addr)}" target="_blank" rel="noopener">${esc(addr)}</a>` : esc(addr)}</li></ul><p class="note">Contact details on this sample reach The Harsmit Ventures.</p></div><div class="rv">${form}</div></div>`)
      + (lv === 'basic' ? '' : sec('alt', head2('Visit or pick up') + LVL.mapBlock(I)));
  }

  // Returns the page body, or undefined to use the normal page (FAQ, blog, offers, case studies, locations, careers).
  function body(I, lv, k) {
    const deco = h => PR.hero(SG.decorate(h, I), I, lv);
    switch (k) {
      case 'home':
        if (lv === 'basic') return deco(hero(I, lv)) + categories(I, lv) + featured(I, lv) + (PR.has(I) ? PR.about(I, lv) : why(I)) + ctaBand(I, lv);
        if (lv === 'mid') return deco(hero(I, lv)) + offerBar(I) + categories(I, lv) + featured(I, lv) + SG.section(I) + PR.about(I, lv) + why(I) + LVL.gallery(I) + A.reviews(I, lv) + faqBlock(I, 4) + LVL.blogTeaser(I) + ctaBand(I, lv);
        return deco(hero(I, lv)) + offerBar(I) + LVL.logos(I) + categories(I, lv) + featured(I, lv) + recent() + SG.section(I) + bulk(I) + PR.about(I, lv)
          + (PR.has(I) ? PR.gallery(I, lv) : LVL.gallery(I)) + A.reviews(I, lv) + PR.statement(I, lv) + faqBlock(I, 4) + LVL.blogTeaser(I) + LVL.more(I) + ctaBand(I, lv);
      case 'shop':
        return pageHead('Shop', `${I.products.length} products from ${I.short}. Filter by category${lv === 'enterprise' ? ', search' : ''} or sort by price.`) + (lv === 'enterprise' ? offerBar(I) : '') + shopPage(I, lv) + (lv === 'enterprise' ? recent() + bulk(I) : '') + ctaBand(I, lv);
      case 'checkout':
        return pageHead('Checkout', 'A demo checkout: see how ordering works on a real shop. Nothing is placed, charged or sent.') + checkout(I);
      case 'about': return about(I, lv);
      case 'contact': return contact(I, lv);
      case 'faq': return pageHead('Frequently asked questions', 'Shipping, returns, cash on delivery and more.') + sec('', faq(I, 9)) + ctaBand(I, lv);
    }
    return undefined;
  }

  // ---------- header buttons, dialogs and page data ----------
  function headEnd(I, lv) {
    if (lv === 'basic') return `<a class="btn pri sm hcta" href="${waLink(`Hi ${I.short}, I want to place an order`)}" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i> ${esc(I.cta)}</a>`;
    const wish = lv === 'enterprise' ? `<button type="button" class="shb" data-wishopen aria-haspopup="dialog" aria-label="Wishlist, 0 items"><i class="bi bi-heart" aria-hidden="true"></i><span class="shn" data-wishn hidden>0</span></button>` : '';
    return `<div class="shbtns">${lv === 'enterprise' ? `<a class="shb shsearch" href="shop.html#search" aria-label="Search products"><i class="bi bi-search" aria-hidden="true"></i></a>` : ''}${wish}<button type="button" class="shb" data-cartopen aria-haspopup="dialog" aria-label="Cart, 0 items"><i class="bi bi-bag" aria-hidden="true"></i><span class="shn" data-cartn hidden>0</span></button></div>`;
  }
  function dialogs(I, lv) {
    if (lv === 'basic') return '';
    const ent = lv === 'enterprise';
    const cart = `<dialog class="sdrw" data-drw="cart" aria-labelledby="sdrw-cart"><div class="sdrwb"><div class="sdrwh"><h2 id="sdrw-cart">Your cart</h2>${ent ? `<button type="button" class="btn sec sm sdw" data-wishopen><i class="bi bi-heart" aria-hidden="true"></i> Wishlist</button>` : ''}<button type="button" class="sx" data-drwx aria-label="Close cart"><i class="bi bi-x-lg" aria-hidden="true"></i></button></div>
<div class="sdrwl" data-cartlist></div><div class="sdrwf" data-cartfoot><p class="ssub">Subtotal <b data-subtotal>${inr(0)}</b></p><p class="small">${NOTE} The cart is kept in this browser only.</p>
${ent ? `<a class="btn pri wide" href="checkout.html"><i class="bi bi-lock" aria-hidden="true"></i> Go to checkout</a><a class="btn sec wide" data-waorder href="${waLink(`Hi ${I.short}, I want to place an order.`)}" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i> Order on WhatsApp</a>` : `<a class="btn pri wide" data-waorder href="${waLink(`Hi ${I.short}, I want to place an order.`)}" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i> Order on WhatsApp</a><p class="small">Online checkout comes with the Enterprise sample. Here, the order goes to WhatsApp.</p>`}</div></div></dialog>`;
    const wish = ent ? `<dialog class="sdrw" data-drw="wish" aria-labelledby="sdrw-wish"><div class="sdrwb"><div class="sdrwh"><h2 id="sdrw-wish">Your wishlist</h2><button type="button" class="sx" data-drwx aria-label="Close wishlist"><i class="bi bi-x-lg" aria-hidden="true"></i></button></div><div class="sdrwl" data-wishlist></div><p class="small sdrwn">Saved in this browser only.</p></div></dialog>` : '';
    const qv = `<dialog class="sqv" data-qvd aria-labelledby="sqv-h"><div class="sqvb"><button type="button" class="sx" data-drwx aria-label="Close quick view"><i class="bi bi-x-lg" aria-hidden="true"></i></button><div class="sqvi" data-qvimg></div><div class="sqvt"><p class="spcat" data-qvcat></p><h2 id="sqv-h" data-qvname></h2><div data-qvprice></div><p data-qvdesc></p>
<div class="sqty"><span class="vh" id="sqv-q">Quantity</span><button type="button" data-qvq="-1" aria-label="One less"><i class="bi bi-dash-lg" aria-hidden="true"></i></button><output data-qvn aria-labelledby="sqv-q">1</output><button type="button" data-qvq="1" aria-label="One more"><i class="bi bi-plus-lg" aria-hidden="true"></i></button></div>
<div class="btns"><button type="button" class="btn pri" data-qvadd><i class="bi bi-bag-plus" aria-hidden="true"></i> Add to cart</button>${ent ? `<button type="button" class="btn sec" data-qvwish aria-pressed="false"><i class="bi bi-heart" aria-hidden="true"></i> Wishlist</button>` : ''}<a class="btn sec" data-qvwa href="#" target="_blank" rel="noopener"><i class="bi bi-whatsapp" aria-hidden="true"></i> Order on WhatsApp</a></div><p class="small">${NOTE}</p></div></div></dialog>`;
    return cart + wish + qv + `<div class="stoast" data-toast role="status" aria-live="polite" hidden></div>`;
  }
  function data(I, lv) {
    if (lv === 'basic') return '';
    const s = ship(I);
    const J = { slug: I.slug, short: I.short, lv, wa: D.wa, ship: s, coupon: COUPON, note: NOTE,
      p: products(I).map(p => ({ id: p.id, n: p.name, c: p.cat, p: p.price, m: p.mrp || 0, d: p.desc, b: p.badge || '', ph: p.photo ? `/ph/${I.slug}/${phN(I, p.photo)}-s.webp` : '', ic: p.icon })) };
    return `<script type="application/json" id="shopdata">${JSON.stringify(J).replace(/</g, '\\u003c')}</script>`;
  }

  return { body, headEnd, dialogs, data, strip, products, cats, FOOTONLY, PAGES };
};
module.exports = factory;
module.exports.PAGES = PAGES;
module.exports.FOOTONLY = FOOTONLY;
