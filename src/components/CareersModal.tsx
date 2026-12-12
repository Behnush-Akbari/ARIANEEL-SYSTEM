"use client";

import React, { useState } from "react";
import {
  Briefcase,
  CheckCircle2,
  Code2,
  Compass,
  Loader2,
  Send,
  Upload,
  X,
} from "lucide-react";
import { useApp, Lang } from "@/context/AppContext";
import { TRANSLATIONS } from "@/data/translations";

interface CareersModalProps {
  open: boolean;
  onClose: () => void;
}

type Department = "tech" | "building";

interface JobOpening {
  id: string;
  dept: Department;
  title: Record<Lang, string>;
  type: Record<Lang, string>;
  stack: Record<Lang, string>;
}

const JOB_OPENINGS: JobOpening[] = [
  {
    id: "jr-backend",
    dept: "tech",
    title: {
      fa: "جونیور بک‌اند (Junior Backend)",
      en: "Junior Backend Developer",
      de: "Junior Backend-Entwickler",
    },
    type: {
      fa: "فریلنسری",
      en: "Freelance",
      de: "Freelance",
    },
    stack: {
      fa: "Node.js / NestJS یا Python / FastAPI • REST API و دیتابیس SQL",
      en: "Node.js / NestJS or Python / FastAPI • REST API & SQL",
      de: "Node.js / NestJS oder Python / FastAPI • REST API & SQL",
    },
  },
  {
    id: "jr-frontend",
    dept: "tech",
    title: {
      fa: "جونیور فرانت‌اند (Junior Frontend)",
      en: "Junior Frontend Developer",
      de: "Junior Frontend-Entwickler",
    },
    type: {
      fa: "فریلنسری",
      en: "Freelance",
      de: "Freelance",
    },
    stack: {
      fa: "React / Next.js • TypeScript • Tailwind CSS",
      en: "React / Next.js • TypeScript • Tailwind CSS",
      de: "React / Next.js • TypeScript • Tailwind CSS",
    },
  },
  {
    id: "sr-fullstack",
    dept: "tech",
    title: {
      fa: "سنیور فول‌استک (Senior Full-Stack)",
      en: "Senior Full-Stack Developer",
      de: "Senior Full-Stack-Entwickler",
    },
    type: {
      fa: "فریلنسری",
      en: "Freelance",
      de: "Freelance",
    },
    stack: {
      fa: "Next.js • Node.js / PostgreSQL • معماری سیستم و Docker",
      en: "Next.js • Node.js / PostgreSQL • System Architecture & Docker",
      de: "Next.js • Node.js / PostgreSQL • Systemarchitektur & Docker",
    },
  },
  {
    id: "building-pm",
    dept: "building",
    title: {
      fa: "مدیر پروژه ساختمانی",
      en: "Construction Project Manager",
      de: "Bauprojektleiter (PM)",
    },
    type: {
      fa: "پروژه‌ای / فریلنسری",
      en: "Project-based / Freelance",
      de: "Projektbasiert / Freelance",
    },
    stack: {
      fa: "برنامه‌ریزی و کنترل پروژه (MSP / Primavera) • مدیریت اجرا و پیمانکاران",
      en: "Project Planning (MSP / Primavera) • Site & Contractor Management",
      de: "Projektplanung (MSP / Primavera) • Bau- & Subunternehmerleitung",
    },
  },
];

const DEPT_LABELS: Record<Lang, { tech: string; building: string }> = {
  fa: { tech: "دپارتمان تکنولوژی", building: "دپارتمان گروه ساختمانی" },
  en: { tech: "Technology Dept", building: "Construction Dept" },
  de: { tech: "Technologie-Abt.", building: "Bau-Abteilung" },
};

