import Link from "next/link";
import { services } from "@/lib/services";
import ServiceIconView from "@/components/shared/ServiceIconView";

export default function ServicesGrid() {
  return (
    <section className="bg-white py-16 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold-600">
            Hizmetlerimiz
          </span>
          <h2 className="mt-3 font-display font-semibold text-2xl sm:text-3xl text-navy-900">
            İhtiyacınıza uygun taşıma hizmeti
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/hizmetler/${s.slug}`}
              className="group rounded-2xl border border-navy-100 p-6 hover:border-gold-500 hover:shadow-card transition-all bg-white"
            >
              <span className="inline-flex w-11 h-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700 group-hover:bg-gold-100 group-hover:text-gold-600 transition-colors">
                <ServiceIconView icon={s.icon} className="w-5 h-5" />
              </span>
              <h3 className="mt-4 font-display font-semibold text-navy-900">{s.title}</h3>
              <p className="mt-1.5 text-sm text-navy-500 leading-relaxed">{s.short}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
