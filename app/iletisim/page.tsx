import type { Metadata } from "next";
import { Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_DISPLAY, WA_DEFAULT_LINK, EMAIL, WORKING_HOURS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "İletişim | Örnek Nakliyat",
  description: "Telefon, WhatsApp ve e-posta ile bize ulaşın.",
};

export default function ContactPage() {
  return (
    <main className="bg-white">
      <section className="bg-mist py-14 px-5 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold-600">
          İletişim
        </span>
        <h1 className="mt-3 font-display font-semibold text-3xl sm:text-4xl text-navy-900">
          Bize Ulaşın
        </h1>
      </section>

      <section className="py-14 px-5">
        <div className="max-w-md mx-auto space-y-4">
          <a
            href={PHONE_TEL}
            className="flex items-center gap-3.5 rounded-xl border border-navy-100 px-5 py-4 hover:border-gold-500 transition-colors"
          >
            <Phone className="w-5 h-5 text-gold-600 shrink-0" strokeWidth={2.2} />
            <div>
              <p className="text-xs text-navy-500">Telefon</p>
              <p className="font-mono font-semibold text-navy-900">{PHONE_DISPLAY}</p>
            </div>
          </a>

          <a
            href={WA_DEFAULT_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3.5 rounded-xl border border-navy-100 px-5 py-4 hover:border-gold-500 transition-colors"
          >
            <MessageCircle className="w-5 h-5 text-gold-600 shrink-0" strokeWidth={2.2} />
            <div>
              <p className="text-xs text-navy-500">WhatsApp</p>
              <p className="font-mono font-semibold text-navy-900">{WHATSAPP_DISPLAY}</p>
            </div>
          </a>

          <a
            href={`mailto:${EMAIL}`}
            className="flex items-center gap-3.5 rounded-xl border border-navy-100 px-5 py-4 hover:border-gold-500 transition-colors"
          >
            <Mail className="w-5 h-5 text-gold-600 shrink-0" strokeWidth={2.2} />
            <div>
              <p className="text-xs text-navy-500">E-posta</p>
              <p className="font-semibold text-navy-900 break-all">{EMAIL}</p>
            </div>
          </a>

          <div className="flex items-center gap-3.5 rounded-xl border border-navy-100 px-5 py-4">
            <Clock className="w-5 h-5 text-gold-600 shrink-0" strokeWidth={2.2} />
            <div>
              <p className="text-xs text-navy-500">Çalışma Saatleri</p>
              <p className="font-semibold text-navy-900">{WORKING_HOURS}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
