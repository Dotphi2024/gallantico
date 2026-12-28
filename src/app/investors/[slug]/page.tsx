import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { PageBanner } from "@/components/PageBanner";
import { InnerPageContent } from "@/components/InnerPageContent";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { COMPANY_INFO } from "@/data/galactico";
import { INNER_PAGES } from "@/data/innerPages";

const INVESTOR_SLUGS: Record<string, string> = {
  "code-and-policies": "Code and Policies",
  "corporate-governance": "Corporate Governance",
  "corporate-services": "Corporate Services",
  "investor-relations": "Investor Relations",
  "board-meeting-intimation": "Board Meeting Intimation",
  "board-meeting-outcome": "Board Meeting Outcome",
  "investor-grievance": "Investor Grievance",
  "annual-reports": "Annual Reports",
  "shareholding-pattern": "Shareholding Pattern",
  prospectus: "Prospectus",
  "track-record": "Track Record",
  "right-issue": "Right Issue",
  "preferential-issue": "Preferential Issue",
  "secretarial-reports": "Secretarial Reports",
  "annual-return": "Annual Return",
};

export function generateStaticParams() {
  return Object.keys(INVESTOR_SLUGS).map((slug) => ({ slug }));
}

export default async function InvestorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const label = INVESTOR_SLUGS[slug];

  if (!label) {
    notFound();
  }

  const pageData = INNER_PAGES[slug];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-slate-50">
        <PageBanner
          eyebrow={`Investor Relations • BSE: ${COMPANY_INFO.bseCode}`}
          title={label}
          description={`Official ${label} disclosures and filings for ${COMPANY_INFO.name}.`}
          breadcrumb={label}
          parentBreadcrumb={{ label: "Investors", href: "/investors" }}
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">
          <Link
            href="/investors"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#0b162c]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Investor Disclosures</span>
          </Link>
        </div>

        <InnerPageContent
          page={pageData}
          fallbackDescription={`Official ${label} records and statutory filings of ${COMPANY_INFO.name}.`}
        />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
