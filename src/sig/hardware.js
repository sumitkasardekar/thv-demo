module.exports = {
 look: { motif: 'grid', shape: 'sharp', divider: 'slant' },
 sig: {
  type: 'calc', kick: 'Bathroom fit-out estimate', title: 'What will your new bathroom cost?',
  sub: 'Pick the size, the range of fittings and whether you need tiles. We break the cost down item by item.',
  points: ['Sanitaryware and fittings from leading brands', 'Plumber and tile fitter referrals in Indore', 'Free delivery on orders above ₹10,000'],
  inputs: [
   { id: 'area', label: 'Bathroom floor size', kind: 'range', min: 25, max: 100, step: 5, value: 40, unit: 'sq ft' },
   { id: 'fit', label: 'Fittings range', kind: 'chips', options: [['Basic', 1], ['Premium', 2], ['Luxury', 3]], value: 2 },
   { id: 'tiles', label: 'Tiles', kind: 'chips', options: [['With tiles', 1], ['Without tiles', 0]], value: 1 }
  ],
  outputs: [
   { label: 'WC, basin and mirror', expr: 'fit === 1 ? 9500 : fit === 2 ? 22000 : 48000', fmt: 'inr' },
   { label: 'Taps, shower and accessories', expr: 'fit === 1 ? 6500 : fit === 2 ? 16000 : 38000', fmt: 'inr' },
   { label: 'CPVC pipes and drainage', expr: 'Math.round(area * 180)', fmt: 'inr' },
   { label: 'Wall and floor tiles', expr: 'tiles === 1 ? Math.round(area * 5 * (fit === 1 ? 55 : fit === 2 ? 85 : 140)) : 0', fmt: 'inr' },
   { label: 'Total material cost', expr: 'o[0] + o[1] + o[2] + o[3]', fmt: 'inr', big: true }
  ],
  note: 'Sample tool for this demo website. Material only, labour extra. Final quote after we see your plan.',
  cta: 'Get a detailed quote'
 }
};
