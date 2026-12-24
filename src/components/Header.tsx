import Link from "next/link";
import Image from "next/image";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-maru-border/80 bg-maru-surface/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="relative h-9 w-9 sm:h-10 sm:w-10 overflow-hidden rounded-xl border border-maru-border bg-maru-bg">
            <Image
              src="/images/logo.jpg"
              alt="Maru Dairy logo"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="text-base sm:text-lg font-bold tracking-tight text-maru-primary leading-none">
              Maru Dairy
            </span>
            <span className="mt-1 text-[11px] font-medium text-maru-muted leading-none">
              Jhunjhunu
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-3 sm:gap-6 text-sm font-medium text-maru-muted">
          <Link
            href="/#products"
            className="rounded-lg px-2.5 py-1.5 text-xs sm:text-sm font-semibold text-maru-text transition-colors hover:text-maru-primary"
          >
            Products
          </Link>
          <Link
            href="/#faq"
            className="hidden sm:inline transition-colors hover:text-maru-primary"
          >
            FAQ
          </Link>
          <a
            href="mailto:support@marudairy.com"
            className="rounded-xl bg-maru-primary px-3.5 py-2 text-xs sm:text-sm font-semibold text-white transition-opacity hover:opacity-95"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
