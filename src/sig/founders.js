module.exports = {
 look: { motif: 'spark', shape: 'pill', divider: 'wave', family: 'studio', v: 1 },
 sig: {
  type: 'menu', kick: 'Book a seat', title: 'Upcoming meetups, pitch nights and mentor hours',
  sub: 'Pick the events you want to attend and send them as one booking. We confirm your seats on WhatsApp with a QR pass.',
  tabs: ['Meetups', 'Pitch nights', 'Mentor hours'],
  items: [
   ['Founder Meetup: first ten customers', 'Talks by three founders, then open networking, Koramangala', 'Free', 0, 'Filling fast'],
   ['Founder Meetup: pricing your product', 'Founders share how they set and changed their prices', 'Free', 0],
   ['Women founders breakfast', 'A small morning meetup for women founders and co-founders', 'Free', 0],
   ['Demo table at the meetup', 'Show your product at a table for the evening', '₹999', 0],
   ['Pitch Night, Q1: audience seat', 'Watch six startups pitch to angels and operators', '₹299', 1, 'Popular'],
   ['Pitch Night, Q1: apply to pitch', 'Five slide deck review and a five minute pitch slot', '₹1,500', 1],
   ['Pitch practice evening', 'Practise your pitch in front of other founders', '₹199', 1],
   ['Mentor hour: product and growth', '30 minutes with a product mentor, online or in person', 'Free', 2],
   ['Mentor hour: fundraising', '30 minutes on your deck, round size and investor list', 'Free', 2],
   ['Mentor hour: hiring and team', '30 minutes on your first hires, roles and pay', 'Free', 2]
  ],
  note: 'Sample events and ticket prices for this demo website.',
  cta: 'Book selected seats',
  extra: [
   {
    type: 'guide', id: 'directory', kick: 'Founder directory', title: 'Find founders by sector and stage',
    sub: 'A few founders from the directory. On the real website members can search by sector, stage and what they need.',
    corner: 'Sector',
    cols: ['Founder', 'Startup', 'Stage', 'Looking for'],
    rows: [
     ['SaaS & B2B', 'Kavya Rao', 'Invoicewala Labs', 'Paying customers', 'Sales lead'],
     ['Consumer & D2C', 'Arjun Shetty', 'Mallige Snacks Co', 'Growing', 'Retail partners'],
     ['Fintech', 'Nisha Menon', 'Ledgerpine', 'First product', 'Tech co-founder'],
     ['Health & Wellness', 'Dr Farhan Ali', 'Wellroot Care', 'Pilot with clinics', 'Clinic partners'],
     ['Climate & Mobility', 'Rahul Gowda', 'Voltpath Mobility', 'Prototype', 'Manufacturing advice'],
     ['Edtech & Skills', 'Sneha Iyer', 'Kalikey Learning', 'Paying customers', 'College tie-ups']
    ],
    cta: 'Join the directory',
    note: 'Sample names for this demo website. They are not real people or startups.'
   },
   {
    type: 'leadform', id: 'pitch', kick: 'Pitch night', title: 'Apply to pitch at the next pitch night',
    sub: 'Six startups are picked for each night. We review your deck and help you prepare.',
    fields: [
     { name: 'name', label: 'Founder name', auto: 'name', req: true },
     { name: 'startup', label: 'Startup name', auto: 'organization' },
     { name: 'stage', label: 'Stage', options: ['Idea', 'Prototype', 'First customers', 'Growing every month'] },
     { name: 'phone', label: 'Phone', type: 'tel', mode: 'tel', auto: 'tel', req: true }
    ],
    cta: 'Send my application', done: 'Thank you. On a real website the team gets this on email and WhatsApp and replies within a week.'
   }
  ]
 }
};
