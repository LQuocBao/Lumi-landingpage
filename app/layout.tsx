import type { Metadata } from "next";
import { Inter, Noto_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "vietnamese"], variable: "--font-inter" });
const notoSerif = Noto_Serif({ subsets: ["latin", "vietnamese"], variable: "--font-noto-serif" });

export const metadata: Metadata = {
  title: "Tặng Chart Móc Len Miễn Phí – Lumi Handmade 2026",
  description: "Ghé chơi cùng Lumi Handmade để nhận các mẫu chart móc len miễn phí và tham gia những buổi workshop ấm áp vào cuối tuần nhé.",
  metadataBase: new URL('https://lumihandmade.id.vn'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Tặng Chart Móc Len Miễn Phí – Lumi Handmade 2026",
    description: "Ghé chơi cùng Lumi Handmade để nhận các mẫu chart móc len miễn phí và tham gia những buổi workshop ấm áp vào cuối tuần nhé.",
    url: 'https://lumihandmade.id.vn',
    siteName: 'Lumi Handmade',
    images: [
      {
        url: '/images/logo.jpg',
        width: 1200,
        height: 630,
        alt: 'Đồ handmade bằng len - Lumi Handmade',
      },
    ],
    locale: 'vi_VN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={`${inter.variable} ${notoSerif.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
