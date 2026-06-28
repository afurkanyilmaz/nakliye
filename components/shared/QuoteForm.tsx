"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { districts } from "@/lib/districts";
import { services } from "@/lib/services";
import { waLink } from "@/lib/constants";

const homeSizes = ["1+0 / Stüdyo", "1+1", "2+1", "3+1", "4+1 ve üzeri", "Ofis / Kurumsal"];

type Status = "idle" | "sent";

function buildMessage(fields: Record<string, string>) {
  const lines = [
    "Merhaba, ücretsiz keşif/teklif almak istiyorum:",
    `Ad Soyad: ${fields.name}`,
    `Telefon: ${fields.phone}`,
    fields.email ? `E-posta: ${fields.email}` : null,
    `Nereden: ${fields.fromDistrict}`,
    `Nereye: ${fields.toDistrict}`,
    `Ev/Ofis Büyüklüğü: ${fields.homeSize}`,
    fields.service ? `Hizmet: ${fields.service}` : null,
    fields.preferredDate ? `Tercih Edilen Tarih: ${fields.preferredDate}` : null,
    fields.note ? `Not: ${fields.note}` : null,
  ].filter(Boolean);

  return lines.join("\n");
}

export default function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = new FormData(e.currentTarget);
    const fields = {
      name: String(form.get("name") || ""),
      phone: String(form.get("phone") || ""),
      email: String(form.get("email") || ""),
      fromDistrict: String(form.get("fromDistrict") || ""),
      toDistrict: String(form.get("toDistrict") || ""),
      homeSize: String(form.get("homeSize") || ""),
      preferredDate: String(form.get("preferredDate") || ""),
      service: String(form.get("service") || ""),
      note: String(form.get("note") || ""),
    };

    const url = waLink(buildMessage(fields));
    window.open(url, "_blank", "noopener,noreferrer");
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-gold-500 bg-gold-50 p-8 text-center">
        <CheckCircle2 className="w-10 h-10 text-gold-600 mx-auto" strokeWidth={2} />
        <h3 className="mt-4 font-display font-semibold text-xl text-navy-900">
          WhatsApp açıldı
        </h3>
        <p className="mt-2 text-navy-700 text-sm">
          Bilgileriniz mesaj olarak hazırlandı — açılan WhatsApp sohbetinde
          göndermeyi unutmayın. Yeni bir talep için formu tekrar
          doldurabilirsiniz.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-4 text-sm font-semibold text-gold-600 hover:text-gold-700"
        >
          ← Formu tekrar doldur
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Ad Soyad" name="name" required placeholder="Adınız Soyadınız" />
        <Field label="Telefon" name="phone" required type="tel" placeholder="05XX XXX XX XX" />
      </div>

      <Field label="E-posta (opsiyonel)" name="email" type="email" placeholder="ornek@eposta.com" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <SelectField label="Nereden" name="fromDistrict" options={districts.map((d) => d.name)} required />
        <SelectField label="Nereye" name="toDistrict" options={[...districts.map((d) => d.name), "Şehirlerarası / Diğer"]} required />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <SelectField label="Ev / Ofis Büyüklüğü" name="homeSize" options={homeSizes} required />
        <SelectField label="Hizmet Türü" name="service" options={services.map((s) => s.title)} />
      </div>

      <Field label="Tercih Edilen Tarih (opsiyonel)" name="preferredDate" type="date" />

      <div>
        <span className="text-sm font-semibold text-navy-900">Not (opsiyonel)</span>
        <textarea
          name="note"
          rows={3}
          placeholder="Eklemek istediğiniz detaylar..."
          className="mt-2 w-full rounded-lg border border-navy-100 bg-white px-3 py-2.5 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
        />
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-xl bg-gold-500 text-navy-900 font-display font-semibold text-base shadow-cta hover:bg-gold-400 active:scale-[0.98] transition-all"
      >
        WhatsApp&apos;tan Gönder
      </button>
      <p className="text-xs text-navy-500 text-center">
        Gönder&apos;e bastığınızda WhatsApp açılır, bilgileriniz hazır mesaj
        olarak doldurulur.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-navy-900">
        {label}
        {required && <span className="text-gold-600"> *</span>}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-2 w-full rounded-lg border border-navy-100 bg-white px-3 py-2.5 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
      />
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
  required = false,
}: {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-navy-900">
        {label}
        {required && <span className="text-gold-600"> *</span>}
      </span>
      <select
        name={name}
        required={required}
        defaultValue=""
        className="mt-2 w-full rounded-lg border border-navy-100 bg-white px-3 py-2.5 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
      >
        <option value="" disabled>
          Seçin
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}
