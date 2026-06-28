import { YEARS_EXPERIENCE } from "@/lib/constants";

// ⚠️ "value" alanları yer tutucudur — gerçek müşteri verisiyle değiştirin.
const stats = [
  { value: `${YEARS_EXPERIENCE}+`, label: "Yıllık deneyim" },
  { value: "39", label: "İlçede hizmet" },
  { value: "10.000+", label: "Tamamlanan taşıma" },
  { value: "4.9", label: "Google puanı" },
];

export default function StatsBar() {
  return (
    <section className="bg-navy-900 py-12 px-5">
      <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-x-10 gap-y-8">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col items-center gap-3">
            <div className="seal text-gold-500">
              <span className="font-display font-semibold text-lg leading-none">{s.value}</span>
            </div>
            <span className="text-xs text-navy-100 text-center max-w-[7rem] leading-snug">
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
