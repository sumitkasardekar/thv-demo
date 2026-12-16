module.exports = {
 look: { motif: 'rings', shape: 'round', divider: 'slant' },
 sig: {
  type: 'calc', kick: 'Brass part estimator', title: 'What will your brass parts cost?',
  sub: 'Enter the finished weight of one part, the quantity and today\'s brass rate. We show the metal you need and a rough batch price, the same way our quotes are worked out.',
  points: ['Price linked to the brass rate on your order date', 'Turnings from machining credited back in the rate', 'Sample lot with a measurement report'],
  inputs: [
   { id: 'wt', label: 'Finished weight of one part', kind: 'range', min: 2, max: 500, step: 1, value: 25, unit: 'g' },
   { id: 'qty', label: 'Quantity', kind: 'range', min: 1000, max: 200000, step: 1000, value: 20000, unit: 'pcs' },
   { id: 'kind', label: 'Type of part', kind: 'chips', options: [['Turned part', 1.6], ['Forged fitting', 1.3], ['Moulding insert', 1.8]], value: 1.6 },
   { id: 'rate', label: 'Brass rate per kg', kind: 'range', min: 400, max: 900, step: 5, value: 620, pre: '₹' }
  ],
  outputs: [
   { label: 'Brass needed', expr: 'Math.round(wt * qty * kind / 1000)', fmt: 'num', unit: 'kg' },
   { label: 'Turnings and scrap', expr: 'Math.round(o[0] - wt * qty / 1000)', fmt: 'num', unit: 'kg' },
   { label: 'Approx. price per piece', expr: '"₹" + ((wt / 1000) * rate * 1.15 + 1.5 * kind).toFixed(2)', fmt: 'text' },
   { label: 'Approx. batch value before GST', expr: 'Math.round(((wt / 1000) * rate * 1.15 + 1.5 * kind) * qty)', fmt: 'inr', big: true },
   { label: 'Lead time', expr: 'qty > 100000 ? "4 to 5 weeks" : "3 to 4 weeks"', fmt: 'text' }
  ],
  note: 'Rough estimate for planning only. Real price depends on drawing, tolerance, plating and the brass rate on the order date, and is before GST.',
  cta: 'Get a quote on your drawing'
 }
};
