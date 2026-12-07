module.exports = {
 look: { motif: 'hex', shape: 'soft', divider: 'curve', family: 'editorial' },
 sig: {
  type: 'compare', kick: 'Plans and prices', title: 'Find the right seat at Benz Circle',
  sub: 'Monthly plans with no long lock-in. Every plan includes fast Wi-Fi, power backup, housekeeping and the front desk.',
  rows: ['Monthly price', 'Your own fixed seat', 'Storage locker', 'Access hours', 'Meeting room credits', 'Business address', 'Best for'],
  cols: [
   { name: 'Hot desk', price: '₹4,500 a month', vals: ['₹4,500', 'no', 'no', '9 am to 8 pm, Mon to Sat', '2 hours a month', 'no', 'Freelancers and students'] },
   { name: 'Dedicated desk', price: '₹6,500 a month', tag: 'Most chosen', vals: ['₹6,500', 'yes', 'yes', '24 x 7', '5 hours a month', 'yes', 'Remote workers and consultants'] },
   { name: 'Private cabin', price: '₹22,000 a month', vals: ['₹22,000 for 4 seats', 'yes', 'yes', '24 x 7', '10 hours a month', 'yes', 'Small teams of 3 to 8'] },
   { name: 'Meeting room', price: '₹600 an hour', vals: ['₹600 an hour, ₹4,000 a day', 'no', 'no', 'By booking', 'Not needed', 'no', 'Client meetings and interviews'] }
  ],
  note: 'Prices exclude GST. Visit the centre for a free trial day.',
  cta: 'Book a free trial day'
 }
};
