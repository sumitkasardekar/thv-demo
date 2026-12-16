// Premium layer: real photos (free CC0 stock, see src/photos.json and /photo-credits) and a clear
// step up in look from Essential to Growth to Enterprise. Every sample works without photos too.
// Photos per industry live in src/ph/<slug>/<n>.webp (960 wide) and <n>-s.webp (560 wide), n = 1..5:
// 1 hero, 2 about, 3 to 5 gallery and featured cards. Enterprise also slides 1 to 3 in its hero.
const fs = require('fs'), path = require('path');
module.exports = ({ esc, waLink, sec, head2 }) => {
  const DIR = path.join(__dirname, 'ph');
  const MAN = fs.existsSync(path.join(__dirname, 'photos.json')) ? JSON.parse(fs.readFileSync(path.join(__dirname, 'photos.json'), 'utf8')) : {};
  const count = slug => { const d = path.join(DIR, slug); if (!fs.existsSync(d)) return 0; let n = 0; while (fs.existsSync(path.join(d, `${n + 1}.webp`))) n++; return n; };
  const CNT = {}; const cnt = slug => CNT[slug] !== undefined ? CNT[slug] : (CNT[slug] = count(slug));
  const has = I => cnt(I.slug) >= 5;
  // up to 8 photos; a sample with fewer reuses them in turn
  const pk = (I, n) => { const c = cnt(I.slug); return n <= c ? n : ((n - 1) % c) + 1; };
  const alt = (I, n) => { n = pk(I, n); const m = (MAN[I.slug] || [])[n - 1]; return esc(m && (m.desc || m.alt) ? (m.desc || m.alt) : `${I.name} photo`); }; // desc: neutral alt text; alt keeps the source title for the credits page
  // root-relative: pages sit at /<slug>/<level>/<page>.html, photos at /ph/<slug>/
  const src = (I, n) => `/ph/${I.slug}/${pk(I, n)}.webp`;
  const img = (I, n, cls = '', sizes = '(max-width:700px) 100vw, 50vw', eager = false) =>
    `<img class="${cls}" src="${src(I, n)}" srcset="/ph/${I.slug}/${pk(I, n)}-s.webp 560w, ${src(I, n)} 960w" sizes="${sizes}" alt="${alt(I, n)}" width="960" height="640"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;

  // ---------- hero: Essential gets a framed cover photo, Growth a photo background, Enterprise a cinematic slideshow ----------
  function hero(html, I, lv) {
    if (!has(I)) return html;
    if (lv === 'basic') {
      const cover = `<div class="wrap"><figure class="phcover rv">${img(I, 1, '', '(max-width:1240px) 100vw, 1180px', true)}</figure></div>`;
      return html.replace(/<section class="hero([^"]*)">/, (m, c) => `<section class="hero${c} ph-cover">`).replace(/<\/section>\s*$/, cover + '</section>');
    }
    const layer = lv === 'enterprise'
      ? `<div class="phbg cine" aria-hidden="true">${[1, 6, 7].map((n, i) => img(I, n, 'sl s' + (i + 1), '100vw', i === 0)).join('')}<span class="phov"></span><span class="phgrain"></span></div>`
      : `<div class="phbg" aria-hidden="true">${img(I, 1, '', '100vw', true)}<span class="phov"></span></div>`;
    const scroll = lv === 'enterprise' ? `<a class="phscroll" href="#more" aria-label="Scroll to the next section"><span></span></a>` : '';
    return html.replace(/<section class="hero([^"]*)">/, (m, c) => `<section class="hero${c} ph ph-${lv === 'enterprise' ? 'ent' : 'mid'}">${layer}`)
      .replace(/<\/section>\s*$/, `${scroll}</section><span id="more"></span>`);
  }

  // ---------- about split with photo (all levels, richer as the level goes up) ----------
  function about(I, lv) {
    if (!has(I)) return '';
    const ticks = I.services.slice(0, lv === 'basic' ? 3 : 4).map(x => `<li><i class="bi bi-check2-circle" aria-hidden="true"></i>${esc(x[0])}</li>`).join('');
    const float = lv === 'basic' ? '' : `<div class="phfloat"><b class="num">${esc(I.stats[1][0])}</b><span>${esc(I.stats[1][1])}</span></div>`;
    const second = lv === 'enterprise' ? `<figure class="phsmall">${img(I, 8, '', '(max-width:700px) 50vw, 280px')}</figure>` : '';
    return sec(lv === 'basic' ? '' : 'phabout-band', `<div class="phabout ${lv}"><div class="phpic rv"><figure class="phmain">${img(I, 2)}</figure>${second}${float}</div>
<div class="phcopy rv"><p class="kick">About ${esc(I.short)}</p><h2>${esc(I.tagline)}</h2><p>${esc(I.intro)}</p><ul class="phticks">${ticks}</ul><div class="btns"><a class="btn pri" href="contact.html">${esc(I.cta)}</a><a class="btn sec" href="about.html">Our story</a></div></div></div>`);
  }

  // ---------- featured photo cards (Growth and Enterprise) ----------
  function featured(I, lv) {
    if (!has(I) || lv === 'basic') return '';
    const items = I.services.slice(0, 3).map(([t, d], i) => `<a class="phcard rv" style="--d:${i * 80}ms" href="services.html"><figure>${img(I, 3 + i, '', '(max-width:700px) 100vw, 380px')}</figure><div><h3>${esc(t)}</h3><p>${esc(d)}</p><span class="more">Learn more <i class="bi bi-arrow-right" aria-hidden="true"></i></span></div></a>`).join('');
    return sec('phfeat-band', head2('Most asked for', `What people in ${I.city} come to ${I.short} for`) + `<div class="phcards">${items}</div>`);
  }

  // ---------- Enterprise only: bento gallery and a full-width photo statement ----------
  function gallery(I, lv) {
    if (!has(I) || lv !== 'enterprise') return '';
    const cap = [I.segments[0], I.segments[1], I.segments[2], I.segments[3], I.segments[4]].map(x => x ? x[0] : I.name);
    return sec('phgal-band', head2(`Inside ${I.short}`, 'A look at our people, places and work.') + `<div class="phbento">${[6, 7, 8, 1, 2].map((n, i) => `<figure class="b${i} rv" style="--d:${i * 70}ms">${img(I, n, '', i === 0 ? '(max-width:700px) 100vw, 600px' : '(max-width:700px) 50vw, 300px')}<figcaption>${esc(cap[i])}</figcaption></figure>`).join('')}</div>`);
  }
  function statement(I, lv) {
    if (!has(I) || lv !== 'enterprise') return '';
    const q = I.reviews[0];
    return `<section class="phstate"><div class="phbg" aria-hidden="true">${img(I, 5, '', '100vw')}<span class="phov"></span></div><div class="wrap rv"><i class="bi bi-quote" aria-hidden="true"></i><blockquote>${esc(q[0])}</blockquote><p>${esc(q[1])} · sample review</p><div class="phnums">${I.stats.map(([n, l]) => `<div><b class="num">${esc(n)}</b><span>${esc(l)}</span></div>`).join('')}</div></div></section>`;
  }

  // Inner page header photo for Growth and Enterprise
  function pageHead(html, I, lv) {
    if (!has(I) || lv === 'basic') return html;
    return html.replace('<section class="phead">', `<section class="phead ph-head"><div class="phbg" aria-hidden="true">${img(I, lv === 'enterprise' ? 2 : 1, '', '100vw', true)}<span class="phov"></span></div>`);
  }

  return { has, hero, about, featured, gallery, statement, pageHead, count, img };
};
