"use client";

import Image from "next/image";

export function HomeHero() {
  function scrollToCalculator() {
    const el = document.getElementById("calculator");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section
      aria-label="DateWise New Zealand Hero"
      onClick={scrollToCalculator}
      className="relative flex min-h-[calc(100svh-4rem)] w-full cursor-pointer items-center justify-center overflow-hidden select-none"
    >
      <Image
        src="/images/home.jpg"
        alt="New Zealand rolling green hills and farmland"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#182419]/20 via-[#182419]/25 to-[#182419]/45"
      />

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          scrollToCalculator();
        }}
        aria-label="DateWiseNZ — scroll down to calculator"
        className="group relative z-10 flex cursor-pointer flex-col items-center gap-3 rounded-2xl px-8 py-6 text-center transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f7f5f0]"
      >
        <span className="font-playfair text-6xl font-normal tracking-wide text-[#f7f5f0] drop-shadow-[0_2px_18px_rgba(24,36,25,0.45)] sm:text-8xl md:text-9xl">
          DATEWISE<span className="text-[#8fb986]">NZ</span>
        </span>
      </button>
    </section>
  );
}
