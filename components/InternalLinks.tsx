import Link from "next/link";
import { BookOpen, ShoppingBag, Users, FileText } from "lucide-react";

export default function InternalLinks() {
  const links = [
    {
      title: "Học đan căn bản",
      description: "Dành cho người mới bắt đầu",
      icon: <BookOpen className="w-6 h-6" />,
      href: "#",
      color: "bg-[#d2b48c]/20 text-primary",
    },
    {
      title: "Góc mua sợi len",
      description: "Nguyên liệu tuyển chọn",
      icon: <ShoppingBag className="w-6 h-6" />,
      href: "#",
      color: "bg-[#d2b48c]/20 text-primary",
    },
    {
      title: "Cộng đồng của Lumi",
      description: "Nơi chia sẻ thành quả",
      icon: <Users className="w-6 h-6" />,
      href: "#",
      color: "bg-[#d2b48c]/20 text-primary",
    },
    {
      title: "Trang Blog nhỏ",
      description: "Mẹo nhỏ hay đan móc",
      icon: <FileText className="w-6 h-6" />,
      href: "#",
      color: "bg-[#d2b48c]/20 text-primary",
    }
  ];

  return (
    <section id="links" className="py-20 bg-background border-t border-[#d2b48c]/20">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-serif text-primary mb-4">Góc Nhỏ Của Lumi</h2>
          <p className="text-primary/80 max-w-2xl mx-auto font-sans leading-relaxed text-sm md:text-base">
            Khám phá thêm các bài viết hay và cộng đồng ấm áp để hành trình đan len của Bạn thêm phần thú vị nha.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {links.map((link, index) => (
            <Link 
              key={index}
              href={link.href}
              className="group cursor-pointer p-6 bg-[#fefcef] rounded-3xl border border-[#d2b48c]/30 shadow-sm hover:border-primary/30 hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${link.color}`}>
                {link.icon}
              </div>
              <h3 className="text-lg font-bold font-serif text-primary mb-1 group-hover:text-primary-dark transition-colors">{link.title}</h3>
              <p className="text-xs md:text-sm text-primary/60 font-sans">{link.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
