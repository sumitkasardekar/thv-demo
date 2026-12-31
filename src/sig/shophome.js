module.exports = {
 look: { motif: 'waves', shape: 'soft', divider: 'curve' },
 sig: {
  type: 'track', kick: 'Track your order', title: 'Where is my parcel?',
  sub: 'Enter the order number from your WhatsApp message to see where your parcel is.',
  points: ['Vessels wrapped in paper and corrugated boxes', 'WhatsApp update when it is out for delivery'],
  label: 'Order number', sample: 'MK-561208', placeholder: 'e.g. MK-561208',
  stages: [
   ['Order confirmed', 'Confirmed on WhatsApp. 4 items with name engraving.', 'done'],
   ['Engraved and packed', 'Names engraved and packed at Thillai Nagar, Tiruchirappalli.', 'done'],
   ['Shipped', 'Handed to the courier at 5:30 pm.', 'done'],
   ['In transit', 'Reached the courier hub in Bengaluru.', 'now'],
   ['Delivered', 'Expected in 2 days.', 'next']
  ],
  note: 'Sample order tracking for this demo shop. The order number and dates are examples.',
  cta: 'Ask about my order'
 }
};
