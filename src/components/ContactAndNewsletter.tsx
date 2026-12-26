"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MapPin, PhoneCall, Send } from "lucide-react";
import { COMPANY_INFO } from "@/data/galactico";

export function ContactAndNewsletter() {
  const [callbackSubmitted, setCallbackSubmitted] = useState(false);
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const handleCallbackSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCallbackSubmitted(true);
    e.currentTarget.reset();
  };

  const handleNewsletterSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNewsletterSubmitted(true);
    e.currentTarget.reset();
  };

  return (
    <section id="contact" className="py-12 sm:py-14 bg-[#060d1a] text-white relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-15"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
      />
      <div className="absolute inset-0 bg-grid-navy opacity-60" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Advisory Guidance & Newsletter */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="h-1 w-8 rounded-full bg-[#d9b55b]" />
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#d9b55b] font-semibold">
                  Advisory &amp; Updates
                </p>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight">
                {COMPANY_INFO.guidanceHeadline}
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                {COMPANY_INFO.guidanceSubtext}
              </p>
            </div>

            {/* Direct Contact Quick Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4 flex items-start gap-3">
                <PhoneCall className="h-5 w-5 text-[#d9b55b] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-400">Direct Desk</p>
                  <a
                    href={`tel:${COMPANY_INFO.phone}`}
                    className="text-sm font-semibold text-white hover:text-[#d9b55b]"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4 flex items-start gap-3">
                <Mail className="h-5 w-5 text-[#d9b55b] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-400">Corporate Email</p>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-sm font-semibold text-white hover:text-[#d9b55b] break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4 flex items-start gap-3">
              <MapPin className="h-5 w-5 text-[#d9b55b] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-slate-400">Registered Office</p>
                <p className="text-sm text-slate-200 leading-relaxed">{COMPANY_INFO.address}</p>
              </div>
            </div>

            {/* Newsletter Subscription */}
            <div className="rounded-2xl border border-white/12 bg-[#0b162c] p-6 sm:p-7">
              <h3 className="text-lg font-semibold text-white">
                Subscribe to our newsletter for latest updates
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Receive regulatory updates, capital market insights, and Galactico publications.
              </p>

              {newsletterSubmitted ? (
                <div className="mt-4 flex items-center gap-2.5 rounded-lg bg-emerald-500/15 border border-emerald-400/30 p-3.5 text-sm text-emerald-200">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Thank you for subscribing to Galactico updates.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="mt-4 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Name"
                      className="rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-[#d9b55b] focus:outline-none"
                    />
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="Email"
                      className="rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-[#d9b55b] focus:outline-none"
                    />
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="Phone"
                      className="rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-[#d9b55b] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#d9b55b] px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-[#e4c472] transition-colors cursor-pointer"
                  >
                    <span>Subscribe</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Request a Call Back Form */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl bg-white text-slate-900 p-7 sm:p-10 shadow-2xl">
              <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#0b162c] via-[#d9b55b] to-[#0b162c]" />
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#9e7720] font-semibold">
                Speak With Our Advisors
              </p>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-slate-950">
                Request a Call Back
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Share your details below and our merchant banking team will connect with you
                promptly.
              </p>

              {callbackSubmitted ? (
                <div className="mt-6 rounded-xl bg-emerald-50 border border-emerald-200 p-5 text-emerald-900 flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">Request Received</p>
                    <p className="text-xs text-emerald-700 mt-1">
                      Thank you for reaching out to Galactico Corporate Services Ltd. Our
                      advisory desk will contact you shortly.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleCallbackSubmit} className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="cb-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="cb-name"
                      type="text"
                      required
                      placeholder="Enter your full name"
                      className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#c59b38] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="cb-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Phone
                      </label>
                      <input
                        id="cb-phone"
                        type="tel"
                        required
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#c59b38] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="cb-city"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        City
                      </label>
                      <input
                        id="cb-city"
                        type="text"
                        required
                        placeholder="e.g. Mumbai, Nashik"
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#c59b38] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cb-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="cb-email"
                      type="email"
                      required
                      placeholder="name@company.com"
                      className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#c59b38] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0b162c] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#132344] transition-colors cursor-pointer"
                  >
                    <span>Send Request</span>
                    <Send className="h-4 w-4 text-[#d9b55b]" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
