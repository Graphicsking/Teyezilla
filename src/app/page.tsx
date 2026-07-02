import { AfricanExperiencesSection } from "./components/african-experiences-section";
import { CtaBanner } from "./components/cta-banner";
import { HeroCarousel } from "./components/hero-carousel";
import { PackagesSection } from "./components/packages-section";
import { SiteFooter } from "./components/site-footer";
import { TestimonialsSection } from "./components/testimonials-section";
import { TopDestinationsSection } from "./components/top-destinations-section";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-white text-neutral-white">
      <HeroCarousel />
      <PackagesSection />
      <AfricanExperiencesSection />
      <TopDestinationsSection />
      <CtaBanner />
      <TestimonialsSection />
      <SiteFooter />
    </main>
  );
}
