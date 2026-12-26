import { Briefcase, Building2, CheckCircle2, Landmark, Layers, Users } from "lucide-react";
import { ARCHIVE_STATS } from "@/data/galactico";

const STAT_ICONS = [Briefcase, CheckCircle2, Layers, Users];

export function TrackRecordSection() {
  return (
    <section
      id="track-record"
      className="py-12 sm:py-16 bg-white text-slate-950 border-t border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-5 mb-8">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-[#0b162c] to-[#1a2e55] flex items-center justify-center text-[#d9b55b] shadow-sm">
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
          <Building2 className="h-6 w-6 text-slate-300 hidden sm:block" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ARCHIVE_STATS.map((metric, idx) => {
            const Icon = STAT_ICONS[idx % STAT_ICONS.length];
            return (
              <div
                key={metric.label}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-br from-white via-white to-slate-50/90 p-6 shadow-sm hover:border-[#c59b38] hover:shadow-xl hover:shadow-slate-900/8 hover:-translate-y-1 transition-all duration-200"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0b162c] via-[#d9b55b] to-[#0b162c]" />

                <div className="flex items-center justify-between mb-4">
                  <p className="font-serif text-4xl sm:text-5xl font-bold text-[#0b162c] group-hover:text-[#9e7720] transition-colors tracking-tight">
                    {metric.value}
                  </p>
                  <div className="h-10 w-10 rounded-xl bg-amber-50 border border-amber-200/70 text-[#9e7720] flex items-center justify-center group-hover:bg-[#0b162c] group-hover:text-[#d9b55b] group-hover:border-[#0b162c] transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <p className="text-sm font-semibold text-slate-950">{metric.label}</p>
                  <p className="mt-1 text-xs text-slate-500">{metric.sub}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
