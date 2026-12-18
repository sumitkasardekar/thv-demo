module.exports = {
 look: { motif: 'hex', shape: 'sharp', divider: 'slant', v: 1 },
 sig: {
  type: 'calc', kick: 'Bolt weight calculator', title: 'How much will your bolt order weigh and cost?',
  sub: 'Pick the size, length, quantity and grade of hex bolt. We work out the weight from standard dimensions and show a rough price before plating and GST.',
  points: ['Same weight tables our Focal Point dispatch team uses', 'Rates per kg as quoted to OEMs this month', 'Free samples with a test report before you order'],
  inputs: [
   { id: 'dia', label: 'Bolt size', kind: 'chips', options: [['M8', 8], ['M10', 10], ['M12', 12], ['M16', 16], ['M20', 20], ['M24', 24]], value: 12 },
   { id: 'len', label: 'Length under head', kind: 'range', min: 20, max: 200, step: 5, value: 50, unit: 'mm' },
   { id: 'pcs', label: 'Quantity', kind: 'range', min: 500, max: 50000, step: 500, value: 5000, unit: 'pcs' },
   { id: 'rate', label: 'Grade', kind: 'chips', options: [['4.6 mild steel', 95], ['8.8 high tensile', 125], ['10.9 high tensile', 155]], value: 125 }
  ],
  outputs: [
   { label: 'Weight per bolt', expr: '(0.785 * dia * dia * len * 0.93 + 0.866 * 2.25 * dia * dia * 0.64 * dia) * 0.00785', fmt: 'dec', unit: 'g' },
   { label: 'Weight per 100 pieces', expr: 'o[0] * 100 / 1000', fmt: 'dec', unit: 'kg' },
   { label: 'Total order weight', expr: 'o[0] * pcs / 1000', fmt: 'num', unit: 'kg', big: true },
   { label: 'Rough price before plating and GST', expr: 'Math.round(o[2] * rate)', fmt: 'inr' },
   { label: 'Likely lead time', expr: 'o[2] < 300 ? "2 to 3 days from stock" : o[2] < 3000 ? "1 to 2 weeks" : "3 to 4 weeks, in lots"', fmt: 'text' }
  ],
  note: 'Estimate only, for plain hex bolts without nuts. Actual weight depends on thread length and finish. Final rate depends on steel price, plating and packing.',
  cta: 'Get a rate for this order'
 }
};
