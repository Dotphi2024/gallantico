import { Building2, Landmark } from "lucide-react";
import { ARCHIVE_STATS, COMPANY_INFO } from "@/data/galactico";

export function TrackRecordSection() {
  return (
    <section
      id="track-record"
      className="py-16 sm:py-20 bg-white text-slate-950 border-t border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-6 mb-10">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-xl bg-[#0b162c] flex items-center justify-center text-[#d9b55b]">
              <Landmark className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#9e7720] font-semibold">
                Track Record
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-950">
                Galactico Corporate Services Ltd.
              </h2>
            </div>
          </div>
          <Building2 className="h-6 w-6 text-slate-400 hidden sm:block" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ARCHIVE_STATS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 shadow-xs"
            >
              <p className="text-3xl sm:text-4xl font-bold text-[#0b162c] tracking-tight">
                {metric.value}
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-900">{metric.label}</p>
              <p className="mt-1 text-xs text-slate-500">{metric.sub}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl bg-slate-50 border border-slate-200 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <p className="text-sm sm:text-base text-slate-700 italic">
            &ldquo;{COMPANY_INFO.guidanceHeadline}&rdquo;
          </p>
          <p className="text-xs sm:text-sm font-semibold text-[#9e7720] shrink-0">
            — {COMPANY_INFO.guidanceSubtext}
          </p>
        </div>
      </div>
    </section>
  );
}
