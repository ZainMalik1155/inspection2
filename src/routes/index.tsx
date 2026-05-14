import { Hero } from "@/components/site/Hero";
import { ServicesGrid } from "@/components/site/ServicesGrid";
import { Stats } from "@/components/site/Stats";
import { Comparison } from "@/components/site/Comparison";
import { Showcase } from "@/components/site/Showcase";
import { Reviews } from "@/components/site/Reviews";
import { FAQ } from "@/components/site/FAQ";
import { ContactBlock } from "@/components/site/ContactBlock";
import { HomeCalculator } from "@/components/site/HomeCalculator";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { FloatingCTA } from "@/components/site/FloatingCTA";

export function Index() {
  return (
    <div className="min-h-screen bg-surface pb-10">
      <Nav variant="dark" />
      <Hero />
      <ServicesGrid />
      <Stats />
      <HomeCalculator />
      <Comparison />
      <Showcase />
      <Reviews />
      <FAQ />
      <ContactBlock />
      <div className="mt-24" />
      <Footer />
      <FloatingCTA />
    </div>
  );
}
