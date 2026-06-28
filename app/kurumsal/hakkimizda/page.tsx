import type { Metadata } from "next";
import { YEARS_EXPERIENCE, FOUNDED_YEAR } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Hakkımızda | Örnek Nakliyat",
  description: "Örnek Nakliyat'ın hikayesi, çalışma prensipleri ve ekibi.",
};

const values = [
  {
    title: "Planlama",
    text: "Her taşıma, keşif aşamasında çıkarılan bir planla başlar — taşınma günü plana göre ilerler.",
  },
  {
    title: "Şeffaflık",
    text: "Teklif yazılı ve nettir; taşıma sonrasında ek, sürpriz bir ücret çıkmaz.",
  },
  {
    title: "Sorumluluk",
    text: "Eşyalarınız sigorta kapsamında taşınır; süreç boyunca kim sorumlu, ne zaman ulaşabileceğiniz nettir.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-white">
      <section className="bg-mist py-14 px-5 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold-600">
          Kurumsal
        </span>
        <h1 className="mt-3 font-display font-semibold text-3xl sm:text-4xl text-navy-900">
          Hakkımızda
        </h1>
      </section>

      <section className="py-14 px-5">
        <div className="max-w-2xl mx-auto space-y-5 text-navy-700 leading-relaxed">
          <p>
            Örnek Nakliyat, {FOUNDED_YEAR} yılından bu yana İstanbul&apos;da
            evden eve nakliyat ve ofis taşıma hizmeti veriyor. {YEARS_EXPERIENCE}+
            yıllık süreçte edindiğimiz tecrübeyi, her taşımayı aynı titizlikle
            planlamaya çalışarak kullanıyoruz.
          </p>
          <p>
            Amacımız taşınmayı, eşyalarınızın hangi araçta, ne zaman ve nasıl
            taşınacağını önceden bildiğiniz, kontrollü bir sürece çevirmek.
            Bu yüzden her işe bir keşif ziyaretiyle başlıyor, yazılı teklif
            verdikten sonra taşıma planını netleştiriyoruz.
          </p>
        </div>

        <div className="max-w-2xl mx-auto mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {values.map((v) => (
            <div key={v.title} className="rounded-xl border border-navy-100 p-5">
              <h2 className="font-display font-semibold text-navy-900">{v.title}</h2>
              <p className="mt-2 text-sm text-navy-500 leading-relaxed">{v.text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
