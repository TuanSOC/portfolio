import { Navbar } from "@/components/portfolio/navbar";
import { Hero } from "@/components/portfolio/hero";
import { WorkGrid } from "@/components/portfolio/work-grid";
import { RecognitionSection } from "@/components/portfolio/recognition-section";
import { NoiseToSignalSlider } from "@/components/portfolio/noise-to-signal-slider";
import { CapabilitiesProcess } from "@/components/portfolio/capabilities-process";
import { JourneySection } from "@/components/portfolio/journey-section";
import { ContactFooter } from "@/components/portfolio/contact-footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <WorkGrid />
        <RecognitionSection />
        <NoiseToSignalSlider />
        <CapabilitiesProcess />
        <JourneySection />
      </main>
      <ContactFooter />
    </div>
  );
}
