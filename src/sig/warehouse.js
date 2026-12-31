module.exports = {
 look: { motif: 'grid', shape: 'round', divider: 'none', v: 1 },
 sig: {
  type: 'calc', kick: 'Storage estimate', title: 'How much space and what will it cost?',
  sub: 'Enter pallets, storage type and monthly orders. See a rough monthly bill for storage and handling.',
  points: ['Rent by the pallet or square foot', 'Stock reports online every day', 'Handling charges listed upfront'],
  inputs: [
   { id: 'pallets', label: 'Pallets to store', kind: 'range', min: 10, max: 2000, step: 10, value: 200 },
   { id: 'temp', label: 'Storage type', kind: 'chips', options: [['Dry', 550], ['Chilled', 1600], ['Frozen', 2100]], value: 550 },
   { id: 'orders', label: 'Orders a month', kind: 'range', min: 0, max: 20000, step: 500, value: 3000 }
  ],
  outputs: [
   { label: 'Approx. floor space', expr: 'Math.round(pallets * 14)', fmt: 'num', unit: 'sq ft' },
   { label: 'Storage', expr: 'pallets * temp', fmt: 'inr' },
   { label: 'Pick and pack', expr: 'orders * 18', fmt: 'inr' },
   { label: 'Approx. monthly bill before GST', expr: 'o[1] + o[2]', fmt: 'inr', big: true }
  ],
  note: 'Sample tool for this demo website. Rates are examples. Unloading, packing material and transport are extra.',
  cta: 'Get a storage quote'
 }
};
