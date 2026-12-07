module.exports = {
 look: { motif: 'waves', shape: 'pill', divider: 'wave', family: 'studio' },
 sig: {
  type: 'quiz', kick: 'Skin check', title: 'What is your skin telling you?',
  sub: 'Answer three questions about your skin type and main concern. Our dermatologist on Zoo Road confirms the plan in person.',
  points: ['Seen by a qualified dermatologist', 'Honest advice on what works', 'Suits Guwahati humidity'],
  questions: [
   { q: 'By afternoon your skin feels', options: [['Oily and shiny', 0], ['Oily on the T-zone, dry on cheeks', 1], ['Tight or dry', 2], ['Itchy or red in places', 3]] },
   { q: 'Your main concern', options: [['Pimples and acne marks', 0], ['Dark patches or uneven tone', 1], ['Hair fall or dandruff', 2], ['Rashes, itching or fungal infection', 3]] },
   { q: 'How long has it bothered you?', options: [['Since my teens', 0], ['Got worse after sun or a pregnancy', 1], ['Started after illness or stress', 2], ['Comes back every monsoon', 3]] }
  ],
  results: [
   ['Acne care plan', 'Prescription creams, a simple routine and, if suitable, chemical peels for marks. Review every 4 to 6 weeks.'],
   ['Pigmentation care plan', 'Sun protection, medicated creams and, where suitable, peels. Melasma needs patient, steady care.'],
   ['Hair and scalp plan', 'Scalp check and blood tests if needed, then medicines or PRP if the doctor finds it suitable.'],
   ['Skin infection and allergy care', 'Proper diagnosis first, then a full course of treatment and tips to stop it coming back.']
  ],
  note: 'A starting guide only, not a diagnosis. Results vary from person to person.',
  cta: 'Book a dermatologist visit'
 }
};
