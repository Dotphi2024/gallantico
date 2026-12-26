import { Building2 } from "lucide-react";
import { CLIENTS } from "@/data/galactico";

export function ClientsSection() {
  return (
    <section id="clients" className="py-20 sm:py-24 bg-white border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#9e7720] font-semibold">
            Clientele
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-slate-950 tracking-tight">
            Our Clients
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Trusted by listed corporates, high-growth enterprises, financial institutions, and
            emerging startups across India.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {CLIENTS.map((client) => (
            <div
              key={client}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 hover:border-[#c59b38] hover:bg-white transition-colors"
            >
              <Building2 className="h-4 w-4 text-[#9e7720] shrink-0" />
              <span className="text-sm font-medium text-slate-800">{client}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
