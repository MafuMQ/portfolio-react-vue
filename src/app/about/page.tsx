import { Header } from "@/components/shared/Header";
import { Footer } from "@/components/shared/Footer";
import { AboutHero } from "@/components/about/AboutHero";
import { HowIWork } from "@/components/about/HowIWork";
import { Timeline } from "@/components/about/Timeline";
import { Elsewhere } from "@/components/about/Elsewhere";
import { Testimonials } from "@/components/about/Testimonials";
import { OffClock } from "@/components/about/OffClock";
import { CTASection } from "@/components/about/CTASection";

import { portfolioData } from "@/data/portfolio";

export const metadata = {
  title: portfolioData.seo.aboutTitle,
  description: portfolioData.seo.description,
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <AboutHero />
        <HowIWork />
        <Timeline />
        <Elsewhere />
        <Testimonials />
        <OffClock />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
