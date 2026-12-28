import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_INFO, QUICK_LINKS, USEFUL_LINKS } from "@/data/galactico";

export function Footer() {
  return (
    <footer className="bg-white text-slate-600 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-lg bg-[#060d1a] p-1.5 flex items-center justify-center shadow-xs">
                <Image
                  src="/images/galactico-logo.png"
                  alt="Galactico Logo"
                  width={36}
                  height={36}
                  className="object-contain"
                />
              </div>
              <div>
                <p className="text-base font-bold text-slate-950 tracking-tight">
                  GALACTICO CORPORATE SERVICES LTD.
                </p>
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#9e7720] font-semibold">
                  {COMPANY_INFO.registrationBadge}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Galactico Corporate Services Limited (also known as Galactico / Galactico
              Capital) is a SEBI Registered Category I Merchant Banker with 15+ years of
              experience providing corporate services related to financial institutions.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-slate-950 font-semibold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-600 hover:text-[#9e7720] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Useful Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-slate-950 font-semibold mb-4">
              Useful Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {USEFUL_LINKS.map((link) => {
                const isExternal = link.href.startsWith("http");
                return (
                  <li key={link.label}>
                    {isExternal ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-600 hover:text-[#9e7720] transition-colors"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-slate-600 hover:text-[#9e7720] transition-colors"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Address & Contact */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-slate-950 font-semibold mb-4">
              Registered Office
            </h4>
            <div className="flex items-start gap-2.5 text-sm text-slate-600">
              <MapPin className="h-4 w-4 text-[#9e7720] shrink-0 mt-1" />
              <span>{COMPANY_INFO.address}</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-slate-600">
              <Mail className="h-4 w-4 text-[#9e7720] shrink-0" />
              <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-slate-950">
                {COMPANY_INFO.email}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-slate-600">
              <Phone className="h-4 w-4 text-[#9e7720] shrink-0" />
              <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-slate-950">
                {COMPANY_INFO.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Regulatory Disclaimer */}
        <div className="mt-12 pt-8 border-t border-slate-200 space-y-4">
          <p className="text-xs text-slate-500 leading-relaxed">
            <strong className="text-slate-700">Disclaimer:</strong> {COMPANY_INFO.disclaimer}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>{COMPANY_INFO.copyright}</p>
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-slate-600">
              <span className="rounded-md bg-slate-100 px-2.5 py-1">
                SEBI: {COMPANY_INFO.sebiRegNo}
              </span>
              <span className="rounded-md bg-slate-100 px-2.5 py-1">
                BSE: {COMPANY_INFO.bseCode}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
