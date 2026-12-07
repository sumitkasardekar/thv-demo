module.exports = {
 look: { motif: 'dots', shape: 'round', divider: 'wave' },
 sig: {
  type: 'compare', kick: 'Tiffin plans', title: 'Ghar jaisa khana, on a plan that suits you',
  sub: 'Fresh meals cooked every morning and delivered across Kakadeo, Swaroop Nagar and Kalyanpur.',
  rows: ['Meals a day', 'What is in the box', 'Weekly (6 days)', 'Monthly (26 days)', 'Sunday special', 'Jain or low-oil option', 'Free delivery'],
  cols: [
   { name: 'Lunch only', price: '₹2,340 a month', vals: ['1', 'Dal, sabzi, 4 rotis, rice, salad', '₹570', '₹2,340', 'no', 'yes', 'yes'] },
   { name: 'Two meals', price: '₹4,420 a month', tag: 'Most chosen', vals: ['2, lunch and dinner', 'Thali at lunch, lighter dinner box', '₹1,080', '₹4,420', 'yes', 'yes', 'yes'] },
   { name: 'Full day', price: '₹5,980 a month', vals: ['3, with breakfast', 'Poha or paratha, plus two thalis', '₹1,470', '₹5,980', 'yes', 'yes', 'yes'] }
  ],
  note: 'Sample prices for this demo website. Pause any day with a message before 9 am.',
  cta: 'Start a trial week'
 }
};
