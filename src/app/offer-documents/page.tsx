import Link from "next/link";
import { ArrowUpRight, FileCheck2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { PageBanner } from "@/components/PageBanner";
import { ContactAndNewsletter } from "@/components/ContactAndNewsletter";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { INNER_PAGES } from "@/data/innerPages";

const OFFER_CATEGORIES = [
  {
    slug: "take-over-or-open-offers",
    title: "Take Over or Open Offers",
    description:
      "Public announcements, Detailed Public Statements (DPS), and Letters of Offer managed under SEBI (Substantial Acquisition of Shares and Takeovers) Regulations.",
  },
  {
    slug: "public-issue",
    title: "Public Issue",
    description:
      "Draft Red Herring Prospectus (DRHP), Red Herring Prospectus (RHP), and Prospectus filings for SME and Mainboard public issues.",
  },
];

export default function OfferDocumentsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-slate-50">
        <PageBanner
          eyebrow="Merchant Banking Filings"
          title="Offer Documents"
          description="Public issue prospectuses, takeover announcements, and open offer documents managed by Galactico Corporate Services Limited."
          breadcrumb="Offer Documents"
        />

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {OFFER_CATEGORIES.map((doc) => {
              const docCount = INNER_PAGES[doc.slug]?.docs?.length ?? 0;
              return (
                <Link
                  key={doc.slug}
                  href={`/offer-documents/${doc.slug}`}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 shadow-xs hover:border-[#c59b38] hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div className="absolute inset-y-0 left-0 w-1 bg-[#0b162c] group-hover:bg-[#d9b55b] transition-colors" />
                  <div className="pl-2">
                    <div className="flex items-center justify-between mb-5">
                      <div className="h-12 w-12 rounded-xl bg-[#0b162c] text-[#d9b55b] flex items-center justify-center">
                        <FileCheck2 className="h-6 w-6" />
                      </div>
                      {docCount > 0 && (
                        <span className="rounded-full bg-amber-50 border border-amber-200/70 px-3 py-1 text-xs font-mono font-semibold text-[#8c6816]">
                          {docCount} Documents
                        </span>
                      )}
                    </div>
                    <h2 className="font-serif text-2xl font-semibold text-slate-950">
                      {doc.title}
                    </h2>
                    <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {doc.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100 pl-2 flex items-center justify-between text-xs font-mono font-semibold text-[#9e7720]">
                    <span>View Documents</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <ContactAndNewsletter />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
