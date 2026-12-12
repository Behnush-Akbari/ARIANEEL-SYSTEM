"use client";

import React, { useState } from "react";
import {
  Send,
  CheckCircle2,
  Upload,
  X,
  User,
  Building2,
  Loader2,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { TRANSLATIONS } from "@/data/translations";

export const REQUEST_CATEGORIES = [
  "معماری ساختمان",
  "مکانیک ساختمان",
  "طراحی و توسعه وب‌سایت",
  "توسعه کسب‌وکار",
  "انتقادات و پیشنهادات",
  "استخدام و ارسال رزومه",
] as const;

interface RequestFormProps {
  defaultCategory?: string;
  showCategorySelect?: boolean;
  compact?: boolean;
}

export default function RequestForm({
  defaultCategory = "معماری ساختمان",
  showCategorySelect = true,
  compact = false,
}: RequestFormProps) {
  const { lang } = useApp();
  const t = TRANSLATIONS[lang];

  const [clientType, setClientType] = useState<"personal" | "company">(
    "personal"
  );
  const [category, setCategory] = useState(defaultCategory);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    staffName: string;
    staffEmail: string;
    category: string;
    emailSent: boolean;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const fd = new FormData();
      fd.append("name", name);
      fd.append("phone", phone);
      fd.append("email", email);
      fd.append("category", category);
      fd.append("clientType", clientType);
      fd.append("companyName", companyName);
      fd.append("registrationNumber", registrationNumber);
      fd.append("description", description);
      if (file) {
        fd.append("file", file);
      }

      const res = await fetch("/api/request", {
        method: "POST",
        body: fd,
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Error");
      } else {
        setResult({
          staffName: data.routedTo.staffName,
          staffEmail: data.routedTo.staffEmail,
          category: data.category,
          emailSent: Boolean(data.emailSent),
        });
        setName("");
        setPhone("");
        setEmail("");
        setCompanyName("");
        setRegistrationNumber("");
        setDescription("");
        setFile(null);
      }
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  if (result) {
    return (
      <div className="py-8 text-center space-y-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-6">
        <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
        <h4 className="text-base font-bold text-emerald-400">
          {t.form.successTitle}
        </h4>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md mx-auto">
          {t.form.routedPrefix}{" "}
          <span className="text-white font-semibold">«{result.category}»</span>{" "}
          {t.form.routedMid}{" "}
          <span className="text-[#e2c785] font-semibold">
            {result.staffName}
          </span>
          {result.emailSent ? (
            <>
              {" "}
              {t.form.routedEmailSent}{" "}
              <span dir="ltr" className="text-cyan-300">
                {result.staffEmail}
              </span>
            </>
          ) : (
            "."
          )}
        </p>
        <button
          type="button"
          onClick={() => setResult(null)}
          className="mt-2 px-5 py-2 rounded-full bg-white/10 text-xs text-white hover:bg-white/20 transition-colors cursor-pointer"
        >
          {t.form.newRequest}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Client Type Toggle */}
      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-slate-300">
          {t.form.clientTypeLabel}
        </label>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setClientType("personal")}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              clientType === "personal"
                ? "bg-[#c5a059]/15 border-[#c5a059] text-[#e2c785]"
                : "bg-white/[0.03] border-white/10 text-slate-400 hover:text-white"
            }`}
          >
            <User className="w-4 h-4" />
            <span>{t.form.personal}</span>
          </button>
          <button
            type="button"
            onClick={() => setClientType("company")}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              clientType === "company"
                ? "bg-cyan-500/15 border-cyan-400 text-cyan-300"
                : "bg-white/[0.03] border-white/10 text-slate-400 hover:text-white"
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>{t.form.company}</span>
          </button>
        </div>
      </div>

      {/* Category Selector */}
      {showCategorySelect && (
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-slate-300">
            {t.form.categoryLabel}
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-[#0e1422] border border-white/10 text-sm text-white focus:outline-none focus:border-[#c5a059]"
          >
            {t.form.categories.map((cat) => (
              <option key={cat} value={cat} className="bg-[#0b0f17] text-white">
                {cat}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Company Fields */}
      {clientType === "company" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 p-3.5 rounded-2xl bg-cyan-500/[0.05] border border-cyan-500/20">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-cyan-300">
              {t.form.companyNameLabel}
            </label>
            <input
              type="text"
              required
              placeholder={t.form.companyNamePlaceholder}
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-cyan-300">
              {t.form.regNumberLabel}
            </label>
            <input
              type="text"
              required
              dir="ltr"
              placeholder={t.form.regNumberPlaceholder}
              value={registrationNumber}
              onChange={(e) => setRegistrationNumber(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>
      )}

      {/* Name & Phone */}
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
            placeholder="09363796401"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#c5a059]"
          />
        </div>
      </div>

      {/* Email (Optional) */}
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

      {/* Description */}
      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-slate-300">
          {t.form.descLabel}
        </label>
        <textarea
          rows={compact ? 2 : 3}
          required
          placeholder={t.form.descPlaceholder}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#c5a059]"
        />
      </div>

      {/* Optional File Upload */}
      <div className="space-y-1.5">
        <label className="block text-xs font-medium text-slate-300">
          {t.form.fileLabel}{" "}
          <span className="text-slate-500">{t.form.optional}</span>
        </label>
        {file ? (
          <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/[0.05] border border-[#c5a059]/40 text-xs text-slate-200">
            <span className="truncate max-w-[80%]">{file.name}</span>
            <button
              type="button"
              onClick={() => setFile(null)}
              className="p-1 rounded-full hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
              aria-label="Remove file"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <label className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/[0.03] border border-dashed border-white/20 hover:border-[#c5a059]/60 text-xs text-slate-400 hover:text-slate-200 transition-colors cursor-pointer">
            <Upload className="w-4 h-4 text-[#c5a059]" />
            <span>{t.form.fileHint}</span>
            <input
              type="file"
              className="hidden"
              onChange={(e) => {
                const selected = e.target.files?.[0] || null;
                setFile(selected);
              }}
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
        <span>{loading ? t.form.submitting : t.form.submit}</span>
      </button>
    </form>
  );
}
