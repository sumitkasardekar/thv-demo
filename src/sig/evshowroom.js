module.exports = {
 look: { motif: 'spark', shape: 'soft', divider: 'curve' },
 sig: {
  type: 'calc', kick: 'Petrol vs EV', title: 'How much could you save by riding electric?',
  sub: 'Set how far you ride every day and today\'s petrol price. We compare the running cost of a petrol scooter with an electric one charged at home.',
  points: ['Test ride any model at our Avinashi Road showroom', 'Home charger fitting for EV cars', 'Ask us for real range figures from Coimbatore riders'],
  inputs: [
   { id: 'km', label: 'Daily riding', kind: 'range', min: 10, max: 120, step: 5, value: 35, unit: 'km' },
   { id: 'petrol', label: 'Petrol price', kind: 'range', min: 90, max: 120, step: 1, value: 101, pre: '₹', unit: 'a litre' },
   { id: 'unit', label: 'Home electricity rate', kind: 'select', options: [['₹5 a unit', 5], ['₹7 a unit', 7], ['₹9 a unit', 9]], value: 7 },
   { id: 'mileage', label: 'Petrol scooter mileage', kind: 'chips', options: [['40 km/l', 40], ['50 km/l', 50], ['60 km/l', 60]], value: 50 }
  ],
  outputs: [
   { label: 'Petrol cost a month', expr: 'Math.round(km * 30 / mileage * petrol)', fmt: 'inr' },
   { label: 'Charging cost a month', expr: 'Math.round(km * 30 * 0.03 * unit)', fmt: 'inr' },
   { label: 'You could save a month', expr: 'Math.max(0, o[0] - o[1])', fmt: 'inr', big: true },
   { label: 'Saving in 3 years', expr: 'o[2] * 36', fmt: 'inr' }
  ],
  note: 'This is an estimate for this demo website. It assumes about 3 units of electricity per 100 km. Real costs depend on the model, riding style, load and tariff.',
  cta: 'Book a test ride'
 }
};
