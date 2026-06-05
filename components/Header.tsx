"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Câu chuyện", href: "#story" },
    { name: "Mẫu len", href: "#download" },
    { name: "Quá trình", href: "#process" },
    { name: "Minigame", href: "#minigame" },
    { name: "Workshop", href: "#workshop" },
    { name: "Lời nhắn", href: "#testimonials" },
    { name: "Khám phá", href: "#links" },
  ];

  return (
    <header className="w-full bg-background border-b border-[#d2b48c]/30 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          {/* Left: Logo */}
          <Link href="/" className="flex items-center cursor-pointer hover:opacity-80 transition-opacity h-full py-1">
            <div className="relative w-12 h-12 md:w-14 md:h-14 flex-shrink-0 rounded-full overflow-hidden border-2 border-[#d2b48c]/30 shadow-sm">
              <Image
                src="/images/logo.jpg"
                alt="Lumi Handmade Crochet Logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <span className="font-serif text-xl font-bold text-primary ml-3 hidden sm:block">Lumi Handmade</span>
          </Link>

          {/* Right: Menu Desktop */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-primary/90 cursor-pointer font-medium hover:text-primary transition-colors font-sans whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center gap-3 ml-2">
              <a 
                href="https://lumihandmade.id.vn/" 
                target="_blank" rel="noopener noreferrer"
                className="px-5 py-2.5 bg-transparent cursor-pointer text-primary border border-primary font-medium rounded-full hover:bg-primary/5 transition-all text-sm whitespace-nowrap"
              >
                🏠 Lumi nè
              </a>
              <a 
                href="#download" 
                className="px-5 py-2.5 bg-primary cursor-pointer text-[#faf7f0] font-medium rounded-full hover:bg-primary-dark transition-all shadow-md text-sm whitespace-nowrap"
              >
                Nhận Chart
              </a>
            </div>
          </nav>
          
          {/* Mobile Menu Icon */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden cursor-pointer text-primary p-2 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#faf7f0] border-b border-[#d2b48c]/30 py-4 px-6 animate-in slide-in-from-top duration-300">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-primary/90 font-medium hover:text-primary py-2 transition-colors font-sans border-b border-[#d2b48c]/10 last:border-0"
              >
                {link.name}
              </a>
            ))}
            <div className="flex flex-col gap-3 pt-3">
              <a 
                href="https://lumihandmade.id.vn/" 
                target="_blank" rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-full text-center py-2.5 bg-transparent text-primary border border-primary font-medium rounded-full hover:bg-primary/5 transition-all text-sm"
              >
                🏠 Lumi nè
              </a>
              <a 
                href="#download" 
                onClick={() => setIsOpen(false)}
                className="w-full text-center py-2.5 bg-primary text-[#faf7f0] font-medium rounded-full hover:bg-primary-dark transition-all shadow-md text-sm"
              >
                Nhận Chart
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
