import Image from "next/image";

export default function StorySection() {
  return (
    <section id="story" className="py-20 bg-background border-t border-[#d2b48c]/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Image Side */}
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-1 bg-[#d2b48c]/20 rounded-3xl blur-sm"></div>
            <div className="relative aspect-[4/3] bg-white rounded-3xl p-2 shadow-md overflow-hidden border border-[#d2b48c]/20">
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <Image
                  src="/images/story.png"
                  alt="Đôi bàn tay tỉ mỉ đan len tại Lumi Handmade"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  placeholder="blur"
                  blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0MDAgNDAwIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZmFmN2YwIi8+PC9zdmc+"
                />
              </div>
            </div>
            
            {/* Soft Overlay Label */}
            <div className="absolute -bottom-4 -right-4 bg-[#fefcef] border border-[#d2b48c]/40 px-5 py-3 rounded-2xl shadow-md">
              <p className="text-xs text-primary/60 font-medium">Bởi đôi tay vụng về nhưng đong đầy</p>
              <p className="font-bold text-primary text-sm font-serif">Tình yêu & Sự kiên nhẫn</p>
            </div>
          </div>

          {/* Text Side */}
          <div className="order-1 lg:order-2 space-y-6">
            <span className="inline-block py-1 px-3 rounded-full bg-[#d2b48c]/20 text-primary font-medium text-xs md:text-sm border border-[#d2b48c]/40">
              🌱 Góc nhỏ của chúng mình
            </span>
            
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-primary leading-tight">
              Kể Bạn Nghe Về Câu Chuyện Của Lumi...
            </h2>
            
            <div className="space-y-4 text-primary/80 font-sans leading-relaxed">
              <p>
                Chào Bạn, cảm ơn Bạn đã dừng chân ở đây. Lumi Handmade bắt đầu chỉ từ một vài cuộn len đầy màu sắc xếp gọn gàng trên kệ và niềm yêu thích đan móc của một nhóm bạn nhỏ. Với chúng mình, đan len không chỉ đơn thuần là việc nối những sợi chỉ lại với nhau, mà là cách chúng mình chậm lại giữa cuộc sống hối hả này.
              </p>
              <p>
                Mỗi sản phẩm nhỏ tại Lumi – từ những chiếc móc khóa xinh xinh đến những chú gấu bông mũm mĩm – đều được chúng mình tự tay làm thủ công. Chúng mình tỉ mỉ chọn từng sợi len mềm mại, chăm chút cho từng mũi móc và nhồi bông thật đầy đặn để khi cầm trên tay, Bạn sẽ cảm nhận được trọn vẹn sự ấm áp.
              </p>
              <p>
                Chúng mình tin rằng, những món quà thủ công mang trong mình một tâm hồn riêng. Sự không hoàn hảo một cách hoàn hảo của từng mũi đan chính là nét độc bản mà không một chiếc máy công nghiệp nào có thể thay thế được. Lumi mong rằng sản phẩm của tụi mình sẽ đem lại một nụ cười nhẹ cho Bạn hoặc người thương yêu của Bạn.
              </p>
            </div>
            
            <div className="pt-2">
              <a 
                href="#download" 
                className="inline-flex justify-center items-center px-6 py-3 text-sm font-semibold text-[#faf7f0] bg-primary hover:bg-primary-dark rounded-2xl shadow-md transition-all hover:-translate-y-0.5"
              >
                Ghé xem các mẫu len xinh xắn
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
