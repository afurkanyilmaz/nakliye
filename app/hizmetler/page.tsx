import Link from "next/link";
import type { Metadata } from "next";
import { services } from "@/lib/services";
import ServiceIconView from "@/components/shared/ServiceIconView";

export const metadata: Metadata = {
  title: "Hizmetlerimiz | Örnek Nakliyat",
  description: "Evden eve nakliyat, ofis taşıma, depolama ve daha fazlası — tüm taşımacılık hizmetlerimiz.",
};

export default function ServicesIndexPage() {
  return (
    <main className="bg-white">
      <section className="bg-mist py-14 px-5 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold-600">
          Hizmetlerimiz
        </span>
        <h1 className="mt-3 font-display font-semibold text-3xl sm:text-4xl text-navy-900">
          Taşımacılık Hizmetlerimiz
        </h1>
        <p className="mt-3 text-navy-500 max-w-xl mx-auto">
          Ev ve ofis taşımadan hassas eşya taşımaya kadar, ihtiyacınıza özel
          planlanan hizmetler.
        </p>
      </section>

      <section className="py-14 px-5">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/hizmetler/${s.slug}`}
              className="group rounded-2xl border border-navy-100 p-6 hover:border-gold-500 hover:shadow-card transition-all"
            >
              <span className="inline-flex w-11 h-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700 group-hover:bg-gold-100 group-hover:text-gold-600 transition-colors">
                <ServiceIconView icon={s.icon} className="w-5 h-5" />
              </span>
              <h2 className="mt-4 font-display font-semibold text-navy-900">{s.title}</h2>
              <p className="mt-1.5 text-sm text-navy-500 leading-relaxed">{s.short}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
