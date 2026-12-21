import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { cafe } from "@/content/cafe";
import { MotionProvider } from "@/components/animations/MotionProvider";
import { IntroLoader } from "@/components/animations/IntroLoader";
import { PageTransition } from "@/components/animations/PageTransition";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  icons: {
    icon: "/favicon.svg",
  },
  title: {
    default: "MB'OONs — Cafe, Coffee & Comfort Kitchen | Gulberg 2, Lahore",
    template: "%s | MB'OONs Lahore",
  },
  description:
    "MB'OONs on MM Alam Road, Gulberg 2, Lahore. Specialty coffee, shawarma, wraps, burgers, paratha rolls, wood-fired pizza, and house tea served daily 11:00 AM–2:00 AM.",
  keywords: [
    "MB'OONs",
    "MB'OONs Lahore",
    "MM Alam Road cafe",
    "Gulberg 2 restaurant",
    "coffee Lahore",
    "wood-fired pizza Lahore",
    "shawarma Gulberg",
  ],
  openGraph: {
    title: "MB'OONs — Cafe, Coffee & Comfort Kitchen | Gulberg 2, Lahore",
    description:
      "Specialty coffee, shawarma, burgers, paratha rolls, and hearth-baked pizza on MM Alam Road, Gulberg 2, Lahore.",
    type: "website",
    locale: "en_PK",
    siteName: "MB'OONs",
  },
  twitter: {
    card: "summary_large_image",
    title: "MB'OONs — Cafe & Restaurant | Gulberg 2, Lahore",
    description:
      "Open daily 11:00 AM–2:00 AM on MM Alam Road, Gulberg 2, Lahore.",
  },
};

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: cafe.name,
  description: cafe.tagline,
  telephone: cafe.phone,
  email: cafe.email,
  servesCuisine: ["Cafe", "Coffee", "Pizza", "Burgers", "Shawarma", "Tea"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "MM Alam Rd, Block P, Gulberg 2",
    addressLocality: "Lahore",
    addressCountry: "PK",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "11:00",
      closes: "02:00",
    },
  ],
  hasMap: cafe.mapsUrl,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(restaurantJsonLd),
          }}
        />
        <MotionProvider>
          <IntroLoader />
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>
          <AnnouncementBar />
          <Navbar />
          <main id="main-content">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <FloatingActions />
        </MotionProvider>
      </body>
    </html>
  );
}
