import Image from "next/image";
import { CLIENTS } from "@/data/galactico";

export function ClientsSection() {
  const scrollingClients = [...CLIENTS, ...CLIENTS];

  return (
    <section
      id="clients"
      className="py-12 sm:py-16 bg-gradient-to-b from-white via-slate-50/70 to-white border-t border-slate-200 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-1 w-8 rounded-full bg-[#c59b38]" />
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#9e7720] font-semibold">
                Clientele
              </p>
            </div>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-slate-950 tracking-tight">
              Our Clients
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Trusted by listed corporates, high-growth enterprises, financial institutions, and
              emerging startups across India.
            </p>
          </div>
          <span className="self-start sm:self-auto rounded-full border border-amber-200/80 bg-amber-50 px-4 py-1.5 text-xs font-mono font-semibold text-[#8c6816]">
            {CLIENTS.length}+ Featured Mandates
          </span>
        </div>
      </div>

      {/* Horizontal Scrolling Client Logos & Names */}
      <div className="relative w-full overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="animate-marquee gap-5 py-3">
          {scrollingClients.map((client, idx) => (
            <div
              key={`${client.name}-${idx}`}
              className="group relative overflow-hidden w-56 sm:w-64 shrink-0 rounded-2xl border border-slate-200/90 bg-white p-5 flex flex-col items-center justify-between gap-3.5 shadow-sm hover:border-[#c59b38] hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[#0b162c] via-[#d9b55b] to-[#0b162c] opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative h-20 w-full flex items-center justify-center rounded-xl bg-slate-50/70 p-3 border border-slate-100">
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={160}
                  height={72}
                  className="max-h-14 w-auto object-contain"
                />
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-800 text-center leading-snug line-clamp-2">
                {client.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
