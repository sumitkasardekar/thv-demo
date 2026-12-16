module.exports = {
 look: { motif: 'grid', shape: 'soft', divider: 'wave' },
 sig: {
  type: 'calc', kick: 'Tile box calculator', title: 'How many boxes of tiles does your site need?',
  sub: 'Enter the floor area, pick the tile size and wastage. We work out the boxes and a rough cost at dealer rate, so you can plan a project order.',
  points: ['Box sizes as packed at our Khurja plant', 'Whole order from one batch for an even shade', 'Sample box sent before you confirm'],
  inputs: [
   { id: 'area', label: 'Area to tile', kind: 'range', min: 100, max: 50000, step: 100, value: 5000, unit: 'sq ft' },
   { id: 'box', label: 'Tile size', kind: 'chips', options: [['600x600 mm, 4 per box', 15.5], ['800x1600 mm, 2 per box', 27.6], ['800x800 mm, 3 per box', 20.7], ['300x450 mm wall, 8 per box', 11.6]], value: 15.5 },
   { id: 'waste', label: 'Wastage for cuts', kind: 'chips', options: [['5%', 5], ['8%', 8], ['10%', 10]], value: 8 },
   { id: 'rate', label: 'Rate per sq ft', kind: 'range', min: 25, max: 120, step: 1, value: 48, pre: '₹' }
  ],
  outputs: [
   { label: 'Area with wastage', expr: 'Math.round(area * (1 + waste / 100))', fmt: 'num', unit: 'sq ft' },
   { label: 'Boxes needed', expr: 'Math.ceil(o[0] / box)', fmt: 'num', unit: 'boxes', big: true },
   { label: 'Area you get', expr: 'Math.round(o[1] * box)', fmt: 'num', unit: 'sq ft' },
   { label: 'Approx. cost before GST', expr: 'Math.round(o[2] * rate)', fmt: 'inr' },
   { label: 'Truck loads', expr: 'Math.max(1, Math.ceil(o[1] / 900))', fmt: 'num' }
  ],
  note: 'Estimate for planning only. Box coverage is rounded. Final price depends on design, quantity and freight, and is before GST.',
  cta: 'Get a project price'
 }
};
