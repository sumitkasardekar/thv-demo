module.exports = {
 look: { motif: 'dots', shape: 'soft', divider: 'curve' },
 sig: {
  type: 'schedule', kick: 'Chapter meetings', title: 'Find a chapter near you and book a visitor seat',
  sub: 'Every chapter meets once a week over breakfast. Pick a day to see the chapters, venues and visitor seats left this week.',
  cols: ['Chapter and time', 'Venue', 'Visitor seats'],
  tabs: [
   { name: 'Tuesday', rows: [['Kothrud, 7:00 am', 'Hotel Shubhangan, Karve Road', '6 seats left'], ['Camp, 7:15 am', 'Regal Court, East Street', '4 seats left']] },
   { name: 'Wednesday', rows: [['Baner, 7:00 am', 'The Orchard Room, Baner Road', '8 seats left'], ['Wakad, 7:00 am', 'Hotel Hinjawadi Residency', '5 seats left']] },
   { name: 'Thursday', rows: [['Hadapsar, 7:00 am', 'Hotel Magarpatta Greens', '12 seats, visitor day'], ['Kharadi, 7:15 am', 'Riverside Banquets, Kharadi', '3 seats left']] },
   { name: 'Friday', rows: [['Aundh, 7:00 am', 'Hotel Parihar Court, ITI Road', '7 seats left'], ['Sinhagad Road, 7:00 am', 'Green Leaf Hall, Anand Nagar', '6 seats left']] }
  ],
  note: 'Sample timetable for this demo website. Venues, times and seats are examples.',
  extra: [
   {
    type: 'leadform', id: 'visit', kick: 'Visitor seat', title: 'Book a visitor seat at a chapter',
    sub: 'Your first breakfast is free. The chapter team calls you a day before to confirm.',
    points: ['One business per category in each chapter', 'Visit up to two times before you join', 'Bring 20 visiting cards'],
    fields: [
     { name: 'name', label: 'Your name', auto: 'name', req: true },
     { name: 'business', label: 'Business and category', auto: 'organization' },
     { name: 'chapter', label: 'Chapter', options: ['Kothrud, Tuesday', 'Camp, Tuesday', 'Baner, Wednesday', 'Wakad, Wednesday', 'Hadapsar, Thursday', 'Kharadi, Thursday', 'Aundh, Friday', 'Sinhagad Road, Friday'] },
     { name: 'phone', label: 'Phone', type: 'tel', mode: 'tel', auto: 'tel', req: true }
    ],
    cta: 'Book my visitor seat', done: 'Thank you. On a real website the chapter team gets this on email and WhatsApp and confirms your seat.'
   },
   {
    type: 'guide', id: 'directory', kick: 'Member directory', title: 'Find a member by business category',
    sub: 'A few members from each category. The full directory on the real website has search by area and chapter.',
    corner: 'Category',
    cols: ['Member', 'Business', 'Chapter'],
    rows: [
     ['Chartered accountant', 'Rohan Kale', 'Kale & Associates', 'Aundh'],
     ['Interior designer', 'Meera Kulkarni', 'Shree Interiors', 'Kothrud'],
     ['Printing and signage', 'Sachin Deshmukh', 'Deshmukh Printers', 'Hadapsar'],
     ['Physiotherapist', 'Dr Anjali Joshi', 'Joshi Physio Clinic', 'Baner'],
     ['Packaging', 'Nikhil Pawar', 'Pawana Packaging', 'Wakad'],
     ['IT and CCTV', 'Amol Shinde', 'Sinhgad IT Solutions', 'Sinhagad Road']
    ],
    cta: 'Ask for a referral',
    note: 'Sample names for this demo website. They are not real people or businesses.'
   }
  ]
 }
};
