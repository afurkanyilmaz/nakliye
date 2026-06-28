export type ServiceIcon =
  | "home"
  | "building2"
  | "warehouse"
  | "truck"
  | "shield"
  | "gem"
  | "lock"
  | "landmark"
  | "globe2"
  | "moveUp"
  | "music2"
  | "sofa";

export interface Service {
  slug: string;
  title: string;
  short: string;
  icon: ServiceIcon;
  heroLead: string;
  highlights: string[];
}

export const services: Service[] = [
  {
    slug: "evden-eve-nakliyat",
    title: "Evden Eve Nakliyat",
    short: "Ev eşyalarınız planlı bir operasyonla yeni adresinize taşınır.",
    icon: "home",
    heroLead:
      "Paketlemeden yerleşime kadar her adım önceden netleştirilir; taşınma günü sürpriz değil, plan üzerinden ilerler.",
    highlights: [
      "Ücretsiz keşif sonrası yazılı teklif",
      "Mobilya söküm ve montaj dahil",
      "Hassas eşyalar için özel ambalaj",
    ],
  },
  {
    slug: "ofis-tasima",
    title: "Ofis Taşıma",
    short: "İş sürekliliğini bozmayan, zamanlanmış kurumsal taşıma.",
    icon: "building2",
    heroLead:
      "Çalışma saatleri dışında planlanan operasyonla ofisiniz, ekip mesaiye başlamadan yeni adresinde kurulu olur.",
    highlights: [
      "Hafta sonu / mesai sonrası operasyon seçeneği",
      "Evrak ve elektronik ekipman için özel taşıma",
      "Etiketli kutu sistemiyle hızlı yerleşim",
    ],
  },
  {
    slug: "esya-depolama",
    title: "Eşya Depolama",
    short: "Taşınma arası dönemler için güvenli, kontrollü depolama.",
    icon: "warehouse",
    heroLead:
      "Yeni eviniz hazır olana kadar eşyalarınız nem ve tozdan korunan, kayıt altında tutulan bir alanda saklanır.",
    highlights: [
      "Kısa ve uzun vadeli depolama seçenekleri",
      "Kamera ile izlenen depo alanı",
      "Giriş/çıkışı kayıt altına alınan envanter sistemi",
    ],
  },
  {
    slug: "sehirlerarasi-tasima",
    title: "Şehirlerarası Taşıma",
    short: "İki şehir arasında planlı, tek seferde tamamlanan taşıma.",
    icon: "truck",
    heroLead:
      "Mesafe ne olursa olsun, yükleme ve teslim tarihleri netleştirilir; süreç boyunca taşımanın neresinde olduğunuzu bilirsiniz.",
    highlights: [
      "Türkiye genelinde güzergah planlama",
      "Araç tipi yük hacmine göre belirlenir",
      "Teslimat öncesi bilgilendirme",
    ],
  },
  {
    slug: "sigortali-tasima",
    title: "Sigortalı Taşıma",
    short: "Taşıma sürecinizin tamamı sigorta kapsamında ilerler.",
    icon: "shield",
    heroLead:
      "Eşyalarınız yüklenmeden önce sigorta kapsamı netleştirilir; sürecin her aşaması bu güvence altında ilerler.",
    highlights: [
      "Taşıma öncesi kapsam bilgilendirmesi",
      "Hasar durumunda net süreç",
      "Yazılı teklifte sigorta şartları belirtilir",
    ],
  },
  {
    slug: "antika-tasima",
    title: "Antika Taşıma",
    short: "Değerli ve hassas parçalar için özel ambalaj ve taşıma.",
    icon: "gem",
    heroLead:
      "Her antika parça, malzemesine göre ayrı bir ambalaj yöntemiyle sarılır ve araç içinde sabitlenerek taşınır.",
    highlights: [
      "Parça bazlı özel ambalaj malzemesi",
      "Kırılganlık durumuna göre taşıma sırası",
      "İsteğe bağlı sigorta kapsamı genişletme",
    ],
  },
  {
    slug: "para-kasasi-tasima",
    title: "Para Kasası Taşıma",
    short: "Ağır ve hassas kasalar için uygun ekipmanla taşıma.",
    icon: "lock",
    heroLead:
      "Kasanın ağırlığı ve boyutu önceden değerlendirilir; taşıma için uygun ekipman ve personel sayısı buna göre planlanır.",
    highlights: [
      "Ağırlık/boyut bazlı ekipman planlaması",
      "Bina giriş ve asansör uygunluğu önceden kontrol edilir",
      "Kurumsal müşteriler için randevulu operasyon",
    ],
  },
  {
    slug: "muze-tasima",
    title: "Müze ve Sanat Eseri Taşıma",
    short: "Kurumsal koleksiyonlar için hassas, kayıt altında taşıma.",
    icon: "landmark",
    heroLead:
      "Her eser için ayrı taşıma planı çıkarılır; süreç kurumun belirlediği koruma standartlarına göre yürütülür.",
    highlights: [
      "Eser bazlı ambalaj ve taşıma planı",
      "Kurumsal sözleşme ve raporlama",
      "İklim ve nem hassasiyeti olan parçalar için özel önlem",
    ],
  },
  {
    slug: "uluslararasi-ev-tasima",
    title: "Uluslararası Ev Taşıma",
    short: "Yurt dışına veya yurt dışından planlı taşınma süreci.",
    icon: "globe2",
    heroLead:
      "Gümrük ve lojistik süreci taşımadan önce netleştirilir; eşyalarınız tek bir koordinasyon üzerinden yönetilir.",
    highlights: [
      "Gümrük süreciyle uyumlu ambalaj standardı",
      "Varış ülkesine göre güzergah planlama",
      "Tek noktadan koordinasyon",
    ],
  },
  {
    slug: "asansorlu-tasima",
    title: "Asansörlü Taşıma",
    short: "Merdiven kullanmadan, dış cepheden hızlı ve güvenli yükleme.",
    icon: "moveUp",
    heroLead:
      "Kat ve bina yapısına uygun asansör ekipmanıyla eşyalar merdivenden taşınmaz; hem süre hem hasar riski azalır.",
    highlights: [
      "Bina cephesine uygun ekipman seçimi",
      "Merdivenden taşımaya göre daha düşük hasar riski",
      "Özellikle büyük mobilya ve beyaz eşyada tercih edilir",
    ],
  },
  {
    slug: "piyano-tasima",
    title: "Piyano Taşıma",
    short: "Ağırlık merkezi ve hassasiyeti dikkate alınarak taşıma.",
    icon: "music2",
    heroLead:
      "Piyanonun tipi ve ağırlığı önceden değerlendirilir; taşıma için uygun ekipman ve yeterli personel planlanır.",
    highlights: [
      "Tip bazlı (kuyruklu / duvar) taşıma planı",
      "Özel piyano örtüsü ve sabitleme ekipmanı",
      "Yeni mekanda doğru konumlandırma",
    ],
  },
  {
    slug: "mobilya-tasima",
    title: "Mobilya Taşıma",
    short: "Tekil parça veya toplu mobilya taşıma ihtiyaçları.",
    icon: "sofa",
    heroLead:
      "İster tek bir koltuk, ister toplu bir mobilya grubu olsun, parça sayısına göre uygun araç ve ekip planlanır.",
    highlights: [
      "Parça bazlı fiyatlandırma seçeneği",
      "Söküm ve yeniden kurulum dahil",
      "Koruyucu örtü ile çizik/darbe önleme",
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
