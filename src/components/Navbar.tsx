"use client";

import React, { useState } from "react";
import { Phone, Menu, X, Lock, Sun, Moon, Briefcase } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import StaffPortalModal from "@/components/StaffPortalModal";
import CareersModal from "@/components/CareersModal";
import { Lang, useApp } from "@/context/AppContext";
import { TRANSLATIONS } from "@/data/translations";

interface NavbarProps {
  onNavigate: (id: string) => void;
}

const LANGS: { code: Lang; label: string }[] = [
  { code: "fa", label: "فا" },
  { code: "en", label: "EN" },
  { code: "de", label: "DE" },
];

export default function Navbar({ onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [staffOpen, setStaffOpen] = useState(false);
  const [careersOpen, setCareersOpen] = useState(false);
  const { lang, setLang, theme, toggleTheme } = useApp();
  const t = TRANSLATIONS[lang];

  const navLinks = [
    { id: "hero", label: t.nav.home },
    { id: "blog", label: t.nav.blog },
    { id: "services", label: t.nav.services },
    { id: "team", label: t.nav.team },
    { id: "contact", label: t.nav.contact },
  ];

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 w-full bg-[#0b0f17]/85 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
          {/* Brand Logo & Name */}
          <button
            type="button"
            onClick={() => handleNavClick("hero")}
            className="flex items-center gap-3 group cursor-pointer"
          >
            <BrandLogo />
            <div className={lang === "fa" ? "text-right" : "text-left"}>
              <span className="block text-sm sm:text-base font-extrabold text-white tracking-tight">
                {t.brandName}
              </span>
              <span className="block text-[10px] text-[#e2c785]/80 tracking-wider">
                {t.brandSub}
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-5 text-sm font-medium text-slate-300">
            {navLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="hover:text-[#e2c785] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Actions: Lang Switcher + Theme Toggle + Staff Login + Contact CTA + Mobile Hamburger */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Language Switcher */}
            <div className="hidden sm:flex items-center bg-white/[0.05] border border-white/10 rounded-full p-0.5">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLang(l.code)}
                  className={`px-2 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                    lang === l.code
                      ? "bg-[#c5a059] text-[#0b0f17]"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            {/* Light / Dark Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-full bg-white/[0.05] border border-white/15 text-slate-200 hover:border-[#c5a059]/60 hover:text-[#e2c785] transition-all cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setCareersOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.05] border border-white/15 text-slate-200 text-xs font-medium hover:border-cyan-400/60 hover:text-cyan-300 transition-all cursor-pointer"
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>{t.nav.careers}</span>
            </button>

            <button
              type="button"
              onClick={() => setStaffOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.05] border border-white/15 text-slate-200 text-xs font-medium hover:border-[#c5a059]/60 hover:text-[#e2c785] transition-all cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{t.nav.staffLogin}</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavClick("contact")}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-2 rounded-full bg-gradient-to-l from-[#e2c785] to-[#c5a059] text-[#0b0f17] text-xs sm:text-sm font-bold hover:shadow-[0_0_20px_rgba(197,160,89,0.4)] active:scale-95 transition-all cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{t.nav.contact}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
              className="lg:hidden p-2 rounded-xl bg-white/[0.06] border border-white/10 text-slate-200 hover:text-[#e2c785] transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#0e131f]/95 backdrop-blur-xl border-t border-white/10 px-4 py-4 space-y-2">
            <div className="flex items-center justify-between px-2 pb-2 border-b border-white/10">
              <div className="flex items-center gap-1 bg-white/[0.05] border border-white/10 rounded-full p-0.5">
                {LANGS.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => setLang(l.code)}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      lang === l.code
                        ? "bg-[#c5a059] text-[#0b0f17]"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs text-slate-200 cursor-pointer"
              >
                {theme === "dark" ? (
                  <Sun className="w-3.5 h-3.5" />
                ) : (
                  <Moon className="w-3.5 h-3.5" />
                )}
                <span>{theme === "dark" ? "Light" : "Dark"}</span>
              </button>
            </div>

            {navLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full ${
                  lang === "fa" ? "text-right" : "text-left"
                } px-4 py-3 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/[0.06] hover:text-[#e2c785] transition-colors cursor-pointer block`}
              >
                {item.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setCareersOpen(true);
              }}
              className="w-full px-4 py-3 rounded-xl text-sm font-medium text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 transition-colors cursor-pointer flex items-center gap-2"
            >
              <Briefcase className="w-4 h-4" />
              <span>{t.nav.careers}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setStaffOpen(true);
              }}
              className="w-full px-4 py-3 rounded-xl text-sm font-medium text-[#e2c785] bg-[#c5a059]/10 border border-[#c5a059]/30 transition-colors cursor-pointer flex items-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>{t.nav.staffLogin}</span>
            </button>
          </div>
        )}
      </header>

      <CareersModal open={careersOpen} onClose={() => setCareersOpen(false)} />
      <StaffPortalModal open={staffOpen} onClose={() => setStaffOpen(false)} />
    </>
  );
}
