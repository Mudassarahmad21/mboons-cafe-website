import { faqItemSchema } from "@/lib/schema";

export const faqItems = faqItemSchema.array().parse([
  {
    id: "hours-late-night",
    question: "What are MB'OONs opening hours?",
    answer:
      "We are open seven days a week from 11:00 AM to 2:00 AM, serving espresso, tea, shawarmas, burgers, paratha rolls, and freshly baked pizza from midday through late night.",
    scope: "general",
  },
  {
    id: "location-gulberg",
    question: "Where exactly in Lahore are you located?",
    answer:
      "Find us on MM Alam Road, Block P, Gulberg 2, Lahore. You can open direct Google Maps directions from the Contact page or footer.",
    scope: "general",
  },
  {
    id: "signature-dishes",
    question: "What is MB'OONs best known for on the menu?",
    answer:
      "Guests frequently pair our House Coffee or Kashmiri Tea with Chicken Shawarma, Paratha Rolls, Zinger Burgers, and specialty pizzas like Malai Boti and Bihari Kabab—served alongside our three house dips (MB'OONs White, Smoked Red, and Herb Green).",
    scope: "general",
  },
  {
    id: "reservation-confirmation",
    question: "How are table reservations confirmed?",
    answer:
      "Submitting the online form logs your requested date, time, and party size so our Gulberg team can follow up by phone or WhatsApp to confirm table availability.",
    scope: "reservations",
  },
  {
    id: "walk-ins-groups",
    question: "Do you accept walk-ins and larger group tables?",
    answer:
      "Yes—walk-ins are welcome daily. Our online form supports parties of 1 to 12 guests; for larger gatherings or private table setups, please call or WhatsApp +923049750253 directly.",
    scope: "reservations",
  },
  {
    id: "menu-pricing-note",
    question: "Are the menu prices shown online final?",
    answer:
      "Online menu prices are editable sample PKR figures in our site catalog so visitors can browse categories and plan ahead; our cafe counter always reflects current seasonal pricing.",
    scope: "general",
  },
]);
