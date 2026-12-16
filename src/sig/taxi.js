module.exports = {
 look: { motif: 'plus', shape: 'sharp', divider: 'curve' },
 sig: {
  type: 'calc', kick: 'Fare estimate', title: 'What will my trip cost?',
  sub: 'Pick the car, how far you go and for how many days. See an estimated fare with driver charges before you book.',
  points: ['Tolls and parking included in the fare we send', 'No charge for the first hour of waiting', 'GST bill for every trip'],
  inputs: [
   { id: 'car', label: 'Car', kind: 'select', options: [['Hatchback, 4 seats', 11], ['Sedan, 4 seats', 13], ['SUV, 6 to 7 seats', 17], ['Minibus, 12 seats', 24]], value: 17 },
   { id: 'km', label: 'Total distance', kind: 'range', min: 20, max: 1500, step: 10, value: 260, unit: 'km' },
   { id: 'days', label: 'Days', kind: 'range', min: 1, max: 10, step: 1, value: 2, unit: 'days' },
   { id: 'hill', label: 'Route', kind: 'chips', options: [['Plains', 0], ['Hills', 1]], value: 1 }
  ],
  outputs: [
   { label: 'Km charged', expr: 'Math.max(km, days * 150)', fmt: 'num', unit: 'km' },
   { label: 'Car fare', expr: 'o[0] * (car + hill * 3)', fmt: 'inr' },
   { label: 'Driver allowance', expr: 'days * 400', fmt: 'inr' },
   { label: 'Estimated fare', expr: 'Math.round((o[1] + o[2]) / 50) * 50', fmt: 'inr', big: true }
  ],
  note: 'Sample estimate for this demo website, before GST. Minimum 150 km a day. Permits are charged at actual cost.',
  cta: 'Get the exact fare'
 }
};
