import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrackRecordSection } from "@/components/TrackRecordSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { TeamSection } from "@/components/TeamSection";
import { ClientsSection } from "@/components/ClientsSection";
import { ContactAndNewsletter } from "@/components/ContactAndNewsletter";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrackRecordSection />
        <AboutSection />
        <ServicesSection />
        <TeamSection />
        <ClientsSection />
        <ContactAndNewsletter />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
