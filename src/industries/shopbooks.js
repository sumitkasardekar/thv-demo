// Online shop sample (shared shop template, see src/shop.js). Brand, people and prices are made up.
module.exports = {
 shop: true,
 city: "Shillong",
 icon: "bi-book-half",
 brand: "Pine Leaf Books & Stationery",
 short: "Pine Leaf",
 tagline: "Books, notebooks, pens and art supplies, picked by readers in Shillong",
 p: "#24543A", s: "#EDF6F0", a: "#A3461A", ink: "#0F2419",
 font: "Literata",
 intro: "Fiction, children's books, exam guides, handmade notebooks, fountain pens and art supplies, from a small bookshop in Police Bazar, Shillong. Each order is wrapped in brown paper and sent across India.",
 cta: "Order on WhatsApp",
 stats: [["25 years", "Bookshop in Shillong"], ["12,000+", "Titles in stock"], ["9,000+", "Readers ordered online"], ["4.8/5", "Average rating"]],
 services: [
  ["Free shipping above ₹699", "Across India, wrapped in brown paper."],
  ["Cash on delivery", "Pay when the parcel arrives, on orders up to ₹5,000."],
  ["Ask for any book", "Not on the site? Message us and we try to find it."],
  ["School book lists", "Send your child's list and we pack the full set."],
  ["Gift wrapping", "Wrapped with a handwritten note at no extra cost."],
  ["Reading club", "A monthly pick with a small discount for members."]
 ],
 segTitle: "Shop by category",
 segPage: "categories",
 segments: [
  ["Fiction", "Novels and short stories."],
  ["Children's Books", "Picture books and early readers."],
  ["Northeast Writing", "Books by writers from the region."],
  ["Exam & Study", "Guides, dictionaries and atlases."],
  ["Notebooks & Journals", "Handmade paper and diaries."],
  ["Pens & Art Supplies", "Fountain pens, colours and brushes."]
 ],
 catIcons: ["bi-book", "bi-balloon", "bi-tree", "bi-mortarboard", "bi-journal-bookmark", "bi-pen"],
 // The first 8 products are featured on the home page.
 products: [
  { name: "Folk tales of the hills, illustrated", cat: "Northeast Writing", price: 499, desc: "Twenty retold stories from Meghalaya with ink drawings. Hardback.", badge: "Popular", ph: 3 },
  { name: "Handmade paper journal, A5", cat: "Notebooks & Journals", price: 349, mrp: 399, desc: "160 pages of thick handmade paper with a cloth cover.", badge: "Handmade", ph: 4 },
  { name: "Fountain pen with converter", cat: "Pens & Art Supplies", price: 799, desc: "Steel nib, medium point. Takes bottled ink or cartridges.", ph: 5 },
  { name: "Picture book set for ages 3 to 6", cat: "Children's Books", price: 899, mrp: 1049, desc: "Five picture books about animals, rain and the market.", ph: 6 },
  { name: "Watercolour set, 24 colours", cat: "Pens & Art Supplies", price: 649, desc: "Student grade colours with two brushes in a tin.", ph: 7 },
  { name: "Novel of the month, paperback", cat: "Fiction", price: 399, desc: "This month's reading club pick, a family story set in the hills.", badge: "Club pick", ph: 8 },
  { name: "English dictionary, school edition", cat: "Exam & Study", price: 450, desc: "Simple meanings and example sentences for classes 5 to 10." },
  { name: "Short stories from the Northeast", cat: "Northeast Writing", price: 425, desc: "An anthology of new writers from eight states." },
  { name: "Mystery novel, paperback", cat: "Fiction", price: 350, desc: "A tea estate mystery that keeps you guessing to the end." },
  { name: "Early reader set, level 1", cat: "Children's Books", price: 599, desc: "Six short books with big letters for new readers." },
  { name: "General knowledge guide", cat: "Exam & Study", price: 299, desc: "Updated yearly, for school quizzes and entrance exams." },
  { name: "Pocket diary with pine print", cat: "Notebooks & Journals", price: 199, desc: "Ruled pages and a ribbon marker, fits in a pocket." },
  { name: "Bottled ink, blue black, 30 ml", cat: "Pens & Art Supplies", price: 249, desc: "Smooth flowing ink for fountain pens." },
  { name: "Sketchbook, 120 gsm", cat: "Notebooks & Journals", price: 299, desc: "60 sheets for pencil, ink and light watercolour." },
  { name: "Poetry collection, hardback", cat: "Fiction", price: 549, desc: "Poems on rain, rivers and home by a Shillong poet." },
  { name: "Atlas of India for students", cat: "Exam & Study", price: 375, desc: "Physical and political maps with simple notes." }
 ],
 ship: { free: 699, fee: 59, cod: 39, pin: "7" },
 steps: [
  ["Pick your books", "Browse online or ask us for a title on WhatsApp."],
  ["Order your way", "Add to cart or send us a WhatsApp message."],
  ["Wrapped by hand", "Each order is wrapped in brown paper and packed flat."],
  ["At your door", "In 3 to 8 working days across India."]
 ],
 reviews: [
  ["They found a book I had been looking for since college. Wrapped beautifully with a note.", "Reader, Guwahati"],
  ["I send my son's school list every year and get the full set in one box.", "Parent, Shillong"],
  ["The handmade journals are lovely to write in. Ordered six as gifts.", "Reader, Kolkata"]
 ],
 faqs: [
  ["How long does delivery take?", "Orders in Shillong reach in 1 to 2 days. Other cities take 3 to 8 working days."],
  ["What is your return policy?", "If a book arrives damaged or wrong, we replace it. Unused stationery can be returned within 7 days."],
  ["Do you offer cash on delivery?", "Yes, on orders up to ₹5,000 for most pin codes. A COD fee of ₹39 applies."],
  ["What does shipping cost?", "Shipping is free above ₹699. Below that, it is ₹59 anywhere in India."],
  ["Can you find a book that is not listed?", "Yes, message us the title and author. We tell you the price and time, usually within a day."],
  ["Do you sell school book sets?", "Yes. Send us the school list and class, and we pack and send the full set."]
 ],
 extraTitle: "Offers",
 extraPage: "offers",
 jobs: [
  ["Reading club", "10% off the book of the month for members", "Every month"],
  ["Back to school", "Free cover and labels with every school set", "Till March"],
  ["Pen lovers", "Free ink bottle with any fountain pen", "This week"],
  ["Libraries and schools", "Special rates on 50 or more books", "On enquiry"]
 ],
 cases: [
  ["School library, Jowai", "320 books for a new reading corner", "Chosen with the teachers and delivered in one lot"],
  ["Book club, Guwahati", "12 copies of the monthly pick", "Sent every month for a year"],
  ["Office gifts, Shillong", "40 journals and pens for staff", "Wrapped with name cards"]
 ],
 locations: [["Bookshop", "Police Bazar, Shillong"], ["Store room", "Laitumkhrah, Shillong"]],
 posts: [
  ["Ten books to read this winter", "Our staff picks for long, cold evenings."],
  ["Starting with fountain pens", "A simple guide for first time users."],
  ["How to build a reading habit in children", "Small steps that work at home."]
 ],
 clients: ["Jowai Public Library", "Guwahati Book Circle", "Police Bazar Traders", "Hill View School", "Shillong Writers Group", "Pinewood Cafe"]
};
