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

const OFFER_SLUGS: Record<string, string> = {
  "take-over-or-open-offers": "Take Over or Open Offers",
  "public-issue": "Public Issue",
};

export function generateStaticParams() {
  return Object.keys(OFFER_SLUGS).map((slug) => ({ slug }));
}

export default async function OfferDocumentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const label = OFFER_SLUGS[slug];

  if (!label) {
    notFound();
  }

  const pageData = INNER_PAGES[slug];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-slate-50">
        <PageBanner
          eyebrow="Offer Documents"
          title={label}
          description={`Official ${label} filings and offer documents managed by Galactico Corporate Services Limited.`}
          breadcrumb={label}
          parentBreadcrumb={{ label: "Offer Documents", href: "/offer-documents" }}
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">
          <Link
            href="/offer-documents"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#0b162c]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Offer Documents</span>
          </Link>
        </div>

        <InnerPageContent page={pageData} />
        <ContactAndNewsletter />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
