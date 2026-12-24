import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Reveal } from "@/components/Reveal";

interface ProductCard {
  id: string;
  name: string;
  image: string;
  alt: string;
  description: string;
  note: string;
}

const PRODUCTS: ProductCard[] = [
  {
    id: "milk",
    name: "Fresh Milk",
    image: "/images/milk-bottle.jpg",
    alt: "Maru Dairy Fresh Milk",
    description:
      "Daily morning milk delivered fresh to your doorstep in Jhunjhunu.",
    note: "Available in 500 ml & 1 L",
  },
  {
    id: "ghee",
    name: "Desi Ghee",
    image: "/images/ghee-jar.jpg",
    alt: "Maru Dairy Desi Ghee",
    description:
      "Pure desi ghee for everyday home cooking, delivered with your morning order.",
    note: "Morning delivery",
  },
  {
    id: "curd",
    name: "Fresh Curd",
    image: "/images/curd-tub.jpg",
    alt: "Maru Dairy Fresh Curd",
    description: "Fresh, thick curd delivered chilled to your doorstep.",
    note: "Morning delivery",
  },
  {
    id: "chaach",
    name: "Chaach",
    image: "/images/chaach-bottle.jpg",
    alt: "Maru Dairy Chaach",
    description:
      "Fresh, light buttermilk delivered chilled for your daily meals.",
    note: "Morning delivery",
  },
];

const CHARTER = [
  {
    title: "Chilled Morning Chain",
    text: "Handled cold from morning dispatch to your doorstep so freshness stays intact.",
  },
  {
    title: "Honest Daily Supply",
    text: "Straightforward, everyday household dairy staples without gimmicks or artificial additives.",
  },
  {
    title: "Punctual by 8:00 AM",
    text: "Consistent early-morning doorstep drops across serviceable Jhunjhunu colonies.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Pick Your Daily Staples",
    text: "Select Fresh Milk (500 ml or 1 L), Desi Ghee, Fresh Curd, or Chaach.",
  },
  {
    step: "02",
    title: "Set Your Morning Schedule",
    text: "Order once or set a Daily or Alternate-Day plan. Edit or pause before 10:00 PM.",
  },
  {
    step: "03",
    title: "Chilled Morning Delivery",
    text: "Delivered to your doorstep between 5:30 AM and 8:00 AM across Jhunjhunu.",
  },
];

