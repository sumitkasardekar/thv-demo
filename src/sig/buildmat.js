module.exports = {
 look: { motif: 'tri', shape: 'sharp', divider: 'zigzag', v: 1 },
 sig: {
  type: 'calc', kick: 'Tile quantity calculator', title: 'How many tiles do you need?',
  sub: 'Enter your room size and pick a tile. We add 10% for cuts and breakage and count the boxes.',
  points: ['Vitrified tiles in stock at our Madurai showroom', 'Free site measurement within city limits'],
  inputs: [
   { id: 'len', label: 'Room length', kind: 'range', min: 6, max: 40, step: 1, value: 12, unit: 'ft' },
   { id: 'wid', label: 'Room width', kind: 'range', min: 6, max: 40, step: 1, value: 10, unit: 'ft' },
   { id: 'size', label: 'Tile size', kind: 'select', options: [['2x2 ft (600x600 mm)', 4], ['2x4 ft (600x1200 mm)', 8], ['4x4 ft (1200x1200 mm)', 16]], value: 4 }
  ],
  outputs: [
   { label: 'Floor area', expr: 'len * wid', fmt: 'num', unit: 'sq ft' },
   { label: 'Tiles needed (with 10% wastage)', expr: 'Math.ceil(o[0] * 1.1 / size)', fmt: 'num', unit: 'tiles' },
   { label: 'Boxes to buy', expr: 'Math.ceil(o[1] / (size === 4 ? 4 : 2))', fmt: 'num', unit: 'boxes' },
   { label: 'Tile adhesive', expr: 'Math.ceil(o[0] / 45)', fmt: 'num', unit: 'bags' },
   { label: 'Approx. tile cost', expr: 'Math.round(o[2] * (size === 4 ? 4 : 2) * size * (size === 4 ? 48 : size === 8 ? 68 : 92))', fmt: 'inr', big: true }
  ],
  note: 'Sample tool for this demo website. Rates are for mid-range glossy vitrified tiles. Our team measures before final billing.',
  cta: 'Book a site measurement'
 }
};
