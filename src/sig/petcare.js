module.exports = {
 look: { motif: 'bubbles', shape: 'round', divider: 'zigzag', family: 'studio' },
 sig: {
  type: 'schedule', kick: 'Vaccination timeline', title: 'Which vaccine is due for your pet?',
  sub: 'The usual schedule we follow at our Kothrud clinic. Our vet adjusts it to your pet’s age, health and history.',
  cols: ['Age', 'Vaccine', 'Notes'],
  tabs: [
   { name: 'Puppy', rows: [['6 to 8 weeks', 'DHPPi first dose', 'Deworming at the same visit'], ['9 to 11 weeks', 'DHPPi with Lepto, second dose', 'Avoid public parks till the course ends'], ['12 to 14 weeks', 'Anti-rabies first dose and DHPPi with Lepto', 'Ask about kennel cough if boarding'], ['15 to 16 weeks', 'DHPPi with Lepto, final puppy dose', 'Safe to start walks after the vet says so']] },
   { name: 'Kitten', rows: [['8 to 9 weeks', 'Tricat first dose', 'Deworming at the same visit'], ['12 weeks', 'Tricat second dose', 'Keep indoors till the course ends'], ['12 to 14 weeks', 'Anti-rabies first dose', 'Booster after one year'], ['16 weeks', 'Tricat third dose if advised', 'Good time to discuss neutering']] },
   { name: 'Adult dog', rows: [['Every year', 'DHPPi with Lepto booster', 'We send a WhatsApp reminder'], ['Every year', 'Anti-rabies booster', 'Needed for travel and boarding'], ['Every 3 months', 'Deworming', 'More often for dogs that eat outside'], ['Monsoon, June to September', 'Tick and flea control', 'Pair with our tick and flea bath']] }
  ],
  note: 'Typical schedule for Pune. Your vet confirms the exact dates for your pet.',
  cta: 'Book a vaccination visit'
 }
};
