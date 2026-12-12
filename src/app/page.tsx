"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import HeroBlogSection from "@/components/HeroBlogSection";
import BlogSection from "@/components/BlogSection";
import ServicesSection from "@/components/ServicesSection";
import TeamSection from "@/components/TeamSection";
import CareersSection from "@/components/CareersSection";
import ContactHubSection from "@/components/ContactHubSection";
import { useApp } from "@/context/AppContext";
import { TRANSLATIONS } from "@/data/translations";

function SectionReveal({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
}

export default function HomePage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const { lang } = useApp();
  const t = TRANSLATIONS[lang];

  const sectionIds = [
    { id: "hero", label: t.nav.home },
    { id: "blog", label: t.nav.blog },
    { id: "services", label: t.nav.services },
    { id: "team", label: t.nav.team },
    { id: "careers", label: t.nav.careers },
    { id: "contact", label: t.nav.contact },
  ];

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const sections = ["hero", "blog", "services", "team", "careers", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = sections.indexOf(entry.target as HTMLElement);
            if (idx !== -1) {
              setActiveIndex(idx);
            }
          }
        });
      },
      {
        root: container,
        threshold: 0.35,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b0f17] text-slate-100">
      <Navbar onNavigate={scrollToSection} />

      {/* Side Section Indicator Dots (Desktop) */}
      <div
        className={`hidden lg:flex fixed ${
          lang === "fa" ? "left-5" : "right-5"
        } top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3.5`}
      >
        {sectionIds.map((sec, idx) => {
          const isActive = activeIndex === idx;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              aria-label={sec.label}
              className="group relative flex items-center justify-center p-1 cursor-pointer"
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-2 h-7 bg-gradient-to-b from-[#e2c785] to-cyan-400 shadow-[0_0_12px_rgba(197,160,89,0.6)]"
                    : "w-2 h-2 bg-white/25 group-hover:bg-white/60"
                }`}
              />
              <span
                className={`absolute ${
                  lang === "fa"
                    ? "left-7 -translate-x-2 group-hover:translate-x-0"
                    : "right-7 translate-x-2 group-hover:translate-x-0"
                } px-2.5 py-1 rounded-full bg-[#0b0f17]/90 border border-white/10 text-[11px] text-slate-200 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all pointer-events-none`}
              >
                {sec.label}
              </span>
            </button>
          );
        })}
      </div>

      <main ref={containerRef} className="snap-container pt-16">
        <div className="snap-section">
          <SectionReveal>
            <HeroBlogSection onNavigate={scrollToSection} />
          </SectionReveal>
        </div>
        <div className="snap-section">
          <SectionReveal>
            <BlogSection />
          </SectionReveal>
        </div>
        <div className="snap-section">
          <SectionReveal>
            <ServicesSection />
          </SectionReveal>
        </div>
        <div className="snap-section">
          <SectionReveal>
            <TeamSection />
          </SectionReveal>
        </div>
        <div className="snap-section">
          <SectionReveal>
            <CareersSection />
          </SectionReveal>
        </div>
        <div className="snap-section">
          <SectionReveal>
            <ContactHubSection />
          </SectionReveal>
        </div>
      </main>
    </div>
  );
}
