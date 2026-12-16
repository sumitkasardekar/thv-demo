module.exports = {
 look: { motif: 'dots', shape: 'soft', divider: 'wave' },
 sig: {
  type: 'track', kick: 'Track your order', title: 'Where is my spice box?',
  sub: 'Enter the order number from your WhatsApp confirmation to see where your parcel is.',
  points: ['WhatsApp update at every step', 'Orders before 2 pm leave the same day'],
  label: 'Order number', sample: 'MH-204816', placeholder: 'e.g. MH-204816',
  stages: [
   ['Order confirmed', 'Confirmed on WhatsApp. 4 items, cash on delivery.', 'done'],
   ['Ground and packed', 'Garam masala ground this morning, packed and sealed in Kaloor, Kochi.', 'done'],
   ['Shipped', 'Handed to the courier at 5:20 pm.', 'done'],
   ['In transit', 'Arrived at the Bengaluru hub, 7:10 am.', 'now'],
   ['Delivered', 'Expected tomorrow by 7:00 pm.', 'next']
  ],
  note: 'Sample order tracking for this demo shop. The order number and dates are examples.',
  cta: 'Ask about my order'
 }
};
