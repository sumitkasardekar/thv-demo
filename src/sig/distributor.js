module.exports = {
 look: { motif: 'chevron', shape: 'soft', divider: 'curve' },
 sig: {
  type: 'track', kick: 'Track your order', title: 'Where is my order?',
  sub: 'Retailers can enter the order number from WhatsApp to see where their delivery is.',
  points: ['Delivery on your beat day', 'GST bill with every delivery', 'Order on WhatsApp any time'],
  label: 'Order number', sample: 'MD-77104', placeholder: 'For example MD-77104',
  stages: [
   ['Order received', '38 items from Shankar Nagar Kirana, on WhatsApp', 'done'],
   ['Bill made', 'GST bill ready, scheme discounts applied', 'done'],
   ['Packed', 'Packed at the Urla warehouse', 'done'],
   ['On the van', 'Van 12, Tuesday Shankar Nagar beat', 'now'],
   ['Delivered', 'Signed delivery slip shared on WhatsApp', 'next']
  ],
  note: 'Sample tracker for this demo website.',
  cta: 'Become a retailer partner'
 }
};
