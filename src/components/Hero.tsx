import { ArrowRight, Award, Building2, CheckCircle2, Landmark } from "lucide-react";
import { ARCHIVE_STATS, COMPANY_INFO } from "@/data/galactico";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#060d1a] text-white">
      <div className="absolute inset-0 bg-grid-navy opacity-80" />
      <div className="pointer-events-none absolute -top-24 right-0 h-[480px] w-[480px] rounded-full bg-[#c59b38]/12 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-[360px] w-[360px] rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#d9b55b]/30 bg-[#d9b55b]/10 px-4 py-1.5 text-xs font-semibold tracking-wider uppercase text-[#e6c773]">
              <Award className="h-3.5 w-3.5" />
              <span>{COMPANY_INFO.registrationBadge}</span>
              <span className="text-white/40">|</span>
              <span className="font-mono">{COMPANY_INFO.sebiRegNo}</span>
            </div>

            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-slate-400">
                {COMPANY_INFO.tagline} &bull; BSE: {COMPANY_INFO.bseCode}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.1]">
                {COMPANY_INFO.heroQuote.split("Without Care")[0]}
                <span className="text-[#d9b55b]">Without Care</span>
              </h1>
              <p className="max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
                {COMPANY_INFO.heroSubQuote} Doing the right thing for our clients, no matter what.
              </p>
            </div>

            {/* Key Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-sm text-slate-300">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#d9b55b] shrink-0" />
                <span>IPO / Rights Issue / FPO</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#d9b55b] shrink-0" />
                <span>Corporate Valuations &amp; Advisory</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#d9b55b] shrink-0" />
                <span>Mergers, Amalgamations &amp; Open Offers</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#d9b55b] shrink-0" />
                <span>QIB Placement &amp; ESOP Management</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-lg bg-[#d9b55b] px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-[#d9b55b]/15 hover:bg-[#e4c472] transition-colors"
              >
                <span>Explore Dedicated Services</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <span>Request a Call Back</span>
              </a>
            </div>
          </div>

          {/* Right Column: Authentic Archived Track Record */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/12 bg-[#0b162c]/90 p-6 sm:p-8 shadow-2xl backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-white/10 pb-5 mb-6">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-[#d9b55b]/15 border border-[#d9b55b]/30 flex items-center justify-center text-[#d9b55b]">
                    <Landmark className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      Track Record
                    </p>
                    <p className="text-sm font-semibold text-white">
                      Galactico Corporate Services Ltd.
                    </p>
                  </div>
                </div>
                <Building2 className="h-5 w-5 text-slate-500" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {ARCHIVE_STATS.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                  >
                    <p className="text-2xl font-bold text-[#d9b55b] tracking-tight">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-white">
                      {metric.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">{metric.sub}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl bg-white/[0.04] border border-white/10 p-4">
                <p className="text-xs text-slate-300 leading-relaxed italic">
                  &ldquo;{COMPANY_INFO.guidanceHeadline}&rdquo;
                </p>
                <p className="mt-2 text-[11px] font-medium text-[#d9b55b]">
                  — {COMPANY_INFO.guidanceSubtext}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
