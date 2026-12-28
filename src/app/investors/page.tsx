import Link from "next/link";
import { ArrowUpRight, FileText, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { PageBanner } from "@/components/PageBanner";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { COMPANY_INFO } from "@/data/galactico";
import { INNER_PAGES } from "@/data/innerPages";

const INVESTOR_SLUGS = [
  { slug: "code-and-policies", title: "Code and Policies" },
  { slug: "corporate-governance", title: "Corporate Governance" },
  { slug: "corporate-services", title: "Corporate Services" },
  { slug: "investor-relations", title: "Investor Relations" },
  { slug: "board-meeting-intimation", title: "Board Meeting Intimation" },
  { slug: "board-meeting-outcome", title: "Board Meeting Outcome" },
  { slug: "investor-grievance", title: "Investor Grievance" },
  { slug: "annual-reports", title: "Annual Reports" },
  { slug: "shareholding-pattern", title: "Shareholding Pattern" },
  { slug: "prospectus", title: "Prospectus" },
  { slug: "track-record", title: "Track Record" },
  { slug: "right-issue", title: "Right Issue" },
  { slug: "preferential-issue", title: "Preferential Issue" },
  { slug: "secretarial-reports", title: "Secretarial Reports" },
  { slug: "annual-return", title: "Annual Return" },
];

export default function InvestorsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-slate-50">
        <PageBanner
          eyebrow={`BSE Scrip Code: ${COMPANY_INFO.bseCode}`}
          title="Investor Relations & Disclosures"
          description="Statutory filings, corporate governance policies, board meeting outcomes, shareholding patterns, and annual reports of Galactico Corporate Services Limited."
          breadcrumb="Investors"
        />

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {INVESTOR_SLUGS.map((item) => {
                const data = INNER_PAGES[item.slug];
                const docCount = data?.docs?.length ?? 0;

                return (
                  <Link
                    key={item.slug}
                    href={`/investors/${item.slug}`}
                    className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:border-[#c59b38] hover:shadow-lg hover:-translate-y-0.5 transition-all flex flex-col justify-between"
                  >
                    <div className="absolute inset-y-0 left-0 w-1 bg-[#0b162c] group-hover:bg-[#d9b55b] transition-colors" />
                    <div className="pl-2">
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <div className="h-10 w-10 rounded-lg bg-[#0b162c] text-[#d9b55b] flex items-center justify-center">
                          <FileText className="h-5 w-5" />
                        </div>
                        {docCount > 0 && (
                          <span className="rounded-full bg-amber-50 border border-amber-200/70 px-2.5 py-0.5 text-[11px] font-mono font-semibold text-[#8c6816]">
                            {docCount} {docCount === 1 ? "Document" : "Documents"}
                          </span>
                        )}
                      </div>
                      <h2 className="text-base font-semibold text-slate-950 group-hover:text-[#0b162c]">
                        {item.title}
                      </h2>
                      <p className="mt-1.5 text-sm text-slate-600">
                        View statutory disclosures, filings, and compliance documents under{" "}
                        {item.title}.
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 pl-2 flex items-center justify-between text-xs font-mono font-semibold text-[#9e7720]">
                      <span>Open Section</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="mt-10 rounded-2xl border border-amber-200 bg-amber-50/70 p-6 flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-[#9e7720] shrink-0 mt-0.5" />
              <div className="text-sm text-slate-700">
                <p className="font-semibold text-slate-950">Investor Grievance Desk</p>
                <p className="mt-1">
                  For investor queries or grievances, write to{" "}
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-semibold text-[#0b162c] underline"
                  >
                    {COMPANY_INFO.email}
                  </a>{" "}
                  or call {COMPANY_INFO.phone}.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
