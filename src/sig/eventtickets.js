module.exports = {
 look: { motif: 'tri', shape: 'pill', divider: 'zigzag', family: 'menu' },
 sig: {
  type: 'menu', kick: 'Book seats', title: 'Workshops and events this month',
  sub: 'Add the events you want, then book them together. Your QR passes arrive on WhatsApp after payment.',
  tabs: ['Workshops', 'Masterclasses', 'City events'],
  items: [
   ['Wheel pottery for beginners', 'Saturday, 3 hours, Bandra West, 12 seats', '₹2,200', 0, 'Few left'],
   ['Block printing on cotton', 'Sunday, 3 hours, Lower Parel, 16 seats', '₹1,800', 0],
   ['Watercolour basics', 'Saturday, 2 hours, Powai, 20 seats', '₹1,500', 0],
   ['Sourdough baking masterclass', 'Sunday, 4 hours, Bandra, take home a loaf', '₹2,800', 1, 'Popular'],
   ['Product photography on a phone', 'Thursday evening, 2 hours, Andheri', '₹1,200', 1],
   ['Pricing for small businesses', 'Wednesday evening, with a business owner and a CA', '₹999', 1],
   ['Stand-up comedy night', 'Friday, 90 minutes, Andheri, ages 18 and above', '₹499', 2],
   ['Fort heritage walk', 'Sunday 7 am, 2 hours, starts at the old clock tower', '₹600', 2],
   ['Acoustic evening', 'Saturday, three singer songwriters, Bandra', '₹700', 2],
   ['Kids science show', 'Sunday 11 am, for ages 6 to 12 with a parent, Thane', '₹450', 2]
  ],
  note: 'Sample events and ticket prices for this demo website.',
  cta: 'Book selected seats',
  extra: [
   {
    type: 'guide', id: 'tickets', kick: 'Ticket types', title: 'Seats and passes explained',
    sub: 'Most events have one or two ticket types. The event page shows what is included.',
    corner: 'Ticket',
    cols: ['What you get', 'Entry', 'Cancel up to'],
    rows: [
     ['Workshop seat', 'Your place, materials and tea', 'QR pass on WhatsApp', '48 hours before'],
     ['Front row seat', 'A seat in the first two rows at shows and talks', 'QR pass on WhatsApp', '48 hours before'],
     ['General seat', 'Any free seat in the hall', 'QR pass on WhatsApp', '24 hours before'],
     ['Gift ticket', 'A ticket sent to someone else with your message', 'QR pass to their phone', '48 hours before']
    ],
    cta: 'See all events'
   },
   {
    type: 'leadform', id: 'organiser', kick: 'For organisers', title: 'List your workshop or event',
    sub: 'Sell seats online with QR entry. Our team helps you set up the event page.',
    fields: [
     { name: 'name', label: 'Your name', auto: 'name', req: true },
     { name: 'event', label: 'Workshop or event name' },
     { name: 'kind', label: 'Type', options: ['Workshop', 'Masterclass', 'Show or concert', 'Walk or tour', 'Kids event'] },
     { name: 'phone', label: 'Phone', type: 'tel', mode: 'tel', auto: 'tel', req: true }
    ],
    cta: 'Send my event details', done: 'Thank you. On a real website the team gets this on email and WhatsApp and calls you back.'
   }
  ]
 }
};
