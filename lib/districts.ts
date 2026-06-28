export type Side = "Avrupa" | "Anadolu";

export interface District {
  slug: string;
  name: string;
  side: Side;
  /** Gerçek, doğrulanabilir yerel bir detay — biliniyorsa eklenir. */
  note?: string;
}

export const districts: District[] = [
  { slug: "adalar", name: "Adalar", side: "Anadolu", note: "Adalarda motorlu araç trafiği sınırlı olduğu için taşıma planı iskele ve el taşıma süresine göre ayrıca kurulur." },
  { slug: "arnavutkoy", name: "Arnavutköy", side: "Avrupa" },
  { slug: "atasehir", name: "Ataşehir", side: "Anadolu", note: "Yüksek katlı site yoğunluğu nedeniyle asansörlü taşıma sık tercih edilen bir ilçedir." },
  { slug: "avcilar", name: "Avcılar", side: "Avrupa" },
  { slug: "bagcilar", name: "Bağcılar", side: "Avrupa" },
  { slug: "bahcelievler", name: "Bahçelievler", side: "Avrupa" },
  { slug: "bakirkoy", name: "Bakırköy", side: "Avrupa", note: "Sahil hattına yakın eski yapı stoku, bina girişi ölçümünün taşıma öncesi netleştirilmesini önemli kılar." },
  { slug: "basaksehir", name: "Başakşehir", side: "Avrupa" },
  { slug: "bayrampasa", name: "Bayrampaşa", side: "Avrupa" },
  { slug: "besiktas", name: "Beşiktaş", side: "Avrupa", note: "Dar sokaklar ve yoğun trafik nedeniyle araç giriş saatleri taşıma planında ayrıca dikkate alınır." },
  { slug: "beykoz", name: "Beykoz", side: "Anadolu" },
  { slug: "beylikduzu", name: "Beylikdüzü", side: "Avrupa", note: "Yeni ve toplu konut projelerinin yoğun olduğu bir bölge; site yönetim kuralları taşıma saatini etkileyebilir." },
  { slug: "beyoglu", name: "Beyoğlu", side: "Avrupa", note: "Tarihi yapı stoku ve dar sokaklar nedeniyle küçük araçla aktarmalı taşıma gerekebilir." },
  { slug: "buyukcekmece", name: "Büyükçekmece", side: "Avrupa" },
  { slug: "catalca", name: "Çatalca", side: "Avrupa" },
  { slug: "cekmekoy", name: "Çekmeköy", side: "Anadolu" },
  { slug: "esenler", name: "Esenler", side: "Avrupa" },
  { slug: "esenyurt", name: "Esenyurt", side: "Avrupa" },
  { slug: "eyupsultan", name: "Eyüpsultan", side: "Avrupa" },
  { slug: "fatih", name: "Fatih", side: "Avrupa", note: "Tarihi yarımadadaki dar sokaklar ve eski bina girişleri, taşıma için küçük araç veya el taşıma planı gerektirebilir." },
  { slug: "gaziosmanpasa", name: "Gaziosmanpaşa", side: "Avrupa" },
  { slug: "gungoren", name: "Güngören", side: "Avrupa" },
  { slug: "kadikoy", name: "Kadıköy", side: "Anadolu", note: "Vapur iskelesine yakın çarşı bölgesinde araç durma süresi kısıtlı olabileceğinden taşıma saati önceden planlanır." },
  { slug: "kagithane", name: "Kağıthane", side: "Avrupa" },
  { slug: "kartal", name: "Kartal", side: "Anadolu", note: "Sahil şeridindeki kentsel dönüşüm projeleri nedeniyle yeni site girişlerinde asansörlü taşıma sık kullanılır." },
  { slug: "kucukcekmece", name: "Küçükçekmece", side: "Avrupa" },
  { slug: "maltepe", name: "Maltepe", side: "Anadolu" },
  { slug: "pendik", name: "Pendik", side: "Anadolu", note: "Liman ve sanayi bölgesine yakınlığı nedeniyle kurumsal/ofis taşıma talebi de görece yüksektir." },
  { slug: "sancaktepe", name: "Sancaktepe", side: "Anadolu" },
  { slug: "sariyer", name: "Sarıyer", side: "Avrupa", note: "Boğaz hattındaki villa ve yalı bölgelerinde dar yol girişleri taşıma planını etkileyebilir." },
  { slug: "silivri", name: "Silivri", side: "Avrupa", note: "Yazlık/sayfiye konut yoğunluğu nedeniyle mevsimsel taşıma talebi öne çıkar." },
  { slug: "sultanbeyli", name: "Sultanbeyli", side: "Anadolu" },
  { slug: "sultangazi", name: "Sultangazi", side: "Avrupa" },
  { slug: "sile", name: "Şile", side: "Anadolu", note: "Şehir merkezine mesafesi nedeniyle şehirlerarası taşıma planlamasına benzer bir güzergah hesabı yapılır." },
  { slug: "sisli", name: "Şişli", side: "Avrupa", note: "Yoğun iş merkezi yapısı nedeniyle ofis taşımalarında mesai sonrası operasyon tercih edilir." },
  { slug: "tuzla", name: "Tuzla", side: "Anadolu" },
  { slug: "umraniye", name: "Ümraniye", side: "Anadolu", note: "Yüksek katlı toplu konut projelerinin yoğun olduğu bölgelerde asansörlü taşıma standarttır." },
  { slug: "uskudar", name: "Üsküdar", side: "Anadolu", note: "Vapur iskelesine yakın tarihi dokuda bina girişi ölçümü taşıma öncesi ayrıca kontrol edilir." },
  { slug: "zeytinburnu", name: "Zeytinburnu", side: "Avrupa" },
];

export function getDistrictBySlug(slug: string) {
  return districts.find((d) => d.slug === slug);
}

/**
 * Her ilçe sayfası için varyasyonlu ama şablon hissi vermeyen
 * tanıtım metni üretir. `note` alanı varsa gerçek yerel detay öne çıkar;
 * yoksa genel ama doğal bir geçiş metni kullanılır.
 */
export function districtIntro(d: District) {
  const sideText =
    d.side === "Avrupa" ? "İstanbul'un Avrupa yakasında" : "İstanbul'un Anadolu yakasında";

  if (d.note) {
    return `${d.name}, ${sideText} yer alır. ${d.note} ${d.name} için taşıma planı, keşif sırasında bu yerel detaylar dikkate alınarak çıkarılır.`;
  }

  return `${d.name}, ${sideText} yer alır. ${d.name} içinde ve ${d.name}'dan/${d.name}'a yapılan taşımalarda, bina giriş koşulları ve kat durumu keşif aşamasında değerlendirilerek taşıma planı buna göre oluşturulur.`;
}
