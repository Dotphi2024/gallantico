import { REGULATORY_LINKS } from "@/data/galactico";

export function RegulatoryStrip() {
  return (
    <section
      aria-label="Regulatory and Exchange Ecosystem"
      className="bg-white border-b border-slate-200 py-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="shrink-0">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
              Regulatory &amp; Exchange Ecosystem
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 w-full md:w-auto">
            {REGULATORY_LINKS.map((item) => (
              <div
                key={item.name}
                title={item.fullName}
                className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm font-semibold text-slate-800"
              >
                <div>
                  <span className="block text-sm font-bold text-slate-900">
                    {item.name}
                  </span>
                  <span className="block text-[10px] font-normal text-slate-500 truncate max-w-[130px]">
                    {item.fullName}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
