/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SignatureProduct, MenuCategory, Testimonial, GalleryItem } from "./types";

export const BRAND_STORY = {
  philosophy: "We believe in the slow, tactile art of baking. Each loaf is an act of commitment-honoring standard fermentation, wild cultures, and single-origin stoneground flours.",
  narrative: "Created in Nagpur, Essence Bakery & Cafe exists to bring the spirit of world-class viennoiserie and sourdough culture to Central India. Guided by the principles of patience and precise technique, we hand-roll our croissants over three days, nurture our sourdough wild yeast starters, and select micro-lot specialty coffees to achieve an exquisite balance of taste, crust, and crumb.",
  details: [
    { title: "24-Hour Fermentation", desc: "Our sourdough undergoes slow, cold maturation to unlock structural depth and nutritional balance." },
    { title: "3-Day Lamination", desc: "Our pastries are meticulously laminated with import butter, resulting in unmatched honeycombed flakiness." },
    { title: "Speciality Micro-lots", desc: "Our coffee beans are custom-roasted, sourcing seasonal Indian and international single-origin micro-lots." }
  ]
};

export const SIGNATURE_PRODUCTS: SignatureProduct[] = [
  {
    id: "sig_sourdough",
    name: "Classic Country Sourdough",
    tag: "The Foundation",
    description: "The signature loaf that defines Essence. Crafted from our wild starter, hand-shaped and steam-baked.",
    longDescription: "Our sourdough is a testament to natural fermentation. Utilizing organic, stone-milled flour and an 80% hydration ratio, the loaf undergoes a dual-retardation cycle in wicker bannetons. The result is a bold, caramelized, blistered crust with an airy, custard-like open crumb and a sophisticated, tangy profile.",
    price: "₹380",
    imageUrl: "/src/assets/images/sourdough_display_1781612501064.jpg",
    details: [
      { label: "Fermentation", value: "24 Hours" },
      { label: "Hydration", value: "80%" },
      { label: "Ingredients", value: "Organic Flour, Water, Sea Salt, Wild Starter" }
    ]
  },
  {
    id: "sig_croissant",
    name: "Artisan Butter Croissant",
    tag: "The Masterpiece",
    description: "Multi-layered viennoiserie crafted with dry butter and long-cold laminated dough.",
    longDescription: "Our croissants are inspired by premium French methods, folded over three days to produce 27 perfect layers of premium butter and elastic dough. Baked at precise heat curves to ensure a spectacular shatter-crisp exterior and a rich, airy feather-light honeycomb interior.",
    price: "₹240",
    imageUrl: "/src/assets/images/essence_bakery_hero_1781612483934.jpg",
    details: [
      { label: "Lamination", value: "27 Layers" },
      { label: "Flour", value: "French T55 Style" },
      { label: "Butter", value: "84% Butterfat Charentes-Poitou" }
    ]
  },
  {
    id: "sig_coffee",
    name: "Single-Origin Pour-Over",
    tag: "The Brew",
    description: "Precisely brewed filter coffee showcasing seasonal micro-lots from Chikmagalur.",
    longDescription: "We source our coffee directly from sustainable Indian estates. Brewed meticulously using v60 paper filters, we adjust water temperature and bloom variables weekly based on the degassing profile. Clean, elegant, highlighting notes of stone fruit, brown sugar, and dark orange zest.",
    price: "₹260",
    imageUrl: "/src/assets/images/specialty_coffee_pour_over_1781612518314.jpg",
    details: [
      { label: "Origin", value: "Chikmagalur / Monsooned Malabar" },
      { label: "Roast", value: "Medium-Light" },
      { label: "Method", value: "Hario V60 Precision Filter" }
    ]
  },
  {
    id: "sig_pizza",
    name: "Truffle & Forest Mushroom Sourdough Pizza",
    tag: "The Hearth",
    description: "48-hour slow-ferment sourdough base baked at 450°C, wild mushrooms, fresh burrata, and white truffle oil.",
    longDescription: "Bringing together baking precision and gourmet savory craft. Our pizzas feature an extra-matured sourdough crust with gorgeous leopard-spotting (cornicione). Topped with a minimalist layer of garlic cream, caramelized onions, hand-picked forest mushrooms, and creamy locally-produced burrata cheese, finished with clean cold-pressed truffle nectar.",
    price: "₹650",
    imageUrl: "/src/assets/images/sourdough_pizza_1781612553561.jpg",
    details: [
      { label: "Dough Maturation", value: "48 Hours" },
      { label: "Oven Temp", value: "450°C Hearth" },
      { label: "Hydration", value: "72% High-digestibility" }
    ]
  }
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "breakfast",
    name: "Breakfast Platters",
    iconName: "Egg",
    items: [
      { id: "b1", name: "The Essence Benedict", description: "Toasted country sourdough, house pork bacon or spinach, poached farm-eggs, warm brown-butter hollandaise.", price: "₹450", badge: "Chef's Choice", isSignature: true },
      { id: "b2", name: "Avocado & Ricotta Tartine", description: "Smashed Hass avocado, whipped herb-infused ricotta, pickled radishes, and toasted seeds on sourdough.", price: "₹380" },
      { id: "b3", name: "Artisan Bagel Platter", description: "Hand-rolled house bagels with cold smoke-salmon, whipped cream cheese, capers, and fresh dill.", price: "₹480" },
      { id: "b4", name: "Shakshuka Eggs", description: "Spiced San Marzano tomato broth, roasted bell peppers, fresh cilantro, feta crumble, with warm garlic baguettes.", price: "₹390" }
    ]
  },
  {
    id: "bakery",
    name: "Viennoiserie & Breads",
    iconName: "Bread",
    items: [
      { id: "ba1", name: "Almond Frangipane Croissant", description: "Twice-baked croissant, soaked in dark rum syrup, loaded with creamy rich almond frangipane.", price: "₹280", badge: "Best Seller" },
      { id: "ba2", name: "Valrhona Pain au Chocolat", description: "Elegant laminated pastry wrapped beautifully around two dark 70% Valrhona chocolate baking bars.", price: "₹260" },
      { id: "ba3", name: "Whole Wheat Walnut Sourdough", description: "Sourdough prepared with roasted premium walnuts and toasted stoneground wheat.", price: "₹390" },
      { id: "ba4", name: "Pistachio Rose Morning Bun", description: "Hand-twisted laminated brioche ribbon filled with green pistachios, baked, and glazed with rosewater.", price: "₹290" },
      { id: "ba5", name: "Gourmet Dark Sourdough Brownies", description: "Sea salt-dusted dense brownies baked using high-grade cocoa and organic sourdough culturediscard.", price: "₹220" }
    ]
  },
  {
    id: "coffee",
    name: "Specialty Coffee",
    iconName: "Coffee",
    items: [
      { id: "c1", name: "Double Shot Espresso", description: "Symmetric double pull, custom sweet-and-nutty medium roast profile.", price: "₹180" },
      { id: "c2", name: "Flat White", description: "Precision micro-foam velvet milk over a double shot ristretto base.", price: "₹230", isSignature: true },
      { id: "c3", name: "Espresso Tonic", description: "Iced double espresso layered floats smoothly over crisp Indian premium tonic and dehydrated lime.", price: "₹260", badge: "Organic" },
      { id: "c4", name: "Signature Cold Brew", description: "18-hour cold steeped single estate coffee served classic or over ice with clean citrus water notes.", price: "₹240" },
      { id: "c5", name: "Sea-Salt Iced Mocha", description: "Luxe dark chocolate mocha blended over ice, topped with a dash of fine Fleur de Sel cream foam.", price: "₹280" }
    ]
  },
  {
    id: "pizza",
    name: "Sourdough Pizzas",
    iconName: "Pizza",
    items: [
      { id: "p1", name: "San Marzano Margherita", description: "House sourdough base, whole San Marzano pomodoro sauce, buffalo mozzarella, fresh basil oil, sea salt.", price: "₹480" },
      { id: "p2", name: "Hot Honey & Spicy Pepperoni", description: "Spiced artisanal pepperoni curls, smoked mozzarella, dusted oregano, drizzled with sweet chili-infused organic nectar.", price: "₹590", isSignature: true },
      { id: "p3", name: "Roasted Artichoke & Pesto", description: "Woodland artichoke hearts, dynamic basil almond pesto, semi-dried red tomatoes, and baby rocket leaves.", price: "₹560" }
    ]
  },
  {
    id: "pasta",
    name: "Artisan Pastas",
    iconName: "FolderHeart",
    items: [
      { id: "pst1", name: "Wild Mushroom Tagliatelle", description: "Freshly-rolled pasta ribbons, glazed in a white-wine garlic cream butter, sautéed shiitake, and sourdough crunch.", price: "₹520", isSignature: true },
      { id: "pst2", name: "Slow-Cooked Tuscan Ragout", description: "Slow-simmered rich red tomato herb sauce, tossed with rigatoni, premium extra virgin drizzle, aged parmesan.", price: "₹490" },
      { id: "pst3", name: "Sourdough breadcrumb Pesto", description: "Rigatoni coated with toasted ground basil and garlic, loaded with golden garlic-roasted bread dust.", price: "₹470" }
    ]
  },
  {
    id: "sandwiches",
    name: "Gourmet Sandwiches",
    iconName: "Layers",
    items: [
      { id: "s1", name: "Smoked Turkey Croque Monsieur", description: "Premium sliced turkey, slow-cooked Gruyere cheese sauce, Dijon glaze, roasted inside our countryside sour bread.", price: "₹440", badge: "Signature" },
      { id: "s2", name: "Gourmet Caprese Panini", description: "Toasted seed bread with sweet tomatoes, fresh mozzarella balls, basil pesto spread, and aged balsamic glaze.", price: "₹380" },
      { id: "s3", name: "Slow-roasted Pulled Mushroom Melt", description: "Sourdough toast loaded with shredded savory wild mushrooms, cheddar cheese blend, and truffle oil marinade.", price: "₹410" }
    ]
  },
  {
    id: "desserts",
    name: "Fresh Patisserie",
    iconName: "Donut",
    items: [
      { id: "d1", name: "Madagascar Vanilla Crème Brûlée", description: "Creamy vanilla bean custard, blowtorched caramelized glass top, fresh farm berries.", price: "₹320" },
      { id: "d2", name: "Pistachio Rosewater Fruit Tart", description: "Buttery sweet shortcrust filled with pistachio almond cream and topped with glazed fresh seasonal fruit slices.", price: "₹340", isSignature: true },
      { id: "d3", name: "Luxe Espresso Tiramisu", description: "Specialty cold espresso-soaked ladyfingers, whipped light mascarpone sabayon, gourmet cocoa dusting.", price: "₹350", badge: "New" }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Aarav Sharma",
    role: "Specialty Coffee Enthusiast",
    text: "Nagpur has long needed an authentic bakery that takes fermentation seriously. Their country sourdough has the perfect crumb tension and acidity. The pour-overs are brewed with scientific absolute attention to details. Simply outstanding.",
    rating: 5
  },
  {
    id: "t2",
    name: "Meera Deshmukh",
    role: "Patisserie Critic",
    text: "The chocolate croissants here are reminiscent of high-end boulangeries in central Paris. The 27-layer lamination is visible, ultra-flaky, and absolutely delightful. Essence has truly raised the standard of pastry craft in Nagpur.",
    rating: 5
  },
  {
    id: "t3",
    name: "Rohan Kulkarni",
    role: "Regular Guest",
    text: "The Sourdough Pizza is a masterpiece—perfect blistered cornicione with superb chew. The atmosphere is warm, minimal, and premium. A true local gem at Laxmi Nagar.",
    rating: 5
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    imageUrl: "/src/assets/images/essence_bakery_hero_1781612483934.jpg",
    category: "VIENNOISERIE",
    title: "Croissant Perfection",
    subtitle: "27-layered butter pastry folds"
  },
  {
    id: "g2",
    imageUrl: "/src/assets/images/sourdough_display_1781612501064.jpg",
    category: "ARTISAN BREAD",
    title: "Blistered Sourdough",
    subtitle: "Woodfired profile sourdough crust"
  },
  {
    id: "g3",
    imageUrl: "/src/assets/images/specialty_coffee_pour_over_1781612518314.jpg",
    category: "BREWING",
    title: "Specialty Pour-Over",
    subtitle: "Precise water kinetics brewing"
  },
  {
    id: "g4",
    imageUrl: "/src/assets/images/sourdough_pizza_1781612553561.jpg",
    category: "SAVORY",
    title: "Mushroom Truffle Pizza",
    subtitle: "Leopard spotted wood-fired crust"
  },
  {
    id: "g5",
    imageUrl: "/src/assets/images/essence_cafe_interior_1781612535478.jpg",
    category: "AMBIENCE",
    title: "Wabi-Sabi Cafe Seating",
    subtitle: "Serene atmospheric spacing in Nagpur"
  }
];

export const ACCORDION_FAQS = [
  { question: "What makes sourdough different from normal bread?", answer: "Ordinary bread uses baker's yeast for speed. Our sourdough relies purely on a natural wild yeast sourdough starter of flour and water. This starter takes 24 to 48 hours of slow-ferment activity to break down gluten proteins, make the bread highly digestible, and cultivate complex artisan flavors." },
  { question: "Can we buy full sourdough loaves fresh daily?", answer: "Yes! Our master bakers finish baking the daily oven bakes by 8:30 AM every morning. We recommend pre-booking your loaves via WhatsApp or arriving early, as we bake in limited bespoke artisan micro-batches to maintain zero waste." },
  { question: "Do you roast your own coffee beans?", answer: "We partner directly with award-winning third-generation estates in Chikmagalur and Biligirirangana Hills to source custom roast parameters. This ensures our specialty single-origin microbatches degassing is perfectly tuned for our espresso bar and manual pour-over variables." },
  { question: "Do you organize events or coffee tastings?", answer: "Yes, we regularly host custom tasting sessions, sourdough-making masterclasses, and coffee cupping events in our Laxmi Nagar cafe location. Follow our social channels or contact our team via phone to book a private slot." }
];
