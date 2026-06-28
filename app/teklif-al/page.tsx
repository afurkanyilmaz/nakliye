import type { Metadata } from "next";
import { Phone, MessageCircle, Clock } from "lucide-react";
import QuoteForm from "@/components/shared/QuoteForm";
import { PHONE_DISPLAY, PHONE_TEL, WA_DEFAULT_LINK, WORKING_HOURS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Ücretsiz Teklif Al | Örnek Nakliyat",
  description: "Taşınma ihtiyacınızı bildirin, ücretsiz keşif sonrası yazılı teklif alın.",
};

const nextSteps = [
  "Formu doldurun",
  "Gönder'e bastığınızda WhatsApp açılır, bilgileriniz hazır mesaj olarak gelir",
  "Mesajı gönderin — ekibimiz size dönüş yapar",
];

export default function QuotePage() {
  return (
    <main className="bg-mist">
      <section className="py-14 px-5">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-10">
          <div className="bg-white rounded-2xl border border-navy-100 p-6 sm:p-8">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold-600">
              Ücretsiz Teklif
            </span>
            <h1 className="mt-3 font-display font-semibold text-2xl sm:text-3xl text-navy-900">
              Taşınma planınızı bize anlatın
            </h1>
            <p className="mt-2 text-navy-500 text-sm">
              Aşağıdaki bilgileri doldurun — gönderdiğinizde WhatsApp
              açılacak ve bilgileriniz hazır bir mesaj olarak gelecek.
            </p>

            <div className="mt-7">
              <QuoteForm />
            </div>
          </div>

          <aside className="space-y-6">
            <div className="bg-navy-900 rounded-2xl p-6 text-white">
              <h2 className="font-display font-semibold text-lg">Sonraki adımlar</h2>
              <ol className="mt-4 space-y-3">
                {nextSteps.map((step, i) => (
                  <li key={step} className="flex items-start gap-3 text-sm text-navy-100">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-gold-500 text-navy-900 font-mono text-xs font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-white rounded-2xl border border-navy-100 p-6">
              <h2 className="font-display font-semibold text-lg text-navy-900">
                Acil mi? Hemen ulaşın
              </h2>
              <div className="mt-4 space-y-3">
                <a
                  href={PHONE_TEL}
                  className="flex items-center gap-2.5 text-sm font-semibold text-navy-900 hover:text-gold-600 transition-colors"
                >
                  <Phone className="w-4 h-4" strokeWidth={2.2} />
                  {PHONE_DISPLAY}
                </a>
                <a
                  href={WA_DEFAULT_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm font-semibold text-navy-900 hover:text-gold-600 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={2.2} />
                  WhatsApp&apos;tan yazın
                </a>
                <div className="flex items-center gap-2.5 text-sm text-navy-500">
                  <Clock className="w-4 h-4" strokeWidth={2.2} />
                  {WORKING_HOURS}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
