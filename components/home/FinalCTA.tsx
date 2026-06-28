import CTAButtons from "@/components/shared/CTAButtons";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-16 px-5 text-center">
      <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
        <span className="lift-line h-[160%] -top-20 left-[20%]" />
      </div>
      <div className="relative max-w-lg mx-auto">
        <h2 className="font-display font-semibold text-2xl sm:text-3xl text-white tracking-tight">
          Taşınma tarihinizi şimdi planlayalım
        </h2>
        <p className="mt-3 text-navy-100">
          Ücretsiz keşif sonrası net bir teklifle yola çıkın.
        </p>
        <div className="mt-7 flex justify-center">
          <CTAButtons dark />
        </div>
      </div>
    </section>
  );
}
