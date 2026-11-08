import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Building2,
  Database,
} from "lucide-react";

import { CompanyCard } from "@/components/companies/CompanyCard";
import { companyService } from "@/lib/services/companyService";

export default function HomePage() {
  const companies = companyService.listCompanies();

  const stats = [
    {
      label: "Companies tracked",
      value: String(companies.length),
      icon: Building2,
    },
    {
      label: "Industries covered",
      value: String(new Set(companies.map((company) => company.industry)).size),
      icon: BarChart3,
    },
    { label: "Company data points", value: "50+", icon: Database },
    { label: "API endpoints", value: "2", icon: Activity },
  ];

  return (
    <main className="space-y-8 pb-12">
      <section className="relative overflow-hidden rounded-2xl border border-[var(--border-app)] bg-[var(--bg-surface)]">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[var(--accent)] opacity-[0.08] blur-3xl" />
        <div className="relative px-7 py-12 sm:px-12 sm:py-16">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-app)] px-3 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                Corporate Intelligence Platform
              </span>
            </div>

            <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
              Research companies.
              <span className="mt-1 block text-[var(--accent)]">
                Understand markets.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-[var(--text-secondary)] sm:text-lg">
              Explore company profiles, financial metrics and leadership data
              in one focused research workspace.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/companies"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-85"
              >
                Explore companies
                <ArrowUpRight size={16} />
              </Link>
              <a
                href="/api/companies"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-app)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-page)]"
              >
                Browse API
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Platform statistics">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-xl border border-[var(--border-app)] bg-[var(--bg-surface)] p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-[var(--text-secondary)]">{stat.label}</p>
                <span className="rounded-lg bg-[var(--bg-page)] p-2 text-[var(--accent)]">
                  <Icon size={18} strokeWidth={1.8} />
                </span>
              </div>
              <p className="mt-4 text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                {stat.value}
              </p>
            </div>
          );
        })}
      </section>

      <section>
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              Research universe
            </p>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Featured companies
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Select a company to open its intelligence profile.
            </p>
          </div>
          <Link
            href="/companies"
            className="hidden items-center gap-1 text-sm font-semibold text-[var(--accent)] hover:opacity-80 sm:inline-flex"
          >
            View all <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {companies.map((company) => (
            <CompanyCard key={company.id} company={company} />
          ))}
        </div>
      </section>
    </main>
  );
}
