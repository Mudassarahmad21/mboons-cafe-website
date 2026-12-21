import { reviewSchema } from "@/lib/schema";

export const REVIEWS_DEMO_NOTICE =
  "Demonstration preview entries: these sample dining notes illustrate the layout and categories until verified MB'OONs customer reviews are published.";

export const reviews = reviewSchema.array().parse([
  {
    id: "sample-review-coffee",
    name: "Sample Guest Note — Evening Coffee",
    date: "2026-10-12",
    displayDate: "Sample Entry",
    rating: 5,
    category: "Coffee & Tea",
    quote:
      "Stopped in after dinner on MM Alam Road for House Coffee and Kashmiri Tea. Smooth roast without bitterness, and the dining room stays genuinely calm even past midnight.",
    isDemo: true,
  },
  {
    id: "sample-review-pizza",
    name: "Sample Guest Note — Hearth Pizza",
    date: "2026-10-28",
    displayDate: "Sample Entry",
    rating: 5,
    category: "Pizza",
    quote:
      "The Malai Boti and Bihari Kabab pies have a light, blistered crust that holds up right to the last slice, especially paired with MB'OONs White and Herb Green dips.",
    isDemo: true,
  },
  {
    id: "sample-review-wraps",
    name: "Sample Guest Note — Wraps & Burgers",
    date: "2026-11-05",
    displayDate: "Sample Entry",
    rating: 5,
    category: "Shawarma & Burgers",
    quote:
      "Crispy Zinger Burger and a hot Paratha Roll served fresh instead of sitting under heat lamps. Easy spot to meet friends anywhere in Gulberg.",
    isDemo: true,
  },
  {
    id: "sample-review-atmosphere",
    name: "Sample Guest Note — Late-Night Table",
    date: "2026-11-19",
    displayDate: "Sample Entry",
    rating: 4,
    category: "Atmosphere",
    quote:
      "Warm cream and timber interior feels more thoughtful than typical fast-food spots—comfortable seating for working over a cappuccino or sharing a full meal until 2:00 AM.",
    isDemo: true,
  },
]);
