module.exports = {
 look: { motif: 'lines', shape: 'soft', divider: 'slant' },
 sig: {
  type: 'quiz', kick: 'Book finder', title: 'What should you read next?',
  sub: 'Answer three quick questions and our staff suggest a book from the shelves.',
  points: ['Picked by readers who work in our shop', 'Ask us for any title on WhatsApp'],
  questions: [
   { q: 'Who is the book for?', options: [['Me, for a quiet evening', 0], ['A child under 8', 1], ['Me, I want to learn something', 2]] },
   { q: 'What do you enjoy?', options: [['A good story', 0], ['Pictures and simple words', 1], ['Facts and real places', 2]] },
   { q: 'How long do you want it to be?', options: [['A thick novel is fine', 0], ['Short, for bedtime', 1], ['Something I can dip into', 2]] }
  ],
  results: [
   ['A novel from our reading club', 'This month a family story set in the hills, or a tea estate mystery.'],
   ['Picture books for ages 3 to 6', 'Our set of five picture books, or the early reader set for new readers.'],
   ['Folk tales or an atlas', 'Folk tales of the hills, short stories from the Northeast, or the student atlas of India.']
  ],
  note: 'Sample book finder for this demo shop. Titles are examples.',
  cta: 'Ask for a book'
 }
};
