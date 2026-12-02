import { CalculatorClient } from "@/components/calculator";
import { HomeHero } from "@/components/layout";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <div
        id="calculator"
        className="mx-auto w-full max-w-7xl scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8"
      >
        <CalculatorClient />
      </div>
    </>
  );
}
