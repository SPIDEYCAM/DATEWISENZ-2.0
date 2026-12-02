import type { Metadata } from "next";
import {
  AlertTriangle,
  Briefcase,
  Calendar,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  FileCheck,
  FileText,
  Home,
  MapPin,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About DateWise NZ — Professional Date Calculator",
  description:
    "DateWise NZ helps property professionals, business brokers, legal practitioners, and advisors calculate important agreement dates under New Zealand contracts with greater speed and consistency.",
};

const WHY_EXISTS_ITEMS = [
  "Working day calculations",
  "Settlement deadlines",
  "Conditional agreements",
  "Regional anniversary exclusions",
  "Public holiday exclusions",
  "LIM exclusion periods",
  "Business sale agreement timelines",
];

const WHAT_WE_CALCULATE = [
  { name: "Property Agreements", icon: Home },
  { name: "Business Sale Agreements", icon: Briefcase },
  { name: "Condition Deadlines", icon: Clock },
  { name: "Unconditional Dates", icon: CheckCircle2 },
  { name: "Settlement Dates", icon: Calendar },
  { name: "Sunset Clauses", icon: Clock },
  { name: "Pre-Settlement Inspections", icon: FileCheck },
  { name: "Vendor Assistance Periods", icon: Users },
  { name: "Restraint Periods", icon: Scale },
  { name: "Custom Conditions", icon: FileText },
];

const KEY_FEATURES = [
  {
    title: "NZ Working Day Engine",
    description:
      "Accurate counting of New Zealand working days, automatically skipping weekends and public holidays.",
    icon: CalendarDays,
  },
  {
    title: "Regional Anniversary Detection",
    description:
      "Automatic location-based detection of regional anniversary days (e.g., Auckland, Wellington, Canterbury) to prevent timing errors.",
    icon: MapPin,
  },
  {
    title: "Automatic Settlement Calculations",
    description:
      "Instantly determine pre-settlement inspections, settlement dates, and post-settlement requirements.",
    icon: ShieldCheck,
  },
  {
    title: "Custom Condition Support",
    description:
      "Add tailor-made clauses, finance dates, or custom vendor obligations in seconds.",
    icon: FileCheck,
  },
  {
    title: "Audit Trail & Workings Log",
    description:
      "Comprehensive step-by-step log showing exactly how dates were calculated, perfect for file notes.",
    icon: FileText,
  },
  {
    title: "Property & Business Modes",
    description:
      "Specially configured presets for both ADLS Property agreements and Business sale transactions.",
    icon: Briefcase,
  },
];

const WHO_USES = [
  { name: "Property Professionals", icon: Home },
  { name: "Business Brokers", icon: Briefcase },
  { name: "Lawyers", icon: Scale },
  { name: "Legal Executives", icon: FileCheck },
  { name: "Administrators", icon: Users },
  { name: "Advisors", icon: CheckCircle2 },
];

export default function AboutPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 py-8 pb-12 sm:px-6 lg:px-8">
      {/* Hero */}
      <section className="flex flex-col items-center justify-between gap-8 rounded-3xl border border-border bg-surface p-8 text-center md:flex-row md:p-12 md:text-left">
        <div className="max-w-2xl flex-1">
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            About <span className="text-accent">DateWiseNZ</span>
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            DateWise NZ helps property professionals, business brokers, legal
            practitioners, and advisors calculate important agreement dates under
            New Zealand contracts with greater speed and consistency.
          </p>
        </div>

        <div className="flex shrink-0 justify-center">
          <div className="flex size-44 items-center justify-center rounded-full border border-border bg-card sm:size-52">
            <div className="flex size-32 items-center justify-center rounded-full border border-border bg-surface sm:size-36">
              <Calendar className="size-14 text-accent" />
            </div>
          </div>
        </div>
      </section>

      {/* Why DateWise NZ Exists */}
      <section className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-center lg:col-span-5">
          <h2 className="mb-3 text-2xl font-bold text-foreground sm:text-3xl">
            Why DateWise NZ Exists
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Calculating agreement dates manually can be time-consuming and prone
            to mistakes. Under pressure or with complex timelines, missing a
            critical working day or regional holiday can have significant
            contractual and legal consequences.
          </p>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 lg:col-span-7">
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            DateWise NZ was built to simplify:
          </h3>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {WHY_EXISTS_ITEMS.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-3.5" />
                </span>
                <span className="text-sm font-medium text-foreground">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What DateWise NZ Calculates */}
      <section className="flex flex-col gap-5">
        <div>
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
            What DateWise NZ Calculates
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Comprehensive date tracking for key milestones throughout the
            contract lifecycle.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {WHAT_WE_CALCULATE.map(({ name, icon: Icon }) => (
            <div
              key={name}
              className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card p-5 text-center transition-colors hover:border-border-strong"
            >
              <div className="rounded-xl border border-border bg-surface p-3 text-accent">
                <Icon className="size-6" />
              </div>
              <span className="text-xs font-semibold text-foreground">
                {name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Key Features */}
      <section className="flex flex-col gap-5">
        <div>
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
            Key Features
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Advanced automation and safety checks designed for New Zealand
            agreements.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {KEY_FEATURES.map(({ title, description, icon: Icon }) => (
            <div
              key={title}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-border-strong"
            >
              <div className="w-fit rounded-xl border border-border bg-surface p-3 text-accent">
                <Icon className="size-6" />
              </div>
              <div>
                <h3 className="mb-1.5 text-base font-semibold text-foreground">
                  {title}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Who Uses DateWise NZ */}
      <section className="flex flex-col gap-5">
        <div>
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
            Who Uses DateWise NZ
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Helping professionals across different industries align and operate
            error-free.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {WHO_USES.map(({ name, icon: Icon }) => (
            <div
              key={name}
              className="flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-border bg-card p-5 text-center"
            >
              <div className="rounded-xl border border-border bg-surface p-2.5 text-accent">
                <Icon className="size-5" />
              </div>
              <span className="text-xs font-semibold text-foreground">
                {name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Important Disclaimer */}
      <section className="rounded-2xl border border-dashed border-border-strong bg-card/60 p-6">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="size-5 text-accent" />
            <h2 className="text-lg font-bold text-foreground">
              Important Disclaimer
            </h2>
          </div>
          <div className="flex flex-col gap-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            <p>
              DateWise NZ is provided as a general informational tool only.
            </p>
            <p>
              While every effort is made to provide accurate calculations, users
              should independently verify all dates and contractual obligations.
            </p>
            <p>
              DateWise NZ does not provide legal advice and should not be relied
              upon as a substitute for professional legal services.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