export default function CareersModal({ open, onClose }: CareersModalProps) {
  const { lang } = useApp();
  const t = TRANSLATIONS[lang];

  const [dept, setDept] = useState<Department>("tech");
  const [selectedJobId, setSelectedJobId] = useState<string>("jr-backend");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const [notes, setNotes] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const visibleJobs = JOB_OPENINGS.filter((j) => j.dept === dept);
  const activeJob =
    visibleJobs.find((j) => j.id === selectedJobId) || visibleJobs[0];

  const handleDeptChange = (nextDept: Department) => {
    setDept(nextDept);
    const first = JOB_OPENINGS.find((j) => j.dept === nextDept);
    if (first) setSelectedJobId(first.id);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const fd = new FormData();
      fd.append("name", name);
      fd.append("phone", phone);
      fd.append("email", email);
      fd.append("category", "استخدام و ارسال رزومه");
      fd.append("clientType", "personal");
      fd.append(
        "description",
        `دپارتمان: ${DEPT_LABELS.fa[dept]} | موقعیت: ${activeJob.title.fa} (${activeJob.type.fa})${
          portfolio ? ` | پورتفولیو: ${portfolio}` : ""
        }\n${notes}`
      );
      if (resumeFile) {
        fd.append("file", resumeFile);
      }

      const res = await fetch("/api/request", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Error");
      } else {
        setSubmitted(true);
        setName("");
        setPhone("");
        setEmail("");
        setPortfolio("");
        setNotes("");
        setResumeFile(null);
      }
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-3xl bg-[#0b0f17] border border-white/15 shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/[0.03]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#c5a059]/15 border border-[#c5a059]/40 flex items-center justify-center text-[#e2c785]">
              <Briefcase className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                {t.careers.formTitle}
              </h3>
              <p className="text-[11px] text-slate-400">{t.brandName}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 max-h-[82vh] overflow-y-auto">
          {submitted ? (
            <div className="py-10 text-center space-y-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-6">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
              <h4 className="text-base font-bold text-emerald-400">
                {t.careers.successTitle}
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                {t.careers.successDesc}
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-2 px-5 py-2 rounded-full bg-white/10 text-xs text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                {t.careers.newResume}
              </button>
            </div>
          ) : (
            <>
              {/* Department Filter */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleDeptChange("tech")}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    dept === "tech"
                      ? "bg-cyan-500/15 border-cyan-400 text-cyan-300"
                      : "bg-white/[0.03] border-white/10 text-slate-400 hover:text-white"
                  }`}
                >
                  <Code2 className="w-4 h-4" />
                  <span>{DEPT_LABELS[lang].tech}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDeptChange("building")}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    dept === "building"
                      ? "bg-[#c5a059]/15 border-[#c5a059] text-[#e2c785]"
                      : "bg-white/[0.03] border-white/10 text-slate-400 hover:text-white"
                  }`}
                >
                  <Compass className="w-4 h-4" />
                  <span>{DEPT_LABELS[lang].building}</span>
                </button>
              </div>

              {/* Open Positions Selector */}
              <div className="space-y-2">
                {visibleJobs.map((job) => {
                  const isSelected = activeJob.id === job.id;
                  return (
                    <button
                      key={job.id}
                      type="button"
                      onClick={() => setSelectedJobId(job.id)}
                      className={`w-full text-start p-3.5 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? dept === "tech"
                            ? "bg-cyan-500/10 border-cyan-400/60"
                            : "bg-[#c5a059]/10 border-[#c5a059]/60"
                          : "bg-white/[0.03] border-white/10 hover:border-white/25"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-bold text-white">
                          {job.title[lang]}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/[0.07] text-[#e2c785] shrink-0">
                          {job.type[lang]}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1">
                        {job.stack[lang]}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Application Form */}
              <form
                onSubmit={handleSubmit}
                className="space-y-3.5 pt-3 border-t border-white/10"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-slate-300">
                      {t.form.nameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={t.form.namePlaceholder}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-slate-300">
                      {t.form.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      required
                      dir="ltr"
                      placeholder="09123456789"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-slate-300">
                      {t.form.emailLabel}{" "}
                      <span className="text-slate-500">{t.form.optional}</span>
                    </label>
                    <input
                      type="email"
                      dir="ltr"
                      placeholder="example@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-slate-300">
                      {t.careers.portfolioLabel}{" "}
                      <span className="text-slate-500">{t.form.optional}</span>
                    </label>
                    <input
                      type="url"
                      dir="ltr"
                      placeholder={t.careers.portfolioPlaceholder}
                      value={portfolio}
                      onChange={(e) => setPortfolio(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#c5a059]"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-medium text-slate-300">
                    {t.careers.notesLabel}
                  </label>
                  <textarea
                    rows={2}
                    required
                    placeholder={t.careers.notesPlaceholder}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#c5a059]"
                  />
                </div>

                {/* Resume Upload */}
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-slate-300">
                    {t.careers.resumeLabel}
                  </label>
                  {resumeFile ? (
                    <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/[0.05] border border-[#c5a059]/40 text-xs text-slate-200">
                      <span className="truncate max-w-[80%]">
                        {resumeFile.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => setResumeFile(null)}
                        className="p-1 rounded-full hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
                        aria-label="Remove file"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-dashed border-white/20 hover:border-[#c5a059]/60 text-xs text-slate-400 hover:text-slate-200 transition-colors cursor-pointer">
                      <Upload className="w-4 h-4 text-[#c5a059]" />
                      <span>{t.careers.resumeHint}</span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="hidden"
                        onChange={(e) =>
                          setResumeFile(e.target.files?.[0] || null)
                        }
                      />
                    </label>
                  )}
                </div>

                {error && (
                  <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-xl px-3.5 py-2">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-full bg-gradient-to-l from-[#e2c785] to-[#c5a059] text-[#0b0f17] text-sm font-bold flex items-center justify-center gap-2 hover:shadow-[0_0_24px_rgba(197,160,89,0.4)] active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60"
                >
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  <span>{loading ? t.form.submitting : t.careers.submit}</span>
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
