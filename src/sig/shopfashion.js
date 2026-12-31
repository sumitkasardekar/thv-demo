module.exports = {
 look: { motif: 'stripes', shape: 'sharp', divider: 'none' },
 sig: {
  type: 'compare', kick: 'Fit guide', title: 'Which fit is right for you?',
  sub: 'Our shirts come in three fits. Compare them before you pick your size.',
  rows: ['Chest', 'Shoulder', 'Length', 'Feels like', 'Wear it with', 'Size advice'],
  cols: [
   { name: 'Slim fit', vals: ['Close to the body', 'Sits on your shoulder', 'Can tuck in', 'Neat and sharp', 'Chinos, office trousers', 'Size up if between sizes'] },
   { name: 'Regular fit', tag: 'Most chosen', vals: ['Some room', 'Sits on your shoulder', 'Tucked or untucked', 'Easy and classic', 'Jeans, chinos', 'Your usual size'] },
   { name: 'Relaxed fit', vals: ['Loose and airy', 'Dropped shoulder', 'Worn untucked', 'Light and breezy', 'Linen pants, shorts', 'Your usual size or one down'] }
  ],
  note: 'Sample fit guide for this demo shop.',
  cta: 'Ask for size help'
 }
};
