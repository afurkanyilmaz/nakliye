"use client";

import { useMemo, useState } from "react";
import { Info } from "lucide-react";
import CTAButtons from "@/components/shared/CTAButtons";

// ⚠️ Aşağıdaki rakamlar tamamen yer tutucudur (örnek katsayılar).
// Gerçek fiyatlandırma mantığınızla değiştirilmeden canlıya alınmamalıdır.
const HOME_BASE: Record<string, number> = {
  "1+0 / Stüdyo": 4500,
  "1+1": 6000,
  "2+1": 8500,
  "3+1": 11500,
  "4+1 ve üzeri": 15000,
};

const DISTANCE_FACTOR: Record<string, number> = {
  "Aynı ilçe içi": 1,
  "İstanbul içi (farklı ilçe)": 1.15,
  "Şehirlerarası": 1.6,
};

function formatTL(n: number) {
  return n.toLocaleString("tr-TR", { maximumFractionDigits: 0 });
}

export default function PriceEstimatorWidget() {
  const [home, setHome] = useState<keyof typeof HOME_BASE>("2+1");
  const [distance, setDistance] = useState<keyof typeof DISTANCE_FACTOR>("İstanbul içi (farklı ilçe)");
  const [hasElevatorAccess, setHasElevatorAccess] = useState(true);

  const [low, high] = useMemo(() => {
    const base = HOME_BASE[home] * DISTANCE_FACTOR[distance];
    const adjusted = hasElevatorAccess ? base : base * 1.12;
    return [Math.round(adjusted * 0.9), Math.round(adjusted * 1.15)];
  }, [home, distance, hasElevatorAccess]);

  return (
    <section className="bg-white py-16 px-5">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold-600">
            Tahmini Fiyat Aralığı
          </span>
          <h2 className="mt-3 font-display font-semibold text-2xl sm:text-3xl text-navy-900">
            Yaklaşık bir fikir edinin
          </h2>
          <p className="mt-2 text-navy-500 text-sm max-w-md mx-auto">
            Bu rakamlar bir ön tahmindir; net fiyat ücretsiz keşif sonrası
            yazılı olarak verilir.
          </p>
        </div>

        <div className="rounded-2xl border border-navy-100 bg-mist p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="block">
              <span className="text-sm font-semibold text-navy-900">Ev büyüklüğü</span>
              <select
                value={home}
                onChange={(e) => setHome(e.target.value as keyof typeof HOME_BASE)}
                className="mt-2 w-full rounded-lg border border-navy-100 bg-white px-3 py-2.5 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
              >
                {Object.keys(HOME_BASE).map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-navy-900">Mesafe</span>
              <select
                value={distance}
                onChange={(e) => setDistance(e.target.value as keyof typeof DISTANCE_FACTOR)}
                className="mt-2 w-full rounded-lg border border-navy-100 bg-white px-3 py-2.5 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
              >
                {Object.keys(DISTANCE_FACTOR).map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="mt-5 flex items-center gap-2.5 text-sm text-navy-700">
            <input
              type="checkbox"
              checked={hasElevatorAccess}
              onChange={(e) => setHasElevatorAccess(e.target.checked)}
              className="w-4 h-4 accent-gold-500"
            />
            Asansörlü taşıma için bina cephesi uygun
          </label>

          <div className="mt-7 pt-6 border-t border-navy-100 text-center">
            <p className="font-display font-semibold text-2xl sm:text-3xl text-navy-900">
              {formatTL(low)} – {formatTL(high)} TL
            </p>
            <p className="mt-1 text-xs text-navy-500 flex items-center justify-center gap-1.5">
              <Info className="w-3.5 h-3.5" />
              Tahmini aralıktır, kesin fiyat değildir
            </p>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <CTAButtons />
        </div>
      </div>
    </section>
  );
}
