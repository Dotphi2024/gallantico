import {
  Award,
  Briefcase,
  Building2,
  FileCheck2,
  GitMerge,
  Landmark,
  Scale,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/galactico";

const ICON_MAP: Record<ServiceItem["iconName"], React.ComponentType<{ className?: string }>> = {
  Landmark,
  Scale,
  GitMerge,
  Briefcase,
  ShieldCheck,
  Building2,
  TrendingUp,
  Award,
  FileCheck2,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative overflow-hidden py-12 sm:py-16 bg-[#060d1a] text-white border-y border-white/10"
    >
      <div className="absolute inset-0 bg-grid-navy opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#d9b55b]/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-10">
          <div className="flex items-center gap-3">
            <span className="h-1 w-8 rounded-full bg-[#d9b55b]" />
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#d9b55b] font-semibold">
              What We Do
            </p>
          </div>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-white tracking-tight">
            Our Dedicated Services
          </h2>
          <p className="mt-2.5 text-base text-slate-300">
            Comprehensive SEBI Category I Merchant Banking, Valuation, and Corporate
            Advisory solutions structured for every stage of your enterprise lifecycle.
          </p>
        </div>

        {/* 9-Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.iconName];
            const num = String(index + 1).padStart(2, "0");

            return (
              <div
                key={service.id}
                className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-[#c59b38] hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/8 transition-all duration-200"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0b162c] via-[#d9b55b] to-[#0b162c] opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#0b162c] to-[#1a2e55] text-[#d9b55b] flex items-center justify-center group-hover:from-[#c59b38] group-hover:to-[#e4c472] group-hover:text-slate-950 transition-all shadow-sm">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-amber-50 border border-amber-200/70 px-3 py-1 text-[11px] font-mono font-medium text-[#8c6816]">
                        {service.category}
                      </span>
                      <span className="font-mono text-xs font-bold text-slate-300">
                        {num}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-slate-950 group-hover:text-[#0b162c]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {service.description}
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
