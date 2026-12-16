module.exports = {
 look: { motif: 'dots', shape: 'sharp', divider: 'curve', v: 1 },
 sig: {
  type: 'calc', kick: 'Bulk order estimate', title: 'How much will a month of atta, rice or dal cost your kitchen?',
  sub: 'Pick the product and bag size, and set how much you use in a month. You get the bags, the cost and the trucks from our Karnal mill.',
  points: ['Rates fixed for 15 days once you confirm', 'Free delivery in Karnal, Panipat and Kurukshetra above 2 tonnes', 'Private label from 5 tonnes a month'],
  inputs: [
   { id: 'rate', label: 'Product', kind: 'chips', options: [['Chakki atta', 34], ['Parmal rice', 42], ['1121 sella basmati', 96], ['Chana dal', 78]], value: 34 },
   { id: 'bag', label: 'Bag size', kind: 'chips', options: [['25 kg', 25], ['50 kg', 50]], value: 50 },
   { id: 'kg', label: 'Monthly quantity', kind: 'range', min: 500, max: 20000, step: 250, value: 3000, unit: 'kg' }
  ],
  outputs: [
   { label: 'Bags a month', expr: 'Math.ceil(kg / bag)', fmt: 'num', unit: 'bags' },
   { label: 'Estimated monthly cost', expr: 'o[0] * bag * rate * (kg >= 5000 ? 0.97 : 1)', fmt: 'inr', big: true },
   { label: 'Rate per kg in ₹, after volume discount', expr: 'rate * (kg >= 5000 ? 0.97 : 1)', fmt: 'dec' },
   { label: 'Truck trips (9 tonne truck)', expr: 'Math.ceil(kg / 9000)', fmt: 'num', unit: 'trips' }
  ],
  cta: 'Lock this rate',
  note: 'Sample estimate for this demo website. Rates are examples, ex-mill, and change with the grain market. 3% off above 5 tonnes a month.'
 }
};
