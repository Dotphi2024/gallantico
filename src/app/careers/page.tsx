import { Briefcase, CheckCircle2, Mail } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { PageBanner } from "@/components/PageBanner";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { COMPANY_INFO } from "@/data/galactico";
import { INNER_PAGES } from "@/data/innerPages";

export default function CareersPage() {
  const pageData = INNER_PAGES["careers"];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-slate-50">
        <PageBanner
          eyebrow="Join Our Team"
          title="Careers at Galactico"
          description="Build your career in Merchant Banking, Corporate Valuations, Capital Markets, and Secretarial Compliance."
          breadcrumb="Careers"
        />

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 shadow-sm space-y-6">
              <div className="h-12 w-12 rounded-xl bg-[#0b162c] text-[#d9b55b] flex items-center justify-center">
                <Briefcase className="h-6 w-6" />
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-950">
                Work With Us
              </h2>

              {pageData?.blocks?.length ? (
                <div className="space-y-3">
                  {pageData.blocks.map((b, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-600">
                      <CheckCircle2 className="h-4 w-4 text-[#9e7720] shrink-0 mt-1" />
                      <span>{b.text}</span>
                    </div>
                  ))}
                </div>
              ) : null}

              <p className="text-base text-slate-600 leading-relaxed">
                {COMPANY_INFO.name} brings together Chartered Accountants, Company Secretaries,
                Legal Professionals, and Investment Banking specialists.
              </p>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Send your resume to our HR desk
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{COMPANY_INFO.address}</p>
                </div>
                <a
                  href={`mailto:${COMPANY_INFO.email}?subject=Career%20Application%20-%20Galactico`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0b162c] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#132344] transition-colors shrink-0"
                >
                  <Mail className="h-4 w-4 text-[#d9b55b]" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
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
