# Bàn Giao Module Học Đường Hán Nôm – Mộc Bản Cảnh Sách – Sơ Đẳng Phật Học

Tài liệu dành cho lập trình viên tích hợp vào repository GitHub chính thức của website **Tùng Lâm Hòa Phúc**.
Mọi trang trong gói này đều đã kèm trạng thái học thuật **"Bản học tập đang chờ hiệu đính chuyên môn"** trên *Mộc Bản Cảnh Sách* và *Nhập Môn Hán Nôm*, đã kiểm tra `npx tsc --noEmit` (0 lỗi) và `npm run build` (61/61 trang tĩnh).

---

## 1. Các Route & API Độc Lập Mới

- `/tri-tue-phat-phap/hoc-chu-han` — **Nhập Môn Hán Nôm & Chiết Tự** (16 bài giảng + Khung Tập Viết Bút Lông + Bộ gõ tra cứu *Từ điển Thiều Chửu 1942* 9.897 chữ + liên thông hai chiều sang Mộc Bản & Sơ Đẳng).
- `/tri-tue-phat-phap/nhung-dieu-can-ban-danh-cho-nguoi-moi-xuat-gia` — **Mộc Bản – Cảnh Sách** (Hỗ trợ deep-link `?bai=...&seg=...&char=...`).
- `/tri-tue-phat-phap/so-dang-phat-hoc-giao-khoa-thu` — **Sơ Đẳng Phật Học Giáo Khoa Thư** (Hỗ trợ deep-link `?bai=...&seg=...&char=...`).
- `/api/tu-dien-thieu-chuu` — API tìm kiếm & lọc 214 bộ thủ từ `src/data/thieu-chuu-1942.json`.

---

## 2. Danh Sách Đầy Đủ Các File Cần Copy / Merge

### A. App Router & API Routes
- `src/app/(public)/tri-tue-phat-phap/hoc-chu-han/page.tsx`
- `src/app/(public)/tri-tue-phat-phap/nhung-dieu-can-ban-danh-cho-nguoi-moi-xuat-gia/page.tsx`
- `src/app/(public)/tri-tue-phat-phap/so-dang-phat-hoc-giao-khoa-thu/page.tsx`
- `src/app/api/tu-dien-thieu-chuu/route.ts`

### B. Merge Nhẹ Vào Trang Chủ Chuyên Mục
- `src/app/(public)/tri-tue-phat-phap/page.tsx` — Chỉ thêm `import Link from 'next/link';` và khối 3 nút dẫn nhanh vào 3 học đường ở phần Hero. Nếu repo đích đã chỉnh sửa `page.tsx` khác, chỉ cần chép 3 thẻ `<Link>` này vào vị trí tương ứng.

### C. Components
- `src/components/tri-tue-phat-phap/HocChuHanZenDemo.tsx`
- `src/components/tri-tue-phat-phap/MocBanCanhSachZenView.tsx`
- `src/components/tri-tue-phat-phap/SoDangPhatHocZenView.tsx`

### D. Dữ Liệu Tĩnh (Data)
- `src/data/nhap-mon-han-nom-data.ts`
- `src/data/moc-ban-canh-sach-data.ts`
- `src/data/so-dang-phat-hoc-data.ts`
- `src/data/cross-text-concordance.ts`
- `src/data/bo-thu-214-data.ts`
- `src/data/hanzi-components-data.ts`
- `src/data/hanzi-hvdic-meta.ts`
- `src/data/hanzi-lexicon-part1.ts`
- `src/data/hanzi-lexicon-part2.ts`
- `src/data/hanzi-lexicon-part3.ts`
- `src/data/hanzi-lexicon-so-dang.ts`
- `src/data/thieu-chuu-1942.json`

### E. Hình Ảnh Tài Nguyên
- `public/assets/mai-chua-chay-chu-han.webp`
- `public/assets/mai-chua-so-dang-phat-hoc.webp`

---

## 3. Lưu Ý Tích Hợp Nhanh
1. **Không phát sinh package mới**: Toàn bộ component chỉ dùng `react`, `next/link`, `next/server` và `lucide-react` có sẵn trong dự án.
2. **Đảm bảo không kéo nhầm file cấu hình/môi trường**: Tuyệt đối không chép `.env.local` hay sửa các database JSON ngoài danh sách trên.
3. **Kiểm tra trước khi deploy**: Sau khi ghép file vào repo đích, chạy `npx tsc --noEmit` và `npm run build` để xác nhận không xung đột với `next.config.ts` / ESLint của repo mới.
