"use client";

import { useState, useEffect } from "react";
import { Calendar, MapPin, Clock } from "lucide-react";

export default function CountdownForm() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const [formData, setFormData] = useState({ name: "", email: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    // Set target date to next Saturday at 9 AM
    const now = new Date();
    const targetDate = new Date();
    targetDate.setDate(now.getDate() + (6 - now.getDay() + 7) % 7); // Next Saturday
    targetDate.setHours(9, 0, 0, 0);
    
    // If it's already past 9 AM this Saturday, set for next Saturday
    if (now > targetDate) {
      targetDate.setDate(targetDate.getDate() + 7);
    }

    const interval = setInterval(() => {
      const difference = targetDate.getTime() - new Date().getTime();
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      } else {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setIsSubmitted(true);
      // Here you would typically send data to your API
    }
  };

  const TimeUnit = ({ value, label }: { value: number, label: string }) => (
    <div className="flex flex-col items-center">
      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#faf7f0] rounded-2xl shadow-sm flex items-center justify-center mb-2 border border-[#d2b48c]/30">
        <span className="text-2xl sm:text-3xl font-bold text-primary font-mono">
          {value.toString().padStart(2, '0')}
        </span>
      </div>
      <span className="text-xs sm:text-sm font-medium text-primary/60 uppercase tracking-wider font-sans">{label}</span>
    </div>
  );

  return (
    <section className="py-24 bg-background border-t border-[#d2b48c]/20" id="workshop">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="bg-[#fefcef] rounded-3xl p-8 md:p-12 lg:p-16 border border-[#d2b48c]/30 shadow-sm relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
            
            {/* Event Info & Countdown */}
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-primary font-serif leading-tight">
                Workshop Cuối Tuần: <br className="hidden sm:block" />
                <span>Móc Len Cơ Bản</span>
              </h2>
              <p className="text-base md:text-lg text-primary/80 mb-8 font-sans leading-relaxed">
                Lumi chuẩn bị mọi thứ sẵn sàng rồi, chỉ còn đợi Bạn ghé chơi thôi đó! Hãy đến tham gia cùng cộng đồng Lumi để tự tay đan những chú gấu bông nhỏ xinh đầu tiên nha.
              </p>
              
              <div className="flex flex-col space-y-4 mb-10">
                <div className="flex items-center text-primary bg-[#faf7f0]/70 border border-[#d2b48c]/20 w-full sm:w-fit px-4 py-2 rounded-2xl">
                  <Calendar className="w-5 h-5 mr-3 flex-shrink-0 text-primary" />
                  <span className="font-medium font-sans text-sm">từ thứ 2 đến thứ 7 hàng tuần</span>
                </div>
                <div className="flex items-center text-primary bg-[#faf7f0]/70 border border-[#d2b48c]/20 w-full sm:w-fit px-4 py-2 rounded-2xl">
                  <Clock className="w-5 h-5 mr-3 flex-shrink-0 text-primary" />
                  <span className="font-medium font-sans text-sm">7 giờ 15 AM đến 8 giờ 45PM</span>
                </div>
                <div className="flex items-center text-primary bg-[#faf7f0]/70 border border-[#d2b48c]/20 w-full sm:w-fit px-4 py-2 rounded-2xl">
                  <MapPin className="w-5 h-5 mr-3 flex-shrink-0 text-primary" />
                  <span className="font-medium font-sans text-sm">107A Thanh Niên, Quy Nhơn Nam, Gia Lai, Việt Nam</span>
                </div>
              </div>

              <div className="flex gap-4 sm:gap-6 justify-center sm:justify-start">
                <TimeUnit value={timeLeft.days} label="Ngày" />
                <div className="text-2xl font-bold text-primary/30 mt-4 sm:mt-6">:</div>
                <TimeUnit value={timeLeft.hours} label="Giờ" />
                <div className="text-2xl font-bold text-primary/30 mt-4 sm:mt-6">:</div>
                <TimeUnit value={timeLeft.minutes} label="Phút" />
                <div className="text-2xl font-bold text-primary/30 mt-4 sm:mt-6">:</div>
                <TimeUnit value={timeLeft.seconds} label="Giây" />
              </div>
            </div>

            {/* Registration Form */}
            <div className="bg-[#faf7f0] rounded-3xl p-8 shadow-sm border border-[#d2b48c]/30">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-[#d2b48c]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-primary font-serif mb-2">Đăng Ký Thành Công!</h3>
                  <p className="text-primary/80 font-sans text-sm">Lumi đã nhận được thông tin và gửi thư xác nhận qua email cho Bạn rồi nè. Hẹn sớm gặp Bạn nha!</p>
                </div>
              ) : (
                <>
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-primary font-serif mb-2">Giữ chỗ cùng Lumi</h3>
                    <p className="text-xs text-primary/60 font-sans">Chúng mình chỉ giới hạn 20 Bạn mỗi buổi để chăm sóc tốt nhất</p>
                  </div>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-primary/80 mb-1 font-sans">Họ và tên</label>
                      <input
                        type="text"
                        id="name"
                        required
                        className="w-full px-4 py-3 rounded-2xl border border-[#d2b48c]/40 bg-[#faf7f0] focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all font-sans text-sm"
                        placeholder="VD: Nguyễn Văn A"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-primary/80 mb-1 font-sans">Email liên hệ</label>
                      <input
                        type="email"
                        id="email"
                        required
                        className="w-full px-4 py-3 rounded-2xl border border-[#d2b48c]/40 bg-[#faf7f0] focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all font-sans text-sm"
                        placeholder="VD: email@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full cursor-pointer py-3.5 bg-primary hover:bg-primary-dark text-[#faf7f0] font-bold rounded-2xl shadow-sm transition-all hover:-translate-y-0.5 font-sans text-sm"
                    >
                      Đăng ký tham gia ngay
                    </button>
                    <p className="text-[10px] text-center text-primary/50 mt-4 font-sans leading-relaxed">
                      Chúng mình cam kết bảo mật thông tin và không gửi spam làm phiền Bạn đâu nè.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
          
          {/* Background patterns */}
          <div className="absolute top-0 right-0 p-32 opacity-[0.03] pointer-events-none">
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <path fill="#4a2e2b" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,81.3,-46.3C90.8,-33.5,96.8,-18.1,96.5,-3.1C96.2,12,89.5,26.7,80.3,39.6C71.1,52.4,59.3,63.5,45.8,71.7C32.3,80,17.2,85.5,1.5,83.1C-14.2,80.7,-29.4,70.5,-42.6,61.4C-55.8,52.2,-67,44,-74.6,32.4C-82.2,20.8,-86.2,5.7,-84.9,-8.8C-83.6,-23.4,-77.1,-37.4,-67.4,-48.5C-57.7,-59.5,-44.8,-67.7,-31.6,-74.3C-18.4,-81,-4.9,-86,5.3,-83C15.6,-80,30.5,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
