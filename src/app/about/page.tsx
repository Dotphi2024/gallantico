import {
  Award,
  BookOpen,
  Compass,
  FileDown,
  Lightbulb,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { PageBanner } from "@/components/PageBanner";
import { TrackRecordSection } from "@/components/TrackRecordSection";
import { ContactAndNewsletter } from "@/components/ContactAndNewsletter";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { COMPANY_INFO } from "@/data/galactico";

const WHY_US = [
  { icon: Target, title: "Client Centric Approach" },
  { icon: Award, title: "Proficient Solutions to Complex Problems" },
  { icon: ShieldCheck, title: "Ethical Business Practices" },
  { icon: Users, title: "Dedicated and Motivated Team" },
  { icon: Lightbulb, title: "Leveraging Innovation in Products and Services" },
  { icon: BookOpen, title: "Research Driven Approach" },
];

const MISSIONS = [
  {
    title: "Integrity",
    description:
      "We believe integrity is the keystone of all business relationships. Hence, we remain truthful, transparent and forthright in our dealings with stakeholders, conducting ourselves with highest ethical standards.",
  },
  {
    title: "Client Satisfaction",
    description:
      "We believe that satisfied clients enable our success. We place client satisfaction at the top of everything we do to build enduring, mutually beneficial relationships with a 'client first' approach.",
  },
  {
    title: "Innovation",
    description:
      "We believe we must provide our clients with innovative solutions. We use our skills, experience and problem-solving capabilities to deliver creative yet practical and cost-effective solutions.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-slate-50">
        <PageBanner
          eyebrow={`${COMPANY_INFO.tagline} • ${COMPANY_INFO.registrationBadge}`}
          title="About Galactico Corporate Services Ltd."
          description={`SEBI Registered Category I Merchant Banker (${COMPANY_INFO.sebiRegNo}) | BSE Listed (${COMPANY_INFO.bseCode})`}
          breadcrumb="About Us"
        />

        {/* Group Overview */}
        <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-7 sm:p-10 space-y-5">
              <div className="flex items-center gap-3">
                <span className="h-1 w-8 rounded-full bg-[#c59b38]" />
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#9e7720] font-semibold">
                  Limitless Minds
                </p>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-slate-950">
                Corporate Overview
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-5xl">
                <p>
                  Galactico Corporate Services Limited (GCSL), a group of dedicated, research
                  oriented and skilled professionals is a pioneer in delivering innovative and
                  distinguished corporate business solutions through a unique model of integrated
                  legal and financial consulting services since 2015.
                </p>
                <p>
                  The Group offers Investment Banking, Transaction Advisory, Valuation and Business
                  Modeling services through Galactico Corporate Services Limited, a SEBI Registered
                  (Category-I) Merchant Banker.
                </p>
                <p>
                  The Group with its focus on serving the clients with utmost efficiency integrates
                  its knowledge and expertise with Information Technology to customize products and
                  offer path-breaking solutions to meet business strategies. The Group has expertise
                  in dealing with complicated transactions and has completed more than 300
                  assignments across over 30 varied sectors PAN India, with high integrity and
                  confidentiality deeply inculcated in the team.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="https://galacticocorp.com/wp-content/uploads/2021/02/Brochure.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0b162c] px-5 py-3 text-sm font-semibold text-white hover:bg-[#132344] transition-colors"
                >
                  <FileDown className="h-4 w-4 text-[#d9b55b]" />
                  <span>Download Corporate Brochure</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Why Us */}
        <section className="py-12 sm:py-16 bg-slate-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <div className="flex items-center gap-3">
                <span className="h-1 w-8 rounded-full bg-[#c59b38]" />
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#9e7720] font-semibold">
                  Our Strengths
                </p>
              </div>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-slate-950">
                Why Us
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {WHY_US.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:border-[#c59b38] hover:shadow-md transition-all flex items-center gap-4"
                  >
                    <div className="absolute inset-y-0 left-0 w-1 bg-[#0b162c] group-hover:bg-[#d9b55b] transition-colors" />
                    <div className="h-11 w-11 shrink-0 rounded-xl bg-amber-50 border border-amber-200/70 text-[#9e7720] flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono text-slate-400">
                        0{idx + 1}
                      </span>
                      <h3 className="text-base font-semibold text-slate-950">{item.title}</h3>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="py-12 sm:py-16 bg-white border-t border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
            {/* Vision Callout */}
            <div className="rounded-2xl bg-[#060d1a] text-white p-8 sm:p-10 shadow-xl relative overflow-hidden">
              <div className="flex items-center gap-3 mb-3">
                <Compass className="h-5 w-5 text-[#d9b55b]" />
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#d9b55b] font-semibold">
                  Our Vision
                </p>
              </div>
              <p className="font-serif text-xl sm:text-2xl text-slate-100 leading-relaxed max-w-4xl">
                To distinguish Galactico as the most preferred financial services firm trusted by
                customers for providing customized and structured solutions with innovation and
                integrity.
              </p>
            </div>

            {/* Mission Pillars */}
            <div>
              <div className="mb-6">
                <div className="flex items-center gap-3">
                  <span className="h-1 w-8 rounded-full bg-[#c59b38]" />
                  <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#9e7720] font-semibold">
                    Core Values
                  </p>
                </div>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-slate-950">
                  Our Mission
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {MISSIONS.map((m) => (
                  <div
                    key={m.title}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 space-y-2.5"
                  >
                    <h3 className="font-serif text-xl font-semibold text-slate-950">{m.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{m.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <TrackRecordSection />
        <ContactAndNewsletter />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
