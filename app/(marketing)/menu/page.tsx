import type { Metadata } from "next";
import { menuCategories } from "@/content/menu";
import { MenuBrowser } from "@/components/sections/MenuBrowser";
import { ReservationCTA } from "@/components/sections/ReservationCTA";
import { TextReveal } from "@/components/animations/TextReveal";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore MB'OONs full Lahore menu: House Coffee, Shawarma & Wraps, Zinger & Anday Wala Burgers, Paratha Rolls, 12+ Pizzas, Kashmiri & Milk Tea, and House Sauces.",
};

type MenuPageProps = {
  searchParams: Promise<{ category?: string }>;
};

export default async function MenuPage({ searchParams }: MenuPageProps) {
  const params = await searchParams;
  const matchedCategory = menuCategories.find(
    (item) => item.toLowerCase() === params.category?.toLowerCase(),
  );
  const initialCategory = matchedCategory ?? "All";

  return (
    <>
      <section className="site-container pt-12 pb-10 sm:pt-16 sm:pb-14">
        <TextReveal immediate>
          <p className="editorial-kicker text-brown-muted mb-4">
            Daily 11:00 AM–2:00 AM
          </p>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1 className="font-display text-5xl leading-[0.94] font-medium tracking-[-0.03em] sm:text-7xl lg:text-8xl">
                The MB&apos;OONs Menu
              </h1>
              <p className="text-brown-muted mt-4 max-w-[58ch] text-base leading-relaxed sm:text-lg">
                From House Coffee and pistachio Kashmiri Tea to Paratha Rolls,
                char-grilled Shawarma, Zinger Burgers, and twelve hearth-baked
                pizzas paired with three signature house sauces.
              </p>
            </div>
          </div>
        </TextReveal>
      </section>

      <section className="site-container pb-16">
        <MenuBrowser initialCategory={initialCategory} />
      </section>

      <ReservationCTA
        eyebrow="Dine With Us"
        title="Ready to taste it fresh from the kitchen?"
      />
    </>
  );
}
