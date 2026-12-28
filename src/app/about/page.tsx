import { Navbar } from "@/components/Navbar";
import { PageBanner } from "@/components/PageBanner";
import { AboutSection } from "@/components/AboutSection";
import { InnerPageContent } from "@/components/InnerPageContent";
import { TrackRecordSection } from "@/components/TrackRecordSection";
import { ContactAndNewsletter } from "@/components/ContactAndNewsletter";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { COMPANY_INFO } from "@/data/galactico";
import { INNER_PAGES } from "@/data/innerPages";

export default function AboutPage() {
  const pageData = INNER_PAGES["about"];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <PageBanner
          eyebrow={`${COMPANY_INFO.tagline} • ${COMPANY_INFO.registrationBadge}`}
          title="About Galactico Corporate Services Ltd."
          description={`SEBI Registered Category I Merchant Banker (${COMPANY_INFO.sebiRegNo}) | BSE Listed (${COMPANY_INFO.bseCode})`}
          breadcrumb="About Us"
        />
        <AboutSection />
        <InnerPageContent page={pageData} />
        <TrackRecordSection />
        <ContactAndNewsletter />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
