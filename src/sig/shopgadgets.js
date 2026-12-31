module.exports = {
 look: { motif: 'grid', shape: 'sharp', divider: 'slant' },
 sig: {
  type: 'compare', kick: 'Power bank guide', title: 'Which power bank do you need?',
  sub: 'Compare our three most ordered power banks side by side.',
  rows: ['Capacity', 'Phone charges', 'Fast charging', 'Charges a laptop', 'Weight', 'Price'],
  cols: [
   { name: 'Slim 10,000', vals: ['10,000 mAh', '2 to 3', '18W', 'no', '210 g', '₹999'] },
   { name: 'Everyday 20,000', tag: 'Most chosen', vals: ['20,000 mAh', '3 to 4', '22.5W', 'no', '380 g', '₹1,599'] },
   { name: 'Laptop 27,000', vals: ['27,000 mAh', '5 to 6', '65W', 'yes', '560 g', '₹3,999'] }
  ],
  note: 'Sample comparison for this demo shop. Charges depend on your phone battery.',
  cta: 'Ask which one fits my phone'
 }
};
