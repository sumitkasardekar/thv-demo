module.exports = {
 look: { motif: 'bubbles', shape: 'round', divider: 'wave' },
 sig: {
  type: 'calc', kick: 'Deep clean quote', title: 'Get a deep cleaning price in 30 seconds',
  sub: 'Enter the area and pick the type of space. We show the price, team size and how long the job takes.',
  points: ['Trained, verified staff from Kondapur and Secunderabad', 'Machines and cleaning materials included', 'Free recheck within 48 hours'],
  inputs: [
   { id: 'area', label: 'Carpet area', kind: 'range', min: 300, max: 6000, step: 50, value: 1200, unit: 'sq ft' },
   { id: 'kind', label: 'Type of space', kind: 'select', options: [['Home or villa', 1], ['Office', 2], ['Restaurant kitchen', 3]], value: 1 },
   { id: 'add', label: 'Add-ons', kind: 'select', options: [['None', 0], ['Sofa shampoo, 5 seats', 1], ['Carpet shampoo', 2], ['Sofa and carpet', 3]], value: 0 }
  ],
  outputs: [
   { label: 'Price', expr: 'Math.round(Math.max(2499, area * [4.2, 3.2, 9][kind - 1]) + [0, 1499, 1799, 2999][add])', fmt: 'inr', big: true },
   { label: 'Team', expr: 'Math.max(2, Math.ceil(area / 600)) + (kind === 3 ? 1 : 0)', fmt: 'num', unit: 'people' },
   { label: 'Time on site', expr: 'Math.max(3, area * (kind === 3 ? 2 : 1) / (o[1] * 110) + (add > 0 ? 1.5 : 0))', fmt: 'dec', unit: 'hours' }
  ],
  note: 'Sample price before GST. Very dirty or post-construction sites are priced after a visit.',
  cta: 'Book a deep clean'
 }
};
