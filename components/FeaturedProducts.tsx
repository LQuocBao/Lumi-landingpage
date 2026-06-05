import Image from "next/image";
import { Download } from "lucide-react";

export default function FeaturedProducts() {
  const products = [
    {
      id: 1,
      title: "Bé Gấu Dâu Dễ Thương",
      level: "Dễ",
      image: "/images/bear.png",
    },
    {
      id: 2,
      title: "Thỏ Bông Tai Dài",
      level: "Trung bình",
      image: "/images/bunny.png",
    },
    {
      id: 3,
      title: "Chú Cáo Cam Mùa Thu",
      level: "Khó",
      image: "/images/fox.png",
    }
  ];

  return (
    <section className="py-20 bg-background border-t border-[#d2b48c]/20" id="download">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <span className="inline-block py-1 px-4 rounded-full bg-[#d2b48c]/20 text-primary font-medium text-xs md:text-sm mb-4 border border-[#d2b48c]/40">
            🎁 Tình Yêu Handmade
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-primary mb-4">Mẫu Móc Len Cho Bạn</h2>
          <p className="text-primary/80 max-w-2xl mx-auto font-sans leading-relaxed">
            Khám phá những chart móc len được nhiều Bạn yêu thích nhất tại Lumi. Chúng mình đã chuẩn bị sẵn hướng dẫn chi tiết để Bạn có thể tự tay đan tặng bản thân hoặc người thương.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group rounded-3xl overflow-hidden bg-[#fefcef] border border-[#d2b48c]/30 hover:border-primary/40 hover:shadow-md transition-all duration-300">
              <div className="relative aspect-square overflow-hidden bg-[#faf7f0]">
                <Image
                  src={product.image}
                  alt={`Đồ handmade bằng len - ${product.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  placeholder="blur"
                  blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0MDAgNDAwIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZmFmN2YwIi8+PC9zdmc+"
                />
                <div className="absolute top-4 right-4 bg-[#fefcef]/90 backdrop-blur-sm px-3 py-1 rounded-2xl text-[10px] md:text-xs font-bold text-primary border border-[#d2b48c]/20">
                  Mức độ: {product.level}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold font-serif text-primary mb-2">{product.title}</h3>
                <p className="text-[#4a2e2b]/70 text-sm mb-6 font-sans">Sản phẩm được tụi mình thiết kế và hướng dẫn với tất cả tình yêu thương gửi gắm.</p>
                <button className="w-full cursor-pointer py-3 bg-[#d2b48c]/20 hover:bg-[#d2b48c]/35 text-primary font-bold rounded-2xl transition-colors flex items-center justify-center font-sans text-sm">
                  <Download className="w-4 h-4 mr-2" />
                  Nhận Chart móc len miễn phí
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
