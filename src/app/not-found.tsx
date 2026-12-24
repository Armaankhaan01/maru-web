import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center space-y-4">
      <h1 className="text-3xl font-bold text-maru-text">Page Not Found</h1>
      <p className="text-sm text-maru-muted">
        The page you are looking for does not exist on Maru Dairy.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center rounded-xl bg-maru-primary px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95"
      >
        Back to Home
      </Link>
    </div>
  );
}
