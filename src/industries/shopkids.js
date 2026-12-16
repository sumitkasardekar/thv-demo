// Online shop sample (shared shop template, see src/shop.js). Brand, people and prices are made up.
module.exports = {
 shop: true,
 city: "Pune",
 icon: "bi-balloon-heart",
 brand: "Nanhe Kadam Kids",
 short: "Nanhe Kadam",
 tagline: "Soft cotton clothes, wooden toys and books for little ones",
 p: "#0E6E8C", s: "#EAF6F9", a: "#BE3455", ink: "#0B2530",
 font: "Lexend",
 intro: "Cotton baby clothes, kids wear, wooden toys from Channapatna, picture books and nursery basics, picked by parents in Pune. Order online or on WhatsApp, with delivery across India.",
 cta: "Order on WhatsApp",
 stats: [["15,000+", "Parents shop with us"], ["600+", "Products"], ["90+", "Makers we work with"], ["4.8/5", "Average rating"]],
 services: [
  ["Free shipping above ₹999", "Across India, in recyclable packing."],
  ["Cash on delivery", "Pay when the parcel reaches you, on orders up to ₹8,000."],
  ["Easy size exchange", "Wrong size? Exchange unused clothes within 10 days."],
  ["Gift wrapping", "Wrapped with a card for birthdays and baby showers."],
  ["Baby shower hampers", "Ready hampers or build your own."],
  ["Return gifts in bulk", "Toys and books for birthday parties at bulk rates."]
 ],
 segTitle: "Shop by category",
 segPage: "categories",
 segments: [
  ["Baby Clothing", "Jhablas, rompers and booties."],
  ["Kids Clothing", "Frocks, kurtas and tee sets."],
  ["Wooden Toys", "Channapatna toys and rattles."],
  ["Books & Learning", "Board books, puzzles and colours."],
  ["Baby Care", "Towels, swaddles and bath time."],
  ["Nursery & Bedding", "Dohars, nets and cot sheets."]
 ],
 catIcons: ["bi-emoji-smile", "bi-person-arms-up", "bi-puzzle", "bi-book", "bi-droplet", "bi-moon-stars"],
 // The first 8 products are featured on the home page.
 products: [
  { name: "Muslin swaddle set of 3", cat: "Baby Care", price: 1199, mrp: 1399, desc: "Soft cotton muslin, 100 x 100 cm, in three prints.", badge: "Popular", ph: 3 },
  { name: "Cotton jhabla set of 5, 0 to 6 months", cat: "Baby Clothing", price: 699, desc: "Front-tie jhablas in soft cotton with no tags to scratch.", ph: 4 },
  { name: "Channapatna stacking toy", cat: "Wooden Toys", price: 549, desc: "Turned wood with lacquer colours, made in Karnataka.", badge: "Handmade", ph: 5 },
  { name: "Kids kurta pyjama, 2 to 8 years", cat: "Kids Clothing", price: 899, mrp: 1099, desc: "Cotton kurta with a soft pyjama, ready for festivals.", ph: 6 },
  { name: "Picture book set, Hindi and English", cat: "Books & Learning", price: 499, desc: "Five board books on animals, fruits, colours and shapes.", badge: "New", ph: 7 },
  { name: "Cotton dohar, cot size", cat: "Nursery & Bedding", price: 1499, desc: "Light Jaipuri print dohar for all seasons.", ph: 8 },
  { name: "Hand-knitted baby booties", cat: "Baby Clothing", price: 349, desc: "Knitted by women's groups in Ludhiana. 0 to 12 months." },
  { name: "Alphabet wooden puzzle", cat: "Books & Learning", price: 649, desc: "Raised letters A to Z in a wooden tray." },
  { name: "Wooden pull-along duck", cat: "Wooden Toys", price: 799, desc: "Wheels that turn and a cotton string to pull." },
  { name: "Wooden rattle set of 3", cat: "Wooden Toys", price: 599, desc: "Smooth, rounded rattles in bright colours." },
  { name: "Cotton frock with smocking", cat: "Kids Clothing", price: 999, desc: "Hand smocking on the chest. Sizes 1 to 6 years." },
  { name: "Shorts and tee set, pack of 3", cat: "Kids Clothing", price: 1099, mrp: 1299, desc: "Everyday cotton sets for play time." },
  { name: "Crayons and colouring book set", cat: "Books & Learning", price: 299, desc: "Twelve wax crayons and a 48-page book of Indian animals." },
  { name: "Hooded baby bath towel", cat: "Baby Care", price: 449, desc: "Soft terry towel with a hood, 75 x 75 cm." },
  { name: "Baby nail clipper set", cat: "Baby Care", price: 349, desc: "Clipper, scissors and file in a small zip case." },
  { name: "Foldable cot mosquito net", cat: "Nursery & Bedding", price: 899, desc: "Opens like an umbrella and folds flat for travel." }
 ],
 ship: { free: 999, fee: 69, cod: 39, pin: "4" },
 steps: [
  ["Pick what you need", "Browse online or ask us for sizes on WhatsApp."],
  ["Order your way", "Add to cart or send us a WhatsApp message."],
  ["Packed with care", "Folded, checked and packed in recyclable bags."],
  ["Delivered to your door", "In 1 to 6 working days across India."]
 ],
 reviews: [
  ["The muslin swaddles are so soft. Ordered a second set for my sister's baby.", "Parent, Nagpur"],
  ["Ordered 30 return gifts for my son's birthday. Wrapped and on time.", "Parent, Indore"],
  ["Size exchange was easy. The team called me to check before sending.", "Parent, Bhopal"]
 ],
 faqs: [
  ["How long does delivery take?", "Orders in Pune reach in 1 to 2 days. Other cities take 3 to 6 working days."],
  ["What is your return policy?", "Exchange or return unused clothes with tags within 10 days. Opened baby care items cannot be returned."],
  ["Do you offer cash on delivery?", "Yes, on orders up to ₹8,000 for most pin codes. A small COD fee of ₹39 applies."],
  ["What does shipping cost?", "Shipping is free above ₹999. Below that, it is ₹69 anywhere in India."],
  ["How do I pick the right size?", "Each clothing product has a size chart. Message us your child's age and height and we help you choose."],
  ["What age are the toys for?", "Each toy shows the age it suits. Ask us on WhatsApp if you are not sure."]
 ],
 extraTitle: "Offers",
 extraPage: "offers",
 jobs: [
  ["Birthday month", "10% off on wooden toys", "Till Sunday"],
  ["Free gift wrapping", "On every order above ₹799", "All year"],
  ["Buy 3 clothing sets", "Get 15% off the third one", "This month"],
  ["Return gift packs", "Special rates on 20 or more pieces", "On enquiry"]
 ],
 cases: [
  ["Birthday party, Indore", "30 return gifts of books and wooden toys", "Wrapped with name tags and delivered a day early"],
  ["Baby shower, Nagpur", "12 custom hampers for family and friends", "Each hamper planned over WhatsApp in one evening"],
  ["Preschool, Pune", "Puzzles and picture books for 4 classrooms", "One order and one bill for the school year"]
 ],
 locations: [["Store and studio", "Aundh, Pune"], ["Dispatch centre", "Bhosari MIDC, Pune"]],
 posts: [
  ["What to pack in a hospital bag for a newborn", "A short list that covers the first three days."],
  ["Choosing toys by age", "Simple ideas from 6 months to 6 years."],
  ["How to wash baby clothes", "Gentle washing tips that keep cotton soft."]
 ],
 clients: ["Little Steps Preschool", "Sunbeam Play School", "Happy Feet Daycare", "Aundh Mothers Club", "Brightkids Events", "Greenwood Society"]
};
