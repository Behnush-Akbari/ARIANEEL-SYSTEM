"use client";

import React, { useState } from "react";
import {
  Briefcase,
  CheckCircle2,
  Loader2,
  Send,
  Upload,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { TRANSLATIONS } from "@/data/translations";

export default function CareersSection() {
  const { lang } = useApp();
  const t = TRANSLATIONS[lang];

  const [position, setPosition] = useState(t.careers.tracks[0]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const [notes, setNotes] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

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
        `موقعیت شغلی: ${position}${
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
    <section
      id="careers"
      className="py-16 sm:py-24 px-4 sm:px-8 bg-[#0e131f] border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left / Info Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <span className="inline-block px-4 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-medium text-cyan-400">
              {t.careers.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {t.careers.heading}
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              {t.careers.subheading}
            </p>
          </div>

          <div className="space-y-2.5">
            {t.careers.tracks.map((track, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#111827]/75 border border-white/10"
              >
                <div className="w-9 h-9 rounded-xl bg-[#c5a059]/10 border border-[#c5a059]/30 flex items-center justify-center text-[#e2c785] shrink-0">
                  <Briefcase className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-slate-200">
                  {track}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right / Resume Form Column */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl p-6 sm:p-8 bg-[#111827]/80 border border-white/10 shadow-2xl">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-white">
                {t.careers.formTitle}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {t.careers.formSubtitle}
              </p>
            </div>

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
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-300">
                    {t.careers.positionLabel}
                  </label>
                  <select
                    value={position}
                    onChange={(e) => setPosition(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#0e1422] border border-white/10 text-sm text-white focus:outline-none focus:border-[#c5a059]"
                  >
                    {t.careers.tracks.map((track) => (
                      <option
                        key={track}
                        value={track}
                        className="bg-[#0b0f17] text-white"
                      >
                        {track}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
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
                  <div className="space-y-1.5">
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
                  <div className="space-y-1.5">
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
                  <div className="space-y-1.5">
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

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-300">
                    {t.careers.notesLabel}
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder={t.careers.notesPlaceholder}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#c5a059]"
                  />
                </div>

                {/* Resume Upload */}
                <div className="space-y-1.5">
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
                    <label className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/[0.03] border border-dashed border-white/20 hover:border-[#c5a059]/60 text-xs text-slate-400 hover:text-slate-200 transition-colors cursor-pointer">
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
                  className="w-full py-3.5 rounded-full bg-gradient-to-l from-[#e2c785] to-[#c5a059] text-[#0b0f17] text-sm font-bold flex items-center justify-center gap-2 hover:shadow-[0_0_24px_rgba(197,160,89,0.4)] active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60"
                >
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  <span>{loading ? t.form.submitting : t.careers.submit}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
