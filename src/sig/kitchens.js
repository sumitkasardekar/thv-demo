module.exports = {
 look: { motif: 'plus', shape: 'soft', divider: 'slant', family: 'shop' },
 sig: {
  type: 'calc', kick: 'Kitchen cost estimate', title: 'What will my modular kitchen cost?',
  sub: 'Pick a layout, the counter length and the finish. See a rough price with cabinets, top and hardware.',
  points: ['Made in our own factory in Mysuru', 'Brand soft-close hardware', 'Fixed price after the 3D design'],
  inputs: [
   { id: 'layout', label: 'Layout', kind: 'select', options: [['Straight', 1], ['L-shaped', 2], ['Parallel', 3], ['U-shaped', 4]], value: 2 },
   { id: 'len', label: 'Total counter length', kind: 'range', min: 6, max: 24, step: 1, value: 14, unit: 'ft' },
   { id: 'finish', label: 'Finish', kind: 'chips', options: [['Laminate', 1], ['Acrylic', 2], ['PU paint', 3]], value: 1 }
  ],
  outputs: [
   { label: 'Cabinets', expr: 'Math.round(len * [0, 8500, 11500, 14500][finish] / 100) * 100', fmt: 'inr' },
   { label: 'Granite top', expr: 'len * 1800', fmt: 'inr' },
   { label: 'Hardware and fitting', expr: '[0, 18000, 26000, 30000, 36000][layout]', fmt: 'inr' },
   { label: 'Approx. total before GST', expr: 'o[0] + o[1] + o[2]', fmt: 'inr', big: true }
  ],
  note: 'Sample tool for this demo website. Rates are examples. Appliances, quartz tops and tall units are extra.',
  cta: 'Book a free design visit'
 }
};
