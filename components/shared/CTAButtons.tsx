import Link from "next/link";
import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL, WA_DEFAULT_LINK } from "@/lib/constants";

export default function CTAButtons({
  align = "center",
  dark = false,
}: {
  align?: "center" | "left";
  dark?: boolean;
}) {
  const wrap = align === "center" ? "items-center text-center" : "items-start text-left";
  const subtleText = dark ? "text-navy-100" : "text-navy-500";
  const dividerText = dark ? "text-white/30" : "text-navy-100";
  const linkHover = dark ? "hover:text-gold-400" : "hover:text-gold-600";

  return (
    <div className={`flex flex-col ${wrap} gap-3.5`}>
      <Link
        href="/teklif-al"
        className="inline-flex items-center justify-center gap-2 py-4 px-7 rounded-xl bg-gold-500 text-navy-900 font-display font-semibold text-base sm:text-lg shadow-cta hover:bg-gold-400 active:scale-[0.98] transition-all w-full sm:w-auto"
      >
        Ücretsiz Keşif İste
        <ArrowRight className="w-4 h-4" strokeWidth={2.4} />
      </Link>

      <div className={`flex items-center gap-4 text-sm font-body ${subtleText}`}>
        <a href={PHONE_TEL} className={`inline-flex items-center gap-1.5 transition-colors ${linkHover}`}>
          <Phone className="w-4 h-4" strokeWidth={2.2} />
          {PHONE_DISPLAY}
        </a>
        <span className={dividerText}>veya</span>
        <a
          href={WA_DEFAULT_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 transition-colors ${linkHover}`}
        >
          <MessageCircle className="w-4 h-4" strokeWidth={2.2} />
          WhatsApp&apos;tan yazın
        </a>
      </div>
    </div>
  );
}
