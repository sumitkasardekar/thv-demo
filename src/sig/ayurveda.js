module.exports = {
 look: { motif: 'leaf', shape: 'soft', divider: 'wave', family: 'studio', v: 1 },
 sig: {
  type: 'quiz', kick: 'Dosha check', title: 'Which dosha is strongest in you?',
  sub: 'Four simple questions based on classical Ayurveda. Our BAMS doctor at Vazhuthacaud does the full prakriti assessment at your consultation.',
  points: ['Takes under a minute', 'Suggests therapies to discuss with the doctor', 'Full assessment at consultation'],
  questions: [
   { q: 'Your body frame', options: [['Thin, light, hard to gain weight', 0], ['Medium build, muscular', 1], ['Broad, solid, gains weight easily', 2]] },
   { q: 'Your sleep', options: [['Light, I wake up easily', 0], ['Short but sound', 1], ['Deep and long, hard to wake up', 2]] },
   { q: 'Your digestion and appetite', options: [['Irregular, gas or bloating', 0], ['Strong, I get irritable if I skip meals', 1], ['Slow, I feel heavy after meals', 2]] },
   { q: 'Under stress you tend to', options: [['Worry and feel anxious', 0], ['Get angry or impatient', 1], ['Withdraw and feel low', 2]] }
  ],
  results: [
   ['Vata leaning', 'Warm, regular routines help. Therapies to discuss: Abhyanga with warm oil, Shirodhara for stress and sleep, and Kizhi for joint and back stiffness.'],
   ['Pitta leaning', 'Cooling food and a calm routine help. Therapies to discuss: Shirodhara with cooling oils, Takradhara and diet advice for skin and acidity.'],
   ['Kapha leaning', 'Activity and light, warm food help. Therapies to discuss: Udvartanam powder massage, Podi Kizhi and a weight management plan.']
  ],
  note: 'For general interest only, not a diagnosis. Treatment is planned only after a consultation with our doctor.',
  cta: 'Book a doctor consultation'
 }
};
