import type { StaticImageData } from "next/image";
import { menuItemSchema, menuCategoriesSchema } from "@/lib/schema";
import coffeeImage from "@/public/images/menu/coffee.webp";
import coffeeBarImage from "@/public/images/gallery/coffee-bar.webp";
import shawarmaImage from "@/public/images/menu/shawarma.webp";
import shawarmaGalleryImage from "@/public/images/gallery/shawarma.webp";
import wrapImage from "@/public/images/menu/wrap.webp";
import burgerImage from "@/public/images/menu/burger.webp";
import zingerBurgerImage from "@/public/images/menu/zinger-burger.jpg";
import burgerGalleryImage from "@/public/images/gallery/burger.webp";
import pizzaImage from "@/public/images/menu/pizza.webp";
import malaiPizzaImage from "@/public/images/menu/malai-pizza.jpg";
import pizzaGalleryImage from "@/public/images/gallery/pizza.webp";
import teaImage from "@/public/images/menu/tea.webp";
import teaGalleryImage from "@/public/images/gallery/tea.webp";
import kashmiriChaiImage from "@/public/images/menu/kashmiri-chai.jpg";
import sauceImage from "@/public/images/menu/sauce.webp";
import saucesTrioImage from "@/public/images/menu/sauces-trio.jpg";

export const menuCategories = menuCategoriesSchema.parse([
  "Coffee",
  "Shawarma & Wraps",
  "Burgers",
  "Rolls",
  "Pizza",
  "Tea",
  "Sauces",
]);

export type MenuCategory = (typeof menuCategories)[number];

export const MENU_PRICING_NOTE =
  "Displayed PKR prices are editable sample menu estimates in content/menu.ts; confirm final in-cafe pricing when ordering or booking.";

export type CategoryShowcase = {
  category: MenuCategory;
  shortLabel: string;
  subtitle: string;
  image: StaticImageData;
  imageAlt: string;
};

export const categoryShowcases: CategoryShowcase[] = [
  {
    category: "Coffee",
    shortLabel: "Coffee",
    subtitle: "Dialed-in espresso, house brews & silky milk pours",
    image: coffeeBarImage,
    imageAlt: "Latte art cups and iced coffee held over a wooden table",
  },
  {
    category: "Shawarma & Wraps",
    shortLabel: "Shawarma",
    subtitle: "Char-grilled chicken tucked into warm flatbread with herbs",
    image: shawarmaImage,
    imageAlt: "Chicken shawarma with crisp salad and house dressing",
  },
  {
    category: "Burgers",
    shortLabel: "Burgers",
    subtitle: "Crispy zingers, Anday Wala classics & toasted brioche buns",
    image: zingerBurgerImage,
    imageAlt: "Crispy fried chicken zinger burger with melted cheddar",
  },
  {
    category: "Rolls",
    shortLabel: "Rolls",
    subtitle: "Flaky griddled parathas layered with smoky fillings & chutney",
    image: wrapImage,
    imageAlt: "Freshly rolled chicken wraps with crisp greens and herbs",
  },
  {
    category: "Pizza",
    shortLabel: "Pizza",
    subtitle: "Twelve blistered-crust pies from Malai Boti to Margherita",
    image: malaiPizzaImage,
    imageAlt:
      "Blistered-crust Malai Boti pizza drizzled with white garlic sauce",
  },
  {
    category: "Tea",
    shortLabel: "Tea",
    subtitle: "Slow-simmered Kashmiri chai, doodh patti & fragrant green tea",
    image: kashmiriChaiImage,
    imageAlt: "Steaming cup of blush-pink Kashmiri tea topped with pistachios",
  },
];

type MenuItemInput = {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number;
  badge?: "Signature" | "Popular" | "Chef's Choice" | "House Blend";
  featured?: boolean;
  image: StaticImageData;
  imageAlt: string;
};

