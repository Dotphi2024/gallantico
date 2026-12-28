import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { PageBanner } from "@/components/PageBanner";
import { ContactAndNewsletter } from "@/components/ContactAndNewsletter";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";

const HUB_CATEGORIES = [
  {
    slug: "regulatory-updates",
    title: "Regulatory Updates",
    description: "Key circulars, amendments, and compliance notifications from SEBI, BSE, NSE, and MCA.",
  },
  {
    slug: "articles",
    title: "Articles",
    description: "In-depth perspectives on IPO readiness, corporate valuations, M&A structuring, and ESOPs.",
  },
  {
    slug: "presentations",
    title: "Presentations",
    description: "Corporate and investor decks covering capital market frameworks and listing roadmaps.",
  },
  {
    slug: "publications",
    title: "Publications",
    description: "Research notes and advisory briefs prepared by our merchant banking practice.",
  },
  {
    slug: "webinars",
    title: "Webinars",
    description: "Recorded and upcoming sessions for founders, CFOs, and compliance officers.",
  },
  {
    slug: "newsletters",
    title: "Newsletters",
    description: "Periodic capital market roundups and regulatory digests from Galactico Capital.",
  },
];

export default function KnowledgeHubPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-slate-50">
        <PageBanner
          eyebrow="Insights & Research"
          title="Knowledge Hub"
          description="Regulatory updates, capital market articles, presentations, publications, webinars, and newsletters."
          breadcrumb="Knowledge Hub"
        />

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HUB_CATEGORIES.map((item) => (
              <Link
                key={item.slug}
                href={`/knowledge-hub/${item.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 shadow-xs hover:border-[#c59b38] hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div className="absolute inset-y-0 left-0 w-1 bg-[#0b162c] group-hover:bg-[#d9b55b] transition-colors" />
                <div className="pl-2">
                  <div className="h-11 w-11 rounded-xl bg-[#0b162c] text-[#d9b55b] flex items-center justify-center mb-4">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <h2 className="text-lg font-semibold text-slate-950">{item.title}</h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 pl-2 flex items-center justify-between text-xs font-mono font-semibold text-[#9e7720]">
                  <span>Explore</span>
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        <ContactAndNewsletter />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
