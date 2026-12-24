import type { Metadata } from "next";
import Link from "next/link";
import { Truck, ShieldAlert, Wallet, Server } from "lucide-react";

export const metadata: Metadata = {
  title: "Operations Panel — Maru Dairy",
  description: "Operations Panel shell for Maru Dairy Jhunjhunu dispatch.",
};

const OPS_MODULES = [
  {
    title: "Morning Dispatch & Routes",
    description:
      "Jhunjhunu zone manifest, bottle counts (500ml & 1L Milk, Ghee, Curd, Chaach), and delivery status.",
    status: "Awaiting Worker API",
    icon: Truck,
  },
  {
    title: "5L Household Cap & Cut-Off",
    description:
      "Server-enforced 5.0L per delivery cap and daily subscription lock status.",
    status: "Backend Enforced",
    icon: ShieldAlert,
  },
  {
    title: "Wallet & Razorpay Ledger",
    description:
      "Prepaid wallet credits, daily delivery debits, and Razorpay/UPI reconciliation.",
    status: "Awaiting Worker API",
    icon: Wallet,
  },
  {
    title: "Cloudflare Workers + Supabase",
    description:
      "Thin-frontend shell ready to connect to authenticated Operations API endpoints.",
    status: "Shell Ready",
    icon: Server,
  },
];

export default function OpsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-maru-border pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-maru-accent">
            Internal Operations
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-maru-text sm:text-3xl">
            Maru Dairy Operations Panel
          </h1>
          <p className="mt-1 text-sm text-maru-muted">
            Jhunjhunu dispatch, subscription cut-off, and wallet ledger shell.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-xl border border-maru-border bg-maru-surface px-4 py-2 text-sm font-semibold text-maru-text transition-colors hover:border-maru-primary hover:text-maru-primary"
        >
          Back to Storefront
        </Link>
      </div>

      <div className="rounded-xl border border-maru-border bg-maru-surface p-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-0.5">
          <p className="text-sm font-semibold text-maru-text">
            Thin-Frontend Operations Shell
          </p>
          <p className="text-xs text-maru-muted">
            All pricing, 5L cap checks, cut-off locks, and wallet mutations
            execute on Cloudflare Workers + Supabase Postgres.
          </p>
        </div>
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-maru-border bg-maru-bg px-3 py-1 text-xs font-semibold text-maru-primary">
          <span className="h-2 w-2 rounded-full bg-maru-accent" />
          Auth Gate Pending
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {OPS_MODULES.map((mod) => {
          const Icon = mod.icon;
          return (
            <div
              key={mod.title}
              className="rounded-2xl border border-maru-border bg-maru-surface p-6 space-y-3"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-maru-border bg-maru-bg text-maru-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h2 className="text-base font-bold text-maru-text">
                    {mod.title}
                  </h2>
                </div>
                <span className="rounded-md border border-maru-border bg-maru-bg px-2 py-0.5 text-[11px] font-medium text-maru-muted">
                  {mod.status}
                </span>
              </div>
              <p className="text-sm text-maru-muted leading-relaxed">
                {mod.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
