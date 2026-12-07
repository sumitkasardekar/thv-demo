module.exports = {
 look: { motif: 'chevron', shape: 'sharp', divider: 'none' },
 sig: {
  type: 'calc', kick: 'Freight estimate', title: 'What will your load cost from Chennai?',
  sub: 'Enter the distance, load and truck type. We show the rate per km, the trip cost and the transit time.',
  points: ['Rates from Ambattur and Madhavaram, diesel price this month', 'GPS tracking on every truck', 'Return-load discount on popular lanes'],
  inputs: [
   { id: 'dist', label: 'Distance', kind: 'range', min: 20, max: 2500, step: 10, value: 350, unit: 'km' },
   { id: 'load', label: 'Load', kind: 'range', min: 0.5, max: 30, step: 0.5, value: 8, unit: 'tonnes' },
   { id: 'veh', label: 'Vehicle', kind: 'select', options: [['Pickup, 1.5 tonnes', 1], ['14 ft LCV, 4 tonnes', 2], ['19 ft truck, 9 tonnes', 3], ['32 ft MXL container, 16 tonnes', 4], ['40 ft trailer, 28 tonnes', 5]], value: 3 }
  ],
  outputs: [
   { label: 'Trucks needed', expr: 'Math.ceil(load / [1.5, 4, 9, 16, 28][veh - 1])', fmt: 'num' },
   { label: 'Rate per km', expr: 'Math.round([24, 34, 46, 64, 85][veh - 1] * (dist > 800 ? 0.9 : dist < 100 ? 1.25 : 1))', fmt: 'inr' },
   { label: 'Freight total', expr: 'Math.max(2500, o[0] * o[1] * dist + o[0] * 1500)', fmt: 'inr', big: true },
   { label: 'Transit time', expr: 'Math.max(1, Math.ceil(dist / 450)) === 1 ? "1 day" : Math.max(1, Math.ceil(dist / 450)) + " days"', fmt: 'text' }
  ],
  note: 'Sample estimate before GST, tolls and loading charges. Final rate on the lane and date.',
  cta: 'Get a firm rate'
 }
};
