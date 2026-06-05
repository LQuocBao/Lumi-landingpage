"use client";

import { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import { Gift, Lock, Unlock } from "lucide-react";

type Card = {
  id: number;
  isFlipped: boolean;
  isWinner: boolean;
};

export default function Minigame() {
  const [cards, setCards] = useState<Card[]>([]);
  const [hasWon, setHasWon] = useState(false);
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    // Initialize cards
    const initialCards = Array.from({ length: 6 }, (_, i) => ({
      id: i,
      isFlipped: false,
      isWinner: i === Math.floor(Math.random() * 6) // One winning card
    }));
    setCards(initialCards);
  }, []);

  const handleCardClick = (id: number) => {
    if (hasWon) return; // Stop if already won

    // Check if card is already flipped to avoid double counting
    const cardToFlip = cards.find(c => c.id === id);
    if (cardToFlip && !cardToFlip.isFlipped) {
      setAttempts(prev => prev + 1);
      
      if (cardToFlip.isWinner) {
        handleWin();
      }

      setCards(prev => prev.map(card => {
        if (card.id === id) {
          return { ...card, isFlipped: true };
        }
        return card;
      }));
    }
  };

  const handleWin = () => {
    setHasWon(true);
    // Fire confetti
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#f472b6', '#86efac', '#fef08a']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#f472b6', '#86efac', '#fef08a']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  const resetGame = () => {
    setHasWon(false);
    setAttempts(0);
    const initialCards = Array.from({ length: 6 }, (_, i) => ({
      id: i,
      isFlipped: false,
      isWinner: i === Math.floor(Math.random() * 6)
    }));
    setCards(initialCards);
  };

  return (
    <section className="py-20 bg-background border-t border-[#d2b48c]/20 relative overflow-hidden" id="minigame">
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <div className="text-center mb-12">
          <span className="inline-block py-1 px-4 rounded-full bg-[#d2b48c]/20 text-primary font-medium text-xs md:text-sm mb-4 border border-[#d2b48c]/40">
            🎁 Minigame Vui Nhộn
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-serif mb-4 text-primary">Lật Cuộn Len May Mắn</h2>
          <p className="text-primary/80 font-sans text-sm md:text-base leading-relaxed">
            Bạn thử chạm vào cuộn len xem sao nhé? Nếu tìm thấy chiếc nhãn may mắn, Lumi xin gửi tặng Bạn mã tải miễn phí mẫu <strong className="text-primary">Chart Len Thỏ Con Ấm Áp</strong> đặc biệt này.
          </p>
        </div>

        <div className="bg-[#fefcef] rounded-3xl p-8 md:p-12 shadow-md border border-[#d2b48c]/30">
          {hasWon ? (
            <div className="text-center py-10 animate-in fade-in zoom-in duration-500">
              <div className="w-20 h-20 bg-[#d2b48c]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Gift className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold font-serif text-primary mb-4">Món quà từ Lumi đã được mở ra! 🎉</h3>
              <p className="text-primary/80 mb-8 max-w-md mx-auto font-sans text-sm leading-relaxed">
                Thật tuyệt vời, Bạn đã tìm thấy chiếc nhãn may mắn rồi! Mã tải chart miễn phí của Bạn đây nè:
                <br />
                <span className="inline-block mt-4 px-6 py-3 bg-[#d2b48c]/20 text-primary text-xl md:text-2xl font-mono font-bold rounded-2xl border border-[#d2b48c]/50 tracking-wider">
                  LUMI2026
                </span>
              </p>
              <button 
                onClick={resetGame}
                className="text-primary cursor-pointer font-bold hover:underline font-sans text-sm"
              >
                Chạm thử lại
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-8">
                {cards.map((card) => (
                  <div 
                    key={card.id}
                    onClick={() => handleCardClick(card.id)}
                    className={`minigame-card cursor-pointer aspect-[3/4] md:aspect-square ${card.isFlipped ? 'flipped' : ''}`}
                  >
                    <div className="minigame-card-inner relative w-full h-full rounded-2xl shadow-sm">
                      {/* Front of card (faced down) */}
                      <div className="minigame-card-front absolute w-full h-full bg-[#faf7f0] rounded-2xl flex flex-col items-center justify-center border-2 border-[#d2b48c]/40 hover:border-primary transition-all">
                        <span className="text-4xl md:text-5xl mb-2">🧶</span>
                        <span className="text-[10px] md:text-xs text-primary/60 font-sans">Cuộn len</span>
                      </div>
                      
                      {/* Back of card (faced up) */}
                      <div className={`minigame-card-back absolute w-full h-full rounded-2xl flex items-center justify-center border-2 border-[#d2b48c]/30 ${card.isWinner ? 'bg-[#d2b48c]/20' : 'bg-[#faf7f0]/60'}`}>
                        {card.isWinner ? (
                          <div className="text-center p-1 md:p-2">
                            <Gift className="w-7 h-7 md:w-10 md:h-10 text-primary mx-auto mb-1 md:mb-2" />
                            <span className="text-primary font-bold text-[10px] md:text-sm font-serif leading-tight block">Nhãn May Mắn!</span>
                          </div>
                        ) : (
                          <div className="text-center opacity-40 p-1 md:p-2">
                            <Lock className="w-6 h-6 md:w-8 md:h-8 text-primary mx-auto mb-1 md:mb-2" />
                            <span className="text-primary font-medium text-[9px] md:text-xs font-sans leading-tight block">Hẹn Bạn cuộn khác</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-center text-primary/60 font-sans text-xs md:text-sm">
                Bạn đã thử {attempts} lần rồi đó. Tụi mình đang đợi Bạn mở chiếc nhãn may mắn...
              </p>
            </>
          )}
        </div>
      </div>
      
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-[#d2b48c]/5 rounded-full pointer-events-none filter blur-3xl opacity-60"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#d2b48c]/5 rounded-full pointer-events-none filter blur-3xl opacity-60"></div>
    </section>
  );
}
