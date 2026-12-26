import { Award, CheckCircle2 } from "lucide-react";
import { COMPANY_INFO } from "@/data/galactico";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#060d1a] text-white border-b border-white/10">
      {/* Website Background Image with Navy Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-35"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#060d1a] via-[#060d1a]/80 to-[#060d1a]/40"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
        <div className="max-w-3xl space-y-7">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#d9b55b]/30 bg-[#d9b55b]/10 px-4 py-1.5 text-xs font-semibold tracking-wider uppercase text-[#e6c773]">
            <Award className="h-3.5 w-3.5" />
            <span>{COMPANY_INFO.registrationBadge}</span>
            <span className="text-white/40">|</span>
            <span className="font-mono">{COMPANY_INFO.sebiRegNo}</span>
          </div>

          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-slate-300">
              {COMPANY_INFO.tagline} &bull; BSE: {COMPANY_INFO.bseCode}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.1]">
              {COMPANY_INFO.heroQuote.split("Without Care")[0]}
              <span className="text-[#d9b55b]">Without Care</span>
            </h1>
            <p className="max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
              {COMPANY_INFO.heroSubQuote} Doing the right thing for our clients, no matter what.
            </p>
          </div>

          {/* Key Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-sm text-slate-200 font-medium">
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
        </div>
      </div>
    </section>
  );
}
