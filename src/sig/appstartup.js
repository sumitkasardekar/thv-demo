module.exports = {
 look: { motif: 'bubbles', shape: 'pill', divider: 'curve', v: 1 },
 sig: {
  type: 'quiz', kick: 'Area finder', title: 'Which Bengaluru area suits you?',
  sub: 'Answer three quick questions about your office, budget and lifestyle. The app does this with live listings.',
  questions: [
   { q: 'Where is your office or college?', options: [['Whitefield or Marathahalli', 0], ['Koramangala or HSR Layout', 1], ['Electronic City', 2], ['MG Road or Indiranagar', 1]] },
   { q: 'What is your monthly budget for your share of rent?', options: [['Under ₹10,000', 2], ['₹10,000 to ₹18,000', 0], ['Above ₹18,000', 1]] },
   { q: 'What matters most to you?', options: [['Short commute', 0], ['Cafes and weekend plans', 1], ['Quiet and saving money', 2], ['Metro nearby', 1]] }
  ],
  results: [
   ['Brookefield and Kundalahalli', 'Shared flats close to the tech parks, with rents around ₹12,000 to ₹16,000 per person and short walks to offices.'],
   ['HSR Layout and Koramangala', 'Lively areas full of cafes and gyms. Shared flats run about ₹15,000 to ₹22,000 per person.'],
   ['Electronic City Phase 1 and Bommanahalli', 'Quieter streets and lower rents, around ₹8,000 to ₹12,000 per person, with PGs that include meals.']
  ],
  points: ['Every listing checked by our team', 'Chat without sharing your number', 'Rents shown are typical, not fixed'],
  note: 'Sample tool for this demo website. Rents are rough examples.',
  cta: 'Download the app'
 }
};
