export default function Footer() {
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
}