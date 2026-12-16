module.exports = {
 look: { motif: 'bubbles', shape: 'pill', divider: 'curve' },
 sig: {
  type: 'track', kick: 'Track your order', title: 'Where is my parcel?',
  sub: 'Enter the order number from your WhatsApp message to see where your parcel is.',
  points: ['Gift wrapped orders are checked twice', 'WhatsApp update when it is out for delivery'],
  label: 'Order number', sample: 'NK-310572', placeholder: 'e.g. NK-310572',
  stages: [
   ['Order confirmed', 'Confirmed on WhatsApp. 3 items with gift wrapping.', 'done'],
   ['Packed', 'Checked, wrapped and packed at Bhosari, Pune.', 'done'],
   ['Shipped', 'Handed to the courier at 4:45 pm.', 'done'],
   ['Out for delivery', 'With the delivery partner in Nagpur.', 'now'],
   ['Delivered', 'Expected today by 8:00 pm.', 'next']
  ],
  note: 'Sample order tracking for this demo shop. The order number and dates are examples.',
  cta: 'Ask about my order'
 }
};
