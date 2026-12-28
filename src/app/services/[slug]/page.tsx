import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { PageBanner } from "@/components/PageBanner";
import { ContactAndNewsletter } from "@/components/ContactAndNewsletter";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { COMPANY_INFO, SERVICES } from "@/data/galactico";
import { INNER_PAGES } from "@/data/innerPages";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.id }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.id === slug);

  if (!service) {
    notFound();
  }

  const pageData = INNER_PAGES[slug];
  const otherServices = SERVICES.filter((s) => s.id !== service.id);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <PageBanner
          eyebrow={service.category}
          title={service.title}
          description={service.description}
          breadcrumb={service.title}
          parentBreadcrumb={{ label: "Services", href: "/services" }}
        />

        <section className="py-12 sm:py-16 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-8 space-y-6">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#0b162c]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>All Dedicated Services</span>
                </Link>

                <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-7 sm:p-9 space-y-4">
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-950">
                    Mandate Overview
                  </h2>
                  {pageData?.blocks?.length ? (
                    <div className="space-y-3.5">
                      {pageData.blocks
                        .filter(
                          (b) =>
                            b.text.toLowerCase().trim() !== service.title.toLowerCase().trim()
                        )
                        .map((b, i) => {
                          if (b.tag === "h1" || b.tag === "h2" || b.tag === "h3") {
                            return (
                              <h3
                                key={i}
                                className="font-serif text-xl font-semibold text-slate-950 pt-2"
                              >
                                {b.text}
                              </h3>
                            );
                          }
                          if (b.tag === "li") {
                            return (
                              <div
                                key={i}
                                className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700"
                              >
                                <CheckCircle2 className="h-4 w-4 text-[#9e7720] shrink-0 mt-1" />
                                <span>{b.text}</span>
                              </div>
                            );
                          }
                          return (
                            <p
                              key={i}
                              className="text-sm sm:text-base text-slate-600 leading-relaxed"
                            >
                              {b.text}
                            </p>
                          );
                        })}
                    </div>
                  ) : (
                    <p className="text-base text-slate-700 leading-relaxed">
                      {service.description}
                    </p>
                  )}
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-9 space-y-4 shadow-xs">
                  <h3 className="text-lg font-semibold text-slate-950">
                    Why Partner with {COMPANY_INFO.name}
                  </h3>
                  <ul className="space-y-3 text-sm text-slate-700">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#9e7720] shrink-0 mt-0.5" />
                      <span>
                        {COMPANY_INFO.registrationBadge} ({COMPANY_INFO.sebiRegNo}) with 15+ years
                        of capital market experience.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#9e7720] shrink-0 mt-0.5" />
                      <span>
                        Dedicated execution by Chartered Accountants, Company Secretaries, and
                        Investment Banking professionals.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#9e7720] shrink-0 mt-0.5" />
                      <span>
                        End-to-end regulatory coordination with SEBI, BSE, NSE, and MCA.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Sidebar: Other Services */}
              <aside className="lg:col-span-4 space-y-4">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                  <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500 font-semibold mb-4">
                    Other Services
                  </h3>
                  <div className="space-y-1.5">
                    {otherServices.map((item) => (
                      <Link
                        key={item.id}
                        href={item.href}
                        className="flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-white hover:text-[#0b162c] transition-colors"
                      >
                        <span>{item.title}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                      </Link>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <ContactAndNewsletter />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
