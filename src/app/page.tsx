import { HeroCarousel } from "./components/hero-carousel";
import { PackagesSection } from "./components/packages-section";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-white text-neutral-white">
      <HeroCarousel />
      <PackagesSection />
    </main>
  );
}
