import type { GalleryImage, MenuCategory, OrderLink, Testimonial } from "@/types";
import { withVersion } from "@/lib/utils";

// This is a static export (GitHub Pages has no server to run API routes), so
// form submissions go straight to Formspree instead of a Next.js API route.
// Create two forms at https://formspree.io (free) and paste their endpoint
// IDs in here — everything else in the form code already works as-is.
export const formEndpoints = {
  reservation: "https://formspree.io/f/REPLACE_WITH_RESERVATION_FORM_ID",
  newsletter: "https://formspree.io/f/REPLACE_WITH_NEWSLETTER_FORM_ID",
};

export const site = {
  name: "Cafe Folha",
  tagline: "Continental favorites and Indian classics, all under one roof.",
  description:
    "A multi-cuisine cafe in Nagole serving Continental and Indian dishes alongside all-day coffee, shakes, and desserts.",
  phone: "+91 98765 43210",
  email: "hello@cafefolha.com",
  address: {
    line1: "12-1-571, Nagole - Bandlaguda Rd, Lalitha Nagar",
    line2: "Nagole, Hyderabad, Telangana 500068",
    mapsLink: "https://maps.app.goo.gl/hDivxfqvRCy6Vjwy5",
    embedSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.853071545818!2d78.56901757516454!3d17.370801683513594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9f004af237f3%3A0x7ad4bf9950f5c1dc!2sCafe%20Folha!5e0!3m2!1sen!2sin!4v1786629821459!5m2!1sen!2sin",
  },
  social: {
    instagram: "https://www.instagram.com/cafe_folha?igsh=MXhoZWgwbTRsY2g4dg==",
  },
  nav: [
    { label: "About", href: "#about" },
    { label: "Menu", href: "#menu" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reviews", href: "#testimonials" },
    { label: "Visit", href: "#location" },
  ],
};

export const orderLinks: OrderLink[] = [
  {
    name: "Swiggy",
    href: "https://www.swiggy.com/city/hyderabad/cafe-folha-kothapet-and-dilsukhnagar-rest1350530?utm_source=GooglePlaceOrder&utm_campaign=GoogleMap&is_retargeting=true&media_source=GooglePlaceOrder",
  },
  { name: "Zomato", href: "https://www.zomato.com/hyderabad/cafe-folha-nagole/order" },
  {
    name: "MagicPin",
    href: "https://magicpin.in/Hyderabad/Nagole/Restaurant/Cafe-Folha/store/17c9aa8?utm_campaign=starter_integration&tabType=delivery&rwg_token=AE37R_hIoVeiWUxnIm1aKhDOB7F7Se5N8WgjHW_6cgfrTJ1PpjHtFb8EpDqC_-8qM_r8fMXkvHJ3750NnIaGXlpWhgZE9xOwxA%3D%3D&utm_source=reserve_google&utm_medium=delivery",
  },
];

export const reservationLinks: OrderLink[] = [
  { name: "Reserve via Zomato", href: "https://www.zomato.com/hyderabad/cafe-folha-nagole/book" },
  {
    name: "Reserve via District",
    href: "https://www.district.in/dining/hyderabad/cafe-folha-nagole/book",
  },
  {
    name: "Reserve via EazyDiner",
    href: "https://www.eazydiner.com/hyderabad/cafe-folha-nagole-hyderabad-714377",
  },
];

export const hours = [
  { day: "Monday", hours: "11:00 AM – 11:00 PM" },
  { day: "Tuesday", hours: "11:00 AM – 11:00 PM" },
  { day: "Wednesday", hours: "11:00 AM – 11:00 PM" },
  { day: "Thursday", hours: "11:00 AM – 11:00 PM" },
  { day: "Friday", hours: "11:00 AM – 11:00 PM" },
  { day: "Saturday", hours: "11:00 AM – 11:00 PM" },
  { day: "Sunday", hours: "11:00 AM – 11:00 PM" },
];

export const menu: MenuCategory[] = [
  {
    id: "starters",
    label: "Starters",
    items: [
      {
        id: "paneer-tikka",
        name: "Paneer Tikka",
        description: "Char-grilled cottage cheese, tandoori spice, mint chutney.",
        price: 240,
        tags: ["vegetarian"],
      },
      {
        id: "chicken-65",
        name: "Chicken 65",
        description: "Hyderabad-style deep-fried chicken, curry leaf, red chili.",
        price: 260,
      },
      {
        id: "veg-manchurian",
        name: "Veg Manchurian",
        description: "Crisp vegetable dumplings tossed in a tangy Indo-Chinese sauce.",
        price: 220,
        tags: ["vegetarian"],
      },
      {
        id: "crispy-corn",
        name: "Crispy Corn",
        description: "Golden-fried corn, black pepper, spring onion.",
        price: 200,
        tags: ["vegan"],
      },
    ],
  },
  {
    id: "continental",
    label: "Continental",
    items: [
      {
        id: "grilled-chicken-steak",
        name: "Grilled Chicken Steak",
        description: "Herb-marinated chicken breast, pepper sauce, sautéed veg.",
        price: 380,
      },
      {
        id: "peri-peri-pasta",
        name: "Peri-Peri Chicken Pasta",
        description: "Penne tossed in a smoky peri-peri cream sauce.",
        price: 340,
      },
      {
        id: "margherita-pizza",
        name: "Margherita Pizza",
        description: "Wood-fired base, San Marzano tomato, fresh mozzarella, basil.",
        price: 320,
        tags: ["vegetarian"],
      },
      {
        id: "veg-au-gratin",
        name: "Vegetable Au Gratin",
        description: "Roasted vegetables baked under a cheese béchamel crust.",
        price: 280,
        tags: ["vegetarian"],
      },
    ],
  },
  {
    id: "indian",
    label: "Indian",
    items: [
      {
        id: "butter-chicken",
        name: "Butter Chicken",
        description: "Tandoori chicken simmered in a rich tomato-butter gravy.",
        price: 360,
      },
      {
        id: "paneer-butter-masala",
        name: "Paneer Butter Masala",
        description: "Cottage cheese in a velvety tomato-cashew gravy.",
        price: 320,
        tags: ["vegetarian", "contains-nuts"],
      },
      {
        id: "hyderabadi-biryani",
        name: "Hyderabadi Chicken Biryani",
        description: "Slow-cooked dum biryani, saffron, served with raita.",
        price: 340,
      },
      {
        id: "veg-biryani",
        name: "Vegetable Dum Biryani",
        description: "Seasonal vegetables, basmati rice, whole spices.",
        price: 280,
        tags: ["vegetarian"],
      },
      {
        id: "mutton-biryani",
        name: "Mutton Biryani",
        description: "Slow-cooked dum biryani, tender mutton, saffron, served with raita.",
        price: 420,
      },
    ],
  },
  {
    id: "beverages-desserts",
    label: "Beverages & Desserts",
    items: [
      {
        id: "cappuccino",
        name: "Cappuccino",
        description: "Freshly brewed espresso with steamed milk foam.",
        price: 150,
        tags: ["vegetarian"],
      },
      {
        id: "cold-coffee",
        name: "Cold Coffee with Ice Cream",
        description: "Chilled coffee blended with vanilla ice cream.",
        price: 180,
        tags: ["vegetarian"],
      },
      {
        id: "virgin-mojito",
        name: "Virgin Mojito",
        description: "Mint, lime, and soda over ice.",
        price: 160,
        tags: ["vegan"],
      },
      {
        id: "gulab-jamun",
        name: "Gulab Jamun (2 pcs)",
        description: "Warm milk-solid dumplings in cardamom-scented syrup.",
        price: 100,
        tags: ["vegetarian"],
      },
      {
        id: "chocolate-brownie",
        name: "Chocolate Brownie with Ice Cream",
        description: "Warm fudge brownie, vanilla ice cream, chocolate sauce.",
        price: 220,
        tags: ["vegetarian", "contains-nuts"],
      },
    ],
  },
];

export const gallery: GalleryImage[] = [
  {
    id: "g1",
    src: withVersion("/images/gallery-4.jpg"),
    alt: "Pepperoni Pizza with a melted cheese pull",
    width: 800,
    height: 800,
  },
  {
    id: "g2",
    src: withVersion("/images/gallery-1.jpg"),
    alt: "Garlic Knots, tossed in butter and herbs, served with dips",
    width: 800,
    height: 800,
  },
  {
    id: "g3",
    src: withVersion("/images/gallery-3.jpg"),
    alt: "Sizzling Brownie topped with vanilla ice cream",
    width: 800,
    height: 800,
  },
  {
    id: "g4",
    src: withVersion("/images/gallery-5.jpg"),
    alt: "Teriyaki Fried Rice with chicken and vegetables",
    width: 800,
    height: 800,
  },
  {
    id: "g5",
    src: withVersion("/images/gallery-8.jpg"),
    alt: "Chicken Biryani served in a wooden bowl",
    width: 800,
    height: 800,
  },
  {
    id: "g6",
    src: withVersion("/images/gallery-7.jpg"),
    alt: "White Sauce Pasta with broccoli, corn, and peppers",
    width: 800,
    height: 800,
  },
  {
    id: "g7",
    src: withVersion("/images/gallery-6.jpg"),
    alt: "Chocolate Milkshake topped with whipped cream and brownie",
    width: 800,
    height: 800,
  },
  {
    id: "g8",
    src: withVersion("/images/gallery-2.jpg"),
    alt: "Chicken Barbecue Pizza, fresh out of the oven",
    width: 800,
    height: 800,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Ananya Rao",
    role: "Regular, weekend dinners",
    quote:
      "Their Hyderabadi biryani is the real deal, and the peri-peri pasta my kids order every time is just as good. Rare to find both done this well under one roof.",
    rating: 5,
    avatar: withVersion("/images/testimonial-1.svg"),
  },
  {
    id: "t2",
    name: "Karthik Iyer",
    role: "Local food blogger",
    quote:
      "Cafe Folha doesn't pick a lane — the butter chicken is rich and proper, the pizza actually tastes wood-fired, and the desserts hold their own. A genuinely solid multi-cuisine spot.",
    rating: 5,
    avatar: withVersion("/images/testimonial-2.svg"),
  },
  {
    id: "t3",
    name: "Meera Nair",
    role: "Nagole local",
    quote:
      "Good wifi, better food — I've worked through everything from their biryani to their pasta and never been disappointed. It's become my go-to spot in Nagole.",
    rating: 4,
    avatar: withVersion("/images/testimonial-3.svg"),
  },
];
