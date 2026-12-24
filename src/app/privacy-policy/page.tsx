import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Maru Dairy",
  description:
    "Privacy Policy for Maru Dairy (marudairy.com) aligned with the IT Act 2000, SPDI Rules 2011, and DPDP Act 2023.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <article className="rounded-2xl border border-maru-border bg-maru-surface p-6 sm:p-10 space-y-8">
        <header className="border-b border-maru-border pb-6 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-maru-accent">
            Legal &amp; Compliance
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-maru-text">
            Privacy Policy
          </h1>
          <p className="text-sm text-maru-muted">
            Effective Date: December 2026 &middot; Maru Dairy (marudairy.com),
            Jhunjhunu, Rajasthan, India
          </p>
        </header>

        <section className="space-y-3 text-sm text-maru-text leading-relaxed">
          <h2 className="text-lg font-bold text-maru-primary">
            1. Statutory Framework &amp; Role as Data Fiduciary
          </h2>
          <p className="text-maru-muted">
            Maru Dairy (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;)
            operates the website{" "}
            <strong className="text-maru-text">marudairy.com</strong> and the
            Maru Dairy mobile application for fresh dairy delivery in Jhunjhunu,
            Rajasthan. This Privacy Policy is published in compliance with:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-maru-muted">
            <li>
              The <strong className="text-maru-text">Information Technology Act, 2000</strong>{" "}
              (&ldquo;IT Act&rdquo;);
            </li>
            <li>
              The{" "}
              <strong className="text-maru-text">
                Information Technology (Reasonable Security Practices and Procedures
                and Sensitive Personal Data or Information) Rules, 2011
              </strong>{" "}
              (&ldquo;SPDI Rules&rdquo;); and
            </li>
            <li>
              The{" "}
              <strong className="text-maru-text">
                Digital Personal Data Protection Act, 2023
              </strong>{" "}
              (&ldquo;DPDP Act 2023&rdquo;), under which Maru Dairy acts as a
              Data Fiduciary for personal data collected with your explicit,
              informed consent.
            </li>
          </ul>
        </section>

        <section className="space-y-3 text-sm text-maru-text leading-relaxed">
          <h2 className="text-lg font-bold text-maru-primary">
            2. Personal Data We Collect
          </h2>
          <p className="text-maru-muted">
            We collect only the minimum personal data strictly necessary to
            authenticate your account, deliver dairy products to your doorstep,
            and process wallet payments:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-maru-muted">
            <li>
              <strong className="text-maru-text">
                Authentication Data (Truecaller &amp; OTP):
              </strong>{" "}
              When you sign in via Truecaller 1-Tap or WhatsApp/SMS OTP, we
              collect your mobile phone number, verification status, and (if
              shared via Truecaller) your display name. We use this solely for
              account creation, login verification, and order/delivery alerts.
            </li>
            <li>
              <strong className="text-maru-text">
                Location &amp; Delivery Address Data:
              </strong>{" "}
              We collect your residential street address, house/flat number,
              neighborhood/ward in Jhunjhunu, landmarks, and optional GPS
              coordinates (only when you choose to pin your location) so our
              delivery riders can accurately complete early-morning doorstep
              deliveries and verify serviceability.
            </li>
            <li>
              <strong className="text-maru-text">
                Order, Subscription &amp; Wallet Ledger Data:
              </strong>{" "}
              We record your product selections, subscription schedules (Daily,
              Alternate-Day, Custom), pause/resume actions, and wallet
              transaction history.
            </li>
            <li>
              <strong className="text-maru-text">
                Payment Data (Razorpay / UPI):
              </strong>{" "}
              Wallet top-ups are processed through PCI-DSS compliant payment
              gateways (such as Razorpay and UPI). Maru Dairy does{" "}
              <strong className="text-maru-text">not</strong> store your credit/debit
              card numbers, CVV, or UPI PIN on our servers; we store only
              payment reference IDs, status, and amount for ledger
              reconciliation.
            </li>
            <li>
              <strong className="text-maru-text">
                Device &amp; Notification Tokens:
              </strong>{" "}
              With your permission, we store Firebase Cloud Messaging (FCM)
              device tokens to send essential delivery updates, cut-off
              reminders, and wallet balance alerts.
            </li>
          </ul>
        </section>

        <section className="space-y-3 text-sm text-maru-text leading-relaxed">
          <h2 className="text-lg font-bold text-maru-primary">
            3. Purpose &amp; Lawful Basis of Processing
          </h2>
          <p className="text-maru-muted">
            Your personal data is processed strictly for: (a) fulfilling daily
            and scheduled dairy deliveries in Jhunjhunu; (b) enforcing household
            order limits (such as the 5L milk per delivery cap); (c) managing
            prepaid wallet balances, refunds, and invoices; (d) customer
            support and quality issue resolution; and (e) compliance with
            applicable Indian laws. We do not sell, rent, or trade your personal
            data to third-party advertisers or data brokers.
          </p>
        </section>

        <section className="space-y-3 text-sm text-maru-text leading-relaxed">
          <h2 className="text-lg font-bold text-maru-primary">
            4. Data Sharing &amp; Sub-Processors
          </h2>
          <p className="text-maru-muted">
            We share personal data only with trusted service providers bound by
            confidentiality and security obligations, strictly to operate our
            service:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-maru-muted">
            <li>
              Cloud infrastructure &amp; database providers (Cloudflare and
              Supabase) for secure API hosting and encrypted storage;
            </li>
            <li>
              Authentication providers (Truecaller and WhatsApp/SMS OTP
              gateways) for login verification;
            </li>
            <li>
              Payment processors (Razorpay / UPI networks) for wallet top-ups
              and refunds;
            </li>
            <li>
              Authorized local delivery personnel in Jhunjhunu (receiving only
              your name, phone number, and delivery address needed for dispatch).
            </li>
          </ul>
        </section>

        <section className="space-y-3 text-sm text-maru-text leading-relaxed">
          <h2 className="text-lg font-bold text-maru-primary">
            5. Security Practices &amp; Data Retention
          </h2>
          <p className="text-maru-muted">
            In accordance with the SPDI Rules 2011, we implement reasonable
            security practices including TLS encryption in transit, encrypted
            database storage, role-based access controls, and strict separation
            between customer interfaces and backend ledgers. We retain your
            personal data only for as long as your account is active or as
            required under Indian tax, accounting, and legal obligations.
          </p>
        </section>

        <section className="space-y-3 text-sm text-maru-text leading-relaxed">
          <h2 className="text-lg font-bold text-maru-primary">
            6. Your Rights Under the DPDP Act, 2023
          </h2>
          <p className="text-maru-muted">
            As a Data Principal under the DPDP Act 2023, you have the right to:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-maru-muted">
            <li>
              <strong className="text-maru-text">Access &amp; Summary:</strong>{" "}
              Request a summary of personal data processed by us.
            </li>
            <li>
              <strong className="text-maru-text">Correction &amp; Updating:</strong>{" "}
              Correct or update inaccurate delivery addresses or profile details.
            </li>
            <li>
              <strong className="text-maru-text">
                Erasure / Account Deletion &amp; Consent Withdrawal:
              </strong>{" "}
              Withdraw consent and request deletion of your account and personal
              data (subject to settlement of any pending wallet balance or
              statutory retention requirements).
            </li>
            <li>
              <strong className="text-maru-text">Grievance Redressal &amp; Nomination:</strong>{" "}
              Register grievances or nominate another individual to exercise your
              rights in the event of death or incapacity.
            </li>
          </ul>
        </section>

        <section className="rounded-xl border border-maru-border bg-maru-bg p-5 space-y-2 text-sm">
          <h2 className="text-base font-bold text-maru-primary">
            7. Data Deletion &amp; Grievance Officer Contact
          </h2>
          <p className="text-maru-muted">
            To request data deletion, withdraw consent, or raise a privacy
            grievance under the IT Act 2000 / DPDP Act 2023, please contact:
          </p>
          <p className="text-maru-text font-medium">
            Grievance &amp; Data Protection Contact — Maru Dairy
            <br />
            Location: Jhunjhunu, Rajasthan, India
            <br />
            Email:{" "}
            <a
              href="mailto:support@marudairy.com"
              className="text-maru-primary font-semibold hover:underline"
            >
              support@marudairy.com
            </a>
          </p>
          <p className="text-xs text-maru-muted">
            We acknowledge privacy and deletion requests within 48 hours and
            resolve them within the timelines prescribed under Indian law.
          </p>
        </section>
      </article>
    </div>
  );
}
