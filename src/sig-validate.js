// node src/sig-validate.js [slug...]  -> checks src/sig/<slug>.js against src/sig/README.md
const fs = require('fs'), path = require('path');
const D = require('./data.js');
const icons = new Set(Object.keys(JSON.parse(fs.readFileSync('/tmp/claude-0/s/634776756075/scratchpad/demo/icons.json', 'utf8'))));
const MOT = 'dots grid lines waves hex plus rings tri leaf spark chevron arcs bubbles stripes'.split(' ');
const SHP = 'sharp soft round pill'.split(' '), DIV = 'none wave slant curve zigzag'.split(' ');
const FAM = 'shop care menu estate editorial campus studio industrial service'.split(' ');
const want = process.argv.slice(2), bad = [], combos = {};
const str = v => typeof v === 'string' && v.trim().length > 0;
for (const x of D.industries) {
  if (want.length && !want.includes(x.slug)) continue;
  const f = path.join(__dirname, 'sig', x.slug + '.js');
  const e = m => bad.push(x.slug + ': ' + m);
  if (!fs.existsSync(f)) { e('missing file'); continue; }
  let C; try { delete require.cache[f]; C = require(f); } catch (err) { e(err.message); continue; }
  const L = C.look || {}, S = C.sig || {};
  if (!MOT.includes(L.motif)) e('look.motif'); if (!SHP.includes(L.shape)) e('look.shape'); if (!DIV.includes(L.divider)) e('look.divider');
  if (L.family !== undefined && !FAM.includes(L.family)) e('look.family'); if (L.v !== undefined && ![0, 1].includes(L.v)) e('look.v');
  for (const k of ['kick', 'title', 'sub']) if (!str(S[k])) e('sig.' + k);
  if (S.points && (!Array.isArray(S.points) || S.points.length < 2 || S.points.length > 3 || !S.points.every(str))) e('points');
  const t = S.type;
  if (t === 'calc') {
    const ins = S.inputs || [], outs = S.outputs || [];
    if (ins.length < 2 || ins.length > 4) e('calc needs 2 to 4 inputs'); if (outs.length < 3 || outs.length > 6) e('calc needs 3 to 6 outputs');
    const vals = {};
    ins.forEach((i, n) => {
      if (!/^[a-z][a-zA-Z]*$/.test(i.id || '')) e('input id ' + n); if (!str(i.label)) e('input label ' + n);
      if (i.kind === 'range') { if (![i.min, i.max, i.value].every(Number.isFinite) || i.min >= i.max || i.value < i.min || i.value > i.max) e('range ' + i.id); vals[i.id] = i.value; }
      else if (i.kind === 'chips' || i.kind === 'select') { if (!Array.isArray(i.options) || i.options.length < 2 || !i.options.every(o => Array.isArray(o) && str(o[0]) && o[1] !== undefined)) e('options ' + i.id); else { const o = i.options.find(o => String(o[1]) === String(i.value)) || i.options[0]; vals[i.id] = isNaN(o[1]) ? o[1] : +o[1]; } }
      else e('input kind ' + i.id);
    });
    if (outs.filter(o => o.big).length !== 1) e('exactly one big output');
    const ids = Object.keys(vals), res = [];
    outs.forEach((o, n) => {
      if (!str(o.label) || !str(o.expr) || !['inr', 'num', 'dec', 'text'].includes(o.fmt)) return e('output ' + n);
      let r; try { r = new Function(...ids, 'o', '"use strict";return (' + o.expr + ')')(...ids.map(k => vals[k]), res); } catch (err) { return e('output ' + n + ' throws: ' + err.message); }
      if (o.fmt !== 'text' && !Number.isFinite(r)) e('output ' + n + ' not a number: ' + r); if (o.fmt !== 'text' && r < 0) e('output ' + n + ' negative');
      res[n] = r;
      // also try min and max of every range
      for (const edge of ['min', 'max']) { const v2 = { ...vals }; ins.filter(i => i.kind === 'range').forEach(i => { v2[i.id] = i[edge]; }); }
    });
    for (const edge of ['min', 'max']) {
      const v2 = { ...vals }; ins.filter(i => i.kind === 'range').forEach(i => { v2[i.id] = i[edge]; }); const r2 = [];
      outs.forEach((o, n) => { try { const r = new Function(...ids, 'o', '"use strict";return (' + o.expr + ')')(...ids.map(k => v2[k]), r2); r2[n] = r; if (o.fmt !== 'text' && !Number.isFinite(r)) e('output ' + n + ' breaks at ' + edge); } catch (err) { e('output ' + n + ' throws at ' + edge); } });
    }
  } else if (t === 'menu') {
    if (!Array.isArray(S.tabs) || S.tabs.length < 2) e('menu tabs');
    if (!Array.isArray(S.items) || S.items.length < 8 || S.items.length > 12) e('menu needs 8 to 12 items');
    (S.items || []).forEach((it, n) => { if (!str(it[0]) || !str(it[1]) || !str(it[2]) || !Number.isInteger(it[3]) || it[3] < 0 || it[3] >= S.tabs.length) e('menu item ' + n); });
    (S.tabs || []).forEach((_, n) => { if (!(S.items || []).some(it => it[3] === n)) e('menu tab unused ' + n); });
  } else if (t === 'schedule') {
    if (!Array.isArray(S.cols) || S.cols.length !== 3) e('schedule cols');
    if (!Array.isArray(S.tabs) || S.tabs.length < 2 || S.tabs.length > 5) e('schedule tabs');
    (S.tabs || []).forEach((tb, n) => { if (!str(tb.name) || !Array.isArray(tb.rows) || tb.rows.length < 2 || tb.rows.length > 5 || !tb.rows.every(r => r.length === 3 && r.every(str))) e('schedule tab ' + n); });
  } else if (t === 'quiz') {
    const R = (S.results || []).length;
    if (R < 2 || R > 4 || !S.results.every(r => str(r[0]) && str(r[1]))) e('quiz results');
    if (!Array.isArray(S.questions) || S.questions.length < 3 || S.questions.length > 4) e('quiz needs 3 to 4 questions');
    (S.questions || []).forEach((q, n) => { if (!str(q.q) || !Array.isArray(q.options) || q.options.length < 3 || q.options.length > 4 || !q.options.every(o => str(o[0]) && Number.isInteger(o[1]) && o[1] >= 0 && o[1] < R)) e('quiz question ' + n); });
  } else if (t === 'compare') {
    if (!Array.isArray(S.rows) || S.rows.length < 5 || S.rows.length > 8) e('compare rows');
    if (!Array.isArray(S.cols) || S.cols.length < 2 || S.cols.length > 4) e('compare cols');
    (S.cols || []).forEach((c, n) => { if (!str(c.name) || !Array.isArray(c.vals) || c.vals.length !== (S.rows || []).length || !c.vals.every(str)) e('compare col ' + n); });
  } else if (t === 'track') {
    if (!str(S.label) || !str(S.sample)) e('track label/sample');
    const st = S.stages || []; if (st.length < 4 || st.length > 6) e('track needs 4 to 6 stages');
    const order = st.map(s => s[2]).join(','); if (!/^(done,)+now(,next)*$/.test(order)) e('track stage order ' + order);
    st.forEach((s, n) => { if (!str(s[0]) || !str(s[1])) e('track stage ' + n); });
  } else if (t === 'gallery') {
    if (!Array.isArray(S.filters) || S.filters.length < 3 || S.filters.length > 5) e('gallery filters');
    if (!Array.isArray(S.items) || S.items.length < 8 || S.items.length > 12) e('gallery needs 8 to 12 items');
    (S.items || []).forEach((it, n) => { if (!str(it[0]) || !Number.isInteger(it[1]) || it[1] < 0 || it[1] >= S.filters.length || !icons.has(String(it[2]).replace(/^bi-/, ''))) e('gallery item ' + n); });
  } else e('unknown sig.type ' + t);
  const txt = JSON.stringify(C);
  for (const w of ['AI', 'artificial intelligence', 'cutting-edge', 'state-of-the-art', 'seamless', 'revolutioni', 'unleash', 'elevate', 'world-class', 'synerg', 'leverage', 'empower', '—', '–']) if (new RegExp(w === 'AI' ? '\\bAI\\b' : w, 'i').test(txt)) e('avoid: ' + w);
  if (/Ahmedabad|Gujarat|Gandhinagar|Surat|Vadodara|Rajkot/.test(txt)) e('mentions Gujarat');
  const key = [x.group, L.motif, L.shape, L.divider, t].join('|'); (combos[key] = combos[key] || []).push(x.slug);
}
for (const [k, v] of Object.entries(combos)) if (v.length > 1) bad.push('same look+type in one group: ' + v.join(', ') + ' (' + k + ')');
console.log(bad.length ? bad.join('\n') : 'all good'); process.exitCode = bad.length ? 1 : 0;
