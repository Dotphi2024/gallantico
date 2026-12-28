import { Navbar } from "@/components/Navbar";
import { PageBanner } from "@/components/PageBanner";
import { ContactAndNewsletter } from "@/components/ContactAndNewsletter";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { COMPANY_INFO } from "@/data/galactico";

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <PageBanner
          eyebrow="Get In Touch"
          title="Contact Galactico"
          description={`${COMPANY_INFO.address} • ${COMPANY_INFO.phone} • ${COMPANY_INFO.email}`}
          breadcrumb="Contact"
        />
        <ContactAndNewsletter />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
