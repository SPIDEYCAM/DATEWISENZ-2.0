import Link from "next/link";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <div className="flex flex-col gap-2">
            <Link
              href="/"
              className="flex w-fit items-center gap-2.5 transition-opacity hover:opacity-90"
            >
              <BrandLogo size={28} />
              <span className="font-oswald text-xl font-normal tracking-wider uppercase text-foreground">
                DATEWISE<span className="text-accent">NZ</span>
              </span>
            </Link>
            <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
              New Zealand property and business sale agreement working day,
              holiday, regional anniversary, and settlement date calculator.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-sm"
          >
            <Link
              href="/"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Calculator
            </Link>
            <Link
              href="/about"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              About
            </Link>
          </nav>
        </div>

        <div className="flex flex-col items-start justify-between gap-2 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <span>&copy; {new Date().getFullYear()} DateWiseNZ</span>
          <span>
            Informational tool only. Verify all contractual deadlines
            independently.
          </span>
        </div>
      </div>
    </footer>
  );
}
