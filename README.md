# TỊNH LỤA 1960 — Di Sản Lụa Bảo Lộc

> **Lưu ý bản quyền demo:** Đây là **trang web mẫu (demo)** thuộc sản phẩm thiết kế và phát triển bởi **[NK làm web](https://nklamweb.com)**. Toàn bộ nội dung và tên miền demo `tinh-lua.nklamweb.com` được sử dụng nhằm minh họa trải nghiệm giao diện thương hiệu tơ lụa thủ công cao nguyên Lâm Đồng.

---

## Tổng Quan Dự Án

**TỊNH LỤA 1960** là website giới thiệu thương hiệu lụa tơ tằm nguyên bản tại vùng đất đỏ bazan Bảo Lộc (B’Lao, độ cao 850 mét) từ năm 1960. Giao diện theo đuổi ngôn ngữ biên tập (editorial) tối giản, tập trung vào nhịp thở thị giác, họa tiết dải lụa chuyển động và trải nghiệm đa ngôn ngữ (**Tiếng Việt · English · 日本語 · 中文**).

### Các Trang & Tính Năng Chính

- **Lookbook (`/`)**: Khung trình diễn toàn màn hình 4 chuyển động lụa, câu chuyện triết lý tơ sống, ngăn kéo (drawer) xem thông số chi tiết từng tác phẩm (*Sương Mai*, *Trầm*, *Lắng*) và 4 trụ cột kỹ nghệ.
- **Di Sản (`/heritage`)**: Biên niên sử B’Lao 1960–2026, bí quyết giữ nguyên lớp keo tơ tự nhiên (*Sericin*) và 3 chuẩn mực tách biệt lụa di sản với lụa công nghiệp.
- **Nghệ Thuật Lụa (`/silk-art`)**: Bố cục ảnh nghệ thuật nổi, bảng chuyển đổi tương tác 3 độ dày sợi (*18 · 22 · 24 Momme*) và các dải nền cố định.
- **Tạo Tác Lục (`/creations`)**: Bộ lọc theo độ dày lụa (*Tất cả · Lụa mỏng · Lụa trung · Lụa dày*), tìm kiếm trực tiếp và hồ sơ chi tiết từng dòng dệt (*Sương Mai*, *Trầm*, *Lắng*, *Khăn Choàng*, *Vải Lụa Crepe*, *Gấm Hoa*).
- **Kỹ Nghệ Dệt (`/craftsmanship`)**: Slide tranh vẽ tay 4 chương tích hợp bộ chọn chương gọn trong khung ảnh và mô tả chuyển đổi đồng bộ, kết hợp quy trình ươm tơ suối ấm 65°C – ủ trà xanh Bảo Lộc.
- **Nhà Lụa (`/silk-house`)**: Không gian trưng bày 6 phòng lụa, biểu mẫu đặt lịch thăm quan (tích hợp lịch chọn ngày và select-box tùy biến) cùng phần hỏi đáp Accordion.
- **Trải Nghiệm Mượt Mà**: Chuyển cảnh bằng `motion/react`, cuộn trang quán tính mượt với `lenis`, tối ưu hiển thị ảnh bằng `next/image` và hỗ trợ chuẩn Responsive trên cả desktop lẫn di động.

---

## Công Nghệ Sử Dụng

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Animation & Smooth Scroll:** `motion/react`, `lenis`
- **Icons:** `lucide-react`
- **Typography:** Google Fonts (*Crimson Pro*, *Lato*, *Spline Sans Mono*, *Be Vietnam Pro*, *Noto Serif JP/SC*, *Noto Sans JP/SC*)

---

## Hướng Dẫn Chạy Local

1. **Cài đặt thư viện phụ thuộc:**

```bash
npm install
```

2. **Chạy môi trường phát triển (port 3000):**

```bash
npm run dev
```

Truy cập `http://localhost:3000` trên trình duyệt.

3. **Kiểm tra Build & Lint tiêu chuẩn:**

```bash
npm run lint
npm run build
```

4. **Chạy thử xuất tĩnh cho GitHub Pages (`out/`):**

```bash
npm run build:gh-pages
```

Lệnh trên sẽ đặt `GITHUB_PAGES=true`, kích hoạt `output: "export"`, `trailingSlash: true` và xuất toàn bộ website tĩnh vào thư mục `out/`.

---

## Hướng Dẫn Triển Khai GitHub Pages & Cloudflare DNS

Dự án đã tích hợp sẵn workflow tự động tại `.github/workflows/deploy.yml` (kích hoạt mỗi khi push lên nhánh `main`).

### 1. Cấu hình trên GitHub Repository

1. Đẩy mã nguồn lên nhánh `main` của repository trên GitHub.
2. Vào **Settings → Pages**:
   - Ở mục **Build and deployment → Source**, chọn **GitHub Actions** (workflow đã bật sẵn `enablement: true`).
   - Sau khi workflow `Deploy Next.js site to GitHub Pages` chạy xong, mục **Custom domain** sẽ nhận tên miền `tinh-lua.nklamweb.com` từ file `CNAME`.

### 2. Cấu hình DNS trên Cloudflare

1. Đăng nhập Cloudflare và chọn domain `nklamweb.com`.
2. Vào mục **DNS → Records** và thêm bản ghi:
   - **Type:** `CNAME`
   - **Name:** `tinh-lua`
   - **Target:** `<ten-tai-khoan-github>.github.io`
   - **Proxy status:** Chọn **DNS only (tắt đám mây cam / để mây xám)** để GitHub xác thực DNS và cấp chứng chỉ SSL Let's Encrypt không bị chặn.
3. Quay lại **GitHub → Settings → Pages**, nhấn **Check again** để xác thực domain `tinh-lua.nklamweb.com`.
4. Sau khi trạng thái chuyển sang *DNS check successful* và chứng chỉ HTTPS được cấp, tích chọn **Enforce HTTPS**.
5. *(Tùy chọn sau khi HTTPS hoạt động)*: Có thể giữ **DNS only** hoặc bật Proxy (đảm bảo **SSL/TLS mode** trên Cloudflare là **Full (strict)** để tránh lỗi vòng lặp chuyển hướng).

---

Phát triển và trình diễn bởi **[NK làm web](https://nklamweb.com)**.
