module.exports = {
 look: { motif: 'dots', shape: 'sharp', divider: 'slant' },
 sig: {
  type: 'track', kick: 'Track your shipment', title: 'Where is my container?',
  sub: 'Enter your job number or container number to see the latest status.',
  points: ['Updates on WhatsApp at every step', 'One team from booking to delivery', 'Port charges listed in the quote'],
  label: 'Job or container number', sample: 'HL-26418', placeholder: 'For example HL-26418',
  stages: [
   ['Booked', '20 ft container booked, Shanghai to Navi Mumbai', 'done'],
   ['Sailed', 'Vessel left Shanghai, arrival in 16 days', 'done'],
   ['Arrived', 'Container landed at Navi Mumbai port', 'done'],
   ['Customs', 'Bill of entry filed, assessment in progress', 'now'],
   ['Out for delivery', 'Trailer to your Taloja factory', 'next'],
   ['Delivered', 'Proof of delivery shared on WhatsApp', 'next']
  ],
  note: 'Sample tracker for this demo website. Numbers and status are examples.',
  cta: 'Get a freight quote'
 }
};
