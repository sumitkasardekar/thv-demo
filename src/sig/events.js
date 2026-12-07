module.exports = {
 look: { motif: 'arcs', shape: 'pill', divider: 'curve', family: 'studio', v: 1 },
 sig: {
  type: 'calc', kick: 'Wedding budget', title: 'Plan your Jaipur wedding budget',
  sub: 'Pick guests, days, venue and decor style. We show a working budget and how it splits, so you can plan the rest.',
  points: ['Venue and catering rates from Jaipur venues we work with', 'Planning fee shown, no hidden margins', 'Free first meeting at our C-Scheme studio'],
  inputs: [
   { id: 'guests', label: 'Guests', kind: 'range', min: 50, max: 1500, step: 25, value: 300 },
   { id: 'days', label: 'Days of functions', kind: 'range', min: 1, max: 4, step: 1, value: 2, unit: 'days' },
   { id: 'venue', label: 'Venue', kind: 'select', options: [['Banquet hall', 1], ['Garden or farmhouse', 2], ['Heritage hotel', 3], ['Palace venue', 4]], value: 2 },
   { id: 'decor', label: 'Decor', kind: 'chips', options: [['Simple', 1], ['Classic', 2], ['Grand', 3]], value: 2 }
  ],
  outputs: [
   { label: 'Venue and food', expr: 'guests * days * [1400, 1900, 3400, 5800][venue - 1]', fmt: 'inr' },
   { label: 'Decor', expr: 'days * [75000, 200000, 500000][decor - 1]', fmt: 'inr' },
   { label: 'Total budget', expr: 'Math.round((o[0] + o[1]) * 1.12 / 1000) * 1000', fmt: 'inr', big: true },
   { label: 'Per guest', expr: 'Math.round(o[2] / guests)', fmt: 'inr' },
   { label: 'How it splits', expr: '"Venue and food " + Math.round(o[0] / o[2] * 100) + "%, decor " + Math.round(o[1] / o[2] * 100) + "%, planning and hospitality about 11%"', fmt: 'text' }
  ],
  note: 'Working budget before GST. Does not include clothes, jewellery or rooms for guests.',
  cta: 'Plan with us'
 }
};
