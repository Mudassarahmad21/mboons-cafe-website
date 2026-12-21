import type { StaticImageData } from "next/image";
import { galleryImageSchema } from "@/lib/schema";
import heroSpreadImage from "@/public/images/hero/hero-spread.jpg";
import cafeImage from "@/public/images/gallery/cafe-interior.webp";
import coffeeImage from "@/public/images/gallery/coffee-bar.webp";
import shawarmaImage from "@/public/images/gallery/shawarma.webp";
import pizzaImage from "@/public/images/gallery/pizza.webp";
import burgerImage from "@/public/images/gallery/burger.webp";
import tableImage from "@/public/images/gallery/cafe-table.webp";
import teaImage from "@/public/images/gallery/tea.webp";
import kitchenCraftImage from "@/public/images/about/kitchen-craft.jpg";
import malaiPizzaImage from "@/public/images/menu/malai-pizza.jpg";
import zingerBurgerImage from "@/public/images/menu/zinger-burger.jpg";
import kashmiriChaiImage from "@/public/images/menu/kashmiri-chai.jpg";
import saucesTrioImage from "@/public/images/menu/sauces-trio.jpg";

export type GalleryCategory =
  "Food" | "Coffee & Tea" | "Atmosphere" | "Kitchen";

export type GalleryImage = {
  id: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  aspect: "landscape" | "portrait" | "square";
  image: StaticImageData;
  alt: string;
};

export const galleryCategories: readonly ("All" | GalleryCategory)[] = [
  "All",
  "Food",
  "Coffee & Tea",
  "Atmosphere",
  "Kitchen",
];

export const galleryImages = galleryImageSchema.array().parse([
  {
    id: "hero-table-spread",
    title: "The Evening Table",
    caption:
      "Latte pours, blistered shawarma, crispy zinger, and our three house dipping sauces shared at dusk.",
    category: "Food",
    aspect: "landscape",
    image: heroSpreadImage,
    alt: "Candlelit wooden table spread with latte art, shawarma, crispy burger, and house dips",
  },
  {
    id: "cafe-interior",
    title: "Gulberg 2 Espresso Bar",
    caption:
      "Warm timber tables, dark ironwork, and an open coffee counter built for slow mornings and late nights.",
    category: "Atmosphere",
    aspect: "landscape",
    image: cafeImage,
    alt: "Warmly lit MB'OONs cafe interior with wooden tables and espresso bar",
  },
  {
    id: "kitchen-craft",
    title: "Hand-Stretched Dough",
    caption:
      "Every pizza crust starts with cold-fermented dough stretched by hand beside our glowing hearth.",
    category: "Kitchen",
    aspect: "landscape",
    image: kitchenCraftImage,
    alt: "Baker stretching fresh pizza dough on a flour-dusted oak counter in front of brick oven",
  },
  {
    id: "coffee-bar",
    title: "Three Pours at the Bar",
    caption:
      "Silky rosetta lattes and chilled espresso over ice, pulled fresh from 11:00 AM until 2:00 AM.",
    category: "Coffee & Tea",
    aspect: "square",
    image: coffeeImage,
    alt: "Three coffee drinks with latte art and iced coffee held over a wooden table",
  },
  {
    id: "malai-boti-board",
    title: "Malai Boti Hearth Pie",
    caption:
      "Charred cream-marinated chicken, red onion rings, cilantro, and MB'OONs White garlic drizzle.",
    category: "Food",
    aspect: "square",
    image: malaiPizzaImage,
    alt: "Blistered Malai Boti fusion pizza with cilantro and white sauce drizzle",
  },
  {
    id: "zinger-crunch",
    title: "Brioche & Crunch",
    caption:
      "Golden buttermilk chicken layered with cheddar, crisp lettuce, and toasted sesame brioche.",
    category: "Food",
    aspect: "square",
    image: zingerBurgerImage,
    alt: "Crispy chicken zinger burger with melted cheddar on walnut board",
  },
  {
    id: "kashmiri-chai-cup",
    title: "Kashmiri Noon Chai",
    caption:
      "Slow-simmered blush chai crowned with crushed green pistachios and slivered almonds.",
    category: "Coffee & Tea",
    aspect: "square",
    image: kashmiriChaiImage,
    alt: "Steaming cup of pink Kashmiri tea topped with pistachios on linen",
  },
  {
    id: "sauces-trio",
    title: "House Sauce Trio",
    caption:
      "MB'OONs White garlic, Smoked Red chili, and fresh Herb Green chutney mixed daily in-house.",
    category: "Kitchen",
    aspect: "square",
    image: saucesTrioImage,
    alt: "Three ceramic bowls holding white garlic, smoked red, and herb green sauces",
  },
  {
    id: "cafe-table",
    title: "Late-Night Dining Room",
    caption:
      "Intimate round tables and soft amber lighting welcoming groups and solo coffee drinkers alike.",
    category: "Atmosphere",
    aspect: "landscape",
    image: tableImage,
    alt: "Cafe dining room arranged with wooden tables and dark upholstered chairs",
  },
  {
    id: "shawarma-platter",
    title: "Flatbread Shawarma",
    caption:
      "Char-seared chicken with crisp red onion, parsley, and warm pita straight off the griddle.",
    category: "Food",
    aspect: "landscape",
    image: shawarmaImage,
    alt: "Chicken shawarma served on flatbread with fresh vegetables",
  },
  {
    id: "wood-fired-pizza",
    title: "Straight From the Stone",
    caption:
      "High-heat baking gives every Margherita and Tikka pie a crisp, airy blistered rim.",
    category: "Kitchen",
    aspect: "landscape",
    image: pizzaImage,
    alt: "Wood-fired pizza with tomato, melted mozzarella, and basil on wooden peel",
  },
  {
    id: "burger-board",
    title: "House Classics",
    caption:
      "Pressed patties, fresh greens, and seeded buns served hot on carved timber boards.",
    category: "Food",
    aspect: "landscape",
    image: burgerImage,
    alt: "Burger with crisp greens and tomato on a toasted seeded bun",
  },
  {
    id: "milk-tea-break",
    title: "Afternoon Chai & Biscuits",
    caption:
      "Classic doodh patti poured hot for unhurried catch-ups on MM Alam Road.",
    category: "Coffee & Tea",
    aspect: "landscape",
    image: teaImage,
    alt: "A warm white ceramic cup of milk tea beside crisp cookies",
  },
] satisfies GalleryImage[]);
