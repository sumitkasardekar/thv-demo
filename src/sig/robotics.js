module.exports = {
 look: { motif: 'hex', shape: 'pill', divider: 'zigzag', v: 1 },
 sig: {
  type: 'quiz', kick: 'Course finder', title: 'Which course suits your child?',
  sub: 'Answer three quick questions. We suggest a starting course, then your child can try it free.',
  points: ['8 children per batch', 'All kits and computers in the lab', 'Free 60 minute trial class'],
  questions: [
   { q: 'How old is your child?', options: [['6 to 8 years', 0], ['9 to 11 years', 1], ['12 to 16 years', 2]] },
   { q: 'What do they enjoy most?', options: [['Building with blocks', 0], ['Games and puzzles', 1], ['Taking things apart', 2]] },
   { q: 'Have they coded before?', options: [['Never', 0], ['A little, with blocks', 1], ['Yes, some typing code', 2]] }
  ],
  results: [
   ['Junior Robotics', 'Build moving robots with kits and simple block coding. A playful start for young builders.'],
   ['Coding Classes', 'Games, animations and first Python programs, one small step at a time.'],
   ['Electronics and Arduino', 'Sensors, circuits and microcontrollers for real projects like a smart doorbell or a weather station.']
  ],
  note: 'Sample tool for this demo website. The trainer suggests the right level after the trial class.',
  cta: 'Book a free trial class'
 }
};
