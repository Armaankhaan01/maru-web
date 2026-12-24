import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-maru-border bg-maru-surface">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1.5">
            <p className="text-base font-bold text-maru-primary">Maru Dairy</p>
            <p className="text-sm text-maru-muted">
              Jhunjhunu, Rajasthan, India
            </p>
            <p className="text-sm text-maru-muted">
              Support:{" "}
              <a
                href="mailto:support@marudairy.com"
                className="font-medium text-maru-primary hover:underline"
              >
                support@marudairy.com
              </a>
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-maru-muted">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-maru-primary"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-maru-primary"
            >
              Terms of Service
            </Link>
            <Link
              href="/refund-policy"
              className="transition-colors hover:text-maru-primary"
            >
              Refund Policy
            </Link>
          </div>
        </div>

        <div className="mt-8 border-t border-maru-border pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-maru-muted">
          <p>&copy; {new Date().getFullYear()} Maru Dairy. All rights reserved.</p>
          <p>marudairy.com &middot; Fresh Morning Delivery in Jhunjhunu</p>
        </div>
      </div>
    </footer>
  );
}
