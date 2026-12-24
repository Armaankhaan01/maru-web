import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — Maru Dairy",
  description:
    "Terms of Service for Maru Dairy (marudairy.com), Jhunjhunu, Rajasthan.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <article className="rounded-2xl border border-maru-border bg-maru-surface p-6 sm:p-10 space-y-8">
        <header className="border-b border-maru-border pb-6 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-maru-accent">
            Legal &amp; Compliance
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-maru-text">
            Terms of Service
          </h1>
          <p className="text-sm text-maru-muted">
            Effective Date: December 2026 &middot; Maru Dairy (marudairy.com),
            Jhunjhunu, Rajasthan, India
          </p>
        </header>

        <section className="space-y-3 text-sm text-maru-text leading-relaxed">
          <h2 className="text-lg font-bold text-maru-primary">
            1. Acceptance of Terms
          </h2>
          <p className="text-maru-muted">
            By accessing{" "}
            <strong className="text-maru-text">marudairy.com</strong> or using
            the Maru Dairy mobile application to place orders or manage
            subscriptions, you agree to be bound by these Terms of Service, our
            Privacy Policy, and our Refund Policy. If you do not agree, please
            do not use our services.
          </p>
        </section>

        <section className="space-y-3 text-sm text-maru-text leading-relaxed">
          <h2 className="text-lg font-bold text-maru-primary">
            2. Service Availability &amp; Delivery Area
          </h2>
          <p className="text-maru-muted">
            Maru Dairy currently operates in select serviceable areas of{" "}
            <strong className="text-maru-text">
              Jhunjhunu, Rajasthan, India
            </strong>
            . Service availability depends on your delivery pin/locality and
            active morning route capacity. We reserve the right to expand,
            modify, or temporarily suspend delivery in specific zones for
            operational or safety reasons.
          </p>
        </section>

        <section className="space-y-3 text-sm text-maru-text leading-relaxed">
          <h2 className="text-lg font-bold text-maru-primary">
            3. Household Delivery Limit (5L Milk Cap)
          </h2>
          <p className="text-maru-muted">
            To ensure fair, fresh daily supply across all households in
            Jhunjhunu, fresh milk orders are subject to a strict maximum limit
            of{" "}
            <strong className="text-maru-text">
              5 litres (5.0L) per household per delivery
            </strong>{" "}
            (combining 500ml and 1L units). Orders or combined subscriptions
            exceeding 5L for a single delivery slot will not be accepted by the
            system.
          </p>
        </section>

        <section className="space-y-3 text-sm text-maru-text leading-relaxed">
          <h2 className="text-lg font-bold text-maru-primary">
            4. Prepaid Wallet &amp; Subscription Rules
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-maru-muted">
            <li>
              <strong className="text-maru-text">Prepaid Wallet:</strong>{" "}
              Deliveries are billed through your Maru Dairy Wallet, which can be
              topped up via supported Razorpay / UPI payment methods. All
              authoritative pricing and wallet deductions are governed by our
              backend ledger.
            </li>
            <li>
              <strong className="text-maru-text">
                Subscription Schedules:
              </strong>{" "}
              You may configure Daily, Alternate-Day, or Custom delivery
              schedules in the app.
            </li>
            <li>
              <strong className="text-maru-text">Cut-Off Time &amp; Pausing:</strong>{" "}
              Any new order, quantity modification, or subscription pause must
              be submitted before the daily cut-off time displayed in the app.
              Changes made after the cut-off apply to the following delivery
              cycle.
            </li>
            <li>
              <strong className="text-maru-text">
                Insufficient Balance:
              </strong>{" "}
              If your wallet balance is insufficient for a scheduled delivery at
              the time of dispatch lock, that delivery may be skipped
              automatically until you top up your wallet.
            </li>
            <li>
              <strong className="text-maru-text">Pricing:</strong> All products
              (Milk, Desi Ghee, Fresh Curd, Chaach) are offered at transparent,
              flat everyday prices with no hidden fees or promotional discount
              codes during our MVP launch.
            </li>
          </ul>
        </section>

        <section className="space-y-3 text-sm text-maru-text leading-relaxed">
          <h2 className="text-lg font-bold text-maru-primary">
            5. Customer Responsibilities
          </h2>
          <p className="text-maru-muted">
            You agree to provide accurate contact details and a clear,
            accessible delivery address in Jhunjhunu. For contactless morning
            drop-offs, please ensure a clean, shaded spot or collection bag/box
            is available at your gate/doorstep. Once delivered to your
            designated doorstep, risk of spoilage due to delayed collection
            rests with the customer.
          </p>
        </section>

        <section className="space-y-3 text-sm text-maru-text leading-relaxed">
          <h2 className="text-lg font-bold text-maru-primary">
            6. Force Majeure &amp; Limitation of Liability
          </h2>
          <p className="text-maru-muted">
            Maru Dairy shall not be liable for any delay, partial fulfillment, or
            failure in delivery caused by events beyond our reasonable control
            (&ldquo;Force Majeure&rdquo;), including but not limited to severe
            weather, flooding, strikes, bandhs, road closures, power or telecom
            outages, government orders, or unforeseen dairy supply chain
            disruptions. In such events, any prepaid amount for an undelivered
            order will remain in or be credited back to your Maru Dairy Wallet.
          </p>
        </section>

        <section className="space-y-3 text-sm text-maru-text leading-relaxed">
          <h2 className="text-lg font-bold text-maru-primary">
            7. Governing Law &amp; Jurisdiction
          </h2>
          <p className="text-maru-muted">
            These Terms of Service are governed by and construed in accordance
            with the laws of{" "}
            <strong className="text-maru-text">India</strong>. Any disputes
            arising out of or in connection with these Terms or our services
            shall be subject to the exclusive jurisdiction of the competent
            courts in{" "}
            <strong className="text-maru-text">
              Jhunjhunu, Rajasthan, India
            </strong>
            .
          </p>
        </section>

        <section className="rounded-xl border border-maru-border bg-maru-bg p-5 space-y-1.5 text-sm">
          <h2 className="text-base font-bold text-maru-primary">
            8. Contact Information
          </h2>
          <p className="text-maru-muted">
            For questions regarding these Terms, contact us at{" "}
            <a
              href="mailto:support@marudairy.com"
              className="text-maru-primary font-semibold hover:underline"
            >
              support@marudairy.com
            </a>{" "}
            (Jhunjhunu, Rajasthan).
          </p>
        </section>
      </article>
    </div>
  );
}
