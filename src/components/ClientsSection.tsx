import Image from "next/image";
import { CLIENTS } from "@/data/galactico";

export function ClientsSection() {
  const scrollingClients = [...CLIENTS, ...CLIENTS];

  return (
    <section id="clients" className="py-20 sm:py-24 bg-white border-t border-slate-200 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-12">
        <div className="max-w-2xl">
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
      </div>

      {/* Horizontal Scrolling Client Logos & Names */}
      <div className="relative w-full overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="animate-marquee gap-5 py-2">
          {scrollingClients.map((client, idx) => (
            <div
              key={`${client.name}-${idx}`}
              className="w-56 sm:w-64 shrink-0 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 flex flex-col items-center justify-between gap-4 hover:border-[#c59b38] hover:bg-white transition-colors shadow-xs"
            >
              <div className="relative h-20 w-full flex items-center justify-center rounded-xl bg-white p-3 border border-slate-100">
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
