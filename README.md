# 🧶 Lumi Handmade Landing Page - Hướng Dẫn Sử Dụng & Khởi Chạy

Chào mừng đến với dự án Landing Page mới của **Lumi Handmade** - Trang chia sẻ kiến thức, mẫu móc len (Crochet/Knitting) và gắn kết yêu thương bằng tay. Dự án được phát triển bằng Next.js (App Router) và Tailwind CSS.

Giao diện được thiết kế lại hoàn toàn theo phong cách **Mộc mạc, Ấm cúng, Đậm chất con người ("Human-touch")** dựa trên bảng màu ấm đặc trưng từ logo của Lumi Handmade.

---

## 🚀 1. Hướng Dẫn Khởi Chạy Dự Án

Để chạy trực tiếp Landing Page này trên máy tính của bạn, vui lòng thực hiện các bước sau:

### Yêu Cầu Cài Đặt
- **Node.js** (Khuyến nghị phiên bản 18.x trở lên)
- **npm** (Đã đi kèm khi cài đặt Node.js)

### Các Bước Thực Hiện
1. Mở Terminal (Command Prompt hoặc PowerShell).
2. Di chuyển vào thư mục chứa dự án: `c:\QuocBao\QuocBaoDiLam\CodeMuon\Marketing\bainop\Lab\Lab3`
3. Cài đặt các thư viện liên quan:
   ```bash
   npm install
   ```
4. Khởi động môi trường phát triển:
   ```bash
   npm run dev
   ```
5. Mở trình duyệt web của bạn và truy cập:
   **[http://localhost:3000](http://localhost:3000)**

---

## 💡 2. Các Tính Năng & Điểm Nổi Bật (UX & SEO)

Dự án này được chia làm các Server Components và Client Components để tối ưu hóa hiệu năng và điểm số SEO:

### Hệ Thống Thiết Kế (Design System) Mộc Mạc
*   **Bảng màu ấm:** Nền Kem `#FAF7F0`, chữ chính màu Nâu Đất `#4A2E2B`, màu viền và điểm nhấn Nâu Cam nhẹ `#D2B48C`. Loại bỏ hoàn toàn các gradient chói mắt và viền đen cứng nhắc.
*   **Typography:** Tiêu đề sử dụng font chữ Serif thanh lịch, mộc mạc và sang trọng. Phần nội dung sử dụng font Sans-serif dễ đọc, thoải mái cho mắt.
*   **Mềm mại & Tự nhiên:** Góc bo tròn `rounded-3xl` cho ảnh, thẻ bài và các khối nội dung tạo cảm giác gần gũi, thủ công.

### Cấu Trúc Trang & Tính Năng
*   **[SERVER] StorySection (Câu chuyện của Lumi)**: Đọc ngay dưới Hero, xưng hô "Chúng mình" - kể về hành trình mộc mạc truyền cảm hứng cho người ghé thăm.
*   **[SERVER] FeaturedProducts**: Gallery các mẫu len đáng yêu kèm theo file tải hướng dẫn (chart) miễn phí.
*   **[CLIENT] Minigame Lật Cuộn Len**: Trò chơi lật cuộn len tìm nhãn may mắn nhận quà, tối ưu tương tác thời gian thực, tăng thời gian ở lại trang (Time-on-site).
*   **[CLIENT] Countdown & Đăng ký Workshop**: Đồng hồ đếm ngược thời gian thực kích thích nhu cầu đăng ký học móc len trực tiếp tại studio.
*   **[SERVER] TestimonialsSection**: Những lời nhắn dễ thương dạng blockquote của bạn bè đã ghé chơi và ủng hộ Lumi.
*   **[CLIENT] ScrollToTop**: Nút cuộn mượt mà lên đầu trang, cùng hiệu ứng Smooth Scroll chuyển vùng nhẹ nhàng từ thanh Menu.

### Tối Ưu SEO & Hiệu Năng
*   **Metadata**: Cấu hình SEO tối ưu trong `app/layout.tsx`.
*   **Schema Markup (JSON-LD)**: Chèn tự động Schema `Article` cho thương hiệu và `Event` cho workshop cuối tuần trong `app/page.tsx` giúp công cụ tìm kiếm index tốt hơn.

---

## 🛠️ 3. Cấu Trúc Thư Mục Chính

```text
/app
 ├── globals.css         # Chứa biến màu hệ thống (Primary, Background, Accent)
 ├── layout.tsx          # Cấu hình Fonts (Playfair Display, Inter) và SEO Metadata
 └── page.tsx            # Trang chính, lắp ráp các Section và nhúng Schema JSON-LD
/components
 ├── Header.tsx          # Thanh điều hướng với Logo nằm trái và Menu nằm phải
 ├── HeroSection.tsx     # Tiêu đề mời gọi và thông điệp cảm xúc đầu trang
 ├── StorySection.tsx    # Câu chuyện thương hiệu mộc mạc xưng "Chúng mình"
 ├── BenefitsSection.tsx # Lợi ích và giá trị của đồ đan tay thủ công
 ├── FeaturedProducts.tsx# Bộ sưu tập chart móc len miễn phí
 ├── VideoSection.tsx    # Nhúng video YouTube hướng dẫn đan móc len
 ├── Minigame.tsx        # Trò chơi lật cuộn len may mắn
 ├── CountdownForm.tsx   # Đồng hồ đếm ngược và Form đăng ký workshop
 ├── TestimonialsSection.tsx # Lời nhắn trích dẫn chân thực của khách hàng
 ├── InternalLinks.tsx   # Hệ thống liên kết nội bộ điều hướng
 └── ScrollToTop.tsx     # Nút cuộn nhanh lên đầu trang
```

> **Lưu ý**: Để đóng gói và kiểm tra dự án chạy thực tế trước khi deploy, hãy sử dụng lệnh `npm run build` để kiểm thử quy trình build tĩnh siêu tốc của Next.js!
