module.exports = {
 look: { motif: 'lines', shape: 'sharp', divider: 'wave' },
 sig: {
  type: 'calc', kick: 'AC size finder', title: 'What size AC does my room need?',
  sub: 'Enter your room size, sunlight and the number of people. See a rough tonnage and running cost.',
  points: ['Right size, so you do not pay for extra cooling', 'Free site survey in Noida', 'Final sizing by our engineer'],
  inputs: [
   { id: 'area', label: 'Room size', kind: 'range', min: 80, max: 600, step: 10, value: 180, unit: 'sq ft' },
   { id: 'sun', label: 'Sunlight', kind: 'chips', options: [['Shaded', 1], ['Normal', 2], ['Top floor or west', 3]], value: 2 },
   { id: 'ppl', label: 'People usually in the room', kind: 'range', min: 1, max: 12, step: 1, value: 2 }
  ],
  outputs: [
   { label: 'Cooling needed', expr: 'Math.round(area * [0, 22, 25, 30][sun] + ppl * 600)', fmt: 'num', unit: 'BTU per hour' },
   { label: 'Suggested AC size', expr: 'Math.max(0.75, Math.ceil(o[0] / 12000 * 4) / 4)', fmt: 'dec', unit: 'ton', big: true },
   { label: 'Approx. power use, 8 hours a day', expr: 'Math.round(o[1] * 0.9 * 8 * 30)', fmt: 'num', unit: 'units a month' },
   { label: 'Approx. monthly power cost at ₹8 a unit', expr: 'o[2] * 8', fmt: 'inr' }
  ],
  note: 'Sample tool for this demo website. Figures are rough estimates. Our engineer confirms the size at the site survey.',
  cta: 'Book a site survey'
 }
};
