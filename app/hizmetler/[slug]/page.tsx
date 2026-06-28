import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { services, getServiceBySlug } from "@/lib/services";
import ServiceIconView from "@/components/shared/ServiceIconView";
import CTAButtons from "@/components/shared/CTAButtons";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: `${service.title} İstanbul | Örnek Nakliyat`,
    description: service.short,
  };
}

export default async function ServiceDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <main className="bg-white">
      <section className="bg-mist py-14 px-5">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-flex w-14 h-14 items-center justify-center rounded-2xl bg-navy-900 text-gold-500 mb-5">
            <ServiceIconView icon={service.icon} className="w-6 h-6" />
          </span>
          <h1 className="font-display font-semibold text-3xl sm:text-4xl text-navy-900">
            {service.title}
          </h1>
          <p className="mt-4 text-lg text-navy-500">{service.heroLead}</p>
          <div className="mt-7 flex justify-center">
            <CTAButtons />
          </div>
        </div>
      </section>

      <section className="py-14 px-5">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display font-semibold text-xl text-navy-900 mb-5">
            Bu hizmette neye dikkat ediyoruz
          </h2>
          <ul className="space-y-3">
            {service.highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 bg-mist rounded-xl px-4 py-3.5 border border-navy-100">
                <CheckCircle2 className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" strokeWidth={2.2} />
                <span className="text-navy-700 text-[0.95rem]">{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-mist py-14 px-5">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display font-semibold text-xl text-navy-900 mb-5 text-center">
            Diğer hizmetlerimiz
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((s) => (
              <Link
                key={s.slug}
                href={`/hizmetler/${s.slug}`}
                className="group rounded-xl border border-navy-100 bg-white p-5 hover:border-gold-500 transition-colors"
              >
                <h3 className="font-display font-semibold text-navy-900 text-sm">{s.title}</h3>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-gold-600">
                  İncele <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
