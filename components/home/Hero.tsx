import { Shield, FileCheck2, Truck } from "lucide-react";
import CTAButtons from "@/components/shared/CTAButtons";
import { YEARS_EXPERIENCE } from "@/lib/constants";

const microStack = [
  { icon: Shield, label: "Sigortalı taşıma" },
  { icon: FileCheck2, label: "K1 / K3 yetki belgeli" },
  { icon: Truck, label: "İstanbul'un 39 ilçesinde hizmet" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-mist">
      <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none">
        <span className="lift-line h-[140%] -top-10 left-[12%]" />
        <span className="lift-line h-[90%] top-0 left-[78%] opacity-60" />
      </div>

      <div className="relative max-w-3xl mx-auto px-5 pt-14 pb-12 sm:pt-20 sm:pb-16 text-center">
        <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-navy-500">
          <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
          İstanbul · {YEARS_EXPERIENCE}+ yıllık deneyim
        </span>

        <h1 className="mt-5 font-display font-semibold tracking-tight text-[2rem] leading-[1.15] sm:text-5xl text-navy-900">
          Evden Eve Nakliyatı Planlı ve Sigortalı Yapın
        </h1>

        <p className="mt-4 text-lg text-navy-500 max-w-xl mx-auto">
          Ücretsiz keşif sonrası net, yazılı bir teklif alın — taşınma gününde
          sürpriz ücret veya plansızlık yaşamayın.
        </p>

        <div className="mt-8 flex justify-center">
          <CTAButtons />
        </div>

        <ul className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-3">
          {microStack.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2 text-sm font-medium text-navy-500">
              <Icon className="w-4 h-4 text-gold-600" strokeWidth={2.2} />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
