module.exports = {
 look: { motif: 'rings', shape: 'soft', divider: 'wave' },
 sig: {
  type: 'calc', kick: 'Pump size finder', title: 'Which pump does your borewell need?',
  sub: 'Tell us the borewell depth and how much water you use in a day. We suggest the pump HP, pipe size and an approximate price, fitted.',
  points: ['Sized for 6 hours of running a day', 'Based on water levels we see around Madurai', 'Free yield test before we fit the pump'],
  inputs: [
   { id: 'depth', label: 'Borewell depth', kind: 'range', min: 50, max: 1200, step: 25, value: 400, unit: 'ft' },
   { id: 'need', label: 'Water needed per day', kind: 'range', min: 1000, max: 50000, step: 500, value: 5000, unit: 'litres' },
   { id: 'phase', label: 'Power supply', kind: 'chips', options: [['Single phase', 1], ['Three phase', 3]], value: 1 }
  ],
  outputs: [
   { label: 'Total head', expr: 'Math.round(depth * 0.3048 * 0.75 + 15)', fmt: 'num', unit: 'm' },
   { label: 'Suggested pump', expr: '[0.5, 1, 1.5, 2, 3, 5, 7.5, 10, 12.5, 15, 20, 25, 30].find(h => h >= need / 6 / 3600 * o[0] / (75 * 0.45)) || 30', fmt: 'dec', unit: 'HP' },
   { label: 'Column pipe', expr: 'o[1] <= 1.5 ? "1.25 inch HDPE or uPVC" : o[1] <= 5 ? "1.5 inch uPVC column pipe" : o[1] <= 10 ? "2 inch uPVC column pipe" : "2.5 inch GI or uPVC column pipe"', fmt: 'text' },
   { label: 'Supply check', expr: 'phase === 1 && o[1] > 2 ? "Above 2 HP needs three phase supply" : phase === 1 ? "Single phase is fine" : "Three phase with starter panel"', fmt: 'text' },
   { label: 'Approx. price, fitted', expr: 'Math.round((12000 + o[1] * 7500 + depth * 0.75 * (o[1] > 5 ? 160 : 110) + (phase === 3 || o[1] > 2 ? 6500 : 3500)) / 500) * 500', fmt: 'inr', big: true }
  ],
  note: 'Estimate for a new submersible pump with cable, pipe and panel. Final choice after a yield test at your borewell.',
  cta: 'Book a borewell check'
 }
};
