module.exports = {
 look: { motif: 'stripes', shape: 'soft', divider: 'zigzag', v: 1 },
 sig: {
  type: 'calc', kick: 'Order estimate', title: 'What will our uniform order cost?',
  sub: 'Pick the uniform type, sets per person and number of people. See a rough order value and delivery time.',
  points: ['Sample set before bulk production', 'Size camp at your site', 'Packed name-wise or size-wise'],
  inputs: [
   { id: 'kind', label: 'Uniform type', kind: 'select', options: [['School set (shirt and trouser or skirt)', 560], ['Corporate shirt', 450], ['Hospital scrub set', 520], ['Boiler suit', 780]], value: 560 },
   { id: 'people', label: 'Number of people', kind: 'range', min: 100, max: 5000, step: 100, value: 800 },
   { id: 'sets', label: 'Sets per person', kind: 'chips', options: [['1', 1], ['2', 2], ['3', 3]], value: 2 }
  ],
  outputs: [
   { label: 'Total sets', expr: 'people * sets', fmt: 'num' },
   { label: 'Logo embroidery', expr: 'o[0] * 25', fmt: 'inr' },
   { label: 'Approx. order value before GST', expr: 'o[0] * kind + o[1]', fmt: 'inr', big: true },
   { label: 'Production time', expr: 'Math.max(21, Math.ceil(o[0] / 250) + 14)', fmt: 'num', unit: 'days' }
  ],
  note: 'Sample tool for this demo website. Prices are examples and change with fabric, sizes and quantity.',
  cta: 'Request a quotation'
 }
};
