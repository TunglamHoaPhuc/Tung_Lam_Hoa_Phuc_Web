import type { Metadata } from 'next';
import { HocChuHanZenDemo } from '@/components/tri-tue-phat-phap/HocChuHanZenDemo';

export const metadata: Metadata = {
  title: 'Nhập Môn Hán Nôm, Bút Thuận & Từ Điển Thiều Chửu | Tùng Lâm Hòa Phúc',
  description:
    'Giáo trình Nhập Môn Hán Nôm & Chiết Tự Phật Học: Hán – Nho – Nôm – Đồng Văn, 7 quy tắc Bút thuận, Thuật tán chữ, Vĩnh tự bát pháp, điển tích cổ và tra cứu 9.897 chữ Hán Từ điển Thiều Chửu (1942).',
};

export default function HocChuHanPage() {
  return <HocChuHanZenDemo />;
}
