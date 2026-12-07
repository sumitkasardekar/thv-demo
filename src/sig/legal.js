module.exports = {
 look: { motif: 'stripes', shape: 'sharp', divider: 'slant', v: 1 },
 sig: {
  type: 'track', kick: 'Track your matter', title: 'Where is my case right now?',
  sub: 'Enter the matter number from your engagement letter to see each step of your case, from first meeting to final order.',
  points: ['Updated by your advocate after every hearing', 'Next date sent to you by SMS and WhatsApp', 'Calcutta High Court and Kolkata district courts'],
  label: 'Matter number', sample: 'CASE-2291', placeholder: 'e.g. CASE-2291',
  stages: [
   ['Consultation', 'Met at our Salt Lake chamber on 12 March. Title papers for the Behala flat reviewed.', 'done'],
   ['Notice sent', 'Legal notice sent to the builder by registered post on 28 March. No reply in 30 days.', 'done'],
   ['Case filed', 'Suit filed before the Civil Judge, Alipore, on 6 May. Summons served on the other side.', 'done'],
   ['Hearing', 'Written statement filed by the other side. Arguments on interim relief are going on.', 'now'],
   ['Next date', 'Listed for further hearing on 19 January. Your presence is not needed that day.', 'next'],
   ['Order', 'The court will pass its order after hearing both sides. We will explain it to you in person.', 'next']
  ],
  note: 'Sample matter for this demo website only. Not legal advice. Every case moves at the pace of the court.',
  cta: 'Book a consultation'
 }
};
