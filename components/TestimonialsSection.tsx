import { Quote } from "lucide-react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      quote: "Sản phẩm cầm rất chắc tay, len mềm mịn không bị xù lông chút nào. Mình mua bé gấu tặng bạn gái mà bả thích mê cứ ôm suốt thôi. Cảm ơn Lumi nhiều nghen!",
      author: "Bạn Minh Ánh",
      location: "Hà Nội"
    },
    {
      quote: "Được tặng một chiếc móc khóa nhỏ nhân dịp sinh nhật, nhìn từng mũi móc đều tăm tắp là biết các Bạn làm có tâm thế nào rồi. Nhất định sẽ ủng hộ Lumi dài dài.",
      author: "Bạn Thùy Dương",
      location: "Đà Nẵng"
    },
    {
      quote: "Mình tham gia workshop đan len của Lumi thứ 7 tuần trước, các bạn hướng dẫn kiên nhẫn cực kỳ. Đứa vụng về như mình mà cũng tự đan được bé thỏ bông mang về.",
      author: "Bạn Quốc Bảo",
      location: "TP.HCM"
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-background border-t border-[#d2b48c]/20">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <span className="inline-block py-1 px-4 rounded-full bg-[#d2b48c]/20 text-primary font-medium text-xs md:text-sm mb-4 border border-[#d2b48c]/40">
            💬 Góc Nhỏ Yêu Thương
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-primary mb-4">Lời Nhắn Từ Bạn Bè Của Lumi</h2>
          <p className="text-primary/80 max-w-2xl mx-auto font-sans leading-relaxed">
            Những lời nhắn gửi mộc mạc từ các Bạn ghé chơi là động lực to lớn nhất để chúng mình ngồi nắn nót từng mũi móc mỗi ngày.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div 
              key={index} 
              className="p-8 rounded-3xl bg-[#fefcef] border border-[#d2b48c]/30 shadow-sm flex flex-col justify-between hover:border-primary/30 transition-all duration-300 relative group"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-[#d2b48c]/30 group-hover:text-[#d2b48c]/50 transition-colors" />
              
              <blockquote className="text-primary/95 text-sm md:text-base italic font-sans leading-relaxed mb-6 z-10">
                "{t.quote}"
              </blockquote>
              
              <div className="border-t border-[#d2b48c]/20 pt-4">
                <p className="font-bold font-serif text-primary text-sm md:text-base">{t.author}</p>
                <p className="text-primary/50 font-sans text-xs mt-0.5">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
