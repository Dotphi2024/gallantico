import { Compass, Layers, Target } from "lucide-react";
import { COMPANY_INFO } from "@/data/galactico";

const PILLARS = [
  {
    icon: Target,
    title: "Growth Capital for SMEs & Startups",
    description:
      "Structured capital-raising roadmaps tailored for emerging enterprises seeking public listing and institutional expansion.",
  },
  {
    icon: Layers,
    title: "Deep Issue Management Expertise",
    description:
      "Seasoned leadership with hands-on execution across corporate valuations, DRHP structuring, and regulatory filings.",
  },
  {
    icon: Compass,
    title: "Long-Term Wealth Creation",
    description:
      "Serving a diverse domestic and institutional clientele with transparent governance and strategic capital market guidance.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#9e7720] font-semibold">
                Introduction
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-slate-950 tracking-tight">
                {COMPANY_INFO.shortName} &mdash; {COMPANY_INFO.tagline}
              </h2>
            </div>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {COMPANY_INFO.introParagraph}
            </p>
          </div>

          {/* Right Pillars */}
          <div className="lg:col-span-6 space-y-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:border-[#c59b38]/60 transition-colors"
                >
                  <div className="h-11 w-11 shrink-0 rounded-xl bg-[#0b162c] text-[#d9b55b] flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-950">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
