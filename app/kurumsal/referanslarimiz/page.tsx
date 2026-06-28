import type { Metadata } from "next";
import { Star } from "lucide-react";
import { testimonials } from "@/lib/testimonials";

export const metadata: Metadata = {
  title: "Referanslarımız | Örnek Nakliyat",
  description: "Müşterilerimizin taşınma deneyimleri.",
};

export default function ReferencesPage() {
  return (
    <main className="bg-white">
      <section className="bg-mist py-14 px-5 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold-600">
          Kurumsal
        </span>
        <h1 className="mt-3 font-display font-semibold text-3xl sm:text-4xl text-navy-900">
          Referanslarımız
        </h1>
      </section>

      <section className="py-14 px-5">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map((t) => (
            <figure key={t.name} className="rounded-2xl border border-navy-100 p-5 flex flex-col gap-3">
              <div className="flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold-500 text-gold-500" />
                ))}
              </div>
              <blockquote className="text-[0.95rem] text-navy-700 leading-relaxed">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-auto pt-2 flex items-center justify-between text-xs">
                <span className="font-semibold text-navy-900">
                  {t.name} · {t.district}
                </span>
                <span className="font-mono text-gold-600">{t.serviceTag}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
