// ⚠️ Bunlar yer tutucu (placeholder) numaralardır.
// Canlıya almadan önce gerçek müşteri telefon/WhatsApp numarasıyla değiştirin.

export const PHONE_DISPLAY = "0212 000 00 00";
export const PHONE_TEL = "tel:+902120000000";
export const WHATSAPP_NUMBER = "905320000000";
export const WHATSAPP_DISPLAY = "0532 000 00 00";
export const EMAIL = "bilgi@ornek-nakliyat.com.tr";
export const WORKING_HOURS = "Pazartesi – Pazar  08:00 – 20:00";

// ⚠️ Yer tutucu kuruluş yılı — gerçek müşteri verisiyle değiştirin.
export const FOUNDED_YEAR = 1998;
export const YEARS_EXPERIENCE = new Date().getFullYear() - FOUNDED_YEAR;

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WA_DEFAULT_MESSAGE =
  "Merhaba, taşınma planım için ücretsiz keşif/teklif almak istiyorum.";

export const WA_DEFAULT_LINK = waLink(WA_DEFAULT_MESSAGE);
