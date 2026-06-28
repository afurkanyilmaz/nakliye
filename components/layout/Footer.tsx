import Link from "next/link";
import { Phone, Mail, Clock } from "lucide-react";
import { services } from "@/lib/services";
import { districts } from "@/lib/districts";
import { PHONE_DISPLAY, PHONE_TEL, EMAIL, WORKING_HOURS } from "@/lib/constants";

const featuredDistricts = districts.slice(0, 8);

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-navy-100">
      <div className="max-w-6xl mx-auto px-5 py-14 grid grid-cols-2 sm:grid-cols-4 gap-10">
        <div>
          <h3 className="font-display text-white text-sm font-semibold mb-4">Hizmetler</h3>
          <ul className="space-y-2 text-sm">
            {services.slice(0, 8).map((s) => (
              <li key={s.slug}>
                <Link href={`/hizmetler/${s.slug}`} className="hover:text-gold-500 transition-colors">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-white text-sm font-semibold mb-4">Bölgeler</h3>
          <ul className="space-y-2 text-sm">
            {featuredDistricts.map((d) => (
              <li key={d.slug}>
                <Link href={`/bolgeler/${d.slug}`} className="hover:text-gold-500 transition-colors">
                  {d.name} Evden Eve Nakliyat
                </Link>
              </li>
            ))}
            <li>
              <Link href="/bolgeler" className="text-gold-500 font-medium">
                Tüm bölgeleri gör →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-white text-sm font-semibold mb-4">Kurumsal</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/kurumsal/hakkimizda" className="hover:text-gold-500 transition-colors">Hakkımızda</Link></li>
            <li><Link href="/kurumsal/belgelerimiz" className="hover:text-gold-500 transition-colors">Belgelerimiz</Link></li>
            <li><Link href="/kurumsal/referanslarimiz" className="hover:text-gold-500 transition-colors">Referanslarımız</Link></li>
            <li><Link href="/blog" className="hover:text-gold-500 transition-colors">Blog</Link></li>
            <li><Link href="/sikayet" className="hover:text-gold-500 transition-colors">Şikayet ve Geri Bildirim</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-white text-sm font-semibold mb-4">İletişim</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-gold-500 shrink-0" strokeWidth={2.2} />
              <a href={PHONE_TEL} className="font-mono hover:text-gold-500 transition-colors">{PHONE_DISPLAY}</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-gold-500 shrink-0" strokeWidth={2.2} />
              <a href={`mailto:${EMAIL}`} className="hover:text-gold-500 transition-colors break-all">{EMAIL}</a>
            </li>
            <li className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gold-500 shrink-0" strokeWidth={2.2} />
              <span>{WORKING_HOURS}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-5 py-5 flex flex-col sm:flex-row gap-2 justify-between text-xs text-navy-100/70">
          <p>© {new Date().getFullYear()} Örnek Nakliyat. Tüm hakları saklıdır.</p>
          <p>K1 ve K3 yetki belgeli taşımacılık hizmeti.</p>
        </div>
      </div>
    </footer>
  );
}
