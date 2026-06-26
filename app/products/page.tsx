import Image from "next/image";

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
}