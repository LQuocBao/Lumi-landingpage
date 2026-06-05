import { HeartPulse, Gift, Sparkles } from "lucide-react";

export default function BenefitsSection() {
  const benefits = [
    {
      icon: <HeartPulse className="h-8 w-8 text-primary" />,
      title: "Chăm Chút Kỹ Lưỡng",
      description: "Từng mũi đan móc nhỏ đều được Lumi tỉ mỉ trau chuốt, để mang tới cho Bạn những sản phẩm tinh tế và bền bỉ nhất."
    },
    {
      icon: <Gift className="h-8 w-8 text-primary" />,
      title: "Quà Tặng Ấm Áp",
      description: "Hơn cả một món quà thông thường, đó là thông điệp yêu thương nhỏ bé mà Bạn gửi gắm tới những người trân quý."
    },
    {
      icon: <Sparkles className="h-8 w-8 text-primary" />,
      title: "Vẻ Đẹp Độc Bản",
      description: "Vì được làm hoàn toàn bằng tay, mỗi món đồ của Lumi đều mang một cá tính riêng và là độc bản dành riêng cho Bạn."
    }
  ];

  return (
    <section className="py-20 bg-background border-t border-[#d2b48c]/20">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-primary mb-4">Giá Trị Từ Bàn Tay Nhỏ</h2>
          <p className="text-primary/80 max-w-2xl mx-auto font-sans leading-relaxed">
            Tại Lumi Handmade, chúng mình tin rằng nghệ thuật móc len không chỉ tạo ra những đồ vật nhỏ xinh, mà còn là nhịp cầu dệt nên tình yêu đong đầy giữa Bạn và người thương.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="p-8 rounded-3xl bg-[#fefcef] border border-[#d2b48c]/30 hover:border-primary/40 hover:shadow-md transition-all duration-300 group">
              <div className="w-16 h-16 rounded-2xl bg-[#d2b48c]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold font-serif text-primary mb-3">{benefit.title}</h3>
              <p className="text-primary/70 leading-relaxed font-sans text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
