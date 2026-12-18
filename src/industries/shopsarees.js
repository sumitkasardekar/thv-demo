// Online shop sample (shared shop template, see src/shop.js). Brand, people and prices are made up.
module.exports = {
 shop: true,
 city: "Chennai",
 icon: "bi-bag-heart",
 brand: "Tanaya Weaves",
 short: "Tanaya",
 tagline: "Handwoven sarees from weaver families, delivered across India",
 p: "#8A1C3B", s: "#FBEFF2", a: "#A3520A", ink: "#2A0E16",
 font: "Playfair Display",
 intro: "Silk and cotton sarees, kurtas and lehengas, bought straight from weavers in Kanchipuram, Varanasi and Chanderi. Order online or on WhatsApp, with delivery across India.",
 cta: "Order on WhatsApp",
 stats: [["12,000+", "Orders shipped"], ["400+", "Weavers we work with"], ["28", "States we deliver to"], ["4.7/5", "Average rating"]],
 services: [
  ["Free shipping above ₹1,499", "Across India, packed in a cloth bag inside a strong box."],
  ["Cash on delivery", "Pay when the parcel reaches you, on orders up to ₹15,000."],
  ["7-day easy returns", "Unused items with tags can be returned or exchanged."],
  ["Fall, pico and blouse stitching", "Get your saree ready to wear before it ships."],
  ["Video call shopping", "See sarees live on a video call before you order."],
  ["Wedding and bulk orders", "Family sets and return gifts for weddings and functions."]
 ],
 segTitle: "Shop by category",
 segPage: "categories",
 segments: [
  ["Silk Sarees", "Kanchipuram, Banarasi and soft silk."],
  ["Cotton Sarees", "Handloom cottons for daily wear."],
  ["Kurtas & Sets", "Kurtas, kurta sets and co-ords."],
  ["Lehengas", "Festive and wedding lehengas."],
  ["Dupattas & Stoles", "Silk, cotton and chiffon dupattas."],
  ["Blouses", "Ready-made and made to measure."]
 ],
 catIcons: ["bi-gem", "bi-flower1", "bi-handbag", "bi-stars", "bi-wind", "bi-scissors"],
 // The first 8 products are featured on the home page.
 products: [
  { name: "Kanchipuram silk saree, temple border", cat: "Silk Sarees", price: 12499, mrp: 14999, desc: "Pure silk with a zari temple border and a rich pallu. Comes with a blouse piece.", badge: "Popular", ph: 3 },
  { name: "Chettinad cotton saree, checks", cat: "Cotton Sarees", price: 1499, mrp: 1799, desc: "Bold checks with a contrast border, woven by families in Karaikudi.", badge: "Handloom", ph: 4 },
  { name: "Chanderi kurta set, mint", cat: "Kurtas & Sets", price: 2499, mrp: 2999, desc: "Kurta, pants and dupatta with light zari work. Sizes S to XXL.", badge: "Popular" },
  { name: "Festive lehenga, teal", cat: "Lehengas", price: 9499, desc: "Mirror work skirt with a matching blouse and net dupatta." },
  { name: "Banarasi silk saree, wine red", cat: "Silk Sarees", price: 8999, mrp: 10499, desc: "Woven buttis all over and a heavy zari pallu.", badge: "New arrival" },
  { name: "Ikat cotton saree, indigo", cat: "Cotton Sarees", price: 2199, desc: "Hand-tied ikat pattern in deep indigo. Soft after the first wash.", badge: "Handloom" },
  { name: "Phulkari dupatta", cat: "Dupattas & Stoles", price: 1599, mrp: 1899, desc: "Bright thread work by artisans in Patiala. Goes with plain kurtas." },
  { name: "Ready-made silk blouse, gold", cat: "Blouses", price: 1199, desc: "Sizes 34 to 42, with back hooks and cotton lining." },
  { name: "Soft silk saree, mustard", cat: "Silk Sarees", price: 4299, desc: "Light to drape and easy to carry through a long function." },
  { name: "Kota doria saree, pastel pink", cat: "Cotton Sarees", price: 1899, desc: "Airy check weave for hot summer days.", ph: 8 },
  { name: "Cotton A-line kurta, block print", cat: "Kurtas & Sets", price: 999, desc: "Hand block print from Bagru on soft cotton." },
  { name: "Straight kurta, maroon", cat: "Kurtas & Sets", price: 1299, desc: "Rayon kurta with side slits, easy for office wear." },
  { name: "Bridal lehenga, red and gold", cat: "Lehengas", price: 24999, mrp: 28999, desc: "Heavy hand embroidery, can-can skirt and a net dupatta.", badge: "Made to order" },
  { name: "Banarasi silk dupatta", cat: "Dupattas & Stoles", price: 2299, desc: "Zari border dupatta to lift a plain kurta set." },
  { name: "Printed chiffon stole", cat: "Dupattas & Stoles", price: 499, desc: "Light stole for daily use, in six colours." },
  { name: "Made-to-measure blouse stitching", cat: "Blouses", price: 899, desc: "Send your measurements on WhatsApp and we stitch it in 5 days.", badge: "Service" }
 ],
 ship: { free: 1499, fee: 79, cod: 49, pin: "6" },
 steps: [
  ["Pick your saree", "Browse online or ask for photos and videos on WhatsApp."],
  ["Order your way", "Add to cart or send us a WhatsApp message."],
  ["We pack with care", "Checked, folded and packed in a cloth bag."],
  ["Delivered to your door", "In 1 to 6 working days across India."]
 ],
 reviews: [
  ["The Kanchipuram saree looked even better than the photo. They sent a video before packing it.", "Customer, Hyderabad"],
  ["Ordered 8 sarees for my sister's wedding. All came in one box, well before the date.", "Customer, Pune"],
  ["Cash on delivery and an easy exchange when the blouse size was wrong. Very polite team.", "Customer, Lucknow"]
 ],
 faqs: [
  ["How long does delivery take?", "Orders in Chennai reach in 1 to 2 days. Other cities take 3 to 6 working days."],
  ["What is your return policy?", "Return or exchange unused items with tags within 7 days of delivery. Made-to-order and stitched items cannot be returned."],
  ["Do you offer cash on delivery?", "Yes, on orders up to ₹15,000 for most pin codes. A small COD fee of ₹49 applies."],
  ["What does shipping cost?", "Shipping is free above ₹1,499. Below that, it is ₹79 anywhere in India."],
  ["Will the colour match the photo?", "We take photos in daylight, but screens differ a little. Ask for a video on WhatsApp before you order."],
  ["Do you ship outside India?", "Yes, to many countries. Message us on WhatsApp for the shipping cost to your city."]
 ],
 extraTitle: "Offers",
 extraPage: "offers",
 jobs: [
  ["Festive silk week", "Flat 15% off on silk sarees", "Till Sunday"],
  ["Free fall and pico", "On every saree above ₹2,999", "All year"],
  ["Buy 2 kurtas, get 10% off", "Mix any sizes and colours", "This month"],
  ["Wedding family sets", "Special rates on 5 or more sarees", "On enquiry"]
 ],
 cases: [
  ["Wedding family, Hyderabad", "12 matching silk sarees for the bride's family", "Shipped in one box, a week before the wedding"],
  ["Office Diwali gifts, Bengaluru", "60 cotton stoles packed with greeting cards", "Delivered to 3 offices on the same day"],
  ["Dance school, Madurai", "20 costumes stitched for an annual day", "Ready in 12 days with a fitting check"]
 ],
 locations: [["Experience studio", "Usman Road, T. Nagar, Chennai"], ["Dispatch centre", "Guindy Industrial Estate, Chennai"]],
 posts: [
  ["How to store silk sarees", "Simple steps to keep zari bright and folds from tearing."],
  ["Choosing a saree for your first wedding season", "Colours, weaves and budgets that work for each function."],
  ["Handloom or powerloom: how to tell", "Small signs on the border and the back of the weave."]
 ],
 clients: ["Nrityalaya Dance School", "Brightpath Software", "Sri Lakshmi Mandapam", "Coastal Staff Club", "Aaradhya Events", "Greenleaf Montessori"]
};
