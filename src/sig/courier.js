module.exports = {
 look: { motif: 'chevron', shape: 'soft', divider: 'zigzag' },
 sig: {
  type: 'track', kick: 'Track your parcel', title: 'Where is your parcel?',
  sub: 'Enter the consignment number printed on your QuickRoute receipt to see the latest scan.',
  points: ['Scans at every hub, from Panki to the delivery city', 'SMS when it is out for delivery', 'Proof of delivery with name and photo'],
  label: 'Consignment number', sample: 'CR3392041IN', placeholder: 'e.g. CR3392041IN',
  stages: [
   ['Booked', 'Booked at Swaroop Nagar counter, Kanpur. 1 box, 4.2 kg, express.', 'done'],
   ['Picked up', 'Received at Panki hub, Kanpur, 7:40 pm.', 'done'],
   ['In transit', 'Arrived at Bengaluru hub, Hoskote, 6:15 am.', 'done'],
   ['Out for delivery', 'With delivery agent, Indiranagar route.', 'now'],
   ['Delivered', 'Expected today by 6:00 pm.', 'next']
  ],
  cta: 'Book a pickup'
 }
};
