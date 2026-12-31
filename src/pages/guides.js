// Free guides in English, Hindi and Gujarati: /guides, /guides/<slug>, /hi/guides/<slug>, /gu/guides/<slug>.
module.exports = ctx => {
  const { D, esc, waLink, shell } = ctx;
  const SITE = D.site.replace(/\/+$/, '');
  const C = require('../chrome.js');
  const LANGS = ['en', 'hi', 'gu'].map(c => require('../guides/' + c + '.js'));
  const NAME = { en: 'English', hi: 'हिन्दी', gu: 'ગુજરાતી' };
  const base = l => l === 'en' ? '/guides' : `/${l}/guides`;
  const json = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
  const out = [];
  for (const G of LANGS) {
    const U = G.ui, L = G.lang, dir = '';
    const langSw = slug => `<p class="gl-l"><span>${esc(U.langs)}</span>${LANGS.map(x => `<a href="${base(x.lang)}${slug ? '/' + slug : ''}" lang="${x.lang}" hreflang="${x.lang}"${x.lang === L ? ' aria-current="page"' : ''}>${NAME[x.lang]}</a>`).join('')}</p>`;
    const alt = slug => LANGS.map(x => `<link rel="alternate" hreflang="${x.lang}" href="${SITE}${base(x.lang)}${slug ? '/' + slug : ''}">`).join('');
    const help = g => `<section class="gl-help"><div><h2>${esc(U.helpTitle)}</h2><p>${esc(U.helpText)}</p></div><div class="gl-btns"><a class="hb gold" href="/pricing?add=${g ? g.service : ''}#quote">${esc(U.helpBtn)}</a><a class="hb line" href="${waLink('Hi THV, I read your guide' + (g ? ': ' + g.title : '') + '. Can you help me set this up?')}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> ${esc(U.waBtn)}</a></div></section>`;
    const card = (g, h = 'h3') => `<a class="gl-card" href="${base(L)}/${g.slug}"><i class="bi ${g.icon}" aria-hidden="true"></i><${h}>${esc(g.title)}</${h}><p>${esc(g.desc)}</p><span>${esc(U.read)} <i class="bi bi-arrow-right" aria-hidden="true"></i></span></a>`;
    // index
    out.push({ path: (L === 'en' ? '' : L + '/') + 'guides/index.html', html: shell.page({
      title: `${U.index} · The Harsmit Ventures`, desc: U.indexLead, lang: L, canonical: SITE + base(L), css: L === 'en' ? ['seo.css'] : ['seo.css', 'i18n.css'], head: alt(''),
      body: `<section class="gl-hero"><div class="w hsplit"><div><p class="kick">${esc(U.kick)}</p><h1>${esc(U.index)}</h1><p class="lead">${esc(U.indexLead)}</p>${langSw('')}</div>
<aside class="hx gl-x"><p class="hxh">${esc(U.helpTitle)}</p><p class="gl-xp">${esc(U.helpText)}</p><div class="gl-btns"><a class="hb gold" href="/pricing#quote">${esc(U.helpBtn)}</a><a class="hb line" href="${waLink('Hi THV, I read your free guides. Can you help me set this up?')}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> ${esc(U.waBtn)}</a></div></aside></div></section>
<section class="gl-sec"><div class="w"><div class="gl-grid">${G.guides.map(g => card(g, 'h2')).join('')}</div></div></section>` }) });
    for (const g of G.guides) {
      const ld = { '@context': 'https://schema.org', '@type': 'HowTo', name: g.title, description: g.desc, inLanguage: L, step: g.steps.map(([n, t], i) => ({ '@type': 'HowToStep', position: i + 1, name: n, text: t })) };
      out.push({ path: (L === 'en' ? '' : L + '/') + `guides/${g.slug}.html`, html: shell.page({
        title: `${g.title} · The Harsmit Ventures`, desc: g.desc, lang: L, canonical: SITE + base(L) + '/' + g.slug, css: L === 'en' ? ['seo.css'] : ['seo.css', 'i18n.css'], head: alt(g.slug) + json(ld),
        body: `<section class="gl-hero"><div class="w"><p class="gl-bc"><a href="${base(L)}">${esc(U.index)}</a></p><div class="hsplit"><div><p class="kick"><i class="bi ${g.icon}" aria-hidden="true"></i> ${esc(U.kick)}</p><h1>${esc(g.title)}</h1><p class="lead">${esc(g.intro)}</p></div>
<aside class="hx gl-x"><div class="hxr"><span class="hxi" aria-hidden="true"><i class="bi bi-clock"></i></span><span><small>${esc(U.time)}</small><p>${esc(g.time)}</p></span><span></span></div>
<a class="hxr" href="#gl-tips"><span class="hxi" aria-hidden="true"><i class="bi bi-lightbulb"></i></span><span><small>${esc(U.tips)}</small><p>${esc(g.tips[0])}</p></span><i class="bi bi-arrow-down" aria-hidden="true"></i></a>
${langSw(g.slug)}</aside></div></div></section>
<section class="gl-sec"><div class="w gl-two"><div><h2>${esc(U.steps)}</h2><ol class="gl-steps">${g.steps.map(([n, t]) => `<li><h3>${esc(n)}</h3><p>${esc(t)}</p></li>`).join('')}</ol></div>
<aside class="gl-side" id="gl-tips"><div class="gl-box ok"><h2><i class="bi bi-lightbulb" aria-hidden="true"></i> ${esc(U.tips)}</h2><ul>${g.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div><div class="gl-box no"><h2><i class="bi bi-exclamation-triangle" aria-hidden="true"></i> ${esc(U.donts)}</h2><ul>${g.donts.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div><p class="small">${esc(U.note)}</p></aside></div>
<div class="w">${help(g)}<h2 class="gl-more">${esc(U.other)}</h2><div class="gl-grid">${G.guides.filter(x => x !== g).map(x => card(x)).join('')}</div></div></section>` }) });
    }
  }
  return out;
};
