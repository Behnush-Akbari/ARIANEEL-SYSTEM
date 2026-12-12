"use client";

import React from "react";
import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import RequestForm from "@/components/RequestForm";
import { useApp } from "@/context/AppContext";
import { TRANSLATIONS } from "@/data/translations";

export default function ContactHubSection() {
  const { lang } = useApp();
  const t = TRANSLATIONS[lang];

  return (
    <section
      id="contact"
      className="pt-16 sm:pt-24 pb-8 px-4 sm:px-8 bg-[#0b0f17]"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="inline-block px-4 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-medium text-[#e2c785]">
                {t.contact.badge}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                {t.contact.heading}
              </h2>
              <p className="text-sm text-slate-400">{t.contact.subheading}</p>
            </div>

            <div className="space-y-3.5">
              <a
                href="tel:09363796401"
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#111827]/70 border border-white/10 hover:border-[#c5a059]/50 transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#c5a059]/10 border border-[#c5a059]/30 flex items-center justify-center text-[#e2c785]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs text-slate-400">
                    {t.contact.phoneLabel}
                  </span>
                  <span
                    dir="ltr"
                    className="block text-base font-bold text-white group-hover:text-[#e2c785] transition-colors"
                  >
                    09363796401
                  </span>
                </div>
              </a>

              <a
                href="mailto:arianeel.system@gmail.com"
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#111827]/70 border border-white/10 hover:border-cyan-400/50 transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs text-slate-400">
                    {t.contact.emailLabel}
                  </span>
                  <span
                    dir="ltr"
                    className="block text-sm sm:text-base font-bold text-white group-hover:text-cyan-300 transition-colors"
                  >
                    arianeel.system@gmail.com
                  </span>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/company/arianeel/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#111827]/70 border border-white/10 hover:border-blue-400/50 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                    <svg
                      className="w-5 h-5"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400">
                      {t.team.labels.linkedin}
                    </span>
                    <span
                      dir="ltr"
                      className="block text-sm sm:text-base font-bold text-white group-hover:text-blue-300 transition-colors"
                    >
                      linkedin.com/company/arianeel
                    </span>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-300" />
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#111827]/70 border border-white/10">
                <div className="w-11 h-11 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-slate-300">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs text-slate-400">
                    {t.contact.addressLabel}
                  </span>
                  <span className="block text-base font-bold text-white">
                    {t.contact.addressValue}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Open Request Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl p-6 sm:p-8 bg-[#111827]/80 border border-white/10 shadow-2xl">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white">
                  {t.contact.formTitle}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  {t.contact.formSubtitle}
                </p>
              </div>

              <RequestForm showCategorySelect={true} />
            </div>
          </div>
        </div>

        {/* Minimal Footer */}
        <footer className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 text-center sm:text-start">
          <div className="flex items-center gap-2.5">
            <BrandLogo size="sm" />
            <span>{t.contact.copyright}</span>
          </div>
          <span>{t.contact.locationBadge}</span>
        </footer>
      </div>
    </section>
  );
}
