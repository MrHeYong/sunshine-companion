"use client";
import Link from "next/link";
import Image from "next/image";
import { useLanguage, translations } from "@/lib/i18n";

export default function Navbar() {
  const { locale, toggleLocale, t } = useLanguage();

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-soft-pink/40 px-6 h-20 flex items-center justify-between">
      <Link href="/" className="flex items-center gap-3">
        {/* 替换为你的Logo: <Image src="/logo.png" alt="Logo" width={40} height={40} /> */}
        <div className="w-10 h-10 bg-rose-gold rounded-full flex items-center justify-center text-white text-xs font-bold tracking-widest">
          幻
        </div>
        <span className="text-dark-charcoal font-bold tracking-widest text-sm hidden sm:block">
          幻想造物
        </span>
      </Link>

      <div className="flex items-center gap-6 md:gap-10 text-sm tracking-widest text-mid-gray">
        <Link href="/" className="hover:text-rose-gold transition">{t('nav.home')}</Link>
        <Link href="/products" className="hover:text-rose-gold transition">{t('nav.products')}</Link>
        <Link href="/contact" className="hover:text-rose-gold transition">{t('nav.contact')}</Link>
        
        <button 
          onClick={toggleLocale}
          className="ml-2 px-3 py-1 border border-rose-gold/40 text-rose-gold text-xs rounded-full hover:bg-rose-gold hover:text-white transition-all"
        >
          {locale === 'zh' ? 'EN' : '中文'}
        </button>
      </div>
    </nav>
  );
}