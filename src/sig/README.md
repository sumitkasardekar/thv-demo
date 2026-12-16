# Industry signature configs

One file per industry: `src/sig/<slug>.js`, matching `src/industries/<slug>.js`. It gives that industry its own look and one interactive "signature" section that appears right after the hero on the sample's home page. Examples: `solar.js` (calc), `restaurant.js` (menu), `coaching.js` (schedule).

```js
module.exports = {
  look: { motif, shape, divider, family?, v? },
  sig: { type, kick, title, sub, points?, note?, cta?, ...fields for the type }
};
```

## look
- `motif`: hero background pattern. One of `dots grid lines waves hex plus rings tri leaf spark chevron arcs bubbles stripes`.
- `shape`: corner style. One of `sharp soft round pill`.
- `divider`: shape at the bottom of the hero. One of `none wave slant curve zigzag`.
- `family` (optional): use another group's layout when it suits the business better. One of `shop care menu estate editorial campus studio industrial service`. Default is the industry group's family (Retail shop, Healthcare care, Food & Hospitality menu, Property estate, Professional editorial, Education campus, Lifestyle studio, Industry & B2B industrial, Services service).
- `v` (optional): 0 or 1, mirrors the hero layout.

Neighbouring industries in the same group must not share the same motif + shape + divider + type combination.

## sig: common fields
- `kick`: short label, 2 to 4 words (e.g. "EMI calculator").
- `title`: one line headline in the customer's words.
- `sub`: one or two sentences.
- `points` (optional, calc / quiz / track only): 2 to 3 short bullet strings.
- `cta` (optional): button text.
- `note` (optional): small print. Default: "Sample tool for this demo website. Figures are examples."

## sig types
- `calc`: `inputs` (2 to 4) and `outputs` (3 to 6).
  - input: `{ id, label, kind: 'range', min, max, step, value, unit?, pre? }` or `{ id, label, kind: 'chips' | 'select', options: [[label, value], ...], value }`. `id` is camelCase letters only. Numeric option values are numbers.
  - output: `{ label, expr, fmt: 'inr' | 'num' | 'dec' | 'text', unit?, big? }`. `expr` is a JavaScript expression using the input ids, `Math`, and `o[0]`, `o[1]` for earlier outputs. Exactly one output has `big: true`.
- `menu` (price list with add-to-enquiry): `tabs: [names]`, `items: [[name, desc, price string like '₹240' or '₹1,200 onwards', tabIndex, tag?], ...]` (8 to 12 items, every tab used).
- `schedule` (timetable / timings): `cols: [3 labels]`, `tabs: [{ name, rows: [[c1, c2, c3], ...] }]` (2 to 5 tabs, 2 to 5 rows each).
- `quiz` (find the right option): `questions: [{ q, options: [[label, resultIndex], ...] }]` (3 to 4 questions, 3 to 4 options each), `results: [[title, text], ...]` (2 to 4).
- `compare` (packages / models side by side): `rows: [labels]` (5 to 8), `cols: [{ name, price?, tag?, vals: [...] }]` (2 to 4 cols; `vals` length = rows; use 'yes' / 'no' for ticks, or short text). One col may have `tag` (e.g. "Most chosen").
- `track` (order / case / shipment status): `label`, `sample` (a demo ID like 'CN-48213'), `placeholder`, `stages: [[name, text, 'done' | 'now' | 'next'], ...]` (4 to 6 stages; done first, then one now, then next).
- `gallery` (portfolio with filters): `filters: [names]` (3 to 5), `items: [[title, filterIndex, 'bi-icon-name'], ...]` (8 to 12). Icons are Bootstrap Icons names.

## sig.extra (optional)
A list of extra sections shown on the home page right after the signature section, on Growth and Enterprise only (hidden on Essential). Each has `type`, `kick`, `title`, optional `sub`, `points`, `note`, `id` (anchor) and the fields for its type:
- `photos` (project gallery with filters): `filters: [names]` (2 to 5), `items: [[caption, filterIndex, photoNumber], ...]` (4 to 12). `photoNumber` is a file in `src/ph/<slug>/` (`<n>.webp` and `<n>-s.webp`, numbers above 8 are fine).
- `guide` (comparison table, one row per option, shown as cards on phones): `corner` (first column heading), `cols: [labels]`, `rows: [[name, ...one value per col]]`, `cta?`.
- `leadform` (demo enquiry form, sends nothing): `fields: [{ name, label, type?, options?, mode?, auto?, req? }]`, `cta`, `done` (message shown after submit).
- `areas` (area list with a map placeholder): `groups: [[heading, [areas]]]`, `map` (placeholder text).

Example: `glass.js`.

## Writing rules
- Plain Indian English, short sentences. No em dashes or en dashes; use commas, "to" or "and". No: AI, seamless, cutting-edge, state-of-the-art, world-class, elevate, unleash, revolutionise, synergy, leverage, empower.
- Use the brand, city, services and segments from `src/industries/<slug>.js` so it reads as that business. Prices in ₹ with Indian commas, realistic for that city and trade.
- No medical, legal or financial promises. Calculators give estimates and say so in `note` where it matters (loans, insurance, health).
- Check: `node src/sig-validate.js <slug>`.
