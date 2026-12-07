module.exports = {
 look: { motif: 'waves', shape: 'sharp', divider: 'slant' },
 sig: {
  type: 'track', kick: 'Shipment status', title: 'Where is your container right now?',
  sub: 'Enter your Harbourline booking number to see each step, from booking at Vashi to delivery at the buyer warehouse.',
  points: ['Updates from our Nhava Sheva port desk every day', 'Shipping bill, BL and invoice copies shared on mail', 'One coordinator for each shipment'],
  label: 'Booking number', sample: 'EXP-7731', placeholder: 'e.g. EXP-7731',
  stages: [
   ['Booked', '1 x 20 ft container, turmeric and coriander, Nhava Sheva to Jebel Ali. Booked 02 Dec.', 'done'],
   ['Stuffed', 'Stuffed and sealed at Taloja warehouse, 14.2 tonnes, photos shared.', 'done'],
   ['Customs cleared', 'Shipping bill filed, let export order given at Nhava Sheva on 05 Dec.', 'done'],
   ['On vessel', 'Sailed from JNPT on 07 Dec. Vessel on schedule.', 'now'],
   ['Arrival', 'Expected at Jebel Ali on 13 Dec. BL to be released after payment.', 'next'],
   ['Delivered', 'Buyer clearing agent collects container at Jebel Ali.', 'next']
  ],
  cta: 'Talk to your coordinator'
 }
};
