import { Phone, MessageCircle, FileText } from "lucide-react";
import Link from "next/link";
import { PHONE_TEL, WA_DEFAULT_LINK } from "@/lib/constants";

export default function StickyMobileCTA() {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-navy-100 bg-white/95 backdrop-blur-md shadow-[0_-8px_24px_-12px_rgba(14,27,46,0.25)] pb-[env(safe-area-inset-bottom)]">
      <div className="grid grid-cols-3 gap-1.5 px-2.5 pt-2 pb-2">
        <a
          href={PHONE_TEL}
          className="flex flex-col items-center justify-center gap-0.5 py-2 rounded-lg bg-navy-900 text-white text-[0.7rem] font-semibold active:scale-[0.97] transition-transform"
        >
          <Phone className="w-4 h-4" strokeWidth={2.4} />
          Ara
        </a>
        <a
          href={WA_DEFAULT_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 py-2 rounded-lg bg-white text-navy-900 border-2 border-navy-900 text-[0.7rem] font-semibold active:scale-[0.97] transition-transform"
        >
          <MessageCircle className="w-4 h-4" strokeWidth={2.4} />
          WhatsApp
        </a>
        <Link
          href="/teklif-al"
          className="flex flex-col items-center justify-center gap-0.5 py-2 rounded-lg bg-gold-500 text-navy-900 text-[0.7rem] font-semibold active:scale-[0.97] transition-transform"
        >
          <FileText className="w-4 h-4" strokeWidth={2.4} />
          Teklif Al
        </Link>
      </div>
    </div>
  );
}
