import Link from "next/link";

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
}