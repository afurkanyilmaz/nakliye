import Link from "next/link";
import { districts } from "@/lib/districts";

const preview = districts.slice(0, 18);
const remaining = districts.length - preview.length;

export default function RegionCoverage() {
  return (
    <section className="bg-mist py-16 px-5">
      <div className="max-w-4xl mx-auto text-center">
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold-600">
          Bölge Kapsama
        </span>
        <h2 className="mt-3 font-display font-semibold text-2xl sm:text-3xl text-navy-900">
          İstanbul&apos;da hizmet verdiğimiz bölgeler
        </h2>
        <p className="mt-3 text-navy-500 max-w-xl mx-auto">
          Avrupa ve Anadolu yakasında, İstanbul&apos;un 39 ilçesinin tamamında
          aktif ekip ağımızla hizmet veriyoruz.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          {preview.map((d) => (
            <Link
              key={d.slug}
              href={`/bolgeler/${d.slug}`}
              className="px-4 py-2 rounded-full border border-navy-100 bg-white text-sm font-medium text-navy-700 hover:border-gold-500 hover:text-gold-600 transition-colors"
            >
              {d.name}
            </Link>
          ))}
          {remaining > 0 && (
            <Link
              href="/bolgeler"
              className="px-4 py-2 rounded-full bg-navy-900 text-white text-sm font-semibold hover:bg-navy-700 transition-colors"
            >
              +{remaining} ilçe daha
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
