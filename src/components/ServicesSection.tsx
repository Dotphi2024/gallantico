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
    <section id="services" className="py-20 sm:py-24 bg-white border-y border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#9e7720] font-semibold">
              What We Do
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-slate-950 tracking-tight">
              Our Dedicated Services
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Comprehensive SEBI Category I Merchant Banking, Valuation, and Corporate
              Advisory solutions structured for every stage of your enterprise lifecycle.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 self-start md:self-auto rounded-lg bg-[#0b162c] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#132344] transition-colors"
          >
            <span>Discuss a Mandate</span>
            <ArrowUpRight className="h-4 w-4 text-[#d9b55b]" />
          </a>
        </div>

        {/* 9-Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <div
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-7 hover:bg-white hover:border-[#c59b38] hover:shadow-lg hover:shadow-slate-900/5 transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="h-12 w-12 rounded-xl bg-[#0b162c] text-[#d9b55b] flex items-center justify-center group-hover:bg-[#c59b38] group-hover:text-slate-950 transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-slate-200/70 px-3 py-1 text-[11px] font-mono font-medium text-slate-700">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-slate-950 group-hover:text-[#0b162c]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs font-mono uppercase tracking-wider text-slate-500">
                  <span>{service.category}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
