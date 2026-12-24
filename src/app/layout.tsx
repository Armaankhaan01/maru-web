import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://marudairy.com"),
  title: {
    default: "Maru Dairy — Fresh Milk & Dairy Delivery in Jhunjhunu, Rajasthan",
    template: "%s | Maru Dairy Jhunjhunu",
  },
  description:
    "Daily morning delivery of fresh milk (500 ml & 1 L), desi ghee, fresh curd, and chaach in Jhunjhunu, Rajasthan. Order local dairy delivery near you at marudairy.com.",
  keywords: [
    "milk delivery in Jhunjhunu",
    "milk delivery near me Jhunjhunu",
    "best dairy in Jhunjhunu",
    "fresh milk Jhunjhunu",
    "dairy near me Jhunjhunu",
    "desi ghee Jhunjhunu",
    "fresh curd Jhunjhunu",
    "chaach delivery Jhunjhunu",
    "Maru Dairy",
    "marudairy.com",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/images/logo.jpg", type: "image/jpeg" },
    ],
    shortcut: "/images/logo.jpg",
    apple: [
      { url: "/images/logo.jpg", type: "image/jpeg" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://marudairy.com",
    siteName: "Maru Dairy",
    title: "Maru Dairy — Fresh Milk & Dairy Delivery in Jhunjhunu",
    description:
      "Fresh milk, desi ghee, curd, and chaach delivered every morning across Jhunjhunu, Rajasthan.",
    images: [
      {
        url: "https://marudairy.com/images/hero-morning.jpg",
        width: 1200,
        height: 630,
        alt: "Maru Dairy — Fresh Milk, Desi Ghee, Curd & Chaach in Jhunjhunu",
      },
      {
        url: "https://marudairy.com/images/logo.jpg",
        width: 800,
        height: 800,
        alt: "Maru Dairy Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maru Dairy — Fresh Milk Delivery in Jhunjhunu",
    description:
      "Daily morning delivery of fresh milk, desi ghee, curd, and chaach across Jhunjhunu, Rajasthan.",
    images: ["https://marudairy.com/images/hero-morning.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://marudairy.com/#localbusiness",
  name: "Maru Dairy",
  url: "https://marudairy.com",
  image: "https://marudairy.com/images/logo.jpg",
  email: "support@marudairy.com",
  description:
    "Local morning delivery of fresh milk, desi ghee, fresh curd, and chaach in Jhunjhunu, Rajasthan.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jhunjhunu",
    addressRegion: "RJ",
    postalCode: "333001",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 28.1289,
    longitude: 75.3995,
  },
  areaServed: {
    "@type": "City",
    name: "Jhunjhunu",
    containedInPlace: {
      "@type": "State",
      name: "Rajasthan",
    },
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
      opens: "05:30",
      closes: "20:00",
    },
  ],
  priceRange: "₹",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="min-h-screen flex flex-col bg-maru-bg text-maru-text font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
