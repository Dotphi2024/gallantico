import Link from "next/link";
import {
  ArrowUpRight,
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
      className="py-12 sm:py-16 bg-white text-slate-950 border-y border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-10">
          <div className="flex items-center gap-3">
            <span className="h-1 w-8 rounded-full bg-[#c59b38]" />
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#9e7720] font-semibold">
              What We Do
            </p>
          </div>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-slate-950 tracking-tight">
            Our Dedicated Services
          </h2>
          <p className="mt-2.5 text-base text-slate-600">
            Comprehensive SEBI Category I Merchant Banking, Valuation, and Corporate
            Advisory solutions structured for every stage of your enterprise lifecycle.
          </p>
        </div>

        {/* 9-Service Architectural Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.iconName];
            const num = String(index + 1).padStart(2, "0");

            return (
              <Link
                key={service.id}
                href={service.href}
                className="group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-slate-200 bg-white shadow-xs hover:border-[#c59b38] hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/8 transition-all duration-200"
              >
                {/* Left Vertical Accent Bar */}
                <div className="absolute inset-y-0 left-0 w-1 bg-[#0b162c] group-hover:bg-[#d9b55b] transition-colors" />

                <div className="p-6 pl-7">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 shrink-0 rounded-xl bg-amber-50 border border-amber-200/70 text-[#9e7720] flex items-center justify-center group-hover:bg-[#0b162c] group-hover:text-[#d9b55b] group-hover:border-[#0b162c] transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-[#9e7720] font-semibold">
                        {service.category}
                      </p>
                      <h3 className="mt-1 text-lg font-semibold text-slate-950 leading-snug">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Subtle Card Footer Strip */}
                <div className="px-6 pl-7 py-3 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span className="uppercase tracking-wider group-hover:text-[#9e7720] transition-colors inline-flex items-center gap-1 font-semibold">
                    <span>Read More</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-bold text-slate-400 group-hover:text-[#9e7720] transition-colors">
                    {num}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
