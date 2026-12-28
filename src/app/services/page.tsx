import { Navbar } from "@/components/Navbar";
import { PageBanner } from "@/components/PageBanner";
import { ServicesSection } from "@/components/ServicesSection";
import { ContactAndNewsletter } from "@/components/ContactAndNewsletter";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <PageBanner
          eyebrow="Merchant Banking & Advisory"
          title="Our Dedicated Services"
          description="End-to-end SEBI Category I Merchant Banking, Valuation, Restructuring, and Capital Market services for SMEs, Startups, and Listed Corporates."
          breadcrumb="Services"
        />
        <ServicesSection />
        <ContactAndNewsletter />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
