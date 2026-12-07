module.exports = {
 look: { motif: 'spark', shape: 'sharp', divider: 'slant' },
 sig: {
  type: 'calc', kick: 'Solar savings calculator', title: 'How much will solar save you?',
  sub: 'Move the sliders to your monthly bill and pick your property. We size the plant and show savings and payback.',
  points: ['Sized for Jodhpur sun, about 5 units a day per kW', 'Central subsidy shown for homes up to 3 kW', 'Free site survey to confirm the numbers'],
  inputs: [
   { id: 'bill', label: 'Monthly electricity bill', kind: 'range', min: 1000, max: 30000, step: 500, value: 4000, pre: '₹' },
   { id: 'rate', label: 'Your rate per unit', kind: 'chips', options: [['₹6', 6], ['₹7', 7], ['₹8', 8], ['₹9', 9]], value: 7 },
   { id: 'type', label: 'Property', kind: 'select', options: [['Home', 1], ['Shop or office', 2], ['Factory', 3]], value: 1 }
  ],
  outputs: [
   { label: 'Suggested plant size', expr: 'Math.max(1, Math.ceil(bill / rate / 150))', fmt: 'num', unit: 'kW' },
   { label: 'Roof space needed', expr: 'o[0] * 100', fmt: 'num', unit: 'sq ft' },
   { label: 'Approx. cost before subsidy', expr: 'o[0] * (type === 3 ? 42000 : 55000)', fmt: 'inr' },
   { label: 'Subsidy (homes)', expr: 'type === 1 ? Math.min(78000, Math.min(o[0], 3) * 26000) : 0', fmt: 'inr' },
   { label: 'Yearly saving', expr: 'Math.min(bill * 12, o[0] * 150 * rate * 12)', fmt: 'inr', big: true },
   { label: 'Pays for itself in', expr: '(o[2] - o[3]) / o[4]', fmt: 'dec', unit: 'years' }
  ],
  cta: 'Book a free site survey'
 }
};
