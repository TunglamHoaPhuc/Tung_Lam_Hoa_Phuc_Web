import type { Metadata } from 'next';
import { SoDangPhatHocZenView } from '@/components/tri-tue-phat-phap/SoDangPhatHocZenView';

export const metadata: Metadata = {
  title: 'Sơ Đẳng Phật Học Giáo Khoa Thư (初等佛學教科書) | Tùng Lâm Hòa Phúc',
  description:
    'Giáo trình Sơ Đẳng Phật Học Giáo Khoa Thư (122 bài Quyển I & II, 36 điểm Ngữ pháp Hán cổ, 12 thuật ngữ nền tảng) liên thông 2 chiều với Mộc Bản – Cảnh Sách.',
};

export default function SoDangPhatHocPage() {
  return <SoDangPhatHocZenView />;
}
