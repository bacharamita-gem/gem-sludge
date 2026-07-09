import HeroSection from "@/components/HeroSection";
import Marquee from "@/components/Marquee";
import RrrSection from "@/components/RrrSection";
import VerticalsSection from "@/components/VerticalsSection";
import ProductSection from "@/components/ProductSection";
import ModelsSection from "@/components/ModelsSection";
import ProcessSection from "@/components/ProcessSection";
import CtaSection from "@/components/CtaSection";
import CasesSection from "@/components/CasesSection";
import ContactSection from "@/components/ContactSection";
import FooterSection from "@/components/FooterSection";
import SparesSection from "@/components/SparesSection";

export default function Home() {
  return (
    <main className="w-full">
      <HeroSection />
      <Marquee />
      <RrrSection />
      <VerticalsSection />
      <ProductSection />
      {/* <SparesSection /> */}
      <CasesSection />
      <ModelsSection />
      <ProcessSection />
      <CtaSection />

      {/* <NumbersSection /> */}
      {/* <MachinesSection /> */}
      {/* <WhySection /> */}
      {/* <ClientsSection /> */}
      {/* <PromiseSection /> */}
      <ContactSection />
      <FooterSection />
    </main>
  );
}
