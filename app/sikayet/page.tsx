import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Şikayet ve Geri Bildirim | Örnek Nakliyat",
  description: "Bir taşıma sürecinde yaşadığınız sorunu doğrudan bize bildirin.",
};

export default function ComplaintsPage() {
  return (
    <main className="bg-white">
      <section className="bg-mist py-14 px-5 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold-600">
          Şeffaflık
        </span>
        <h1 className="mt-3 font-display font-semibold text-3xl sm:text-4xl text-navy-900">
          Şikayet ve Geri Bildirim
        </h1>
      </section>

      <section className="py-14 px-5">
        <div className="max-w-xl mx-auto text-navy-700 leading-relaxed space-y-4">
          <p>
            Bir taşıma sürecinde beklediğiniz hizmeti alamadıysanız, bunu
            üçüncü bir platform üzerinden değil doğrudan bize bildirmenizi
            tercih ederiz — çünkü çözüm önerebilmemiz için süreci bilmemiz
            gerekir.
          </p>
          <p>
            Bildiriminizi aldıktan sonra ilgili ekiple görüşüp size geri
            dönüş yaparız. Haklı bulunan her geri bildirim, ileride aynı
            durumun tekrarlanmaması için sürecimize dahil edilir.
          </p>
        </div>

        <div className="max-w-xl mx-auto mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a
            href={`mailto:${EMAIL}`}
            className="flex items-center gap-3 rounded-xl border border-navy-100 px-5 py-4 hover:border-gold-500 transition-colors"
          >
            <Mail className="w-5 h-5 text-gold-600" strokeWidth={2.2} />
            <span className="text-sm font-medium text-navy-900 break-all">{EMAIL}</span>
          </a>
          <a
            href={PHONE_TEL}
            className="flex items-center gap-3 rounded-xl border border-navy-100 px-5 py-4 hover:border-gold-500 transition-colors"
          >
            <Phone className="w-5 h-5 text-gold-600" strokeWidth={2.2} />
            <span className="text-sm font-medium text-navy-900 font-mono">{PHONE_DISPLAY}</span>
          </a>
        </div>
      </section>
    </main>
  );
}
