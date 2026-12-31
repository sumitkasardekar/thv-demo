module.exports = {
 look: { motif: 'arcs', shape: 'soft', divider: 'curve', family: 'editorial' },
 sig: {
  type: 'quiz', kick: 'Find your programme', title: 'Where should we start?',
  sub: 'Three questions to see which way of working with me fits where you are right now.',
  questions: [
   { q: 'What do you want most in the next six months?', options: [['A profile that explains what I do', 0], ['To post regularly in my own voice', 1], ['To speak at events and panels', 2]] },
   { q: 'How much time can you give each week?', options: [['Less than an hour', 0], ['Two to three hours', 1], ['It depends on the event', 2]] },
   { q: 'Where are you today?', options: [['My LinkedIn is mostly empty', 0], ['I post sometimes but it feels forced', 1], ['I have a talk or panel coming up', 2]] }
  ],
  results: [
   ['Profile makeover', 'One brand session and a full profile rewrite in two weeks. A calm first step that shows results quickly.'],
   ['Three month coaching', 'Weekly sessions to find your topics and build a steady posting habit, with feedback on every draft.'],
   ['Speaker prep', 'Talk outline, slides review and two rehearsals before your event, in person or on video.']
  ],
  points: ['Every programme is one to one', 'Free 20 minute discovery call first'],
  cta: 'Book a discovery call'
 }
};
