module.exports = {
 look: { motif: 'stripes', shape: 'soft', divider: 'none', family: 'estate' },
 sig: {
  type: 'compare', kick: 'Membership plans', title: 'Pick the membership that fits your unit',
  sub: 'Every plan includes the directory listing, circulars on WhatsApp and member prices at events.',
  rows: ['Who it is for', 'Directory listing', 'Circulars on WhatsApp', 'Member seats at events', 'Buyer meets', 'Certificates of origin', 'Yearly fee'],
  cols: [
   { name: 'Small unit', price: '₹6,000 a year', vals: ['Up to 25 staff', 'yes', 'yes', '2 a year free', 'yes', 'yes', '₹6,000'] },
   { name: 'Medium unit', price: '₹15,000 a year', tag: 'Most chosen', vals: ['25 to 150 staff', 'Featured', 'yes', '6 a year free', 'yes', 'yes', '₹15,000'] },
   { name: 'Associate', price: '₹4,000 a year', vals: ['Service firms and consultants', 'yes', 'yes', '1 a year free', 'no', 'no', '₹4,000'] }
  ],
  note: 'Sample fees for this demo website. GST extra.',
  cta: 'Become a member',
  extra: [
   {
    type: 'guide', id: 'directory', kick: 'Member directory', title: 'Find a member unit by industry',
    sub: 'A few member units from the directory. On the real website you can search by product, area and size.',
    corner: 'Industry',
    cols: ['Member unit', 'Main products', 'Area'],
    rows: [
     ['Pumps & Motors', 'Kovai Pumps & Motors', 'Openwell and submersible pumps', 'Ganapathy'],
     ['Foundry & Castings', 'Noyyal Castings', 'Grey iron and SG iron castings', 'Kurichi'],
     ['Textiles & Spinning', 'Siruvani Spinning Mills', 'Cotton yarn, 30s to 60s count', 'Singanallur'],
     ['Engineering & Machining', 'Perur Precision Works', 'CNC turned parts and gears', 'Perur'],
     ['Food Processing', 'Marudhamalai Foods', 'Spice powders and coconut oil', 'Thudiyalur']
    ],
    cta: 'Search the directory',
    note: 'Sample names for this demo website. They are not real companies.'
   },
   {
    type: 'areas', id: 'circulars', kick: 'Circulars and panels', title: 'This month at the chamber',
    sub: 'Latest circulars for members and the industry panels you can join.',
    groups: [
     ['Latest circulars', ['Power tariff changes from April', 'New e-invoice limits for small units', 'Labour welfare fund dates', 'Pollution board renewal reminders']],
     ['Industry panels', ['Pumps and motors', 'Foundry', 'Textiles', 'Engineering', 'Food processing']]
    ],
    map: 'Map to the chamber hall appears here on the real website'
   }
  ]
 }
};
