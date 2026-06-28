import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { districts, getDistrictBySlug, districtIntro } from "@/lib/districts";
import { services } from "@/lib/services";
import CTAButtons from "@/components/shared/CTAButtons";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return districts.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const district = getDistrictBySlug(slug);
  if (!district) return {};
  return {
    title: `${district.name} Evden Eve Nakliyat | Örnek Nakliyat`,
    description: `${district.name} bölgesinde sigortalı, planlı evden eve nakliyat hizmeti.`,
  };
}

export default async function DistrictDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const district = getDistrictBySlug(slug);
  if (!district) notFound();

  const popularServices = services.slice(0, 4);

  return (
    <main className="bg-white">
      <section className="bg-mist py-14 px-5">
        <div className="max-w-2xl mx-auto text-center">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold-600">
            {district.side} Yakası
          </span>
          <h1 className="mt-3 font-display font-semibold text-3xl sm:text-4xl text-navy-900">
            {district.name} Evden Eve Nakliyat
          </h1>
          <p className="mt-4 text-navy-500 leading-relaxed">{districtIntro(district)}</p>
          <div className="mt-7 flex justify-center">
            <CTAButtons />
          </div>
        </div>
      </section>

      <section className="py-14 px-5">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display font-semibold text-xl text-navy-900 mb-5">
            {district.name}&apos;de sık talep edilen hizmetler
          </h2>
          <ul className="space-y-3">
            {popularServices.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/hizmetler/${s.slug}`}
                  className="flex items-start gap-3 bg-mist rounded-xl px-4 py-3.5 border border-navy-100 hover:border-gold-500 transition-colors"
                >
                  <CheckCircle2 className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" strokeWidth={2.2} />
                  <span className="text-navy-700 text-[0.95rem]">{s.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-mist py-14 px-5">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display font-semibold text-xl text-navy-900 mb-3">
            Başka bir bölgeye mi bakıyorsunuz?
          </h2>
          <Link href="/bolgeler" className="text-sm font-semibold text-gold-600">
            Tüm bölgeleri görüntüleyin →
          </Link>
        </div>
      </section>
    </main>
  );
}
