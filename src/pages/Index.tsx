import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ProgramsSection } from "@/components/ProgramsSection";
import { PricingSection } from "@/components/PricingSection";
import { GallerySection } from "@/components/GallerySection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";

const Index = () => (
  <>
    <Navbar />
    <HeroSection />
    <AboutSection />
    <ProgramsSection />
    <PricingSection />
    <GallerySection />
    <TestimonialsSection />
    <ContactSection />
    <Footer />
    <WhatsAppFab />
  </>
);

export default Index;
