import { Compass, Layers, Target } from "lucide-react";
import { COMPANY_INFO } from "@/data/galactico";

const PILLARS = [
  {
    step: "01",
    icon: Target,
    title: "Growth Capital for SMEs & Startups",
    description:
      "Structured capital-raising roadmaps tailored for emerging enterprises seeking public listing and institutional expansion.",
  },
  {
    step: "02",
    icon: Layers,
    title: "Deep Issue Management Expertise",
    description:
      "Seasoned leadership with hands-on execution across corporate valuations, DRHP structuring, and regulatory filings.",
  },
  {
    step: "03",
    icon: Compass,
    title: "Long-Term Wealth Creation",
    description:
      "Serving a diverse domestic and institutional clientele with transparent governance and strategic capital market guidance.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden py-12 sm:py-16 bg-slate-50">
      {/* Golden-Hour Financial Skyline Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/intro-bg.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-slate-950/25 via-slate-950/10 to-slate-950/30"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Introduction Narrative */}
        <div className="max-w-4xl rounded-2xl bg-white/92 backdrop-blur-md border border-white/80 p-7 sm:p-9 shadow-xl shadow-slate-950/15 space-y-4">
          <div className="flex items-center gap-3">
            <span className="h-1 w-8 rounded-full bg-[#c59b38]" />
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#9e7720] font-semibold">
              Introduction
            </p>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-slate-950 tracking-tight">
            {COMPANY_INFO.shortName} &mdash; {COMPANY_INFO.tagline}
          </h2>
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
            {COMPANY_INFO.introParagraph}
          </p>
        </div>

        {/* 3 Pillar Cards Below Introduction */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group relative overflow-hidden flex flex-col gap-4 rounded-2xl border border-slate-200/90 bg-white/95 backdrop-blur-sm p-6 shadow-md shadow-slate-900/5 hover:border-[#c59b38] hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="h-11 w-11 shrink-0 rounded-xl bg-gradient-to-br from-[#0b162c] to-[#1a2e55] text-[#d9b55b] flex items-center justify-center shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-300 group-hover:text-[#c59b38] transition-colors">
                    {pillar.step}
                  </span>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-950">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
