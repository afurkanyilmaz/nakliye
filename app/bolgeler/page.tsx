import Link from "next/link";
import type { Metadata } from "next";
import { districts } from "@/lib/districts";

export const metadata: Metadata = {
  title: "Bölgeler | Örnek Nakliyat",
  description: "İstanbul'un 39 ilçesinde evden eve nakliyat hizmeti.",
};

export default function DistrictsIndexPage() {
  const avrupa = districts.filter((d) => d.side === "Avrupa");
  const anadolu = districts.filter((d) => d.side === "Anadolu");

  return (
    <main className="bg-white">
      <section className="bg-mist py-14 px-5 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold-600">
          Bölgeler
        </span>
        <h1 className="mt-3 font-display font-semibold text-3xl sm:text-4xl text-navy-900">
          İstanbul&apos;da Hizmet Verdiğimiz Bölgeler
        </h1>
        <p className="mt-3 text-navy-500 max-w-xl mx-auto">
          Avrupa ve Anadolu yakasında, İstanbul&apos;un 39 ilçesinin tamamında
          hizmet veriyoruz.
        </p>
      </section>

      <section className="py-14 px-5">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-10">
          <div>
            <h2 className="font-display font-semibold text-lg text-navy-900 mb-4">Avrupa Yakası</h2>
            <ul className="grid grid-cols-2 gap-2.5">
              {avrupa.map((d) => (
                <li key={d.slug}>
                  <Link href={`/bolgeler/${d.slug}`} className="text-sm text-navy-700 hover:text-gold-600 transition-colors">
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display font-semibold text-lg text-navy-900 mb-4">Anadolu Yakası</h2>
            <ul className="grid grid-cols-2 gap-2.5">
              {anadolu.map((d) => (
                <li key={d.slug}>
                  <Link href={`/bolgeler/${d.slug}`} className="text-sm text-navy-700 hover:text-gold-600 transition-colors">
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
