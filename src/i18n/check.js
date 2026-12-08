// node src/i18n/check.js xx  ->  compares src/i18n/xx.js with hi.js: same keys, same function arity, no long dashes, script present.
const path = require('path');
const code = process.argv[2];
const ref = require('./hi.js'), L = require(path.join(__dirname, code + '.js'));
const errs = [];
function walk(a, b, p) {
  if (typeof a === 'function') { if (typeof b !== 'function') errs.push(p + ': must be a function'); else if (a.length !== b.length) errs.push(p + `: function takes ${a.length} args`); return; }
  if (Array.isArray(a)) { if (!Array.isArray(b)) return errs.push(p + ': must be an array'); if (p.match(/\.nav$/) && a.length !== b.length) errs.push(p + ': length'); if (a.length && Array.isArray(a[0])) a.forEach((x, i) => b[i] !== undefined ? walk(x, b[i], p + '[' + i + ']') : errs.push(p + '[' + i + '] missing')); return; }
  if (a && typeof a === 'object') { for (const k of Object.keys(a)) { if (!(k in b)) errs.push(p + '.' + k + ' missing'); else walk(a[k], b[k], p + '.' + k); } return; }
  if (typeof a !== typeof b) errs.push(p + ': type ' + typeof b);
}
walk(ref, L, code);
const txt = JSON.stringify(L, (k, v) => typeof v === 'function' ? v.toString() : v);
if (/[–—]/.test(txt)) errs.push('contains an en or em dash');
if (L.code !== code) errs.push('code must be ' + code);
const fnOut = [];
(function call(o) { for (const v of Object.values(o)) { if (typeof v === 'function') fnOut.push(String(v(...Array(v.length).fill('₹1,234')))); else if (v && typeof v === 'object') call(v); } })(L);
if (fnOut.some(s => s.includes('undefined'))) errs.push('a function returns "undefined"');
console.log(errs.length ? errs.join('\n') : `OK ${code}: ${txt.length} chars`);
process.exit(errs.length ? 1 : 0);
