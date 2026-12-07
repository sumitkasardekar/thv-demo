module.exports = {
 look: { motif: 'stripes', shape: 'soft', divider: 'slant' },
 sig: {
  type: 'quiz', kick: 'Tyre finder', title: 'Which tyre is right for your vehicle?',
  sub: 'Three questions and we suggest the tyre type. Fitting, balancing and alignment at our Kanpur workshop.',
  points: ['Genuine tyres with company warranty', 'Free nitrogen fill with every set'],
  questions: [
   { q: 'Your vehicle', options: [['Hatchback', 0], ['Sedan', 1], ['SUV or MUV', 2], ['Pick-up or small van', 2]] },
   { q: 'How you drive most', options: [['City traffic', 0], ['Highway runs to Lucknow and Agra', 1], ['Village roads and rough patches', 2]] },
   { q: 'Budget per tyre', options: [['Under ₹4,000', 0], ['₹4,000 to ₹7,000', 1], ['Above ₹7,000', 2]] }
  ],
  results: [
   ['City comfort tyre', 'Quiet and soft ride with good grip in stop-start traffic. Sizes 155/80 R13 to 185/65 R15, from ₹3,400 each.'],
   ['Long-life highway tyre', 'Low rolling resistance for better mileage and stable at speed. Sizes 185/65 R15 to 205/55 R16, from ₹5,200 each.'],
   ['All-terrain SUV tyre', 'Tough sidewalls and deep tread for broken roads and loads. Sizes 215/75 R15 to 235/65 R17, from ₹7,800 each.']
  ],
  cta: 'Check stock for my size'
 }
};
