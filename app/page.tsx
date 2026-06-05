import HeroSection from "@/components/HeroSection";
import StorySection from "@/components/StorySection";
import BenefitsSection from "@/components/BenefitsSection";
import FeaturedProducts from "@/components/FeaturedProducts";
import VideoSection from "@/components/VideoSection";
import Minigame from "@/components/Minigame";
import CountdownForm from "@/components/CountdownForm";
import TestimonialsSection from "@/components/TestimonialsSection";
import InternalLinks from "@/components/InternalLinks";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import Script from "next/script";
import Image from "next/image";

export default function Home() {
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "headline": "Tình Yêu Thủ Công Lumi Handmade",
        "description": "Mỗi sản phẩm đều mang sự chăm chút kỹ lưỡng, tỉ mỉ và chứa đựng cả một bầu trời tâm huyết.",
        "author": {
          "@type": "Organization",
          "name": "Lumi Handmade"
        },
        "publisher": {
          "@type": "Organization",
          "name": "Lumi Handmade",
          "logo": {
            "@type": "ImageObject",
            "url": "https://lumihandmade.id.vn/logo.jpg"
          }
        }
      },
      {
        "@type": "Event",
        "name": "Workshop Đan Len Cuối Tuần",
        "startDate": new Date(new Date().setDate(new Date().getDate() + (6 - new Date().getDay() + 7) % 7)).toISOString(), // Next Saturday
        "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
        "eventStatus": "https://schema.org/EventScheduled",
        "location": {
          "@type": "Place",
          "name": "Lumi Handmade Studio",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "107A Thanh Niên",
            "addressLocality": "Quy Nhơn Nam",
            "addressRegion": "Gia Lai",
            "addressCountry": "VN"
          }
        },
        "description": "Tham gia cùng cộng đồng Lumi Handmade để tự tay đan chú gấu bông đầu tiên của bạn.",
        "organizer": {
          "@type": "Organization",
          "name": "Lumi Handmade",
          "url": "https://lumihandmade.id.vn"
        }
      }
    ]
  };

  return (
    <>
      <Script id="schema-markup" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }} />
      
      <Header />
      
      <main className="min-h-screen">
        <HeroSection />
        <StorySection />
        <BenefitsSection />
        <FeaturedProducts />
        <VideoSection />
        <Minigame />
        <CountdownForm />
        <TestimonialsSection />
        <InternalLinks />
        
        {/* Location Map */}
        <section className="w-full bg-[#fefcef] border-t border-[#d2b48c]/20" id="location">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1087.4640765868326!2d109.20935118923188!3d13.76191368543035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x316f6da2764baa65%3A0xc43c8fee02505f3d!2zVHLGsOG7nW5nIENhbyDEkeG6s25nIEZQVCBQb2x5dGVjaG5pYw!5e0!3m2!1svi!2s!4v1780690578271!5m2!1svi!2s" 
            width="100%" 
            height="450" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </section>
      </main>

      {/* Simple Footer with Logo */}
      <footer className="bg-background py-10 border-t border-[#d2b48c]/20 text-center text-primary text-sm">
        <div className="container mx-auto flex flex-col items-center justify-center">
          <div className="relative w-20 h-20 mb-4 rounded-full overflow-hidden border-2 border-[#d2b48c]/30">
             <Image 
               src="/images/logo.jpg" 
               alt="Lumi Handmade Crochet Logo Footer" 
               fill 
               className="object-cover"
             />
          </div>
          <p className="font-sans">© 2026 <a href="https://lumihandmade.id.vn/" target="_blank" rel="noopener noreferrer" className="font-bold hover:text-primary transition-colors">Lumi Handmade</a>. Tất cả đều được làm bằng 💖.</p>
        </div>
      </footer>
      
      <ScrollToTop />
    </>
  );
}
