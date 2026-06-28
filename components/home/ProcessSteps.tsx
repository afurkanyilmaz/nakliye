const steps = [
  {
    no: "01",
    title: "İletişim ve Talep",
    text: "Telefon, WhatsApp veya online form ile taşınma ihtiyacınızı bize iletirsiniz.",
  },
  {
    no: "02",
    title: "Ücretsiz Keşif ve Planlama",
    text: "Uzmanımız adresinize gelir, eşya miktarını ve bina koşullarını değerlendirir, yazılı teklif sunar.",
  },
  {
    no: "03",
    title: "Paketleme ve Yükleme",
    text: "Onay sonrası belirlenen tarihte ekip, uygun ambalaj malzemeleriyle eşyalarınızı paketler ve yükler.",
  },
  {
    no: "04",
    title: "Taşıma ve Teslim",
    text: "Eşyalarınız yeni adresinize ulaştırılır, gerekli kurulumlar yapılır, teslim karşılıklı kontrolle tamamlanır.",
  },
];

export default function ProcessSteps() {
  return (
    <section className="bg-mist py-16 px-5">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold-600">
            Süreç
          </span>
          <h2 className="mt-3 font-display font-semibold text-2xl sm:text-3xl text-navy-900">
            Taşınma sürecimiz nasıl işliyor?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-x-6 gap-y-10">
          {steps.map((step, i) => (
            <div key={step.no} className="relative">
              {i > 0 && (
                <span
                  aria-hidden
                  className="hidden sm:block absolute -left-3 top-3 w-3 h-px bg-gold-500/40"
                />
              )}
              <span className="font-display font-semibold text-3xl text-gold-500">{step.no}</span>
              <h3 className="mt-3 font-display font-semibold text-navy-900">{step.title}</h3>
              <p className="mt-2 text-sm text-navy-500 leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
