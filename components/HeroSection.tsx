import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background pt-20 pb-16 lg:pt-28 lg:pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left z-10">
            <span className="inline-block py-1 px-4 rounded-full bg-[#d2b48c]/20 text-primary font-medium text-xs md:text-sm mb-6 border border-[#d2b48c]/40 shadow-sm">
              🧶 Gửi gắm yêu thương vào từng mũi len
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight font-serif text-primary">
              Tình Yêu Thủ Công <br className="hidden lg:block" />
              <span>
                Lumi Handmade
              </span>
            </h1>
            <p className="text-base md:text-lg text-primary/80 mb-8 max-w-2xl mx-auto lg:mx-0 font-sans leading-relaxed">
              Mỗi sản phẩm nhỏ xinh tại Lumi đều được chúng mình chăm chút kỹ lưỡng, gửi gắm trọn vẹn tình yêu thương. Lumi mong được đồng hành và cùng Bạn lan tỏa sự ấm áp từ những cuộn len nhỏ bé.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#download" className="inline-flex cursor-pointer justify-center items-center px-8 py-4 text-base font-semibold text-[#faf7f0] bg-primary hover:bg-primary-dark rounded-2xl shadow-md transition-all hover:-translate-y-0.5">
                <Download className="mr-2 h-5 w-5" />
                Nhận Chart móc len miễn phí
              </a>
              <a href="#workshop" className="inline-flex cursor-pointer justify-center items-center px-8 py-4 text-base font-semibold text-primary bg-transparent border-2 border-primary/30 hover:border-primary hover:bg-primary hover:text-[#faf7f0] rounded-2xl transition-all">
                Tham gia cùng Lumi
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </div>
            
            <div className="mt-10 flex items-center justify-center lg:justify-start gap-4">
              <div className="flex -space-x-3">
                {[
                  "https://i.pravatar.cc/100?img=1",
                  "https://i.pravatar.cc/100?img=5",
                  "https://i.pravatar.cc/100?img=9",
                  "https://i.pravatar.cc/100?img=12"
                ].map((src, i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-[#d2b48c] border-2 border-[#faf7f0] overflow-hidden relative shadow-sm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt={`Bạn yêu len ${i+1}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <p className="text-sm text-primary/70 font-sans">
                Đồng hành cùng <span className="font-bold text-primary">2,500+</span> Bạn yêu len trên khắp cả nước
              </p>
            </div>
          </div>
          
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -inset-1 bg-[#d2b48c]/30 rounded-3xl blur-sm opacity-60"></div>
            <div className="relative aspect-square md:aspect-[4/3] lg:aspect-[4/5] bg-[#faf7f0] rounded-3xl p-2 shadow-lg overflow-hidden border border-[#d2b48c]/20">
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <Image
                  src="/images/hero.png"
                  alt="Đồ handmade bằng len - Lumi Handmade"
                  fill
                  priority
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  placeholder="blur"
                  blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0MDAgNDAwIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZmFmN2YwIi8+PC9zdmc+"
                />
              </div>
            </div>
            
            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 bg-[#fefcef] border border-[#d2b48c]/40 p-3 rounded-2xl shadow-md animate-bounce" style={{ animationDuration: '4s' }}>
              <p className="font-bold text-primary text-base font-serif">100%</p>
              <p className="text-[10px] text-primary/60 font-sans font-medium">Tâm Huyết</p>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-[#fefcef] border border-[#d2b48c]/40 p-3 rounded-2xl shadow-md animate-bounce" style={{ animationDuration: '5s', animationDelay: '1.5s' }}>
              <div className="flex items-center gap-1 text-xs">
                <span className="text-yellow-600">⭐⭐⭐⭐⭐</span>
              </div>
              <p className="text-[10px] text-primary/60 font-sans font-medium mt-0.5">Sự Tỉ Mỉ</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
