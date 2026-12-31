module.exports = {
 look: { motif: 'plus', shape: 'round', divider: 'zigzag' },
 sig: {
  type: 'compare', kick: 'Course plans', title: 'Pick the plan that suits how you learn',
  sub: 'All plans include practice files and a completion certificate after the final test.',
  rows: ['Courses included', 'Video lessons', 'Practice files', 'Live doubt sessions', 'Access period', 'Hindi version', 'Price'],
  cols: [
   { name: 'Single course', price: '₹1,499', vals: ['Any 1 course', '24 to 40', 'yes', 'no', '2 years', 'yes', '₹1,499 one time'] },
   { name: 'Office pack', price: '₹3,999', tag: 'Most chosen', vals: ['Excel, Tally and GST', '110+', 'yes', 'Every Saturday', '2 years', 'yes', '₹3,999 one time'] },
   { name: 'All access', price: '₹5,999', vals: ['All 9 courses', '420+', 'yes', 'Every Saturday', '3 years', 'yes', '₹5,999 one time'] }
  ],
  note: 'Sample plans and prices for this demo website.',
  cta: 'Watch a free lesson'
 }
};
