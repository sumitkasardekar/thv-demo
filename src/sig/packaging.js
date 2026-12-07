module.exports = {
 look: { motif: 'tri', shape: 'sharp', divider: 'none' },
 sig: {
  type: 'calc', kick: 'Box price calculator', title: 'What will your corrugated box cost?',
  sub: 'Enter the inside size of a regular slotted box, pick the ply and quantity. We show board area, weight, price per box and the total for an order.',
  points: ['Kraft paper rates as of this month, Ludhiana mill prices', 'Single-colour printing included above 1,000 boxes', 'Free delivery within Focal Point and Sahnewal'],
  inputs: [
   { id: 'len', label: 'Length', kind: 'range', min: 4, max: 36, step: 0.5, value: 14, unit: 'in' },
   { id: 'wid', label: 'Width', kind: 'range', min: 3, max: 24, step: 0.5, value: 10, unit: 'in' },
   { id: 'hgt', label: 'Height', kind: 'range', min: 2, max: 24, step: 0.5, value: 8, unit: 'in' },
   { id: 'ply', label: 'Ply', kind: 'chips', options: [['3 ply', 3], ['5 ply', 5], ['7 ply', 7]], value: 5 }
  ],
  outputs: [
   { label: 'Board area per box', expr: '(2 * (len + wid) + 1.5) * (wid + hgt) / 144', fmt: 'dec', unit: 'sq ft' },
   { label: 'Weight per box', expr: 'Math.round(o[0] * 0.0929 * (ply === 3 ? 420 : ply === 5 ? 720 : 1050))', fmt: 'num', unit: 'g' },
   { label: 'Price per box, 1,000 boxes', expr: 'Math.max(6, Math.round(o[1] / 1000 * 64 + 2.5))', fmt: 'inr' },
   { label: 'Total for 1,000 boxes', expr: 'o[2] * 1000', fmt: 'inr', big: true },
   { label: 'Price per box, 5,000 boxes or more', expr: 'Math.max(5, Math.round(o[2] * 0.9))', fmt: 'inr' },
   { label: 'Suggested use', expr: 'ply === 3 ? "Light goods up to 8 kg, local dispatch" : ply === 5 ? "Hosiery, auto parts, up to 20 kg" : "Heavy and export loads, up to 40 kg"', fmt: 'text' }
  ],
  note: 'Sample estimate before GST. Final price depends on paper GSM, BF, printing and order size.',
  cta: 'Get exact quote'
 }
};
