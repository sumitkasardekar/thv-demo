module.exports = {
 look: { motif: 'lines', shape: 'sharp', divider: 'slant', v: 0 },
 sig: {
  type: 'calc', kick: 'Bar weight calculator', title: 'How much will your TMT bars weigh?',
  sub: 'Pick the bar diameter, length and number of pieces. We use the standard formula, d x d / 162 kg per metre, used on every site.',
  points: ['Same formula our Urla yard uses for bar bending schedules', 'Rate per kg as quoted by Raipur mills this week', 'Weighbridge slip given with every delivery'],
  inputs: [
   { id: 'dia', label: 'Bar diameter', kind: 'chips', options: [['8 mm', 8], ['10 mm', 10], ['12 mm', 12], ['16 mm', 16], ['20 mm', 20], ['25 mm', 25]], value: 12 },
   { id: 'len', label: 'Length of each bar', kind: 'range', min: 1, max: 12, step: 0.5, value: 12, unit: 'm' },
   { id: 'pcs', label: 'Number of pieces', kind: 'range', min: 1, max: 2000, step: 1, value: 100 },
   { id: 'rate', label: 'Rate per kg', kind: 'range', min: 45, max: 80, step: 0.5, value: 58, pre: '₹' }
  ],
  outputs: [
   { label: 'Weight per metre', expr: '(dia * dia / 162).toFixed(3) + " kg"', fmt: 'text' },
   { label: 'Weight per bar', expr: 'dia * dia / 162 * len', fmt: 'dec', unit: 'kg' },
   { label: 'Total weight', expr: 'Math.round(o[1] * pcs)', fmt: 'num', unit: 'kg', big: true },
   { label: 'In tonnes', expr: 'o[2] / 1000', fmt: 'dec', unit: 't' },
   { label: 'Approx. cost before GST', expr: 'Math.round(o[2] * rate)', fmt: 'inr' }
  ],
  note: 'Theoretical weight. Actual weight can vary by about 3% as allowed in IS 1786. Cost before GST and transport.',
  cta: 'Get a rate for this order'
 }
};
