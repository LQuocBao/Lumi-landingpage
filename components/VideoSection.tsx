import { PlayCircle } from "lucide-react";

export default function VideoSection() {
  return (
    <section id="process" className="py-20 bg-background text-primary border-t border-[#d2b48c]/20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[600px] h-[600px] bg-[#d2b48c]/10 rounded-full filter blur-[100px] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-serif mb-4 text-primary">Quá Trình Tạo Ra Một Sản Phẩm</h2>
          <p className="text-primary/80 max-w-2xl mx-auto font-sans leading-relaxed text-sm md:text-base">
            Cùng ngắm nhìn cách đôi bàn tay tỉ mỉ nhà Lumi nâng niu và dệt nên từng mũi móc, biến những sợi len mộc mạc thành những người bạn nhỏ đáng yêu đong đầy tình cảm.
          </p>
        </div>

        {/* Real YouTube Video Embed */}
        <div className="relative aspect-video bg-white rounded-3xl overflow-hidden shadow-md border border-[#d2b48c]/30">
          <iframe 
            width="100%" 
            height="100%" 
            src="https://www.youtube.com/embed/i-uxVA6vySI" 
            title="Hướng dẫn móc len cơ bản" 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            referrerPolicy="strict-origin-when-cross-origin" 
            allowFullScreen
            className="absolute inset-0"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
