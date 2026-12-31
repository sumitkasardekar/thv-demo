module.exports = {
 look: { motif: 'lines', shape: 'soft', divider: 'curve' },
 sig: {
  type: 'menu', kick: 'Price list', title: 'Stitching and alteration prices',
  sub: 'Add what you need and send the list to us on WhatsApp. We confirm the price after seeing the cloth.',
  tabs: ['Ladies', 'Gents', 'Alterations'],
  items: [
   ['Simple blouse', 'Round or square neck, no lining', '₹450', 0],
   ['Lined blouse', 'With lining and hooks', '₹650', 0, 'Most asked'],
   ['Designer blouse', 'Pattern neck, piping or back work', '₹1,200 onwards', 0],
   ['Salwar suit', 'Kurta, salwar and dupatta finishing', '₹850', 0],
   ['Formal shirt', 'Your cloth, full or half sleeves', '₹550', 1],
   ['Trousers', 'Formal, with belt loops and turn up', '₹600', 1],
   ['Kurta pyjama', 'Cotton or silk, with side pockets', '₹900', 1],
   ['Sherwani', 'Lined, with buttons and finishing', '₹4,500 onwards', 1],
   ['Hem or length', 'Trousers, jeans, kurtas or sarees', '₹120', 2],
   ['Fitting adjustment', 'Loosen or tighten any garment', '₹200', 2],
   ['Zip change', 'Trousers, skirts, bags and jackets', '₹150', 2]
  ],
  cta: 'Send my list on WhatsApp'
 }
};