export const menuItems = menuItemSchema.array().parse([
  {
    id: "house-coffee",
    name: "House Coffee",
    category: "Coffee",
    description:
      "Balanced medium-dark roast brewed to order with toasted cocoa and warm caramel notes.",
    price: 350,
    badge: "House Blend",
    featured: true,
    image: coffeeImage,
    imageAlt: "House coffee served in ceramic cups among warm cafe greenery",
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    category: "Coffee",
    description:
      "Double ristretto pulled under dense, velvety microfoam with a delicate cocoa dust.",
    price: 550,
    badge: "Popular",
    image: coffeeBarImage,
    imageAlt: "Cappuccino with hand-poured latte art on dark saucer",
  },
  {
    id: "cafe-latte",
    name: "Cafe Latte",
    category: "Coffee",
    description:
      "Smooth double espresso folded into gently steamed whole milk for an easy afternoon pour.",
    price: 550,
    image: coffeeBarImage,
    imageAlt: "Cafe latte with rosetta foam art at the coffee bar",
  },
  {
    id: "espresso",
    name: "Espresso",
    category: "Coffee",
    description:
      "Focused single or double shot extracted hot for rich crema and crisp roast clarity.",
    price: 400,
    image: coffeeImage,
    imageAlt: "Freshly extracted espresso in a warm ceramic cup",
  },
  {
    id: "mocha",
    name: "Mocha",
    category: "Coffee",
    description:
      "Espresso, dark chocolate ganache, and steamed milk finished smooth without excess sweetness.",
    price: 600,
    image: coffeeImage,
    imageAlt: "Rich chocolate mocha topped with steamed microfoam",
  },
  {
    id: "chicken-shawarma",
    name: "Chicken Shawarma",
    category: "Shawarma & Wraps",
    description:
      "Spiced roasted chicken shaved warm onto pillowy pita with pickled crunch and MB'OONs White.",
    price: 550,
    badge: "Popular",
    featured: true,
    image: shawarmaImage,
    imageAlt: "Chicken shawarma packed with fresh salad and house garlic sauce",
  },
  {
    id: "chicken-wrap",
    name: "Chicken Wrap",
    category: "Shawarma & Wraps",
    description:
      "Tender grilled chicken strips, crisp greens, red onion, and herb sauce in a griddled tortilla.",
    price: 650,
    image: wrapImage,
    imageAlt: "Sliced chicken wrap filled with herbs and crisp cabbage",
  },
  {
    id: "zinger-shawarma",
    name: "Zinger Shawarma",
    category: "Shawarma & Wraps",
    description:
      "Crunchy golden fried fillet tucked inside toasted flatbread with Smoked Red drizzle.",
    price: 650,
    badge: "Signature",
    image: shawarmaGalleryImage,
    imageAlt: "Crispy zinger shawarma served on flatbread with herbs and fries",
  },
  {
    id: "anday-wala-burger",
    name: "Anday Wala Burger",
    category: "Burgers",
    description:
      "Lahore street-style comfort: spiced patty, fluffy griddled egg, crisp slaw, and Herb Green.",
    price: 450,
    badge: "Signature",
    image: burgerGalleryImage,
    imageAlt: "Layered gourmet burger on a wooden serving board",
  },
  {
    id: "zinger-burger",
    name: "Zinger Burger",
    category: "Burgers",
    description:
      "Shatter-crisp buttermilk chicken thigh, melted cheddar, crisp lettuce, and creamy white sauce.",
    price: 650,
    badge: "Popular",
    featured: true,
    image: zingerBurgerImage,
    imageAlt: "Golden crispy zinger chicken burger with cheddar on brioche bun",
  },
  {
    id: "classic-chicken-burger",
    name: "Classic Chicken Burger",
    category: "Burgers",
    description:
      "Char-grilled marinated chicken breast with ripe tomato, onion rings, and toasted sesame bun.",
    price: 600,
    image: burgerImage,
    imageAlt: "Layered chicken burger with lettuce, tomato, and house dressing",
  },
  {
    id: "paratha-roll",
    name: "Paratha Roll",
    category: "Rolls",
    description:
      "Flaky pan-griddled paratha wrapped around spiced chicken, crisp onion, and fresh mint chutney.",
    price: 450,
    badge: "Popular",
    featured: true,
    image: wrapImage,
    imageAlt:
      "Freshly rolled paratha wrap sliced to show herb and chicken filling",
  },
  {
    id: "zinger-paratha-roll",
    name: "Zinger Paratha Roll",
    category: "Rolls",
    description:
      "Crunchy fried zinger strips rolled hot in buttery paratha with garlic mayo and pickled chili.",
    price: 600,
    image: shawarmaImage,
    imageAlt: "Crispy chicken paratha roll with fresh greens and sauce",
  },
  {
    id: "bbq-roll",
    name: "BBQ Roll",
    category: "Rolls",
    description:
      "Smoky charcoal-kissed chicken tikka folded into warm flatbread with Herb Green sauce.",
    price: 550,
    image: wrapImage,
    imageAlt: "BBQ chicken roll wrapped with red cabbage and fresh coriander",
  },
  {
    id: "malai-boti-pizza",
    name: "Malai Boti",
    category: "Pizza",
    description:
      "Cream-marinated grilled chicken, red onions, mozzarella, fresh cilantro, and garlic cream drizzle.",
    price: 1450,
    badge: "Chef's Choice",
    featured: true,
    image: malaiPizzaImage,
    imageAlt:
      "Wood-fired Malai Boti pizza on wooden board with white sauce drizzle",
  },
  {
    id: "bihari-kabab-pizza",
    name: "Bihari Kabab",
    category: "Pizza",
    description:
      "Slow-spiced smoky Bihari strips over rich tomato base, mozzarella, jalapeno, and charred onion.",
    price: 1550,
    badge: "Signature",
    image: malaiPizzaImage,
    imageAlt: "Bihari Kabab artisan pizza baked with blistered crust",
  },
  {
    id: "crown-crust-pizza",
    name: "Crown Crust",
    category: "Pizza",
    description:
      "Stuffed golden crust pockets crowned with savory kabab bites, bell peppers, olives, and cheese.",
    price: 1750,
    badge: "Popular",
    image: pizzaImage,
    imageAlt: "Crown Crust specialty pizza baked golden with melted mozzarella",
  },
  {
    id: "lazania-pizza",
    name: "Lazania",
    category: "Pizza",
    description:
      "Layered spiced minced meat, creamy bechamel accents, tomato ragu, and bubbly baked cheddar-mozzarella.",
    price: 1550,
    image: pizzaGalleryImage,
    imageAlt: "Hearth-baked Lazania pizza straight from the oven on oak peel",
  },
  {
    id: "fajita-pizza",
    name: "Fajita",
    category: "Pizza",
    description:
      "Seared fajita-spiced chicken, sweet bell peppers, caramelized onion, and oregano over mozzarella.",
    price: 1450,
    image: pizzaImage,
    imageAlt: "Chicken Fajita pizza topped with roasted peppers and herbs",
  },
  {
    id: "tandoori-pizza",
    name: "Tandoori",
    category: "Pizza",
    description:
      "Bold tandoori-roasted chicken chunks, red onions, sweet corn, and smoky tomato sauce.",
    price: 1500,
    image: malaiPizzaImage,
    imageAlt: "Tandoori chicken pizza with blistered crust and fresh herbs",
  },
  {
    id: "supreme-pizza",
    name: "Supreme",
    category: "Pizza",
    description:
      "Our everything pie: seasoned chicken, pepperoni slices, mushrooms, black olives, and peppers.",
    price: 1650,
    image: pizzaGalleryImage,
    imageAlt: "Supreme loaded pizza baked in a wood-fired stone oven",
  },
  {
    id: "pepperoni-pizza",
    name: "Pepperoni",
    category: "Pizza",
    description:
      "Crisp cupped halal beef pepperoni over bright crushed tomatoes and stretched whole-milk mozzarella.",
    price: 1550,
    image: pizzaImage,
    imageAlt: "Classic pepperoni pizza with blistered crust and melted cheese",
  },
  {
    id: "margherita-pizza",
    name: "Margherita",
    category: "Pizza",
    description:
      "Crushed San Marzano-style tomato, fresh mozzarella pulls, basil leaves, and olive oil finish.",
    price: 1250,
    image: pizzaGalleryImage,
    imageAlt: "Classic Margherita pizza with basil leaves on a wooden peel",
  },
  {
    id: "chicken-tikka-pizza",
    name: "Chicken Tikka",
    category: "Pizza",
    description:
      "Lahori favorite with smoky tikka cubes, crisp onion rings, green chilies, and melted cheese.",
    price: 1500,
    image: malaiPizzaImage,
    imageAlt: "Chicken Tikka pizza garnished with fresh coriander",
  },
  {
    id: "cheese-lover-pizza",
    name: "Cheese Lover",
    category: "Pizza",
    description:
      "Four-cheese blend of mozzarella, sharp cheddar, parmesan, and cream cheese on crisp crust.",
    price: 1450,
    image: pizzaGalleryImage,
    imageAlt: "Golden bubbly cheese pizza served warm on timber board",
  },
  {
    id: "veggie-pizza",
    name: "Veggie",
    category: "Pizza",
    description:
      "Charred mushrooms, sweet bell peppers, black olives, sweet corn, and fresh garden oregano.",
    price: 1350,
    image: pizzaImage,
    imageAlt: "Garden vegetable pizza with fresh herbs and melted mozzarella",
  },
  {
    id: "milk-tea",
    name: "Milk Tea",
    category: "Tea",
    description:
      "Strong black tea leaves simmered slowly with full-cream milk and a hint of crushed cardamom.",
    price: 250,
    badge: "Popular",
    image: teaGalleryImage,
    imageAlt: "Warm ceramic cup of doodh patti milk tea served with cookies",
  },
  {
    id: "green-tea",
    name: "Green Tea",
    category: "Tea",
    description:
      "Light, aromatic Peshawar-style green tea steeped with whole cardamom pods and lemon zest.",
    price: 250,
    image: teaImage,
    imageAlt: "Steaming cup of aromatic green tea on a wooden coaster",
  },
  {
    id: "kashmiri-tea",
    name: "Kashmiri Tea",
    category: "Tea",
    description:
      "Velvety blush-pink noon chai finished with crushed green pistachios, almonds, and warm spice.",
    price: 350,
    badge: "Signature",
    featured: true,
    image: kashmiriChaiImage,
    imageAlt: "Blush-pink Kashmiri tea garnished with pistachios and almonds",
  },
  {
    id: "mboons-white-sauce",
    name: "MB'OONs White",
    category: "Sauces",
    description:
      "Silky roasted-garlic and cracked-pepper house emulsion crafted for shawarmas, fries, and crust edges.",
    price: 80,
    badge: "Signature",
    image: saucesTrioImage,
    imageAlt:
      "Three signature dipping bowls featuring MB'OONs White garlic sauce",
  },
  {
    id: "smoked-red-sauce",
    name: "Smoked Red",
    category: "Sauces",
    description:
      "Charred red chili, roasted tomato, and warm smoked paprika dip with a lingering gentle heat.",
    price: 80,
    image: sauceImage,
    imageAlt: "Rich smoked red chili dipping sauce with fresh herbs",
  },
  {
    id: "herb-green-sauce",
    name: "Herb Green",
    category: "Sauces",
    description:
      "Bright garden mint, fresh coriander, green chili, and whipped yogurt blended fresh every morning.",
    price: 80,
    image: saucesTrioImage,
    imageAlt:
      "Vibrant green mint and coriander dipping sauce alongside house dips",
  },
] satisfies MenuItemInput[]);
