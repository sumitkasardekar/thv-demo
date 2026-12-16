module.exports = {
 look: { motif: 'dots', shape: 'soft', divider: 'wave' },
 sig: {
  type: 'compare', kick: 'Seat plans', title: 'Pick the seat that fits your day',
  sub: 'Monthly plans at Civil Lines and Katra. Every plan includes AC, Wi-Fi, a charging point, drinking water and power backup.',
  rows: ['Monthly fee', 'Hours', 'Same desk every day', 'Locker', 'Newspapers and magazines', 'Women-only hall', 'Good for'],
  cols: [
   { name: 'Half day shift', price: '₹900 a month', vals: ['₹900 to ₹1,000', '6 am to 2 pm or 2 pm to midnight', 'no', '₹200 a month extra', 'yes', 'yes', 'Students with coaching or a job'] },
   { name: 'Full day', price: '₹1,400 a month', vals: ['₹1,400', '6 am to midnight', 'no', '₹200 a month extra', 'yes', 'yes', 'Full-time aspirants'] },
   { name: 'Reserved seat', price: '₹1,800 a month', tag: 'Most chosen', vals: ['₹1,800', '6 am to midnight', 'yes', 'yes', 'yes', 'yes', 'Long study hours, books kept at the desk'] }
  ],
  note: 'Sample prices for this demo website. A refundable locker deposit of ₹500 applies.',
  cta: 'Book a free trial day'
 }
};
