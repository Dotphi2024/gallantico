import { Navbar } from "@/components/Navbar";
import { PageBanner } from "@/components/PageBanner";
import { TeamSection } from "@/components/TeamSection";
import { ContactAndNewsletter } from "@/components/ContactAndNewsletter";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";

export default function TeamPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <PageBanner
          eyebrow="Leadership & Governance"
          title="Our Dedicated Team"
          description="Seasoned Chartered Accountants, Company Secretaries, and Investment Banking professionals driving strategic capital market transactions."
          breadcrumb="Team"
          parentBreadcrumb={{ label: "About Us", href: "/about" }}
        />
        <TeamSection />
        <ContactAndNewsletter />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
