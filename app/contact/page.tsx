export default function ContactPage() {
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
}