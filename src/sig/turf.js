module.exports = {
 look: { motif: 'grid', shape: 'soft', divider: 'slant' },
 sig: {
  type: 'calc', kick: 'Slot price check', title: 'What will our game cost each?',
  sub: 'Pick the turf, the time of day, how long you play and how many are coming. See the slot price and each person’s share.',
  points: ['Bats, balls, stumps and bibs are free', 'Hold the slot with ₹500 on UPI', 'Covered turfs, so rain does not stop play'],
  inputs: [
   { id: 'turf', label: 'Turf', kind: 'chips', options: [['Box cricket', 1], ['5-a-side', 1.1], ['7-a-side', 1.4]], value: 1 },
   { id: 'rate', label: 'Time of day', kind: 'select', options: [['Weekday morning, 6 am to 4 pm', 900], ['Evening under lights, 4 pm to 1 am', 1400], ['Saturday or Sunday', 1600]], value: 1400 },
   { id: 'hours', label: 'Hours', kind: 'range', min: 1, max: 4, step: 0.5, value: 1, unit: 'hr' },
   { id: 'players', label: 'Players', kind: 'range', min: 6, max: 22, step: 1, value: 10 }
  ],
  outputs: [
   { label: 'Slot price', expr: 'Math.round(rate * turf * hours / 10) * 10', fmt: 'inr' },
   { label: 'Each player pays', expr: 'Math.ceil(o[0] / players)', fmt: 'inr', big: true },
   { label: 'Advance on UPI', expr: '500', fmt: 'inr' },
   { label: 'Pay at the turf', expr: 'Math.max(0, o[0] - 500)', fmt: 'inr' }
  ],
  note: 'Sample prices for this demo website. Monthly team passes get 10% off.',
  cta: 'Book this slot'
 }
};
