const certs = ["K1 Yetki Belgesi", "K3 Yetki Belgesi", "Sigorta Güvencesi", "Kalite Standardı"];

export default function CertificationsStrip() {
  return (
    <section className="bg-navy-900 py-12 px-5">
      <div className="max-w-4xl mx-auto text-center">
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold-500">
          Belgelerimiz ve Güvencemiz
        </span>
        <div className="mt-7 flex flex-wrap justify-center gap-x-10 gap-y-6">
          {certs.map((c) => (
            <div key={c} className="flex flex-col items-center gap-2.5">
              <div className="seal seal-sm text-gold-500 border-white/30">
                <span className="text-[0.6rem] font-mono">✓</span>
              </div>
              <span className="text-xs text-navy-100 max-w-[6.5rem] text-center leading-snug">
                {c}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs text-navy-100/60 max-w-md mx-auto">
          Belge görselleri yer tutucudur — gerçek K1/K3 yetki belgesi ve sigorta
          poliçesi görselleriyle değiştirilmelidir.
        </p>
      </div>
    </section>
  );
}
