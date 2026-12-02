import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About DateWise NZ — Professional Date Calculator",
  description:
    "DateWise NZ helps property professionals, business brokers, legal practitioners, and advisors calculate important agreement dates under New Zealand contracts with greater speed and consistency.",
};

const COVERAGE_ITEMS = [
  "NZ working day calculations",
  "Property & business sale timelines",
  "Conditional & unconditional deadlines",
  "16 regional anniversary exclusions",
  "Public holiday & Easter rules",
  "LIM Christmas exclusion periods",
  "Pre-settlement, sunset & restraint dates",
];

const CAPABILITIES = [
  {
    number: "01",
    title: "NZ Working Day Engine",
    description:
      "Counts New Zealand working days accurately, automatically skipping weekends, observed public holidays, and statutory Christmas exclusions.",
  },
  {
    number: "02",
    title: "Regional Anniversary Detection",
    description:
      "Detects the applicable provincial anniversary day from the property or business address across all 16 New Zealand regions.",
  },
  {
    number: "03",
    title: "Property & Business Modes",
    description:
      "Dedicated templates for ADLS / REINZ property agreements and business sale transactions including vendor assistance and restraint periods.",
  },
  {
    number: "04",
    title: "Settlement & Sunset Clauses",
    description:
      "Calculates settlement dates, pre-settlement inspections, and longstop sunset deadlines from either agreement or unconditional dates.",
  },
  {
    number: "05",
    title: "Custom Conditions",
    description:
      "Add bespoke clauses with custom working-day, calendar-day, week, month, or year timeframes anchored to any base date.",
  },
  {
    number: "06",
    title: "Working Day Audit Trail",
    description:
      "Produces a step-by-step log of every excluded weekend, holiday, and anniversary day for clear legal file notes.",
  },
];

const AUDIENCE = [
  "Property Professionals",
  "Business Brokers",
  "Lawyers",
  "Legal Executives",
  "Administrators",
  "Advisors",
];

export default function AboutPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-4 py-12 pb-16 sm:px-6 lg:px-8">
      {/* Intro */}
      <section className="flex flex-col items-center gap-5 border-b border-border pb-12 text-center">
        <span className="font-oswald text-xs tracking-[0.25em] uppercase text-muted-foreground">
          About
        </span>

        <h1 className="font-playfair text-4xl font-normal tracking-wide text-foreground sm:text-6xl">
          DATEWISE<span className="text-primary">NZ</span>
        </h1>

        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          A New Zealand contract date engine built for property
          professionals, business brokers, legal practitioners, and advisors to
          calculate agreement timelines with speed and consistency.
        </p>

        <Link
          href="/"
          className="mt-1 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <span>Open Calculator</span>
          <ArrowRight className="size-4" />
        </Link>
      </section>

      {/* Purpose & Coverage */}
      <section className="grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="flex flex-col gap-3 md:col-span-5">
          <span className="font-oswald text-xs tracking-[0.2em] uppercase text-muted-foreground">
            Why It Exists
          </span>
          <h2 className="font-playfair text-2xl font-normal text-foreground sm:text-3xl">
            Precision for New Zealand contract timelines.
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Counting working days manually under pressure is slow and error-prone.
            Missing a single regional anniversary, observed public holiday, or LIM
            Christmas exclusion can shift critical contractual deadlines.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 md:col-span-7">
          <h3 className="mb-3 font-oswald text-xs tracking-[0.18em] uppercase text-muted-foreground">
            What DateWiseNZ Handles
          </h3>
          <ul className="divide-y divide-border/70">
            {COVERAGE_ITEMS.map((item, idx) => (
              <li
                key={item}
                className="flex items-center justify-between py-2.5 text-sm text-foreground first:pt-1 last:pb-1"
              >
                <span>{item}</span>
                <span className="font-mono text-xs text-muted-foreground">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Capabilities */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-oswald text-xs tracking-[0.2em] uppercase text-muted-foreground">
            Capabilities
          </span>
          <h2 className="font-playfair text-2xl font-normal text-foreground sm:text-3xl">
            Built around NZ legal practice.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map(({ number, title, description }) => (
            <div
              key={number}
              className="flex flex-col gap-2.5 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-border-strong"
            >
              <span className="font-mono text-xs font-semibold text-primary">
                {number}
              </span>
              <h3 className="text-sm font-semibold text-foreground">{title}</h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Audience & Disclaimer */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-3 rounded-2xl bg-surface p-6">
          <span className="font-oswald text-xs tracking-[0.2em] uppercase text-muted-foreground">
            Designed For
          </span>
          <div className="flex flex-wrap gap-2">
            {AUDIENCE.map((role) => (
              <span
                key={role}
                className="rounded-lg bg-card px-3 py-1.5 text-xs font-medium text-foreground"
              >
                {role}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="mb-2 font-oswald text-xs tracking-[0.18em] uppercase text-muted-foreground">
            Important Disclaimer
          </h2>
          <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
            DateWiseNZ is provided as a general informational tool only and does
            not constitute legal advice. Always verify all calculated dates,
            special clauses, and contractual obligations independently before
            relying on them in legal practice or client advice.
          </p>
        </div>
      </section>
    </div>
  );
}
