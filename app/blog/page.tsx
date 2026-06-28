import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { districts, districtIntro } from "@/lib/districts";

export const metadata: Metadata = {
  title: "Blog | Örnek Nakliyat",
  description: "İstanbul'un ilçelerine özel taşınma rehberleri.",
};

export default function BlogIndexPage() {
  return (
    <main className="bg-white">
      <section className="bg-mist py-14 px-5 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold-600">Blog</span>
        <h1 className="mt-3 font-display font-semibold text-3xl sm:text-4xl text-navy-900">
          Taşınma Rehberi
        </h1>
        <p className="mt-3 text-navy-500 max-w-xl mx-auto">
          İstanbul&apos;un her ilçesi için taşınma sırasında dikkat edilmesi
          gereken yerel noktalar.
        </p>
      </section>

      <section className="py-14 px-5">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {districts.map((d) => (
            <Link
              key={d.slug}
              href={`/bolgeler/${d.slug}`}
              className="group rounded-2xl border border-navy-100 p-6 hover:border-gold-500 hover:shadow-card transition-all"
            >
              <span className="font-mono text-xs text-gold-600">{d.side} Yaka</span>
              <h2 className="mt-2 font-display font-semibold text-navy-900">
                {d.name} Evden Eve Nakliyat
              </h2>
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
      </section>
    </main>
  );
}