const FAQS = [
  {
    q: "Where does Maru Dairy deliver in Jhunjhunu?",
    a: "We deliver across serviceable residential neighborhoods in Jhunjhunu, Rajasthan, including Housing Board, Basant Vihar, Indra Nagar, Station Road, Collectorate area, and nearby colonies.",
  },
  {
    q: "What are the morning milk delivery timings?",
    a: "Morning deliveries run daily between 5:30 AM and 8:00 AM. You can edit or pause your next morning order before 10:00 PM.",
  },
  {
    q: "What products can I order from Maru Dairy?",
    a: "You can order Fresh Milk (500 ml and 1 L), Desi Ghee, Fresh Curd, and Chaach for daily, alternate-day, or one-time doorstep delivery.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function HomePage() {
  return (
    <div className="overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Full-Width Editorial Hero */}
      <section className="relative bg-maru-primary text-white">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-maru-accent">
                Jhunjhunu &bull; Shekhawati
              </p>

              <h1 className="text-3xl font-bold tracking-tight sm:text-5xl leading-[1.12]">
                Pure Dairy, Delivered Every Morning.
              </h1>

              <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                Maru Dairy brings Fresh Milk, Desi Ghee, Fresh Curd, and Chaach
                to your doorstep across Jhunjhunu—with simple subscriptions and
                dependable early-morning delivery.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href="#products"
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-maru-accent px-6 py-3.5 text-sm font-bold text-maru-text transition-opacity hover:opacity-95"
                >
                  Explore Essentials
                </a>
                <a
                  href="#story"
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                >
                  Our Promise
                </a>
              </div>
            </div>

            <div className="md:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-maru-accent/50 shadow-xl">
                <Image
                  src="/images/hero-morning.jpg"
                  alt="Maru Dairy morning milk, ghee, curd, and chaach in Jhunjhunu"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Promise Strip */}
      <section className="border-b border-maru-border bg-maru-surface">
        <div className="mx-auto grid max-w-5xl grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-maru-border">
          <div className="px-4 py-5 text-center">
            <p className="text-sm font-bold text-maru-primary">5:30 – 8:00 AM</p>
            <p className="mt-0.5 text-xs text-maru-muted">Morning Delivery</p>
          </div>
          <div className="px-4 py-5 text-center">
            <p className="text-sm font-bold text-maru-primary">Chilled Handling</p>
            <p className="mt-0.5 text-xs text-maru-muted">Fresh Every Day</p>
          </div>
          <div className="px-4 py-5 text-center">
            <p className="text-sm font-bold text-maru-primary">10:00 PM Cut-Off</p>
            <p className="mt-0.5 text-xs text-maru-muted">Pause Anytime</p>
          </div>
          <div className="px-4 py-5 text-center">
            <p className="text-sm font-bold text-maru-primary">Prepaid Wallet</p>
            <p className="mt-0.5 text-xs text-maru-muted">Transparent Billing</p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 space-y-16">
        {/* Product Catalog — Snap-Scroll on Mobile, 2x2 Grid on Tablet/Desktop */}
        <section id="products" className="scroll-mt-20 space-y-6">
          <Reveal>
            <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-maru-accent">
                  Our Essentials
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-maru-text">
                  Four Pure Dairy Staples
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-maru-muted">
                Swipe on mobile or browse below &bull; Delivered across Jhunjhunu.
              </p>
            </div>
          </Reveal>

          <div className="flex sm:grid sm:grid-cols-2 gap-4 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0">
            {PRODUCTS.map((product, index) => (
              <Reveal
                key={product.id}
                delayMs={index * 70}
                className="w-[82vw] max-w-[340px] sm:w-auto sm:max-w-none shrink-0 snap-center"
              >
                <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-maru-border bg-maru-surface transition-all hover:border-maru-primary/40 hover:shadow-sm">
                  <div>
                    <div className="relative aspect-[4/3] w-full bg-maru-bg p-4">
                      <Image
                        src={product.image}
                        alt={product.alt}
                        fill
                        className="object-contain p-4 transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="p-5 sm:p-6 space-y-2">
                      <h3 className="text-xl font-bold text-maru-text">
                        {product.name}
                      </h3>
                      <p className="text-sm text-maru-muted leading-relaxed">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  <div className="mx-5 sm:mx-6 border-t border-maru-border py-3.5 text-xs font-semibold text-maru-primary">
                    {product.note}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Heritage Story & Charter */}
        <Reveal>
          <section
            id="story"
            className="scroll-mt-20 rounded-3xl border border-maru-border bg-maru-surface p-6 sm:p-10 space-y-8"
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-5 flex justify-center md:justify-start">
                <div className="relative h-44 w-44 sm:h-52 sm:w-52 overflow-hidden rounded-3xl border border-maru-border bg-maru-bg shadow-sm">
                  <Image
                    src="/images/logo.jpg"
                    alt="Maru Dairy Emblem"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="md:col-span-7 space-y-3">
                <p className="text-xs font-bold uppercase tracking-widest text-maru-accent">
                  Rooted in Jhunjhunu
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-maru-text">
                  Built for Shekhawati Mornings
                </h2>
                <p className="text-sm sm:text-base text-maru-muted leading-relaxed">
                  Maru Dairy started with a simple goal in Jhunjhunu: make
                  getting fresh milk, desi ghee, curd, and chaach every morning
                  effortless, punctual, and transparent for local households.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 border-t border-maru-border pt-8 sm:grid-cols-3">
              {CHARTER.map((pillar) => (
                <div key={pillar.title} className="space-y-1.5">
                  <h3 className="text-sm font-bold text-maru-primary">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-maru-muted leading-relaxed">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* How Daily Delivery Works */}
        <Reveal>
          <section className="rounded-3xl border border-maru-border bg-maru-surface p-6 sm:p-10 space-y-8">
            <div className="max-w-lg space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-widest text-maru-accent">
                Simple Morning Routine
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-maru-text">
                How Maru Dairy Works
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {STEPS.map((item) => (
                <div key={item.step} className="space-y-2">
                  <span className="inline-block text-xs font-bold tracking-widest text-maru-accent">
                    {item.step}
                  </span>
                  <h3 className="text-base font-bold text-maru-text">
                    {item.title}
                  </h3>
                  <p className="text-sm text-maru-muted leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Local Service Areas & FAQ (Jhunjhunu SEO) */}
        <Reveal>
          <section id="faq" className="scroll-mt-20 space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-maru-accent">
                Jhunjhunu Local Delivery
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-maru-text">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {FAQS.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl border border-maru-border bg-maru-surface p-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-maru-text">
                    <span>{item.q}</span>
                    <ChevronDown className="h-4 w-4 shrink-0 text-maru-muted transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-sm text-maru-muted leading-relaxed">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Support Callout */}
        <Reveal>
          <section className="rounded-2xl border border-maru-border bg-maru-surface p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <h2 className="text-base font-bold text-maru-text">
                  Questions about delivery or your account?
                </h2>
                <p className="text-sm text-maru-muted">
                  Reach our Jhunjhunu support team at{" "}
                  <a
                    href="mailto:support@marudairy.com"
                    className="font-semibold text-maru-primary hover:underline"
                  >
                    support@marudairy.com
                  </a>
                  .
                </p>
              </div>
              <div className="flex flex-wrap gap-4 text-xs font-semibold text-maru-primary">
                <Link href="/privacy-policy" className="hover:underline">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="hover:underline">
                  Terms
                </Link>
                <Link href="/refund-policy" className="hover:underline">
                  Refund Policy
                </Link>
              </div>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
