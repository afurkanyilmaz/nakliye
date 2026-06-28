import { ShieldCheck, Users, MoveUp, FileText, PackageCheck, MapPinned } from "lucide-react";

const points = [
  { icon: ShieldCheck, text: "Sigortalı ve belgeli taşımacılık" },
  { icon: Users, text: "Deneyimli, eğitimli ekip" },
  { icon: MoveUp, text: "Asansörlü taşıma ekipmanı" },
  { icon: FileText, text: "Şeffaf, yazılı teklif — sürpriz ücret yok" },
  { icon: PackageCheck, text: "Hizmete özel ambalaj malzemesi" },
  { icon: MapPinned, text: "İstanbul'un 39 ilçesinde aktif ekip ağı" },
];

export default function WhyUs() {
  return (
    <section className="bg-white py-16 px-5">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold-600">
            Neden Biz
          </span>
          <h2 className="mt-3 font-display font-semibold text-2xl sm:text-3xl text-navy-900">
            Neden bizi tercih etmelisiniz
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {points.map(({ icon: Icon, text }) => (
            <div
              key={text}
              className="flex items-center gap-3.5 rounded-xl border border-navy-100 px-5 py-4"
            >
              <span className="shrink-0 w-9 h-9 rounded-full bg-navy-900 text-gold-500 flex items-center justify-center">
                <Icon className="w-4 h-4" strokeWidth={2.2} />
              </span>
              <span className="font-medium text-navy-900 text-[0.95rem]">{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
