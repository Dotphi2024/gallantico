import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { RegulatoryStrip } from "@/components/RegulatoryStrip";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { TeamSection } from "@/components/TeamSection";
import { ClientsSection } from "@/components/ClientsSection";
import { ContactAndNewsletter } from "@/components/ContactAndNewsletter";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <RegulatoryStrip />
        <AboutSection />
        <ServicesSection />
        <TeamSection />
        <ClientsSection />
        <ContactAndNewsletter />
      </main>
      <Footer />
    </div>
  );
}
