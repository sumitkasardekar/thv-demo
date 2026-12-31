// Online shop sample (shared shop template, see src/shop.js). Brand, people and prices are made up.
module.exports = {
 shop: true,
 city: "Thrissur",
 icon: "bi-gem",
 brand: "Poonkavu Silver & Temple Jewellery",
 short: "Poonkavu",
 tagline: "925 silver and gold plated temple jewellery, made by Thrissur artisans",
 p: "#6B2737", s: "#FAF0F1", a: "#8A5A00", ink: "#240C12",
 font: "Playfair Display",
 intro: "Silver anklets, toe rings, jhumkas, kids bangles and gold plated temple necklaces, made by artisan families in Thrissur. Every silver piece is stamped 925 and weighed before dispatch. Insured delivery across India.",
 cta: "Order on WhatsApp",
 stats: [["14,000+", "Customers across India"], ["450+", "Designs"], ["35", "Artisan families"], ["4.8/5", "Average rating"]],
 services: [
  ["Free insured shipping above ₹1,499", "Across India, in a sealed box with tracking."],
  ["Cash on delivery", "Pay when the parcel arrives, on orders up to ₹15,000."],
  ["925 stamped silver", "Each silver piece is stamped and weighed, with the weight on the bill."],
  ["Lifetime polish", "Send any piece back for a free polish, you pay only shipping."],
  ["Size help", "Ring sizer and bangle size guide sent on WhatsApp."],
  ["Gift boxes", "Velvet boxes with a card for weddings and festivals."]
 ],
 segTitle: "Shop by category",
 segPage: "categories",
 segments: [
  ["Anklets", "Payal, kolusu and light daily wear."],
  ["Earrings", "Jhumkas, studs and chandbalis."],
  ["Necklaces", "Temple sets, chains and chokers."],
  ["Bangles & Kadas", "For women, men and kids."],
  ["Rings & Toe Rings", "Daily wear and festive designs."],
  ["Kids Jewellery", "Light, rounded pieces for little ones."]
 ],
 catIcons: ["bi-stars", "bi-moon", "bi-gem", "bi-circle", "bi-record-circle", "bi-emoji-smile"],
 // The first 8 products are featured on the home page.
 products: [
  { name: "Silver kolusu with bells, pair", cat: "Anklets", price: 3299, mrp: 3699, desc: "925 silver, about 38 g a pair, with soft ringing bells.", badge: "Popular", ph: 3 },
  { name: "Temple jhumka, gold plated", cat: "Earrings", price: 1899, desc: "Lakshmi motif with pearl drops. Gold plated silver.", badge: "Handmade", ph: 4 },
  { name: "Temple necklace set, gold plated", cat: "Necklaces", price: 7499, mrp: 8499, desc: "Necklace and matching earrings in gold plated silver with red and green stones.", ph: 5 },
  { name: "Silver kada for men", cat: "Bangles & Kadas", price: 4299, desc: "Solid 925 silver, about 45 g, with a brushed finish.", ph: 6 },
  { name: "Silver toe rings, adjustable pair", cat: "Rings & Toe Rings", price: 699, desc: "Daily wear metti with a small flower design.", ph: 7 },
  { name: "Baby silver bangles, pair", cat: "Kids Jewellery", price: 1599, desc: "Rounded edges, 0 to 2 years. Comes in a gift box.", badge: "Gift ready", ph: 8 },
  { name: "Light daily anklet, pair", cat: "Anklets", price: 1799, desc: "Thin chain anklet, about 18 g a pair, for office wear." },
  { name: "Silver chandbali earrings", cat: "Earrings", price: 2499, desc: "Crescent design with fine filigree work." },
  { name: "Silver chain, 18 inch", cat: "Necklaces", price: 2199, desc: "925 silver box chain, about 10 g." },
  { name: "Oxidised silver choker", cat: "Necklaces", price: 3499, desc: "Dark finish with a peacock design. Pairs well with cotton sarees." },
  { name: "Silver bangles, set of 2", cat: "Bangles & Kadas", price: 5299, mrp: 5899, desc: "Plain polished bangles, about 55 g for the pair." },
  { name: "Kids silver kada", cat: "Kids Jewellery", price: 1299, desc: "Adjustable kada for ages 2 to 6 years." },
  { name: "Silver stud earrings, flower", cat: "Earrings", price: 899, desc: "Small studs with a screw back, ideal for daily wear." },
  { name: "Silver ring with red stone", cat: "Rings & Toe Rings", price: 1199, desc: "Adjustable ring with a single red stone." },
  { name: "Baby anklets with bells, pair", cat: "Kids Jewellery", price: 1099, desc: "Light silver anklets for 6 months to 3 years." },
  { name: "Mango mala, gold plated", cat: "Necklaces", price: 9999, desc: "Long haram with mango motifs in gold plated silver." }
 ],
 ship: { free: 1499, fee: 99, cod: 79, pin: "6" },
 steps: [
  ["Pick a design", "Browse online or ask us for a video call to see pieces live."],
  ["Order your way", "Add to cart or send us a WhatsApp message."],
  ["Weighed and sealed", "Every piece is weighed, stamped and packed in a sealed box."],
  ["Insured delivery", "In 2 to 7 working days across India, with tracking."]
 ],
 reviews: [
  ["The kolusu sound so pretty. The weight on the bill matched what I checked at home.", "Customer, Chennai"],
  ["Ordered a temple set for my daughter's Bharatanatyam debut. It looked lovely on stage.", "Customer, Bengaluru"],
  ["They did a video call to show me three jhumkas before I ordered. Very patient.", "Customer, Mumbai"]
 ],
 faqs: [
  ["How long does delivery take?", "Orders in Kerala reach in 1 to 3 days. Other cities take 3 to 7 working days."],
  ["What is your return policy?", "Unused pieces in their sealed box can be returned within 7 days. Custom sized pieces cannot be returned."],
  ["Do you offer cash on delivery?", "Yes, on orders up to ₹15,000 for most pin codes. A COD fee of ₹79 applies."],
  ["What does shipping cost?", "Insured shipping is free above ₹1,499. Below that, it is ₹99 anywhere in India."],
  ["Is your silver pure?", "Our silver pieces are 925 sterling silver, stamped and weighed. The weight is printed on your bill."],
  ["Why do silver prices change?", "Silver prices move with the market. The price shown is for today, and we confirm it again on WhatsApp for large orders."]
 ],
 extraTitle: "Offers",
 extraPage: "offers",
 jobs: [
  ["Wedding season", "Free velvet gift box on every order", "This month"],
  ["Anklet week", "5% off on all anklets", "Till Sunday"],
  ["Return gifts", "Special rates on 20 or more silver pieces", "On enquiry"],
  ["Free polish", "Send any old Poonkavu piece for a free polish", "All year"]
 ],
 cases: [
  ["Dance debut, Bengaluru", "Temple jewellery set hired out for a Bharatanatyam debut", "Fitted on a video call and delivered a week before"],
  ["Wedding, Kochi", "30 silver toe ring sets as return gifts", "Each packed in a small velvet pouch"],
  ["Naming ceremony, Thrissur", "Baby bangles and anklets for 12 families", "Delivered together in matching gift boxes"]
 ],
 locations: [["Showroom", "Round South, Thrissur"], ["Workshop", "Kuriachira, Thrissur"]],
 posts: [
  ["How to keep silver jewellery shining", "Simple care at home with things you already have."],
  ["What does 925 stamped silver mean?", "A short guide before you buy silver online."],
  ["How to find your bangle size at home", "Measure with a thread in two minutes."]
 ],
 clients: ["Natya Dance School", "Round South Traders", "Kuriachira Artisans Group", "Kochi Wedding Planners", "Guruvayur Road Gifts", "Thrissur Ladies Association"]
};
