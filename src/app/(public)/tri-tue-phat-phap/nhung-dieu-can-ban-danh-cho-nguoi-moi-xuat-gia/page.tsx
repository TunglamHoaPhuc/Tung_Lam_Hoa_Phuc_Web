import type { Metadata } from 'next';
import { MocBanCanhSachZenView } from '@/components/tri-tue-phat-phap/MocBanCanhSachZenView';

export const metadata: Metadata = {
  title: 'Những Điều Căn Bản Dành Cho Người Mới Xuất Gia — Mộc Bản Cảnh Sách | Tùng Lâm Hòa Phúc',
  description:
    'Trang học tập & đối chiếu nguyên bản Chữ Hán Phồn thể, Hán-Việt (dấu ngắt hơi), Diễn Nôm Ngày thường – Ngày trai môn Mộc Bản Cảnh Sách, tích hợp viết từng nét một và Bài ca 214 bộ thủ cho người mới bắt đầu.',
};

export default function NhungDieuCanBanNguoiMoiXuatGiaPage() {
  return <MocBanCanhSachZenView />;
}
