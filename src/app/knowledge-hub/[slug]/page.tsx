import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { PageBanner } from "@/components/PageBanner";
import { InnerPageContent } from "@/components/InnerPageContent";
import { ContactAndNewsletter } from "@/components/ContactAndNewsletter";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { INNER_PAGES } from "@/data/innerPages";

const HUB_SLUGS: Record<string, { title: string; desc: string }> = {
  "regulatory-updates": {
    title: "Regulatory Updates",
    desc: "Key circulars, amendments, and compliance notifications from SEBI, BSE, NSE, and MCA.",
  },
  articles: {
    title: "Articles",
    desc: "In-depth perspectives on IPO readiness, corporate valuations, M&A structuring, and ESOPs.",
  },
  presentations: {
    title: "Presentations",
    desc: "Corporate and investor decks covering capital market frameworks and listing roadmaps.",
  },
  publications: {
    title: "Publications",
    desc: "Research notes and advisory briefs prepared by our merchant banking practice.",
  },
  webinars: {
    title: "Webinars",
    desc: "Recorded and upcoming sessions for founders, CFOs, and compliance officers.",
  },
  newsletters: {
    title: "Newsletters",
    desc: "Periodic capital market roundups and regulatory digests from Galactico Capital.",
  },
};

export function generateStaticParams() {
  return Object.keys(HUB_SLUGS).map((slug) => ({ slug }));
}

export default async function KnowledgeHubDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const info = HUB_SLUGS[slug];

  if (!info) {
    notFound();
  }

  const pageData = INNER_PAGES[slug];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-slate-50">
        <PageBanner
          eyebrow="Knowledge Hub"
          title={info.title}
          description={info.desc}
          breadcrumb={info.title}
          parentBreadcrumb={{ label: "Knowledge Hub", href: "/knowledge-hub" }}
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">
          <Link
            href="/knowledge-hub"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#0b162c]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Knowledge Hub</span>
          </Link>
        </div>

        <InnerPageContent page={pageData} fallbackDescription={info.desc} />
        <ContactAndNewsletter />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
