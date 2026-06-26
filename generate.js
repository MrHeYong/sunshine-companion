const fs = require('fs');
const path = require('path');

// 定义所有要生成的文件和内容
const files = {
  // 1. package.json
  'package.json': JSON.stringify({
    name: 'sunshine-companion',
    version: '0.1.0',
    private: true,
    scripts: {
      dev: 'next dev',
      build: 'next build',
      start: 'next start',
      lint: 'next lint'
    },
    dependencies: {
      'next': '14.2.3',
      'react': '^18',
      'react-dom': '^18',
      'framer-motion': '^11.0.2',
      'next-i18next': '^15.3.0',
      'react-i18next': '^14.1.0',
      'i18next': '^23.10.0'
    },
    devDependencies: {
      '@types/node': '^20',
      '@types/react': '^18',
      '@types/react-dom': '^18',
      'autoprefixer': '^10.0.1',
      'eslint': '^8',
      'eslint-config-next': '14.2.3',
      'postcss': '^8',
      'tailwindcss': '^3.4.1',
      'typescript': '^5'
    }
  }, null, 2),

  // 2. next.config.js
  'next.config.js': `/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['your-oss-domain.aliyuncs.com'], // 替换你的OSS域名
  },
}

module.exports = nextConfig`,

  // 3. tailwind.config.js
  'tailwind.config.js': `/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'soft-pink': '#FFF0F5',
        'cream': '#FDF6E3',
        'rose-gold': '#E8A87C',
        'dark-charcoal': '#4A3A3A',
        'mid-gray': '#6B5B5B',
        'light-gray': '#A09090',
      }
    },
  },
  plugins: [],
}`,

  // 4. tsconfig.json
  'tsconfig.json': JSON.stringify({
    compilerOptions: {
      target: "ES2017",
      lib: ["dom", "dom.iterable", "esnext"],
      allowJs: true,
      skipLibCheck: true,
      strict: true,
      noEmit: true,
      esModuleInterop: true,
      module: "esnext",
      moduleResolution: "bundler",
      resolveJsonModule: true,
      isolatedModules: true,
      jsx: "preserve",
      incremental: true,
      plugins: [{ name: "next" }],
      paths: { "@/*": ["./*"] }
    },
    include: ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
    exclude: ["node_modules"]
  }, null, 2),

  // 5. postcss.config.js
  'postcss.config.js': `module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}`,

  // 6. app/globals.css
  'app/globals.css': `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    background-color: #FDF6E3;
    color: #4A3A3A;
  }
  h1, h2, h3 {
    font-family: 'Georgia', 'Times New Roman', serif;
    letter-spacing: 0.1em;
  }
}`,

  // 7. app/layout.tsx（根布局，含导航和页脚）
  'app/layout.tsx': `import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/lib/i18n";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "阳光伴侣 | 幻想造物",
  description: "她的一切，刚好都懂你 — 幻想造物（东莞）智能科技有限公司",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={inter.className}>
        <LanguageProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}`,

  // 8. app/page.tsx（首页全屏视频）
  'app/page.tsx': `import Link from "next/link";

export default function Home() {
  return (
    <div className="relative h-[calc(100vh-80px)] w-full overflow-hidden">
      {/* 全屏视频背景 - 请替换成你的阿里云OSS视频链接 */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
        poster="/poster.jpg"
      >
        <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
      </video>
      
      {/* 浅粉色遮罩 (主色调) */}
      <div className="absolute inset-0 bg-soft-pink opacity-40"></div>
      
      {/* 居中内容 */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <h1 className="text-5xl md:text-7xl font-light text-dark-charcoal tracking-[0.2em]">
          阳光伴侣
        </h1>
        <p className="mt-4 text-xl md:text-2xl text-mid-gray tracking-widest italic">
          "她的一切，刚好都懂你"
        </p>
        <Link
          href="/products"
          className="mt-10 px-10 py-3 border-2 border-rose-gold text-rose-gold hover:bg-rose-gold hover:text-white transition-all duration-500 tracking-[0.2em] text-sm uppercase"
        >
          探索系列
        </Link>
      </div>
    </div>
  );
}`,

  // 9. app/products/page.tsx（产品列表）
  'app/products/page.tsx': `import Image from "next/image";

const products = [
  { name: "星婉", desc: "温婉如水 · 知性伴侣", emoji: "✦" },
  { name: "墨兮", desc: "水墨意境 · 神秘东方", emoji: "✦" },
  { name: "墨涵", desc: "含蓄内敛 · 静待花开", emoji: "✦" },
  { name: "初瑶", desc: "初雪纯真 · 瑶台仙子", emoji: "✦" },
  { name: "暖棠", desc: "暖阳海棠 · 治愈新生", emoji: "✦" },
];

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-cream py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl text-center text-dark-charcoal mb-2 tracking-[0.2em]">在售系列</h2>
        <p className="text-center text-light-gray mb-16 tracking-widest text-sm">CURRENT COLLECTION</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {products.map((p) => (
            <div key={p.name} className="group cursor-pointer">
              <div className="aspect-[3/4] bg-soft-pink rounded-lg shadow-sm flex items-center justify-center overflow-hidden border border-white/80 transition-all duration-300 group-hover:shadow-lg group-hover:scale-[1.02]">
                {/* 此处替换为你的高清实拍图：<Image src="/products/xxx.jpg" alt={p.name} width={400} height={533} className="object-cover w-full h-full" /> */}
                <span className="text-rose-gold text-6xl font-thin opacity-60">{p.emoji}</span>
              </div>
              <h3 className="text-center text-xl text-dark-charcoal mt-4 tracking-[0.15em]">{p.name}</h3>
              <p className="text-center text-xs text-light-gray tracking-widest">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}`,

  // 10. app/contact/page.tsx（联系我们）
  'app/contact/page.tsx': `export default function ContactPage() {
  return (
    <div className="min-h-[70vh] bg-cream flex items-center justify-center px-6 py-20">
      <div className="max-w-2xl w-full bg-white/60 backdrop-blur-sm p-10 rounded-2xl shadow-sm border border-soft-pink">
        <h2 className="text-3xl text-dark-charcoal text-center mb-2 tracking-[0.2em]">联系我们</h2>
        <p className="text-center text-light-gray text-sm mb-8 tracking-widest">GET IN TOUCH</p>
        
        <div className="space-y-6 text-mid-gray">
          <div className="flex items-center gap-4 border-b border-soft-pink pb-4">
            <span className="text-rose-gold text-xl">📞</span>
            <a href="tel:13926474131" className="hover:text-rose-gold transition">13926474131</a>
          </div>
          <div className="flex items-center gap-4 border-b border-soft-pink pb-4">
            <span className="text-rose-gold text-xl">✉️</span>
            <a href="mailto:375442609@qq.com" className="hover:text-rose-gold transition">375442609@qq.com</a>
          </div>
          <div className="flex items-center gap-4 border-b border-soft-pink pb-4">
            <span className="text-rose-gold text-xl">📍</span>
            <span>东莞市桥头镇桥东路南六街2号201</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-rose-gold text-xl">🏢</span>
            <span>幻想造物（东莞）智能科技有限公司</span>
          </div>
        </div>
      </div>
    </div>
  );
}`,

  // 11. components/Navbar.tsx（导航+中英切换）
  'components/Navbar.tsx': `"use client";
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
}`,

  // 12. components/Footer.tsx（页脚+联系方式）
  'components/Footer.tsx': `export default function Footer() {
  return (
    <footer className="bg-soft-pink/60 border-t border-rose-gold/10 py-6 px-6 text-xs text-mid-gray">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="tracking-widest">幻想造物（东莞）智能科技有限公司</span>
          <span className="hidden md:inline">|</span>
          <span className="hidden md:inline">© 2026 All Rights Reserved</span>
        </div>
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-1">
          <a href="tel:13926474131" className="hover:text-rose-gold transition">📞 13926474131</a>
          <a href="mailto:375442609@qq.com" className="hover:text-rose-gold transition">✉️ 375442609@qq.com</a>
          <span className="hidden sm:inline">📍 东莞市桥头镇桥东路南六街2号201</span>
        </div>
      </div>
    </footer>
  );
}`,

  // 13. lib/i18n.ts（双语切换核心逻辑）
  'lib/i18n.ts': `"use client";
import React, { createContext, useContext, useState, ReactNode } from 'react';

type Locale = 'zh' | 'en';

const translations = {
  zh: {
    'nav.home': '首页',
    'nav.products': '产品',
    'nav.contact': '联系',
  },
  en: {
    'nav.home': 'Home',
    'nav.products': 'Products',
    'nav.contact': 'Contact',
  }
};

interface LanguageContextType {
  locale: Locale;
  toggleLocale: () => void;
  t: (key: keyof typeof translations.zh) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('zh');

  const toggleLocale = () => {
    setLocale(prev => prev === 'zh' ? 'en' : 'zh');
  };

  const t = (key: keyof typeof translations.zh) => {
    return translations[locale][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ locale, toggleLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}`,

  // 14. 占位文件 public/.gitkeep
  'public/.gitkeep': '',
};

// 执行写入
Object.entries(files).forEach(([filePath, content]) => {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(filePath, content);
  console.log(`✅ 已生成: ${filePath}`);
});

console.log('\n🎉 所有文件生成完毕！');
console.log('📦 接下来运行:');
console.log('  npm install');
console.log('  npm run dev');
console.log('🌐 然后打开 http://localhost:3000 即可预览');
console.log('\n💡 温馨提示:');
console.log('  1. 把首页视频链接换成你的阿里云OSS视频地址');
console.log('  2. 把产品图片放到 public/products/ 下并修改 page.tsx');
console.log('  3. Logo放到 public/logo.png 并修改 Navbar.tsx');