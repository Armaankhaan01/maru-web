import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy — Maru Dairy",
  description:
    "Perishable dairy refund, quality reporting, and Razorpay/UPI wallet refund policy for Maru Dairy.",
};

export default function RefundPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <article className="rounded-2xl border border-maru-border bg-maru-surface p-6 sm:p-10 space-y-8">
        <header className="border-b border-maru-border pb-6 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-maru-accent">
            Legal &amp; Compliance
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-maru-text">
            Refund &amp; Cancellation Policy
          </h1>
          <p className="text-sm text-maru-muted">
            Effective Date: December 2026 &middot; Maru Dairy (marudairy.com),
            Jhunjhunu, Rajasthan, India
          </p>
        </header>

        <section className="space-y-3 text-sm text-maru-text leading-relaxed">
          <h2 className="text-lg font-bold text-maru-primary">
            1. Perishable Dairy Goods Policy
          </h2>
          <p className="text-maru-muted">
            Fresh Milk, Fresh Curd, Chaach, and Desi Ghee are perishable food
            products prepared and dispatched fresh daily. Accordingly, once an
            order has been delivered in good, sealed condition, it{" "}
            <strong className="text-maru-text">
              cannot be returned or exchanged
            </strong>{" "}
            for hygiene and food-safety reasons.
          </p>
        </section>

        <section className="space-y-3 text-sm text-maru-text leading-relaxed">
          <h2 className="text-lg font-bold text-maru-primary">
            2. Order &amp; Subscription Cancellations
          </h2>
          <p className="text-maru-muted">
            You can pause, modify, or cancel any upcoming scheduled delivery
            directly in the Maru Dairy app{" "}
            <strong className="text-maru-text">
              before the daily cut-off time
            </strong>
            . When paused or cancelled before the cut-off, no amount is deducted
            from your wallet for that cycle. Cancellations requested after the
            daily cut-off cannot be processed for the immediate morning
            dispatch.
          </p>
        </section>

        <section className="space-y-3 text-sm text-maru-text leading-relaxed">
          <h2 className="text-lg font-bold text-maru-primary">
            3. Quality Issue Reporting Window
          </h2>
          <p className="text-maru-muted">
            If you receive a damaged, leaked, tampered, missing, or spoiled
            product, please report the issue{" "}
            <strong className="text-maru-text">
              within 4 hours of delivery
            </strong>{" "}
            by emailing{" "}
            <a
              href="mailto:support@marudairy.com"
              className="text-maru-primary font-semibold hover:underline"
            >
              support@marudairy.com
            </a>{" "}
            (or via the app support option) with:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-maru-muted">
            <li>Your registered phone number and Order ID;</li>
            <li>A brief description of the issue; and</li>
            <li>
              A clear photo of the product/packaging (for leakage, damage, or
              quality concerns).
            </li>
          </ul>
          <p className="text-maru-muted">
            Our Jhunjhunu operations team reviews all valid quality reports
            promptly and issues a full credit or replacement for verified
            issues.
          </p>
        </section>

        <section className="space-y-3 text-sm text-maru-text leading-relaxed">
          <h2 className="text-lg font-bold text-maru-primary">
            4. Wallet &amp; Razorpay / UPI Refund Flow
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-maru-muted">
            <li>
              <strong className="text-maru-text">
                Instant Maru Dairy Wallet Credit:
              </strong>{" "}
              Approved refunds for undelivered orders or verified quality
              issues are credited immediately to your Maru Dairy Wallet so you
              can use the balance toward future deliveries without delay.
            </li>
            <li>
              <strong className="text-maru-text">
                Refund to Original Razorpay / UPI Source:
              </strong>{" "}
              If you prefer a refund of an unused wallet top-up or approved
              claim back to your original UPI ID, bank account, or card paid via
              Razorpay, email{" "}
              <a
                href="mailto:support@marudairy.com"
                className="text-maru-primary font-semibold hover:underline"
              >
                support@marudairy.com
              </a>{" "}
              with your transaction reference. Approved bank/UPI refunds are
              initiated within 48 hours and typically settle in{" "}
              <strong className="text-maru-text">5&ndash;7 business days</strong>{" "}
              depending on your bank or UPI provider.
            </li>
            <li>
              <strong className="text-maru-text">
                Failed Top-Ups:
              </strong>{" "}
              If money is debited from your bank/UPI during a Razorpay top-up
              but not reflected in your Maru Dairy Wallet, it is either
              auto-reconciled within 24 hours or automatically reversed to your
              source account by the payment gateway within 5&ndash;7 business
              days.
            </li>
          </ul>
        </section>

        <section className="rounded-xl border border-maru-border bg-maru-bg p-5 space-y-1.5 text-sm">
          <h2 className="text-base font-bold text-maru-primary">
            5. Support Contact
          </h2>
          <p className="text-maru-muted">
            For any refund or quality inquiry, contact{" "}
            <a
              href="mailto:support@marudairy.com"
              className="text-maru-primary font-semibold hover:underline"
            >
              support@marudairy.com
            </a>{" "}
            (Maru Dairy, Jhunjhunu, Rajasthan).
          </p>
        </section>
      </article>
    </div>
  );
}
