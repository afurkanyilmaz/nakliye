export interface Testimonial {
  name: string;
  district: string;
  serviceTag: string;
  text: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    name: "Elif K.",
    district: "Kadıköy",
    serviceTag: "Evden Eve Nakliyat",
    text: "Keşif sırasında verilen plan, taşınma günü birebir uygulandı. Sürpriz bir ücretle karşılaşmadık.",
    rating: 5,
  },
  {
    name: "Murat T.",
    district: "Beşiktaş",
    serviceTag: "Ofis Taşıma",
    text: "Ofis taşımamızı hafta sonuna planladılar, pazartesi sabahı her şey yerli yerindeydi.",
    rating: 5,
  },
  {
    name: "Ayşe D.",
    district: "Üsküdar",
    serviceTag: "Asansörlü Taşıma",
    text: "Eski binamızda merdiven dardı, asansörlü ekip sayesinde hiçbir eşyamız çizilmeden taşındı.",
    rating: 5,
  },
  {
    name: "İbrahim Ş.",
    district: "Sarıyer",
    serviceTag: "Antika Taşıma",
    text: "Babamdan kalan antika dolabı özel ambalajla sardılar, taşıma boyunca hiç tedirgin olmadım.",
    rating: 5,
  },
  {
    name: "Selin A.",
    district: "Şişli",
    serviceTag: "Eşya Depolama",
    text: "Yeni ev teslimi gecikince eşyalarımızı bir ay depoladılar, süreç boyunca bilgilendirme aksamadı.",
    rating: 5,
  },
  {
    name: "Murat Ö.",
    district: "Ataşehir",
    serviceTag: "Piyano Taşıma",
    text: "Kuyruklu piyanomuzu taşıyacak ekip bulmak zordu, burada doğru ekipmanla sorunsuz hallettiler.",
    rating: 5,
  },
];
