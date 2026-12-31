module.exports = {
 look: { motif: 'arcs', shape: 'round', divider: 'slant', v: 1 },
 sig: {
  type: 'compare', kick: 'Passes and tickets', title: 'Pick your pass for the summit',
  sub: 'Every pass includes the expo hall and a QR pass on WhatsApp. Early bird prices close four weeks before the summit.',
  rows: ['Days', 'Main stage talks', 'Workshop seats', 'Lunch and tea', 'Buyer and seller meet', 'Speakers dinner', 'Price per person'],
  cols: [
   { name: 'Day pass', price: '₹1,499', vals: ['1', 'yes', 'no', 'yes', 'no', 'no', '₹1,499'] },
   { name: 'Two day pass', price: '₹2,499', tag: 'Most chosen', vals: ['2', 'yes', '2 workshops', 'yes', 'yes', 'no', '₹2,499'] },
   { name: 'VIP pass', price: '₹7,999', vals: ['2', 'Front rows', '2 workshops', 'yes', 'yes', 'yes', '₹7,999'] }
  ],
  note: 'Sample prices for this demo website. GST extra.',
  cta: 'Book your pass',
  extra: [
   {
    type: 'guide', id: 'stalls', kick: 'Exhibit or sponsor', title: 'Stalls and sponsorships',
    sub: 'Book a stall in the expo hall or put your brand on a stage. Our team sends the floor plan and confirms your spot.',
    corner: 'Option',
    cols: ['What you get', 'Passes included', 'Sample price'],
    rows: [
     ['Shell stall, 9 sq m', 'Table, two chairs, power, lights and a name board', '2 exhibitor passes', '₹45,000'],
     ['Corner stall, 18 sq m', 'Open on two sides, carpet, storage and a screen', '4 exhibitor passes', '₹95,000'],
     ['Workshop sponsor', 'Your brand on one workshop room and its handouts', '4 two day passes', '₹1,50,000'],
     ['Stage sponsor', 'Brand on the main stage, a five minute talk and a corner stall', '10 two day passes', '₹6,00,000']
    ],
    cta: 'Ask for the floor plan'
   },
   {
    type: 'leadform', id: 'exhibit', kick: 'Book a stall', title: 'Reserve a stall or sponsorship',
    sub: 'Tell us what you want to show. We hold a spot for three days while you decide.',
    fields: [
     { name: 'name', label: 'Your name', auto: 'name', req: true },
     { name: 'company', label: 'Company', auto: 'organization' },
     { name: 'option', label: 'Interested in', options: ['Shell stall', 'Corner stall', 'Workshop sponsor', 'Stage sponsor'] },
     { name: 'phone', label: 'Phone', type: 'tel', mode: 'tel', auto: 'tel', req: true }
    ],
    cta: 'Hold a spot for me', done: 'Thank you. On a real website the expo team gets this on email and WhatsApp and calls you back.'
   }
  ]
 }
};
