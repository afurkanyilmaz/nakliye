import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Belgelerimiz | Örnek Nakliyat",
  description: "K1/K3 yetki belgeleri ve sigorta güvencemiz.",
};

const docs = [
  {
    title: "K1 Yetki Belgesi",
    text: "Yurt içi eşya taşımacılığı için Ulaştırma Bakanlığı tarafından verilen yetki belgesi.",
  },
  {
    title: "K3 Yetki Belgesi",
    text: "Kendi adına eşya taşımacılığı yapan firmalar için zorunlu yetki belgesi.",
  },
  {
    title: "Sigorta Poliçesi",
    text: "Taşıma sürecindeki eşyalarınız, anlaşmalı sigorta kapsamında güvence altındadır.",
  },
];

export default function CertificationsPage() {
  return (
    <main className="bg-white">
      <section className="bg-mist py-14 px-5 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold-600">
          Kurumsal
        </span>
        <h1 className="mt-3 font-display font-semibold text-3xl sm:text-4xl text-navy-900">
          Belgelerimiz
        </h1>
        <p className="mt-3 text-navy-500 max-w-xl mx-auto">
          Taşımacılık faaliyetimiz resmi yetki belgeleri ve sigorta güvencesi
          ile yürütülür.
        </p>
      </section>

      <section className="py-14 px-5">
        <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
          {docs.map((d) => (
            <div key={d.title} className="rounded-xl border border-navy-100 p-6 text-center">
              <div className="seal text-gold-500 mx-auto">
                <span className="text-[0.6rem] font-mono">✓</span>
              </div>
              <h2 className="mt-4 font-display font-semibold text-navy-900 text-sm">{d.title}</h2>
              <p className="mt-2 text-xs text-navy-500 leading-relaxed">{d.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-navy-500 max-w-md mx-auto">
          Bu sayfadaki açıklamalar genel bilgilendirme amaçlıdır — gerçek
          belge görselleri ve numaraları eklenmelidir.
        </p>
      </section>
    </main>
  );
}
