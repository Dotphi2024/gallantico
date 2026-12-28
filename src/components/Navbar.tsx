"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, ShieldCheck, X } from "lucide-react";
import { COMPANY_INFO, NAV_ITEMS } from "@/data/galactico";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header id="top" className="sticky top-0 z-50 w-full">
      <nav className="bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="relative h-11 w-11 rounded-lg bg-[#060d1a] p-1.5 flex items-center justify-center shadow-sm">
              <Image
                src="/images/galactico-logo.png"
                alt="Galactico Corporate Services Limited Logo"
                width={40}
                height={40}
                className="object-contain"
                priority
              />
            </div>
            <div className="leading-tight">
              <span className="block text-base sm:text-lg font-bold tracking-tight text-slate-950 group-hover:text-[#0b162c]">
                GALACTICO
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                Corporate Services Ltd.
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const hasChildren = item.children && item.children.length > 0;

              return (
                <div
                  key={item.label}
                  className="relative group"
                  onMouseEnter={() => hasChildren && setOpenDropdown(item.label)}
                  onMouseLeave={() => hasChildren && setOpenDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-slate-700 hover:text-[#0b162c] rounded-md hover:bg-slate-100/70 transition-colors"
                  >
                    <span>{item.label}</span>
                    {hasChildren && (
                      <ChevronDown className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#9e7720] transition-transform group-hover:rotate-180" />
                    )}
                  </Link>

                  {hasChildren && openDropdown === item.label && (
                    <div className="absolute left-0 top-full pt-1.5 w-64 z-50">
                      <div className="rounded-xl bg-white border border-slate-200 shadow-xl py-2 max-h-96 overflow-y-auto">
                        {item.children!.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={() => setOpenDropdown(null)}
                            className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#0b162c] font-medium transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Institutional Pill + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <span className="hidden xl:inline-flex items-center gap-2 rounded-full border border-amber-200/80 bg-amber-50/80 px-3.5 py-1.5 text-[11px] font-mono font-semibold text-[#8c6816] select-none">
              <ShieldCheck className="h-3.5 w-3.5 text-[#9e7720]" />
              <span>SEBI: {COMPANY_INFO.sebiRegNo}</span>
            </span>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 max-h-[75vh] overflow-y-auto">
            <div className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const hasChildren = item.children && item.children.length > 0;

                return (
                  <div key={item.label} className="border-b border-slate-100 pb-2">
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 text-sm font-semibold text-slate-900"
                    >
                      {item.label}
                    </Link>
                    {hasChildren && (
                      <div className="pl-3 space-y-1">
                        {item.children!.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-1 text-xs text-slate-600 hover:text-slate-950"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
