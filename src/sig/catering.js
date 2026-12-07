module.exports = {
 look: { motif: 'leaf', shape: 'round', divider: 'slant' },
 sig: {
  type: 'calc', kick: 'Per-plate estimate', title: 'Plan your menu budget in a minute',
  sub: 'Set the guest count, menu and service style. We show the per plate rate and how many staff we send.',
  points: ['Dum biryani cooked live at your venue', 'Free tasting for orders above 300 plates'],
  inputs: [
   { id: 'guests', label: 'Number of guests', kind: 'range', min: 50, max: 1500, step: 25, value: 200 },
   { id: 'menu', label: 'Menu', kind: 'chips', options: [['Veg', 1], ['Jain', 2], ['Non-veg', 3]], value: 3 },
   { id: 'service', label: 'Service style', kind: 'chips', options: [['Buffet', 0], ['Plated', 1]], value: 0 },
   { id: 'courses', label: 'Menu size', kind: 'select', options: [['4 items', 4], ['6 items', 6], ['8 items with a live counter', 8]], value: 6 }
  ],
  outputs: [
   { label: 'Per plate', expr: 'Math.round((menu === 3 ? 480 : menu === 2 ? 370 : 320) + (courses - 4) * 55 + service * 90 + (guests < 100 ? 60 : 0))', fmt: 'inr' },
   { label: 'Total estimate', expr: 'o[0] * guests', fmt: 'inr', big: true },
   { label: 'Service staff we send', expr: 'Math.ceil(guests / (service === 1 ? 12 : 25))', fmt: 'num', unit: 'staff' }
  ],
  note: 'Sample tool for this demo website. Rates for Hyderabad venues, GST extra. Final quote after menu tasting.',
  cta: 'Get my menu quote'
 }
};
