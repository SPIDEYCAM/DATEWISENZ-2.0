"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "./BrandLogo";
import { NavItems } from "./NavItems";

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={(e) => {
            if (pathname === "/") {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="flex items-center gap-2.5 rounded-lg transition-opacity hover:opacity-90"
        >
          <BrandLogo size={34} />
          <span className="font-oswald text-2xl font-normal tracking-wider uppercase text-foreground sm:text-3xl">
            DATEWISE<span className="text-accent">NZ</span>
          </span>
        </Link>

        <NavItems />
      </div>
    </header>
  );
}
