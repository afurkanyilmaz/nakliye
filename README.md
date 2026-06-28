# Örnek Nakliyat — Modern Evden Eve Nakliyat Platformu

Next.js (App Router) + TypeScript + Tailwind ile kurulmuş, pronetnakliyat.com.tr'nin
**yapısından** esinlenen ama metni/görselleri tamamen orijinal olan, programatik
SEO'ya hazır bir nakliyat sitesi. 65 sayfa statik olarak üretiliyor: 1 anasayfa +
12 hizmet sayfası + 39 ilçe sayfası + 13 diğer sabit sayfa.

## Hızlı başlangıç

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (önceden test edildi, hatasız)
```

## ⚠️ Canlıya almadan önce değiştirilmesi gerekenler

Bu proje **gerçek bir müşteri verisi olmadan** kuruldu. Aşağıdaki yer
tutucular gerçek verilerle değiştirilmeden canlıya alınmamalı:

| Dosya | Ne değişmeli |
|---|---|
| `lib/constants.ts` | Telefon, WhatsApp, e-posta, kuruluş yılı (`FOUNDED_YEAR`) |
| `components/home/StatsBar.tsx` | "10.000+ taşıma", "4.9 puan" gibi rakamlar |
| `components/home/PriceEstimatorWidget.tsx` | `HOME_BASE` / `DISTANCE_FACTOR` — tahmini fiyat aralığı katsayıları tamamen örnektir |
| `components/home/CertificationsStrip.tsx` + `app/kurumsal/belgelerimiz/page.tsx` | Gerçek K1/K3 belge görselleri ve sigorta poliçesi bilgisi |
| `lib/testimonials.ts` | Gerçek müşteri yorumları (şu an tamamı örnek/temsili metindir) |
| **`components/shared/QuoteForm.tsx`** | Form artık bir backend'e değil, doğrudan WhatsApp'a yönleniyor (`waLink`). Gerçek WhatsApp numarasını `lib/constants.ts`'te güncellemeniz yeterli — başka bir kurulum gerekmiyor. |

## Proje yapısı

```
app/
  layout.tsx                    Header + Footer + StickyMobileCTA sarmalayıcı
  page.tsx                       Anasayfa (tüm home/ bileşenlerini sırayla render eder)
  hizmetler/page.tsx               Hizmetler index
  hizmetler/[slug]/page.tsx          Dinamik hizmet sayfası (12 sayfa, generateStaticParams)
  bolgeler/page.tsx                   İlçeler index (Avrupa/Anadolu gruplu)
  bolgeler/[slug]/page.tsx              Dinamik ilçe sayfası (39 sayfa — aynı zamanda blog içeriği)
  blog/page.tsx                          Blog index (ilçe sayfalarını listeler)
  kurumsal/hakkimizda|belgelerimiz|referanslarimiz/page.tsx
  sikayet/page.tsx                         Şeffaflık/geri bildirim sayfası
  iletisim/page.tsx
  teklif-al/page.tsx                         Teklif formu sayfası (gönderince WhatsApp açılır)

components/
  layout/      Header, Footer, StickyMobileCTA
  home/        Hero, StatsBar, ServicesGrid, ProcessSteps, PriceEstimatorWidget,
               WhyUs, RegionCoverage, Testimonials, CertificationsStrip, BlogTeaser, FinalCTA
  shared/      CTAButtons, QuoteForm, ServiceIconView

lib/
  constants.ts     Telefon/WhatsApp/e-posta + kuruluş yılı
  services.ts        12 hizmetin tek kaynağı (slug, başlık, ikon, açıklama)
  districts.ts          39 ilçenin tek kaynağı (slug, yaka, yerel not)
  testimonials.ts          Örnek müşteri yorumları
```

Hem `services.ts` hem `districts.ts`, sitenin her yerinde (grid, footer,
dinamik route'lar, form seçenekleri) tek kaynaktan besleniyor — yeni bir
hizmet veya ilçe eklemek için sadece bu iki dosyaya birer satır eklemek
yeterli, yeni sayfa otomatik üretilir.

## Tasarım sistemi

- **Palet**: lacivert (`#10223D`) + amber/altın (`#E8A33D`) — ikinci renk,
  Türkiye'deki "asansörlü taşıma" ekipmanının gerçek, tanıdık rengine bilinçli
  bir gönderme. Arka plan kırık beyaz/açık gri, sıcak krem değil (AI tasarımlarında
  en sık görülen "krem + serif + toprak tonu" şablonundan kaçınmak için).
- **Tipografi**: Source Serif 4 (başlıklar — kuruluş yılına dayanan "köklü
  firma" hissini taşır), Public Sans (gövde metni), IBM Plex Mono (rakamlar,
  mühür rozetleri). Fontlar `@fontsource` ile self-hosted; build sırasında
  Google Fonts'a ağ isteği yok.
- **İmza öğesi #1 — "Lift Line"**: Diyagonal altın çizgi motifi, asansörlü
  nakliyat kamyonunun bina cephesine uzanan kolundan esinlenir. Hero'da ve
  final CTA'da arka plan dekoru olarak kullanılır.
- **İmza öğesi #2 — "Seal" (mühür)**: Çift halkalı, hafif eğik dairesel
  rozet — K1/K3 belgeleri ve sigorta poliçeleri gibi resmi damgalardan
  esinlenir. İstatistik bandında ve belgeler sayfasında kullanılır.

## Pronetnakliyat.com.tr'den farkı (özet)

Bu site **yapısal olarak** esinlendiği siteyle aynı mantığı taşıyor (hizmet
+ bölge bazlı programatik SEO, ücretsiz keşif → yazılı teklif modeli, çok
katmanlı güven inşası) ama:

- Hiçbir metin, görsel veya kod birebir kopyalanmadı — tüm başlıklar, CTA'lar
  ve açıklamalar bu proje için yeniden yazıldı.
- Görsel kimlik tamamen farklı (lacivert/altın + lift-line/seal motifleri).
- Mobil sticky CTA bar, fiyat aralığı tahmin widget'ı ve gerçek bir form +
  API route gibi 2026 standardı eklemeler içeriyor — orijinal sitede bunlara
  dair bir iz yoktu.

Detaylı sitemap / wireframe / conversion-logic analizi için önceki adımda
paylaşılan `nakliyat-conversion-blueprint.md` dosyasına bakabilirsin.
