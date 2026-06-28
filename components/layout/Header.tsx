"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, Menu, X } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/constants";

const navLinks = [
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/bolgeler", label: "Bölgeler" },
  { href: "/blog", label: "Blog" },
  { href: "/kurumsal/hakkimizda", label: "Kurumsal" },
  { href: "/iletisim", label: "İletişim" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-navy-900 text-white">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="font-display font-semibold text-lg tracking-tight shrink-0">
          Örnek<span className="text-gold-500"> Nakliyat</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7 font-body text-sm text-navy-100">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-gold-500 transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4 shrink-0">
          <a
            href={PHONE_TEL}
            className="flex items-center gap-2 text-sm font-mono text-navy-100 hover:text-gold-500 transition-colors"
          >
            <Phone className="w-4 h-4" strokeWidth={2.2} />
            {PHONE_DISPLAY}
          </a>
          <Link
            href="/teklif-al"
            className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-gold-500 text-navy-900 font-semibold text-sm hover:bg-gold-400 transition-colors"
          >
            Teklif Al
          </Link>
        </div>

        <button
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden p-2 -mr-2 text-white"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-white/10 bg-navy-900 px-5 py-4">
          <nav className="flex flex-col gap-3.5 font-body text-[0.95rem]">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-navy-100 hover:text-gold-500 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5">
            <a
              href={PHONE_TEL}
              className="flex items-center justify-center gap-2 py-2.5 rounded-lg border border-white/20 text-sm font-mono"
            >
              <Phone className="w-4 h-4" strokeWidth={2.2} />
              {PHONE_DISPLAY}
            </a>
            <Link
              href="/teklif-al"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center py-2.5 rounded-lg bg-gold-500 text-navy-900 font-semibold text-sm"
            >
              Teklif Al
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
