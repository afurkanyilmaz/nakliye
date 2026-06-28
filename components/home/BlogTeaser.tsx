import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { districts, districtIntro } from "@/lib/districts";

const featured = districts.filter((d) => d.note).slice(0, 3);

export default function BlogTeaser() {
  return (
    <section className="bg-mist py-16 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold-600">
            Taşınma Rehberi
          </span>
          <h2 className="mt-3 font-display font-semibold text-2xl sm:text-3xl text-navy-900">
            Bölgenize özel taşınma bilgileri
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {featured.map((d) => (
            <Link
              key={d.slug}
              href={`/bolgeler/${d.slug}`}
              className="group rounded-2xl border border-navy-100 bg-white p-6 hover:border-gold-500 hover:shadow-card transition-all"
            >
              <span className="font-mono text-xs text-gold-600">{d.side} Yaka</span>
              <h3 className="mt-2 font-display font-semibold text-navy-900">
                {d.name} Evden Eve Nakliyat
              </h3>
              <p className="mt-2 text-sm text-navy-500 leading-relaxed line-clamp-3">
                {districtIntro(d)}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600 group-hover:gap-2.5 transition-all">
                Devamını oku
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link href="/blog" className="text-sm font-semibold text-navy-700 hover:text-gold-600 transition-colors">
            Tüm rehber içeriklerini gör →
          </Link>
        </div>
      </div>
    </section>
  );
}
