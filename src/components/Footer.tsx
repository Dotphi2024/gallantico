import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_INFO, QUICK_LINKS, USEFUL_LINKS } from "@/data/galactico";

export function Footer() {
  return (
    <footer className="bg-[#040811] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-lg bg-white/10 p-1.5 flex items-center justify-center">
                <Image
                  src="/images/galactico-logo.png"
                  alt="Galactico Logo"
                  width={36}
                  height={36}
                  className="object-contain"
                />
              </div>
              <div>
                <p className="text-base font-bold text-white tracking-tight">
                  GALACTICO CORPORATE SERVICES LTD.
                </p>
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#d9b55b]">
                  {COMPANY_INFO.registrationBadge}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Galactico Corporate Services Limited (also known as Galactico / Galactico
              Capital) is a SEBI Registered Category I Merchant Banker with 15+ years of
              experience providing corporate services related to financial institutions.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-white font-semibold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <span className="text-slate-400">{link.label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Useful Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-white font-semibold mb-4">
              Useful Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {USEFUL_LINKS.map((link) => (
                <li key={link.label}>
                  <span className="text-slate-400">{link.label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Contact */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-white font-semibold mb-4">
              Registered Office
            </h4>
            <div className="flex items-start gap-2.5 text-sm text-slate-400">
              <MapPin className="h-4 w-4 text-[#d9b55b] shrink-0 mt-1" />
              <span>{COMPANY_INFO.address}</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-slate-400">
              <Mail className="h-4 w-4 text-[#d9b55b] shrink-0" />
              <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white">
                {COMPANY_INFO.email}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-slate-400">
              <Phone className="h-4 w-4 text-[#d9b55b] shrink-0" />
              <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-white">
                {COMPANY_INFO.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Regulatory Disclaimer */}
        <div className="mt-12 pt-8 border-t border-white/10 space-y-4">
          <p className="text-xs text-slate-500 leading-relaxed">
            <strong className="text-slate-400">Disclaimer:</strong> {COMPANY_INFO.disclaimer}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>{COMPANY_INFO.copyright}</p>
            <p className="font-mono text-[11px] text-slate-500">
              SEBI Registered Category I Merchant Banker
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
