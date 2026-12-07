module.exports = {
 look: { motif: 'leaf', shape: 'soft', divider: 'slant' },
 sig: {
  type: 'compare', kick: 'Treatment options', title: 'Which treatment does your home need?',
  sub: 'Our four most booked treatments for Kolkata homes, side by side. Prices are for a 2 BHK flat.',
  rows: ['Visits', 'Smell', 'Time to stay out', 'Kids and pets', 'Service warranty', 'Best for'],
  cols: [
   { name: 'Cockroach gel', price: '₹1,199 onwards', tag: 'Most chosen', vals: ['1, with check visit in 15 days', 'None', 'Not needed', 'Gel placed out of reach', '3 months', 'Kitchens and bathrooms'] },
   { name: 'Termite treatment', price: '₹4,999 onwards', vals: ['1 main visit, yearly checks', 'Mild, for a day', '4 hours', 'Keep away from drilled points for a day', '3 years', 'Woodwork, doors and walls'] },
   { name: 'Mosquito control', price: '₹999 onwards', vals: ['Monthly fogging and spraying', 'Mild, fades in hours', '2 hours', 'Keep indoors during fogging', '1 month per visit', 'Gardens, balconies, drains'] },
   { name: 'Bed bug treatment', price: '₹2,499 onwards', vals: ['2, fifteen days apart', 'Mild', '4 hours', 'Keep away for 4 hours', '1 month', 'Beds, sofas and mattresses'] }
  ],
  cta: 'Book an inspection'
 }
};
