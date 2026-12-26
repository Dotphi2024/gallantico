import { Award, CheckCircle2, ShieldCheck } from "lucide-react";
import { COMPANY_INFO } from "@/data/galactico";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#060d1a] text-white border-b border-white/10">
      {/* Website Background Image with Rich Editorial Navy Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 scale-105"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#060d1a] via-[#060d1a]/85 to-[#060d1a]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-10 h-96 w-96 rounded-full bg-[#d9b55b]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#d9b55b]/40 bg-[#d9b55b]/10 backdrop-blur-xs px-4 py-1.5 text-xs font-semibold tracking-wider uppercase text-[#f0d48a]">
              <Award className="h-3.5 w-3.5 text-[#d9b55b]" />
              <span>{COMPANY_INFO.registrationBadge}</span>
              <span className="text-white/30">|</span>
              <span className="font-mono text-white">{COMPANY_INFO.sebiRegNo}</span>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#d9b55b]">
                {COMPANY_INFO.tagline} &bull; BSE: {COMPANY_INFO.bseCode}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.08]">
                {COMPANY_INFO.heroQuote.split("Without Care")[0]}
                <span className="bg-gradient-to-r from-[#d9b55b] to-[#f3dc9b] bg-clip-text text-transparent">
                  Without Care
                </span>
              </h1>
              <p className="max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
                {COMPANY_INFO.heroSubQuote} Doing the right thing for our clients, no matter what.
              </p>
            </div>

            {/* Key Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-slate-100 font-medium max-w-2xl">
              <div className="flex items-center gap-2.5 rounded-lg bg-white/[0.05] border border-white/10 px-3.5 py-2.5 backdrop-blur-xs">
                <CheckCircle2 className="h-4 w-4 text-[#d9b55b] shrink-0" />
                <span>IPO / Rights Issue / FPO</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-lg bg-white/[0.05] border border-white/10 px-3.5 py-2.5 backdrop-blur-xs">
                <CheckCircle2 className="h-4 w-4 text-[#d9b55b] shrink-0" />
                <span>Corporate Valuations &amp; Advisory</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-lg bg-white/[0.05] border border-white/10 px-3.5 py-2.5 backdrop-blur-xs">
                <CheckCircle2 className="h-4 w-4 text-[#d9b55b] shrink-0" />
                <span>Mergers, Amalgamations &amp; Open Offers</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-lg bg-white/[0.05] border border-white/10 px-3.5 py-2.5 backdrop-blur-xs">
                <CheckCircle2 className="h-4 w-4 text-[#d9b55b] shrink-0" />
                <span>QIB Placement &amp; ESOP Management</span>
              </div>
            </div>
          </div>

          {/* Right Executive Credential Card */}
          <div className="lg:col-span-4 hidden lg:block">
            <div className="rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md p-6 shadow-2xl space-y-4">
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <div className="h-10 w-10 rounded-xl bg-[#d9b55b] text-slate-950 flex items-center justify-center shrink-0">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#d9b55b]">
                    Merchant Banking
                  </p>
                  <p className="text-sm font-semibold text-white">
                    {COMPANY_INFO.shortName}
                  </p>
                </div>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed italic">
                &ldquo;{COMPANY_INFO.guidanceHeadline}&rdquo;
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                {COMPANY_INFO.guidanceSubtext}
              </p>
              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-300">
                <span>SEBI: {COMPANY_INFO.sebiRegNo}</span>
                <span className="text-[#d9b55b]">BSE: {COMPANY_INFO.bseCode}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
