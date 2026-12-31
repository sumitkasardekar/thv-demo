// Online shop sample (shared shop template, see src/shop.js). Brand, people and prices are made up.
module.exports = {
 shop: true,
 city: "Puducherry",
 icon: "bi-flower3",
 brand: "Kadal Botanics",
 short: "Kadal",
 tagline: "Gentle skincare, hair oils and soaps, made in small batches",
 p: "#8A3A5C", s: "#FBEFF4", a: "#1F6B5C", ink: "#2A1220",
 font: "Urbanist",
 intro: "Cold process soaps, face washes, hair oils, lip balms and body butters, made in small batches at our workshop in Puducherry. Full ingredient lists on every product, no animal testing, and delivery across India.",
 cta: "Order on WhatsApp",
 stats: [["22,000+", "Customers across India"], ["70+", "Products"], ["6 years", "Making in Puducherry"], ["4.7/5", "Average rating"]],
 services: [
  ["Free shipping above ₹799", "Across India, in plastic free packing."],
  ["Cash on delivery", "Pay when the parcel arrives, on orders up to ₹5,000."],
  ["Full ingredient lists", "Every label lists what is inside, in plain words."],
  ["Patch test minis", "Small sizes so you can try before buying the full size."],
  ["Gift boxes", "Ready boxes for festivals, weddings and return gifts."],
  ["Skin type help on WhatsApp", "Tell us about your skin and we suggest a simple routine."]
 ],
 segTitle: "Shop by category",
 segPage: "categories",
 segments: [
  ["Face Care", "Face washes, toners and creams."],
  ["Hair Care", "Hair oils, shampoos and masks."],
  ["Bath & Body", "Soaps, scrubs and body butters."],
  ["Lip Care", "Balms and tinted lip butters."],
  ["Sun Care", "Sunscreens and after sun gels."],
  ["Gift Sets", "Boxes for gifting and trying."]
 ],
 catIcons: ["bi-droplet-half", "bi-wind", "bi-flower1", "bi-heart", "bi-sun", "bi-gift"],
 // The first 8 products are featured on the home page.
 products: [
  { name: "Rose and sandal face wash, 100 ml", cat: "Face Care", price: 349, mrp: 399, desc: "A mild, low foam face wash for daily use. Suits most skin types.", badge: "Popular", ph: 3 },
  { name: "Coconut and hibiscus hair oil, 200 ml", cat: "Hair Care", price: 425, desc: "Cold pressed coconut oil slow cooked with hibiscus and curry leaves.", badge: "Most loved", ph: 4 },
  { name: "Turmeric and gram flour soap", cat: "Bath & Body", price: 180, desc: "Cold process soap, cured for 6 weeks. 100 g bar.", badge: "Handmade", ph: 5 },
  { name: "Beeswax lip balm, vanilla", cat: "Lip Care", price: 199, desc: "Beeswax, cocoa butter and vanilla in a 10 g tin.", ph: 6 },
  { name: "Daily sunscreen gel SPF 30, 50 ml", cat: "Sun Care", price: 499, mrp: 549, desc: "Light gel that leaves no white cast. Reapply every 2 to 3 hours outdoors." },
  { name: "Festive gift box of 5", cat: "Gift Sets", price: 1299, mrp: 1499, desc: "Two soaps, a lip balm, a body butter and a mini hair oil in a cloth bag.", badge: "Gift ready", ph: 7 },
  { name: "Cocoa and shea body butter, 100 g", cat: "Bath & Body", price: 549, desc: "A rich butter for dry elbows, knees and feet.", ph: 8 },
  { name: "Aloe and cucumber toner, 100 ml", cat: "Face Care", price: 299, desc: "A cooling, alcohol free toner to use after washing." },
  { name: "Charcoal and neem soap", cat: "Bath & Body", price: 180, desc: "Cold process soap with activated charcoal. 100 g bar.", badge: "Handmade" },
  { name: "Saffron night cream, 50 g", cat: "Face Care", price: 649, mrp: 749, desc: "A soft cream with almond oil and saffron for night use." },
  { name: "Onion and fenugreek shampoo, 200 ml", cat: "Hair Care", price: 399, desc: "A mild shampoo for regular washing. Free of SLS." },
  { name: "Curd and honey hair mask, 150 g", cat: "Hair Care", price: 449, desc: "Apply for 20 minutes before washing, once a week." },
  { name: "Tinted lip butter, rose", cat: "Lip Care", price: 249, desc: "A light rose tint with shea butter and beetroot powder." },
  { name: "After sun aloe gel, 100 ml", cat: "Sun Care", price: 349, desc: "A cooling gel for skin after a day at the beach." },
  { name: "Try me minis set of 6", cat: "Gift Sets", price: 699, desc: "Small sizes of our six most loved products, ideal for travel." },
  { name: "Sandalwood shaving soap", cat: "Bath & Body", price: 299, desc: "Rich lather for a smooth shave, in a wooden bowl." }
 ],
 ship: { free: 799, fee: 59, cod: 39, pin: "6" },
 steps: [
  ["Pick what suits you", "Read the full ingredient list or ask us on WhatsApp."],
  ["Order your way", "Add to cart or send us a WhatsApp message."],
  ["Packed fresh", "Made in small batches and packed in plastic free boxes."],
  ["At your door", "In 2 to 7 working days across India."]
 ],
 reviews: [
  ["The hibiscus hair oil smells like my grandmother's. I have reordered it four times.", "Customer, Chennai"],
  ["I liked that every ingredient is listed. The face wash is gentle on my dry skin.", "Customer, Bengaluru"],
  ["Ordered 40 gift boxes for my sister's wedding. Neatly packed and on time.", "Customer, Madurai"]
 ],
 faqs: [
  ["How long does delivery take?", "Orders in Puducherry and Chennai reach in 1 to 3 days. Other cities take 3 to 7 working days."],
  ["What is your return policy?", "Unopened products can be returned within 7 days. For hygiene, opened products cannot be returned, but tell us if something arrives damaged."],
  ["Do you offer cash on delivery?", "Yes, on orders up to ₹5,000 for most pin codes. A COD fee of ₹39 applies."],
  ["What does shipping cost?", "Shipping is free above ₹799. Below that, it is ₹59 anywhere in India."],
  ["Will this product suit my skin?", "Everyone's skin is different. Read the ingredient list and do a patch test on your inner arm first. If you have a skin condition, please check with a doctor."],
  ["How long do the products last?", "Each label shows a use by date. Most products are good for 12 months, soaps for 18 months."]
 ],
 extraTitle: "Offers",
 extraPage: "offers",
 jobs: [
  ["Buy any 3 soaps", "Get the fourth one free", "This month"],
  ["Free lip balm", "On orders above ₹1,200", "Till Sunday"],
  ["Wedding gift boxes", "Special rates on 25 boxes or more", "On enquiry"],
  ["First order", "10% off with code WELCOME10", "All year"]
 ],
 cases: [
  ["Wedding, Madurai", "40 gift boxes with name tags", "Packed in cotton bags and delivered a week early"],
  ["Boutique hotel, Puducherry", "Soaps and hair oil minis for 18 rooms", "Monthly refills on one standing order"],
  ["Office Diwali gifts, Chennai", "120 festive boxes for staff", "Delivered to two offices on the same day"]
 ],
 locations: [["Workshop and store", "White Town, Puducherry"], ["Dispatch centre", "Lawspet, Puducherry"]],
 posts: [
  ["How to patch test a new product", "A simple 24 hour check before you use anything new."],
  ["What does cold process soap mean?", "How our soaps are made and why they cure for weeks."],
  ["A simple skincare routine for humid weather", "Three steps that keep things light."]
 ],
 clients: ["White Town Boutique Stays", "Lawspet Yoga Circle", "Coromandel Cafe", "Promenade Gift House", "Chennai Office Gifting Co", "Auro Bay Homestay"]
};
