export const site = {
  name: "SpicyVenue",
  tagline: "Exceptional food. Memorable moments.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, ""),
};
export const navigation = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/about" },
  { label: "Our Menu", href: "/menu" },
  { label: "Catering", href: "/catering" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];
export const services = [
  {
    slug: "corporate",
    title: "Corporate Catering",
    subtitle: "Good food for great teams",
    description:
      "Thoughtfully planned breakfast, lunch and event meals for offices, meetings and workplace celebrations.",
    image: "/images/corporate.webp",
    icon: "building",
    color: "green",
    options: [
      "Office lunch programmes",
      "Meetings & conferences",
      "Employee celebrations",
      "Packed or buffet meals",
    ],
  },
  {
    slug: "hostel",
    title: "Hostel Catering",
    subtitle: "Everyday comfort, on the table",
    description:
      "Flexible, rotating meal plans for students, residents and institutional dining.",
    image: "/images/breakfast.webp",
    icon: "home",
    color: "orange",
    options: [
      "Breakfast, lunch & dinner",
      "Rotating weekly menus",
      "Institutional dining",
      "Custom meal schedules",
    ],
  },
  {
    slug: "wedding",
    title: "Wedding Catering",
    subtitle: "Feasts for unforgettable moments",
    description:
      "Celebrate with beautifully presented regional favourites, traditional meals and curated buffet experiences.",
    image: "/images/wedding.webp",
    icon: "heart",
    color: "red",
    options: [
      "Wedding day feasts",
      "Engagements & receptions",
      "Traditional serving",
      "Custom buffet menus",
    ],
  },
  {
    slug: "events",
    title: "Private Events",
    subtitle: "Make every occasion delicious",
    description:
      "From birthdays to family gatherings, create a menu that feels right for the people and the occasion.",
    image: "/images/thali.webp",
    icon: "party",
    color: "orange",
    options: [
      "Birthdays & anniversaries",
      "Housewarming functions",
      "Family gatherings",
      "Private celebrations",
    ],
  },
  {
    slug: "festivals",
    title: "Festival Catering",
    subtitle: "Traditions worth sharing",
    description:
      "Bring people together over seasonal favourites and celebratory regional meals.",
    image: "/images/biryani.webp",
    icon: "sparkles",
    color: "green",
    options: [
      "Traditional festivities",
      "Community gatherings",
      "Seasonal menus",
      "Custom vegetarian spreads",
    ],
  },
];
export const categories = [
  {
    slug: "south-indian",
    name: "South Indian",
    image: "/images/breakfast.webp",
  },
  { slug: "andhra", name: "Andhra Specials", image: "/images/thali.webp" },
  { slug: "north-indian", name: "North Indian", image: "/images/paneer.webp" },
  { slug: "breakfast", name: "Breakfast", image: "/images/breakfast.webp" },
  { slug: "vegetarian", name: "Vegetarian", image: "/images/veg-thali.webp" },
  {
    slug: "non-vegetarian",
    name: "Non-Vegetarian",
    image: "/images/biryani.webp",
  },
];
export const menu = [
  {
    id: "thali",
    name: "Andhra Festive Thali",
    category: "andhra",
    type: "vegetarian",
    image: "/images/veg-thali.webp",
    description:
      "A generous regional spread with rice, dal, seasonal vegetables, accompaniments and chutneys.",
  },
  {
    id: "idli",
    name: "Idli & Sambar",
    category: "breakfast",
    type: "vegetarian",
    image: "/images/idli.webp",
    description:
      "Soft steamed idlis served with warming sambar and fresh coconut chutney.",
  },
  {
    id: "dosa",
    name: "Traditional Dosa",
    category: "south-indian",
    type: "vegetarian",
    image: "/images/dosa.webp",
    description: "Golden, crisp dosa with sambar and a selection of chutneys.",
  },
  {
    id: "biryani",
    name: "Hyderabadi Dum Biryani",
    category: "andhra",
    type: "non-vegetarian",
    image: "/images/biryani.webp",
    description:
      "Aromatic rice layered with spices and chicken, served with raita.",
  },
  {
    id: "veg-biryani",
    name: "Vegetable Biryani",
    category: "north-indian",
    type: "vegetarian",
    image: "/images/veg-biryani.webp",
    description:
      "Fragrant rice, seasonal vegetables and a balanced blend of spices.",
  },
  {
    id: "lunch",
    name: "Everyday Veg Meal",
    category: "south-indian",
    type: "vegetarian",
    image: "/images/corporate.webp",
    description:
      "A balanced lunch selection with rice, dal, vegetables and seasonal sides.",
  },
  {
    id: "paneer",
    name: "North Indian Paneer Meal",
    category: "north-indian",
    type: "vegetarian",
    image: "/images/paneer.webp",
    description:
      "A comforting combination of paneer curry, breads, rice and fragrant spices.",
  },
  {
    id: "chicken",
    name: "Andhra Chicken Curry",
    category: "andhra",
    type: "non-vegetarian",
    image: "/images/chicken.webp",
    description:
      "Regional-style chicken curry with aromatic spices and a rich, satisfying gravy.",
  },
];
export const gallery = [
  {
    title: "A feast of regional flavours",
    category: "Food",
    image: "/images/thali.webp",
  },
  {
    title: "A celebration table",
    category: "Events",
    image: "/images/wedding.webp",
  },
  {
    title: "Corporate lunch inspiration",
    category: "Corporate",
    image: "/images/corporate.webp",
  },
  {
    title: "From the kitchen",
    category: "Kitchen",
    image: "/images/kitchen.webp",
  },
  {
    title: "Aromatic biryani",
    category: "Food",
    image: "/images/biryani.webp",
  },
  {
    title: "Traditional breakfast",
    category: "Food",
    image: "/images/breakfast.webp",
  },
];
export const faqs = [
  {
    q: "What kind of catering can I enquire about?",
    a: "SpicyVenue is designed for corporate meal programmes, hostel dining, weddings, private celebrations and festivals. Share your requirements to discuss the right service.",
  },
  {
    q: "Can the menu be customised?",
    a: "Yes. Use the quotation form to specify cuisine, dietary preferences, service style and any particular dishes. Final availability will be confirmed during planning.",
  },
  {
    q: "Do you offer vegetarian and non-vegetarian options?",
    a: "The sample menu includes both. Tell us about your dietary needs, allergies and separate preparation requirements so they can be evaluated before confirmation.",
  },
  {
    q: "How do I get a catering quotation?",
    a: "Complete the quotation form with the event date, location, guest count, menu preferences and contact details. Pricing depends on the confirmed menu and services.",
  },
  {
    q: "Can I arrange recurring meals for an office or hostel?",
    a: "Yes, the service enquiry supports daily and recurring meal programmes. Include the number of people, preferred schedule and dietary needs.",
  },
  {
    q: "How early should I plan my event?",
    a: "Share your preferred date as early as possible. Availability, lead time and minimum order requirements need to be confirmed for each event.",
  },
];
export const processSteps = [
  ["Tell us your occasion", "Share the date, location and gathering size."],
  ["Choose your flavours", "Explore cuisines and personalise your menu."],
  ["Plan the details", "Discuss dietary needs and the service style."],
  ["Review your quote", "Confirm the scope and final arrangements."],
  ["Enjoy the gathering", "Bring your people together around good food."],
];
