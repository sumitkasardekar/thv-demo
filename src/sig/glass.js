module.exports = {
 look: { motif: 'grid', shape: 'soft', divider: 'curve' },
 sig: {
  type: 'calc', kick: 'Glass cost estimate', title: 'What will your glass partition or shower cost?',
  sub: 'Enter the width and height of the opening, pick the glass and the number of doors. We work out the glass area, weight and an approximate price.',
  points: ['Toughened glass cut and polished to your size', 'Free site measurement within Nagpur city limits', 'Final price only after our team measures'],
  inputs: [
   { id: 'wid', label: 'Width of the opening', kind: 'range', min: 2, max: 40, step: 0.5, value: 12, unit: 'ft' },
   { id: 'hei', label: 'Height', kind: 'range', min: 2, max: 12, step: 0.5, value: 8, unit: 'ft' },
   { id: 'mm', label: 'Glass', kind: 'select', options: [['8 mm toughened, clear', 8], ['10 mm toughened, clear', 10], ['12 mm toughened, clear', 12]], value: 10 },
   { id: 'doors', label: 'Glass doors', kind: 'chips', options: [['No door', 0], ['1 door', 1], ['2 doors', 2]], value: 1 }
  ],
  outputs: [
   { label: 'Glass area', expr: 'Math.round(wid * hei)', fmt: 'num', unit: 'sq ft' },
   { label: 'Approx. glass weight', expr: 'Math.round(wid * hei * 0.0929 * mm * 2.5)', fmt: 'num', unit: 'kg' },
   { label: 'Glass and fitting', expr: 'Math.round(wid * hei * (mm === 8 ? 240 : mm === 10 ? 290 : 340))', fmt: 'inr' },
   { label: 'Door hardware (hinges or floor spring, handle, lock)', expr: 'doors * 14500', fmt: 'inr' },
   { label: 'Approx. total before GST', expr: 'o[2] + o[3]', fmt: 'inr', big: true }
  ],
  note: 'Sample tool for this demo website. Rates are examples for clear toughened glass with standard fittings. Frosting, film, tinted glass and site conditions change the price.',
  cta: 'Book a free site measurement'
 }
};
