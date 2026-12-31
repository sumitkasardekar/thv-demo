module.exports = {
 look: { motif: 'leaf', shape: 'sharp', divider: 'wave' },
 sig: {
  type: 'quiz', kick: 'Which programme fits?', title: 'Find the right programme for your startup',
  sub: 'Answer three quick questions about your startup. We suggest the programme that fits your stage.',
  points: ['No fee for selected startups', 'Mentors from founders and industry', 'Demo day with investors and buyers'],
  questions: [
   { q: 'What have you built so far?', options: [['An idea and some research', 0], ['A prototype or first version', 1], ['A product with paying customers', 2]] },
   { q: 'How big is your team?', options: [['Just me', 0], ['Two or three founders', 1], ['Founders and a small team', 2]] },
   { q: 'What do you need most now?', options: [['Help to test the idea', 0], ['First customers and mentors', 1], ['Bigger buyers and investors', 2]] }
  ],
  results: [
   ['Pre-incubation, 8 weeks', 'Weekend sessions to test your idea with real customers before you build. Good for solo founders and students.'],
   ['Six month cohort', 'Desk space, weekly mentors, help with first customers and a demo day. Our main programme, 12 startups per batch.'],
   ['Growth track', 'Corporate pilots, investor meetings and hiring help for startups that already have paying customers.']
  ],
  note: 'Sample tool for this demo website. The real selection is by application and interview.',
  cta: 'Apply for the next cohort',
  extra: [
   {
    type: 'guide', id: 'portfolio', kick: 'Portfolio', title: 'Startups from our cohorts',
    sub: 'A few startups from recent cohorts, by sector.',
    corner: 'Sector',
    cols: ['Startup', 'What they make', 'Cohort'],
    rows: [
     ['Marine & Fisheries', 'Netcatch Marine', 'Temperature tracking from boat to market', 'Cohort 6'],
     ['Health', 'Clinikochi', 'Billing and records software for small clinics', 'Cohort 7'],
     ['Agritech', 'Spiceroot Agro', 'Soil test kits and a buyer app for spice farms', 'Cohort 8'],
     ['Tourism', 'Stayhaven Homestays', 'Booking and channel software for homestays', 'Cohort 8'],
     ['Hardware', 'Kayal Sensors', 'Water level sensors for canals and farms', 'Cohort 9']
    ],
    note: 'Sample startups for this demo website. They are not real companies.'
   },
   {
    type: 'leadform', id: 'apply', kick: 'Apply', title: 'Apply for cohort 10',
    sub: 'Applications close on 15 March. Shortlisted teams are called for selection day.',
    fields: [
     { name: 'name', label: 'Founder name', auto: 'name', req: true },
     { name: 'startup', label: 'Startup name', auto: 'organization' },
     { name: 'sector', label: 'Sector', options: ['Marine & Fisheries', 'Health', 'Agritech', 'Tourism', 'SaaS', 'Hardware', 'Other'] },
     { name: 'phone', label: 'Phone', type: 'tel', mode: 'tel', auto: 'tel', req: true }
    ],
    cta: 'Start my application', done: 'Thank you. On a real website the programme team gets this on email and WhatsApp and sends you the full form.'
   }
  ]
 }
};
