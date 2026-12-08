// Owner dashboard demo. Numbers are made up, seeded by the industry slug so each industry always shows the same sample.
(() => {
  const DATA = JSON.parse(document.getElementById('dashdata').textContent);
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const wrap = $('[data-dash]'), sel = $('[data-ind]'), svg = $('[data-svg]'), tip = $('[data-tip]'), box = $('[data-chart]');
  const NS = 'http://www.w3.org/2000/svg';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = n => Math.round(n).toLocaleString('en-IN');
  const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rngOf = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const DAYS = 180;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const dayAt = i => new Date(today.getTime() - (DAYS - 1 - i) * 864e5);
  const fmtD = d => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });

  const make = slug => {
    const X = DATA[slug], r = rngOf(hash(slug));
    const base = X.v * 3 / 30, wk = [0.82, 1.06, 1.04, 1, 1.02, 0.96, 0.88], shift = Math.floor(r() * 7);
    const vis = [], enq = [];
    for (let d = 0; d < DAYS; d++) {
      const trend = 0.78 + 0.34 * (d / (DAYS - 1)) + 0.06 * Math.sin(d / 9 + r());
      const v = Math.max(3, Math.round(base * trend * wk[(dayAt(d).getDay() + shift) % 7] * (0.78 + 0.44 * r())));
      vis.push(v); enq.push(Math.max(0, Math.round(v * X.e * 1.4 / 100 * (0.88 + 0.24 * d / (DAYS - 1)) * (0.6 + 0.8 * r()))));
    }
    const callR = 0.24 + 0.12 * r(), waR = 0.34 + 0.14 * r();
    const srcW = [['Google search', 'bi-google', 30 + 20 * r()], ['Google Maps', 'bi-geo-alt', 14 + 14 * r()], ['WhatsApp', 'bi-whatsapp', 10 + 12 * r()], ['Instagram', 'bi-instagram', 6 + 12 * r()], ['Direct visits', 'bi-link-45deg', 8 + 10 * r()], ['Facebook', 'bi-facebook', 3 + 7 * r()]];
    const pgW = X.pg.map((n, k) => [n, k === 0 ? 100 : 10 + 50 * r()]);
    const areas = (X.ar.length ? X.ar : [X.c]).map(a => [a, 10 + 40 * r()]).concat([['Other areas', 8 + 10 * r()]]);
    const mob = 66 + 14 * r(), tab = 2 + 4 * r();
    return { X, vis, enq, callR, waR, srcW, pgW, areas, dev: [['Mobile', 'bi-phone', mob], ['Desktop', 'bi-laptop', 100 - mob - tab], ['Tablet', 'bi-tablet', tab]] };
  };

  let cur = null, range = 30, hover = -1;
  const sum = (a, from, to) => a.slice(from, to).reduce((x, y) => x + y, 0);
  const split = (total, w) => { const t = w.reduce((x, y) => x + y[y.length - 1], 0); return w.map(x => [...x.slice(0, -1), Math.round(total * x[x.length - 1] / t)]); };

  const spark = (el, arr, color) => {
    const mx = Math.max(...arr, 1), n = arr.length;
    const pts = arr.map((v, k) => `${(k / (n - 1) * 100).toFixed(2)},${(26 - v / mx * 22).toFixed(2)}`).join(' ');
    el.innerHTML = `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="1.6" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>`;
  };
  const bars = (el, list, total, unit) => {
    const mx = Math.max(...list.map(x => x[x.length - 1]), 1);
    el.innerHTML = list.map(x => { const v = x[x.length - 1], ic = x.length > 2 ? `<i class="bi ${x[1]}" aria-hidden="true"></i>` : ''; return `<li><span class="bn">${ic}${esc(x[0])}</span><span class="bv">${num(v)}${unit ? ' ' + unit : ''}<small> ${total ? Math.round(v / total * 100) + '%' : ''}</small></span><span class="bt" aria-hidden="true"><i style="width:${(v / mx * 100).toFixed(1)}%"></i></span></li>`; }).join('');
  };

  const render = () => {
    const S = cur, X = S.X, N = range, from = DAYS - N, pfrom = DAYS - 2 * N;
    const vis = sum(S.vis, from, DAYS), enq = sum(S.enq, from, DAYS), pvis = sum(S.vis, pfrom, from), penq = sum(S.enq, pfrom, from);
    const calls = Math.round(enq * S.callR), wa = Math.round(enq * S.waR), conv = vis ? enq / vis * 100 : 0, pconv = pvis ? penq / pvis * 100 : 0;
    const k = {
      vis: [num(vis), vis, pvis, S.vis.slice(from)],
      enq: [num(enq), enq, penq, S.enq.slice(from)],
      call: [num(calls), calls, Math.round(penq * S.callR), S.enq.slice(from).map(v => v * S.callR)],
      wa: [num(wa), wa, Math.round(penq * S.waR), S.enq.slice(from).map(v => v * S.waR)],
      conv: [conv.toFixed(1) + '%', conv, pconv, S.vis.slice(from).map((v, i) => v ? S.enq[from + i] / v : 0)]
    };
    const col = getComputedStyle(wrap).getPropertyValue('--p').trim();
    $$('.kpi').forEach(t => {
      const [txt, now, prev, series] = k[t.dataset.k];
      $('[data-v]', t).textContent = txt;
      const ch = prev ? (now - prev) / prev * 100 : 0, up = ch >= 0;
      const d = $('[data-d]', t); d.className = 'kd ' + (up ? 'up' : 'down');
      d.innerHTML = `<i class="bi bi-arrow-${up ? 'up' : 'down'}-right" aria-hidden="true"></i> ${up ? '+' : ''}${ch.toFixed(0)}%<span> vs previous ${N} days</span>`;
      spark($('[data-sp]', t), series, col);
    });
    $('[data-rlabel]').textContent = 'Last ' + N + ' days';
    bars($('[data-src]'), split(enq, S.srcW), enq);
    bars($('[data-areas]'), split(enq, S.areas.map(a => [a[0], a[1]])), enq);
    const pv = split(Math.round(vis * 2.3), S.pgW).sort((a, b) => b[1] - a[1]);
    const pmx = pv[0][1] || 1;
    $('[data-pages]').innerHTML = pv.slice(0, 7).map(([n, v]) => `<li><span class="tpn">${esc(n)}</span><span class="tpv">${num(v)} views</span><span class="bt" aria-hidden="true"><i style="width:${(v / pmx * 100).toFixed(1)}%"></i></span></li>`).join('');
    const dv = S.dev.map(d => [d[0], d[1], Math.round(d[2])]);
    dv[1][2] = 100 - dv[0][2] - dv[2][2];
    $('[data-dev]').innerHTML = `<div class="dstack" role="img" aria-label="${dv.map(d => d[0] + ' ' + d[2] + '%').join(', ')}">${dv.map((d, i) => `<span class="ds${i}" style="width:${d[2]}%"></span>`).join('')}</div><ul class="dvl">${dv.map((d, i) => `<li><i class="sw ds${i}" aria-hidden="true"></i><i class="bi ${d[1]}" aria-hidden="true"></i>${d[0]}<b>${d[2]}%</b></li>`).join('')}</ul>`;
    $('[data-summary]').textContent = `Over the last ${N} days the sample site had ${num(vis)} visitors and ${num(enq)} enquiries.`;
    chart();
  };

  const el = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const chart = () => {
    const S = cur, N = range, from = DAYS - N;
    const W = Math.max(260, box.clientWidth), H = W < 520 ? 220 : 280, L = 44, R = 20, T = 14, B = 28;
    const v = S.vis.slice(from), e = S.enq.slice(from);
    const raw = Math.max(...v, 4) / 4, mag = Math.pow(10, Math.floor(Math.log10(raw))), stp = [1, 2, 2.5, 5, 10].map(m => m * mag).find(m => m >= raw), vmax = stp * 4, emax = Math.max(...e, 1) * 2.6;
    const x = i => L + (W - L - R) * (N === 1 ? 0 : i / (N - 1)), y = val => T + (H - T - B) * (1 - val / vmax), ye = val => T + (H - T - B) * (1 - val / emax);
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('width', W); svg.setAttribute('height', H);
    [...svg.childNodes].forEach(n => { if (n.nodeName !== 'title') n.remove(); });
    for (let g = 0; g <= 4; g++) {
      const val = vmax * g / 4, yy = y(val);
      svg.append(el('line', { x1: L, x2: W - R, y1: yy, y2: yy, class: 'gl' }));
      const t = el('text', { x: L - 8, y: yy + 4, class: 'ax', 'text-anchor': 'end' }); t.textContent = num(val); svg.append(t);
    }
    const bw = Math.min(14, Math.max(1.5, (W - L - R) / N * 0.55));
    e.forEach((val, i) => { if (val) svg.append(el('rect', { x: x(i) - bw / 2, y: ye(val), width: bw, height: H - B - ye(val), rx: Math.min(2, bw / 2), class: 'eb' })); });
    const line = v.map((val, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(val).toFixed(1)}`).join('');
    svg.append(el('path', { d: `${line}L${x(N - 1).toFixed(1)},${H - B}L${L},${H - B}Z`, class: 'ar' }));
    svg.append(el('path', { d: line, class: 'ln' }));
    const step = Math.ceil(N / (W < 520 ? 4 : 7));
    for (let i = N - 1; i >= 0; i -= step) { const t = el('text', { x: x(i), y: H - 8, class: 'ax', 'text-anchor': i === N - 1 ? 'end' : 'middle' }); t.textContent = fmtD(dayAt(from + i)); svg.append(t); }
    if (hover >= 0 && hover < N) {
      svg.append(el('line', { x1: x(hover), x2: x(hover), y1: T, y2: H - B, class: 'gd' }));
      svg.append(el('circle', { cx: x(hover), cy: y(v[hover]), r: 5, class: 'dt' }));
      tip.hidden = false;
      tip.innerHTML = `<b>${fmtD(dayAt(from + hover))}</b><span>${num(v[hover])} visitors</span><span>${num(e[hover])} enquiries</span>`;
      const px = x(hover) / W * box.clientWidth;
      tip.style.left = Math.min(Math.max(px, 70), box.clientWidth - 70) + 'px';
    } else tip.hidden = true;
    chart.x = x; chart.W = W;
  };
  const pick = ev => {
    const r = svg.getBoundingClientRect(), px = (ev.clientX - r.left) / r.width * chart.W;
    let best = 0, bd = Infinity; for (let i = 0; i < range; i++) { const d = Math.abs(chart.x(i) - px); if (d < bd) { bd = d; best = i; } }
    hover = best; chart();
  };
  svg.addEventListener('pointermove', pick); svg.addEventListener('pointerdown', pick);
  svg.addEventListener('pointerleave', ev => { if (ev.pointerType === 'mouse') { hover = -1; chart(); } });
  svg.setAttribute('tabindex', '0');
  svg.addEventListener('keydown', ev => {
    if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') { ev.preventDefault(); hover = hover < 0 ? range - 1 : Math.max(0, Math.min(range - 1, hover + (ev.key === 'ArrowRight' ? 1 : -1))); chart(); }
    if (ev.key === 'Escape') { hover = -1; chart(); }
  });
  svg.addEventListener('blur', () => { hover = -1; chart(); });

  const load = slug => {
    if (!DATA[slug]) slug = 'clinic' in DATA ? 'clinic' : Object.keys(DATA)[0];
    const X = DATA[slug];
    cur = make(slug); hover = -1;
    wrap.style.setProperty('--p', X.p); wrap.style.setProperty('--s', X.s); wrap.style.setProperty('--a', X.a);
    $('[data-brand]').textContent = X.b; $('[data-city]').textContent = X.c;
    $('[data-icon]').className = 'bi ' + X.i;
    sel.value = slug;
    render();
  };
  sel.addEventListener('change', () => {
    load(sel.value);
    const u = new URL(location.href); u.searchParams.set('i', sel.value); history.replaceState(null, '', u);
  });
  $$('[data-r]').forEach(b => b.addEventListener('click', () => {
    range = +b.dataset.r; hover = -1;
    $$('[data-r]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    render();
  }));
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(chart, 80); });
  load(new URLSearchParams(location.search).get('i') || 'clinic');
})();
