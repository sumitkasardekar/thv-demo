module.exports = {
 look: { motif: 'spark', shape: 'pill', divider: 'curve' },
 sig: {
  type: 'calc', kick: 'Gifting budget', title: 'Plan your gifting budget',
  sub: 'Pick how many people, the box type and how we deliver. See a rough total with logo printing and packing.',
  points: ['Sample box before bulk production', 'Delivery report for every box', 'Minimum 50 boxes for custom kits'],
  inputs: [
   { id: 'qty', label: 'Number of gifts', kind: 'range', min: 50, max: 2000, step: 50, value: 300 },
   { id: 'box', label: 'Box type', kind: 'select', options: [['Classic welcome kit', 899], ['Festive sweets box', 699], ['Premium welcome kit', 2499], ['Executive client gift', 2999]], value: 899 },
   { id: 'ship', label: 'Delivery', kind: 'chips', options: [['To one office', 0], ['To each home', 1]], value: 0 }
  ],
  outputs: [
   { label: 'Gifts', expr: 'qty * box', fmt: 'inr' },
   { label: 'Logo printing and packing', expr: 'qty * 60', fmt: 'inr' },
   { label: 'Delivery', expr: 'ship ? qty * 140 : 2500', fmt: 'inr' },
   { label: 'Approx. total before GST', expr: 'o[0] + o[1] + o[2]', fmt: 'inr', big: true },
   { label: 'Cost per person', expr: 'Math.round(o[3] / qty)', fmt: 'inr' }
  ],
  note: 'Sample tool for this demo website. Prices are examples and change with items, quantity and delivery cities.',
  cta: 'Get a gifting quote'
 }
};
