// Per-industry signature section and look. Config lives in src/sig/<slug>.js (see src/sig/README.md).
module.exports = ({ esc }) => {
  const MOTIFS = {
    dots: '<circle cx="6" cy="6" r="1.6"/>',
    grid: '<path d="M0 .5H24M.5 0V24" fill="none" stroke="currentColor" stroke-width="1"/>',
    lines: '<path d="M0 24L24 0" fill="none" stroke="currentColor" stroke-width="1.2"/>',
    waves: '<path d="M0 12c6-8 12 8 24 0" fill="none" stroke="currentColor" stroke-width="1.4"/>',
    hex: '<path d="M12 1l10 6v10l-10 6L2 17V7z" fill="none" stroke="currentColor" stroke-width="1"/>',
    plus: '<path d="M12 7v10M7 12h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    rings: '<circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="1.2"/>',
    tri: '<path d="M12 5l7 13H5z" fill="none" stroke="currentColor" stroke-width="1.2"/>',
    leaf: '<path d="M6 18C6 9 12 5 19 5c0 8-5 13-13 13z" fill="none" stroke="currentColor" stroke-width="1.2"/>',
    spark: '<path d="M12 4l1.6 6.4L20 12l-6.4 1.6L12 20l-1.6-6.4L4 12l6.4-1.6z"/>',
    chevron: '<path d="M2 16l10-8 10 8" fill="none" stroke="currentColor" stroke-width="1.4"/>',
    arcs: '<path d="M0 24a12 12 0 0124 0M6 24a6 6 0 0112 0" fill="none" stroke="currentColor" stroke-width="1.2"/>',
    bubbles: '<circle cx="7" cy="8" r="3" fill="none" stroke="currentColor"/><circle cx="17" cy="17" r="5" fill="none" stroke="currentColor"/>',
    stripes: '<path d="M0 6H24M0 18H24" fill="none" stroke="currentColor" stroke-width="2"/>',
  };
  const SIZE = { dots: 22, grid: 28, lines: 18, waves: 34, hex: 30, plus: 34, rings: 30, tri: 34, leaf: 40, spark: 46, chevron: 26, arcs: 32, bubbles: 44, stripes: 20 };
  const motif = (slug, m) => MOTIFS[m] ? `<svg class="motif" aria-hidden="true"><defs><pattern id="m-${slug}" width="${SIZE[m]}" height="${SIZE[m]}" patternUnits="userSpaceOnUse"><g fill="currentColor">${MOTIFS[m]}</g></pattern></defs><rect width="100%" height="100%" fill="url(#m-${slug})"/></svg>` : '';
  const DIV = {
    wave: 'M0 40C240 0 480 80 720 40S1200 0 1440 40V80H0z',
    slant: 'M0 80L1440 10V80z',
    curve: 'M0 80C400 0 1040 0 1440 80z',
    zigzag: 'M0 60l60-30 60 30 60-30 60 30 60-30 60 30 60-30 60 30 60-30 60 30 60-30 60 30 60-30 60 30 60-30 60 30 60-30 60 30 60-30 60 30 60-30 60 30 60-30 60 30V80H0z',
  };
  const divider = d => DIV[d] ? `<svg class="hdiv" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true"><path d="${DIV[d]}"/></svg>` : '';
  const decorate = (html, I) => {
    const L = I.look || {};
    return html.replace(/<section class="hero([^"]*)">/, (m, c) => `<section class="hero${c} has-deco">${motif(I.slug, L.motif)}`)
      .replace(/(<section class="hero[^"]*has-deco[^"]*">[\s\S]*?)<\/section>/, (m, body) => body + divider(L.divider) + '</section>');
  };

  const head = (S, cls = '') => `<div class="sigh ${cls}">${S.kick ? `<p class="sigk"><i class="bi bi-hand-index-thumb"></i> ${esc(S.kick)}</p>` : ''}<h2>${esc(S.title)}</h2>${S.sub ? `<p class="sigsub">${esc(S.sub)}</p>` : ''}${S.points ? `<ul class="sigpts">${S.points.map(p => `<li><i class="bi bi-check2-circle"></i>${esc(p)}</li>`).join('')}</ul>` : ''}</div>`;
  const note = S => `<p class="signote">${esc(S.note || 'Sample tool for this demo website. Figures are examples.')}</p>`;
  const yesno = v => v === 'yes' ? '<i class="bi bi-check-circle-fill yes" aria-label="Yes"></i>' : v === 'no' ? '<i class="bi bi-x-circle no" aria-label="No"></i>' : esc(v);

  const W = {
    calc: (S, id) => {
      const inp = S.inputs.map(x => {
        if (x.kind === 'range') return `<label class="sgr"><span>${esc(x.label)} <b data-show="${x.id}"></b></span><input type="range" data-in="${x.id}" min="${x.min}" max="${x.max}" step="${x.step || 1}" value="${x.value}" data-unit="${esc(x.unit || '')}" data-pre="${esc(x.pre || '')}"></label>`;
        if (x.kind === 'chips') return `<fieldset class="sgc"><legend>${esc(x.label)}</legend><div class="chips">${x.options.map(([l, v], i) => `<label class="chip"><input type="radio" name="${id}-${x.id}" data-in="${x.id}" value="${esc(v)}"${String(v) === String(x.value ?? x.options[0][1]) ? ' checked' : ''}><span>${esc(l)}</span></label>`).join('')}</div></fieldset>`;
        return `<label>${esc(x.label)}<select data-in="${x.id}">${x.options.map(([l, v]) => `<option value="${esc(v)}"${String(v) === String(x.value) ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></label>`;
      }).join('');
      const outs = S.outputs.map((o, i) => `<div class="sgo${o.big ? ' big' : ''}"><span>${esc(o.label)}</span><output data-out="${i}"></output></div>`).join('');
      return `<div class="sigw sig-calc" data-calc='${esc(JSON.stringify(S.outputs.map(o => ({ e: o.expr, f: o.fmt || 'num', u: o.unit || '' }))))}'><div class="sgin">${inp}</div><div class="sgout">${outs}<a class="btn pri wide" href="contact.html">${esc(S.cta || 'Talk to us about this')}</a></div></div>`;
    },
    menu: S => `<div class="sigw sig-menu" data-menu><div class="tabs" role="tablist">${['All', ...S.tabs].map((t, i) => `<button type="button" role="tab" data-filter="${i - 1}" aria-selected="${i === 0}">${esc(t)}</button>`).join('')}</div>
<div class="mgrid">${S.items.map(([n, d, p, t, tag]) => `<div class="mcard" data-cat="${t}"><div><b>${esc(n)}</b>${tag ? `<em>${esc(tag)}</em>` : ''}<p>${esc(d)}</p></div><div class="mright"><span class="price">${esc(p)}</span><button type="button" class="madd" aria-pressed="false" aria-label="Add ${esc(n)}"><i class="bi bi-plus-lg"></i></button></div></div>`).join('')}</div>
<div class="mbar" hidden><span><b data-count>0</b> selected</span><a class="btn pri sm" href="contact.html">${esc(S.cta || 'Send enquiry')}</a></div></div>`,
    schedule: S => `<div class="sigw sig-sched" data-tabsw><div class="tabs" role="tablist">${S.tabs.map((t, i) => `<button type="button" role="tab" data-tab="${i}" aria-selected="${i === 0}">${esc(t.name)}</button>`).join('')}</div>
${S.tabs.map((t, i) => `<div class="tpanel" data-panel="${i}"${i ? ' hidden' : ''}><table><thead><tr>${S.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map((c, j) => `<td data-l="${esc(S.cols[j] || '')}">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`).join('')}</div>`,
    quiz: S => `<div class="sigw sig-quiz" data-quiz><div class="qprog"><i></i></div>${S.questions.map((q, i) => `<div class="qstep" data-step="${i}"${i ? ' hidden' : ''}><p class="qn">Question ${i + 1} of ${S.questions.length}</p><h3>${esc(q.q)}</h3><div class="qopts">${q.options.map(([l, r]) => `<button type="button" data-r="${r}">${esc(l)}</button>`).join('')}</div></div>`).join('')}
${S.results.map(([t, d], i) => `<div class="qres" data-res="${i}" hidden><p class="qn">Our suggestion</p><h3>${esc(t)}</h3><p>${esc(d)}</p><div class="btns"><a class="btn pri" href="contact.html">${esc(S.cta || 'Book a consultation')}</a><button type="button" class="btn sec" data-again>Start again</button></div></div>`).join('')}</div>`,
    compare: S => `<div class="sigw sig-cmp"><div class="cmpwrap"><table><thead><tr><th></th>${S.cols.map(c => `<th${c.tag ? ' class="hot"' : ''}>${c.tag ? `<em>${esc(c.tag)}</em>` : ''}<b>${esc(c.name)}</b>${c.price ? `<span>${esc(c.price)}</span>` : ''}</th>`).join('')}</tr></thead><tbody>${S.rows.map((r, i) => `<tr><th scope="row">${esc(r)}</th>${S.cols.map(c => `<td${c.tag ? ' class="hot"' : ''} data-l="${esc(c.name)}">${yesno(c.vals[i])}</td>`).join('')}</tr>`).join('')}</tbody></table></div><a class="btn pri" href="contact.html">${esc(S.cta || 'Ask which suits you')}</a></div>`,
    track: S => `<div class="sigw sig-track" data-track><form class="trk"><label>${esc(S.label)}<input value="${esc(S.sample)}" placeholder="${esc(S.placeholder || '')}" data-tin></label><button class="btn pri" type="submit">Track</button></form>
<ol class="tline go">${S.stages.map(([n, d, st], i) => `<li class="${st}" style="--d:${i * 120}ms"><b>${esc(n)}</b><span>${esc(d)}</span></li>`).join('')}</ol></div>`,
    gallery: S => `<div class="sigw sig-gal" data-gal><div class="tabs" role="tablist">${['All', ...S.filters].map((t, i) => `<button type="button" role="tab" data-filter="${i - 1}" aria-selected="${i === 0}">${esc(t)}</button>`).join('')}</div>
<div class="ggrid">${S.items.map(([t, f, ic], i) => `<figure class="gtile g${i % 5}" data-cat="${f}"><i class="bi ${esc(ic || 'bi-image')}"></i><figcaption><b>${esc(t)}</b><span>${esc(S.filters[f])}</span></figcaption></figure>`).join('')}</div></div>`,
  };
  // Optional extra sections (sig.extra), for an industry that needs more than one tool on its home page.
  // They show on Growth and Enterprise only (hidden on Essential in sig.css). Types: photos, guide, leadform, areas.
  const X = {
    photos: (S, I) => `<div class="sigw sig-gal sig-photos" data-gal><div class="tabs" role="tablist">${['All', ...S.filters].map((t, i) => `<button type="button" role="tab" data-filter="${i - 1}" aria-selected="${i === 0}">${esc(t)}</button>`).join('')}</div>
<div class="ggrid">${S.items.map(([t, f, n]) => `<figure class="gtile xph" data-cat="${f}"><img src="/ph/${I.slug}/${n}.webp" srcset="/ph/${I.slug}/${n}-s.webp 560w, /ph/${I.slug}/${n}.webp 960w" sizes="(max-width:600px) 50vw, 360px" alt="${esc(t)}" width="960" height="640" loading="lazy" decoding="async"><figcaption><b>${esc(t)}</b><span>${esc(S.filters[f])}</span></figcaption></figure>`).join('')}</div></div>`,
    guide: S => `<div class="sigw sig-guide"><table><thead><tr><th scope="col">${esc(S.corner || 'Type')}</th>${S.cols.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${S.rows.map(([n, ...v]) => `<tr><th scope="row">${esc(n)}</th>${v.map((x, j) => `<td data-l="${esc(S.cols[j])}">${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>${S.cta ? `<a class="btn pri" href="contact.html">${esc(S.cta)}</a>` : ''}</div>`,
    leadform: S => `<div class="sigw sig-lead"><form class="form" data-form novalidate>${S.fields.map(f => `<label>${esc(f.label)}${f.options ? `<select name="${esc(f.name)}">${f.options.map(o => `<option>${esc(o)}</option>`).join('')}</select>` : `<input name="${esc(f.name)}" type="${esc(f.type || 'text')}"${f.mode ? ` inputmode="${esc(f.mode)}"` : ''}${f.auto ? ` autocomplete="${esc(f.auto)}"` : ''}${f.req ? ' required' : ''}>`}</label>`).join('')}<button class="btn pri wide" type="submit">${esc(S.cta || 'Send')}</button><p class="fmsg" role="status" hidden>${esc(S.done || 'Thank you. This is a demo, so nothing was sent.')}</p></form></div>`,
    areas: S => `<div class="sigw sig-areas"><div class="xareas">${S.groups.map(([g, list]) => `<div><h3>${esc(g)}</h3><ul>${list.map(a => `<li><i class="bi bi-geo-alt" aria-hidden="true"></i>${esc(a)}</li>`).join('')}</ul></div>`).join('')}</div><div class="map" aria-label="Map placeholder"><i class="bi bi-map" aria-hidden="true"></i><span>${esc(S.map || 'Google Map appears here on the real website')}</span></div></div>`,
  };
  const XSPLIT = { leadform: 1 };
  const extra = I => (I.sig.extra || []).filter(S => X[S.type]).map((S, i) => {
    const inner = XSPLIT[S.type] ? `<div class="sigsplit">${head(S)}${X[S.type](S, I)}</div>` : head(S, 'wide') + X[S.type](S, I);
    return `<section class="band sig sigx sigsec-${S.type}${i % 2 ? '' : ' alt'}" id="${esc(S.id || S.type)}"><div class="wrap">${inner}${S.note ? `<p class="signote">${esc(S.note)}</p>` : ''}</div></section>`;
  }).join('');
  const SPLIT = { calc: 1, quiz: 1, track: 1 };
  const section = I => {
    const S = I.sig; if (!S || !W[S.type]) return '';
    const id = 'sg-' + I.slug;
    const inner = SPLIT[S.type] ? `<div class="sigsplit">${head(S)}${W[S.type](S, id)}</div>` : head(S, 'wide') + W[S.type](S, id);
    return `<section class="band sig sigsec-${S.type}" id="try"><div class="wrap">${inner}${S.type === 'gallery' && !S.note ? '' : note(S)}</div></section>` + extra(I);
  };
  return { section, decorate, MOTIFS: Object.keys(MOTIFS), DIVS: Object.keys(DIV) };
};
