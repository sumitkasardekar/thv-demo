module.exports = {
 look: { motif: 'rings', shape: 'round', divider: 'curve', v: 1 },
 sig: {
  type: 'calc', kick: 'Function budget', title: 'What will my function cost?',
  sub: 'Pick the space, guest count and menu. See a rough cost for the venue, food and decor.',
  points: ['Venue, catering and decor in one package', 'Free venue visit and menu tasting', 'Exact quote with your menu and date'],
  inputs: [
   { id: 'space', label: 'Space', kind: 'select', options: [['Garden Lawn', 1], ['Banquet Hall', 2], ['Grand Lawn', 3]], value: 1 },
   { id: 'guests', label: 'Guests', kind: 'range', min: 100, max: 2000, step: 50, value: 500 },
   { id: 'menu', label: 'Menu', kind: 'chips', options: [['Veg', 1], ['Veg and non-veg', 2], ['Premium with live counters', 3]], value: 1 },
   { id: 'decor', label: 'Decor', kind: 'chips', options: [['Simple', 1], ['Theme', 2], ['Grand', 3]], value: 2 }
  ],
  outputs: [
   { label: 'Venue charge', expr: '[0, 150000, 120000, 350000][space]', fmt: 'inr' },
   { label: 'Food', expr: 'guests * [0, 950, 1250, 1650][menu]', fmt: 'inr' },
   { label: 'Decor and lighting', expr: '[0, 75000, 175000, 400000][decor]', fmt: 'inr' },
   { label: 'Approx. total before GST', expr: 'o[0] + o[1] + o[2]', fmt: 'inr', big: true },
   { label: 'Fits the space?', expr: 'guests <= [0, 600, 600, 2000][space] ? "Yes" : "Too many guests for this space"', fmt: 'text' }
  ],
  note: 'Sample tool for this demo website. Rates are examples and change with date, season and menu.',
  cta: 'Check your date'
 }
};
