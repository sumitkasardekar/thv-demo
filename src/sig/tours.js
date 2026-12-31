module.exports = {
 look: { motif: 'rings', shape: 'round', divider: 'wave', family: 'studio', v: 1 },
 sig: {
  type: 'calc', kick: 'Trip cost estimator', title: 'What will my Northeast holiday cost?',
  sub: 'Pick a destination, number of nights, travellers and stay type. See a rough cost from Guwahati, with car and driver included.',
  points: ['Car, driver, stays and breakfast included', 'Permits arranged by our team', 'Exact quote with a day-by-day plan in 24 hours'],
  inputs: [
   { id: 'place', label: 'Destination', kind: 'select', options: [['Meghalaya', 1], ['Kaziranga and Majuli', 2], ['Tawang', 3], ['Sikkim and Darjeeling', 4]], value: 1 },
   { id: 'nights', label: 'Nights', kind: 'range', min: 3, max: 10, step: 1, value: 5 },
   { id: 'pax', label: 'Travellers', kind: 'range', min: 1, max: 12, step: 1, value: 4 },
   { id: 'stay', label: 'Stay type', kind: 'chips', options: [['Homestay', 1], ['3 star', 2], ['Premium', 3]], value: 2 }
  ],
  outputs: [
   { label: 'Cost per person', expr: 'Math.round(((place === 3 ? 4200 : place === 4 ? 3800 : 3200) * nights * [0, 0.8, 1, 1.7][stay] + 18000 / Math.max(2, pax) * Math.ceil(nights / 3)) / 100) * 100', fmt: 'inr', big: true },
   { label: 'Total for the group', expr: 'o[0] * pax', fmt: 'inr' },
   { label: 'Cars needed', expr: 'Math.ceil(pax / 6)', fmt: 'num' },
   { label: 'Permits needed', expr: 'place === 3 ? "Inner line permit" : place === 4 ? "For north Sikkim" : "None"', fmt: 'text' }
  ],
  note: 'Sample tool for this demo website. Prices change with season and flight costs, which are not included.',
  cta: 'Plan my holiday'
 }
};
