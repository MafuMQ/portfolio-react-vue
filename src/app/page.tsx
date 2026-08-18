import { Header } from "@/components/shared/Header";
import { Footer } from "@/components/shared/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { WorkSection } from "@/components/home/WorkSection";
import { LabsSection } from "@/components/home/LabsSection";
import { AboutPreview } from "@/components/home/AboutPreview";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <WorkSection />
        {/* <LabsSection /> */}
        <AboutPreview />
      </main>
      <Footer />
    </>
  );
}
