/**
 * CSDL tĩnh chuẩn hóa: Phần III — Mộc Bản & Cảnh Sách
 * Thuộc bộ sách: "Những Điều Căn Bản Dành Cho Người Mới Xuất Gia" (TK. Thích Tiến Đạt, NXB Tôn Giáo 2018, trang 64–88)
 * Hợp nhất cùng giáo trình Sơ Cấp Phật Học (lo-trinh-tu-hoc-data.json).
 *
 * Nguyên tắc trình bày:
 * 1. Lấy nguyên bản Chữ Hán Phồn thể (Font Khải thư) làm gốc → Phiên âm Hán-Việt (kèm dấu ngắt hơi ●) → Diễn Nôm / Quốc ngữ → Dịch nghĩa.
 * 2. Lấy người mới bắt đầu học chữ Hán làm nền: tách bộ thủ liên kết trực tiếp Bài Ca 214 Bộ Thủ + mẹo hình ảnh nhớ ngay.
 */

import { buildLexiconRecord, HANZI_LEXICON_PART_1 } from './hanzi-lexicon-part1';
import { HANZI_LEXICON_PART_2 } from './hanzi-lexicon-part2';
import { HANZI_LEXICON_PART_3 } from './hanzi-lexicon-part3';
import { HANZI_LEXICON_SO_DANG } from './hanzi-lexicon-so-dang';

export interface HanziRadicalDetail {
  symbol: string;       // Ký hiệu bộ thủ (tra trực tiếp vào bo-thu-214-data.ts)
  name: string;         // Tên Hán-Việt
  meaning: string;      // Nghĩa đơn giản cho người mới
}

export interface HanziBeginnerEntry {
  char: string;
  hanViet: string;
  pinyin: string;
  shortMeaning: string;       // Nghĩa ngắn gọn nhất để đọc phát hiểu liền
  isKey?: boolean;            // Phát sáng (glow) dẫn mắt người học
  variantNote?: string;       // Ghi chú dị bản sách giáo khoa vs Khóa Hư Lục
  radicals: HanziRadicalDetail[];
  memoryFormula: string;      // Công thức ghép ý cho người mới học đọc phát nhớ ngay
  dharmaNote: string;         // Ý nghĩa khi dùng trong bài Cảnh sách / Phật pháp
  storyTitle?: string;
  storyBody?: string;
  illustrationUrl?: string;
  illustrationCaption?: string;
  recallQuestion?: string;
  recallOptions?: string[];
  recallCorrectIdx?: number;
}

export interface CanhSachSegment {
  id: string;
  label: string;              // VD: "Đoạn 1 · Khởi niệm sớm mai"
  chuHan: string[];           // Nguyên văn chữ Hán Phồn thể (mỗi phần tử là 1 câu/cụm)
  hanViet: string[];          // Phiên âm Hán-Việt (có dấu ngắt hơi ● đúng sách)
  dienNom?: string[];         // Bản diễn Nôm / Quốc ngữ (Ngày thường)
  dichNghia?: string[];       // Dịch nghĩa dễ hiểu
}

export interface CanhSachLesson {
  id: string;
  order: number;
  shortCode: string;          // VD: "Sáng · 01"
  session: 'sang' | 'chieu' | 'phap-khi';
  title: string;
  chuHanTitle: string;
  author?: string;
  bookPages: { ngayThuong?: string; ngayTrai?: string };
  ritualOpening?: string;     // Nghi thức bạch / niệm đầu bài
  ritualClosing?: string;     // Nghi thức niệm / hồi hướng cuối bài
  segments: CanhSachSegment[];
  glossary: { term: string; chuHan?: string; meaning: string }[];
  readingAnalysis: { title: string; paragraphs: string[] }[];
  mainIdea: string;
  takeaways: { name: string; description: string }[];
  illustrationUrl?: string;
  illustrationCaption?: string;
}

// ══════════════════════════════════════════════════════════════════════════════
// KHO CHIẾT TỰ CHỮ HÁN CHO NGƯỜI MỚI BẮT ĐẦU (LIÊN KẾT BÀI THƠ 214 BỘ THỦ)
// ══════════════════════════════════════════════════════════════════════════════
export const HANZI_BEGINNER_DICT: Record<string, HanziBeginnerEntry> = {
  ...buildLexiconRecord(HANZI_LEXICON_SO_DANG),
  ...buildLexiconRecord([
    ...HANZI_LEXICON_PART_1,
    ...HANZI_LEXICON_PART_2,
    ...HANZI_LEXICON_PART_3,
  ]),
  '暘': {
    char: '暘',
    hanViet: 'Dương',
    pinyin: 'yáng',
    shortMeaning: 'Ánh mặt trời mới mọc',
    isKey: true,
    radicals: [
      { symbol: '日', name: 'Nhật', meaning: 'Mặt trời' },
      { symbol: '一', name: 'Nhất', meaning: 'Đường chân trời' },
    ],
    memoryFormula: 'Bên trái có mặt trời (日), bên phải mặt trời (日) vươn lên trên đường chân trời (一) tỏa tia nắng → mặt trời mọc rạng đông.',
    dharmaNote: 'Dương cốc (暘谷) là nơi mặt trời mọc ở phương Đông, nhắc người xuất gia bình minh vừa ló dạng là lúc tỉnh thức bước vào thời khóa.',
    recallQuestion: 'Chữ 暘 (Dương — mặt trời mọc) có bộ thủ nổi bật nào ở bên trái?',
    recallOptions: ['Bộ Nhật (日 — mặt trời)', 'Bộ Nguyệt (月 — mặt trăng)', 'Bộ Thủy (氵 — nước)'],
    recallCorrectIdx: 0,
  },
  '谷': {
    char: '谷',
    hanViet: 'Cốc',
    pinyin: 'gǔ',
    shortMeaning: 'Thung lũng, khe núi',
    radicals: [
      { symbol: '八', name: 'Bát', meaning: 'Hai vách núi mở ra' },
      { symbol: '口', name: 'Khẩu', meaning: 'Cửa hang, miệng khe' },
    ],
    memoryFormula: 'Trên là nét mở ra như hai sườn núi (八), dưới là miệng khe (口) nước chảy ra → thung lũng.',
    dharmaNote: 'Chính là bộ thủ Cốc (谷) trong Bài ca 214 bộ thủ ("Cốc thung lũng, Huyệt cái hang").',
  },
  '明': {
    char: '明',
    hanViet: 'Minh',
    pinyin: 'míng',
    shortMeaning: 'Sáng sủa, rõ ràng',
    isKey: true,
    radicals: [
      { symbol: '日', name: 'Nhật', meaning: 'Mặt trời' },
      { symbol: '月', name: 'Nguyệt', meaning: 'Mặt trăng' },
    ],
    memoryFormula: 'Mặt trời (日) đứng cạnh Mặt trăng (月) — cả hai nguồn sáng lớn nhất cùng chiếu → cực kỳ SÁNG (Minh)!',
    dharmaNote: 'Trong kinh sách, "Minh" vừa chỉ ánh sáng ban mai, vừa chỉ trí tuệ sáng suốt không bị vô minh che khuất.',
    recallQuestion: 'Chữ 明 (Minh — sáng) được ghép từ 2 bộ thủ siêu dễ nhớ nào?',
    recallOptions: ['Nhật (日) + Nguyệt (月)', 'Mộc (木) + Hỏa (火)', 'Sơn (山) + Thủy (水)'],
    recallCorrectIdx: 0,
  },
  '開': {
    char: '開',
    hanViet: 'Khai',
    pinyin: 'kāi',
    shortMeaning: 'Mở ra, hé mở',
    radicals: [
      { symbol: '門', name: 'Môn', meaning: 'Cánh cổng lớn' },
      { symbol: '廾', name: 'Củng', meaning: 'Hai bàn tay đưa lên' },
    ],
    memoryFormula: 'Bên ngoài là cánh cổng lớn (門), bên trong có hai bàn tay (廾) gạt thanh chốt ngang (一) đẩy ra → MỞ cửa (Khai).',
    dharmaNote: 'Mặt đất tối tăm mở sáng đón bình minh (Hắc địa khai), cũng là mở tâm đón ánh sáng Phật pháp.',
  },
  '心': {
    char: '心',
    hanViet: 'Tâm',
    pinyin: 'xīn',
    shortMeaning: 'Trái tim, tấm lòng, tâm thức',
    isKey: true,
    radicals: [{ symbol: '心', name: 'Tâm', meaning: 'Quả tim và ba nhịp đập' }],
    memoryFormula: 'Chữ tượng hình vẽ thẳng quả tim đang đập với 3 chấm nhỏ — nhìn một lần nhớ suốt đời!',
    dharmaNote: 'Cội nguồn của mọi công phu tu tập: giữ tâm tỉnh giác trước sáu trần, không để hôn trầm tán loạn.',
    recallQuestion: 'Trong Bài ca 214 bộ thủ, bộ 心 (Tâm) nằm cùng câu với 2 bộ nào?',
    recallOptions: ['Đãi xương, Huyết máu, Tâm lòng', 'Mộc cây, Thủy nước, Kim vàng', 'Khẩu miệng, Xỉ răng'],
    recallCorrectIdx: 0,
  },
  '塵': {
    char: '塵',
    hanViet: 'Trần',
    pinyin: 'chén',
    shortMeaning: 'Bụi bặm, trần cảnh',
    isKey: true,
    radicals: [
      { symbol: '广', name: 'Nghiễm', meaning: 'Mái hiên / khung chữ Lộc (鹿 con hươu)' },
      { symbol: '土', name: 'Thổ', meaning: 'Đất bụi' },
    ],
    memoryFormula: 'Bầy hươu (鹿) chạy rầm rập trên mặt đất (土) làm tung mù mịt BỤI lên → chữ TRẦN (bụi trần)!',
    dharmaNote: 'Chỉ Lục trần (sắc, thanh, hương, vị, xúc, pháp) dễ làm tâm người tu xao động, vấy bụi phiền não.',
    recallQuestion: 'Hình ảnh giúp nhớ ngay chữ 塵 (Trần — bụi) là gì?',
    recallOptions: ['Con hươu (鹿) chạy trên đất (土) tung bụi', 'Cây (木) mọc trên núi (山)', 'Nước (水) chảy qua đá (石)'],
    recallCorrectIdx: 0,
  },
  '目': {
    char: '目',
    hanViet: 'Mục',
    pinyin: 'mù',
    shortMeaning: 'Con mắt',
    radicals: [{ symbol: '目', name: 'Mục', meaning: 'Con mắt dựng đứng với con ngươi ở giữa' }],
    memoryFormula: 'Hãy xoay ngang chữ 目 — bạn sẽ thấy ngay hình một con mắt có 2 đường kẻ là tròng mắt ở giữa!',
    dharmaNote: '"Huyễn mục sắc tranh bài" — mắt thấy muôn màu sắc giả huyễn tranh nhau phô bày, nếu thiếu chánh niệm rất dễ bị cuốn theo.',
  },
  '色': {
    char: '色',
    hanViet: 'Sắc',
    pinyin: 'sè',
    shortMeaning: 'Màu sắc, hình tướng bên ngoài',
    radicals: [{ symbol: '色', name: 'Sắc', meaning: 'Bộ Sắc — màu sắc, sắc tướng' }],
    memoryFormula: 'Bộ thủ gốc trong bài thơ: "Thanh xanh, Thảo cỏ, SẮC (色) – màu".',
    dharmaNote: 'Trong nhà Phật, "Sắc" chỉ toàn bộ hình tướng vật chất hữu hình (thân thể, cảnh vật, màu sắc) — vốn vô thường giả tạm.',
  },
  '休': {
    char: '休',
    hanViet: 'Hưu',
    pinyin: 'xiū',
    shortMeaning: 'Thôi, dừng lại, nghỉ ngơi',
    isKey: true,
    radicals: [
      { symbol: '亻', name: 'Nhân đứng', meaning: 'Con người' },
      { symbol: '木', name: 'Mộc', meaning: 'Cái cây' },
    ],
    memoryFormula: 'Một người (亻) tựa lưng dưới gốc cây (木) nghỉ mát → DỪNG LẠI, THÔI ĐỪNG (Hưu)!',
    dharmaNote: '"Xú xác hưu tham bão" — chớ dừng lại mà ôm ấp, tham đắm thân xác phàm tục này nữa.',
    recallQuestion: 'Ghép Người (亻) đứng cạnh Cây (木) tạo thành chữ gì?',
    recallOptions: ['休 (Hưu — nghỉ, dừng lại, thôi đừng)', '住 (Trụ — ở lại)', '林 (Lâm — rừng cây)'],
    recallCorrectIdx: 0,
  },
  '貪': {
    char: '貪',
    hanViet: 'Tham',
    pinyin: 'tān',
    shortMeaning: 'Tham lam, ham muốn',
    radicals: [
      { symbol: '人', name: 'Nhân (trên chữ 今 Kim)', meaning: 'Hiện tại, ngay lúc này' },
      { symbol: '貝', name: 'Bối', meaning: 'Tiền bạc, của cải xưa' },
    ],
    memoryFormula: 'Lúc nào ngay hiện tại (今) cũng chỉ chăm chăm vào tiền của (貝) → lòng THAM!',
    dharmaNote: 'Tham ái là một trong ba độc (Tham – Sân – Si) trói buộc chúng sinh trong sinh tử.',
  },
  '念': {
    char: '念',
    hanViet: 'Niệm',
    pinyin: 'niàn',
    shortMeaning: 'Ghi nhớ, chuyên tâm niệm Phật',
    isKey: true,
    radicals: [
      { symbol: '人', name: 'Nhân (trên chữ 今 Kim)', meaning: 'Ngay hiện tại (今)' },
      { symbol: '心', name: 'Tâm', meaning: 'Trái tim, tâm thức' },
    ],
    memoryFormula: 'Đặt cái TÂM (心) ngay vào giây phút HIỆN TẠI (今) → chính là NIỆM (Chánh niệm)!',
    dharmaNote: '"Ân cần chuyên lục niệm" (Niệm Phật, Pháp, Tăng, Giới, Thí, Thiên) và "Nhất tâm niệm Phật" là sợi chỉ đỏ xuyên suốt các bài Cảnh sách.',
    recallQuestion: 'Cấu tạo cực ý nghĩa của chữ 念 (Niệm) là gì?',
    recallOptions: ['Trên là Hiện tại (今), dưới là Tâm (心)', 'Trên là Mưa (雨), dưới là Ruộng (田)', 'Trái là Tay (扌), phải là Cây (木)'],
    recallCorrectIdx: 0,
  },
  '次': {
    char: '次',
    hanViet: 'Thứ',
    pinyin: 'cì',
    shortMeaning: 'Kế tiếp, lần lượt đạt đến',
    variantNote: 'Sách giáo khoa trang 76 in chữ 次 (Thứ — 次得契方來); bản Khóa Hư Lục phổ biến in chữ 庶 (Thứ — 庶得契方來, nghĩa là "hầu mong, ngõ hầu").',
    radicals: [
      { symbol: '冫', name: 'Băng', meaning: 'Hai nét phẩy/chấm' },
      { symbol: '欠', name: 'Khiếm', meaning: 'Thiếu thốn, hơi thở' },
    ],
    memoryFormula: 'Chữ Thứ (次) gồm 2 nét Băng (冫) đứng cạnh bộ Khiếm (欠) — chỉ thứ tự nối tiếp nhau.',
    dharmaNote: 'Ý cả câu khuyên tinh tấn sáu niệm liên tục để từng bước (hoặc ngõ hầu) khế hợp quả lành mai sau.',
  },
  '淨': {
    char: '淨',
    hanViet: 'Tịnh',
    pinyin: 'jìng',
    shortMeaning: 'Sạch trong, thanh tịnh',
    isKey: true,
    radicals: [
      { symbol: '氵', name: 'Thủy (3 chấm)', meaning: 'Nước trong gột rửa' },
      { symbol: '爪', name: 'Trảo', meaning: 'Bàn tay kéo tranh (trong 爭)' },
    ],
    memoryFormula: 'Lấy dòng NƯỚC mát (氵) dội tắt mọi sự TRANH chấp (爭) → tâm trở nên THANH TỊNH (Tịnh)!',
    dharmaNote: '"Tịnh nghiệp" là nghiệp thanh tịnh của ba cửa Thân – Khẩu – Ý, làm nhân thẳng đến cõi Tịnh Độ.',
    recallQuestion: 'Bộ thủ nào bên trái chữ 淨 (Tịnh — sạch trong) tượng trưng cho sự gột rửa?',
    recallOptions: ['Bộ Thủy 3 chấm (氵 — nước)', 'Bộ Hỏa (火 — lửa)', 'Bộ Thổ (土 — đất)'],
    recallCorrectIdx: 0,
  },
  '土': {
    char: '土',
    hanViet: 'Thổ',
    pinyin: 'tǔ',
    shortMeaning: 'Đất, cõi nước',
    radicals: [{ symbol: '土', name: 'Thổ', meaning: 'Mặt đất với mầm cây nhú lên' }],
    memoryFormula: 'Nét ngang dài dưới là mặt đất, nét chữ thập (十) ở trên như cây mọc lên từ đất → THỔ (đất).',
    dharmaNote: '"Tịnh độ" (淨土) nghĩa là cõi đất thanh tịnh của chư Phật — muốn đến cõi ấy trước hết phải làm sạch ba nghiệp.',
  },
  '業': {
    char: '業',
    hanViet: 'Nghiệp',
    pinyin: 'yè',
    shortMeaning: 'Việc làm, thói quen tạo tác',
    isKey: true,
    radicals: [
      { symbol: '木', name: 'Mộc', meaning: 'Giá gỗ lớn khắc chữ / treo chuông' },
    ],
    memoryFormula: 'Nhìn chữ 業 giống hình một cây cột gỗ (木) có nhiều tầng tán xếp chồng lên nhau → công việc tích lũy từng tầng gọi là NGHIỆP.',
    dharmaNote: 'Tam nghiệp (三業) gồm Thân nghiệp (hành động), Khẩu nghiệp (lời nói), Ý nghiệp (suy nghĩ).',
  },
  '身': {
    char: '身',
    hanViet: 'Thân',
    pinyin: 'shēn',
    shortMeaning: 'Thân thể, bản thân',
    radicals: [{ symbol: '身', name: 'Thân', meaning: 'Dáng người đứng nghiêng' }],
    memoryFormula: 'Bộ thủ gốc trong Khổ 5 bài thơ: "THÂN (身) mình, Thi xác, Đỉnh chung, Cách nồi" — nhìn như dáng người đang đứng cúi đầu cung kính.',
    dharmaNote: '"Thân cần tắc tọa thiền lễ bái" — thân siêng năng là chuyên cần ngồi thiền, lễ Phật.',
  },
  '口': {
    char: '口',
    hanViet: 'Khẩu',
    pinyin: 'kǒu',
    shortMeaning: 'Cái miệng, lời nói',
    radicals: [{ symbol: '口', name: 'Khẩu', meaning: 'Hình vuông như cái miệng đang mở' }],
    memoryFormula: 'Một ô vuông đơn giản như cái miệng — Khổ 3 câu 21: "KHẨU (口) là miệng, Xỉ là răng".',
    dharmaNote: '"Khẩu cần tắc phúng tụng mặc ngôn" — miệng siêng đọc tụng kinh kệ và giữ im lặng, tránh bàn chuyện thị phi.',
  },
  '意': {
    char: '意',
    hanViet: 'Ý',
    pinyin: 'yì',
    shortMeaning: 'Ý nghĩ, tâm niệm',
    isKey: true,
    radicals: [
      { symbol: '音', name: 'Âm', meaning: 'Âm thanh, tiếng nói' },
      { symbol: '心', name: 'Tâm', meaning: 'Trái tim, tâm thức' },
    ],
    memoryFormula: 'Âm thanh (音) vang lên bên trong Trái tim (心) — tiếng nói thầm trong lòng chính là Ý nghĩ!',
    dharmaNote: '"Ý cần tắc tịnh niệm tương kế" — ý siêng năng là giữ câu niệm Phật thanh tịnh nối tiếp không gián đoạn.',
    recallQuestion: 'Chữ 意 (Ý — ý nghĩ) ghép từ 2 bộ thủ nào xếp chồng lên nhau?',
    recallOptions: ['Trên là Âm (音), dưới là Tâm (心)', 'Trên là Nhật (日), dưới là Mộc (木)', 'Trên là Sơn (山), dưới là Thổ (土)'],
    recallCorrectIdx: 0,
  },
  '佛': {
    char: '佛',
    hanViet: 'Phật',
    pinyin: 'fó',
    shortMeaning: 'Đức Phật, Đấng Giác Ngộ',
    isKey: true,
    radicals: [
      { symbol: '亻', name: 'Nhân đứng', meaning: 'Con người' },
      { symbol: '弓', name: 'Cung (trong chữ 弗 Phất)', meaning: 'Cái cung (chỉ âm đọc)' },
    ],
    memoryFormula: 'Bên trái là Người (亻), bên phải là chữ Phất (弗 — cái cung và 2 nét thẳng) → vị Thầy giác ngộ hoàn toàn giữa loài người.',
    dharmaNote: 'Phật nghĩa là Giác giả — người đã tỉnh thức hoàn toàn khỏi giấc mộng vô minh.',
  },
  '命': {
    char: '命',
    hanViet: 'Mệnh / Mạng',
    pinyin: 'mìng',
    shortMeaning: 'Mạng sống, số mệnh',
    isKey: true,
    radicals: [
      { symbol: '人', name: 'Nhân (mái trên)', meaning: 'Con người' },
      { symbol: '口', name: 'Khẩu', meaning: 'Miệng truyền lệnh' },
      { symbol: '卩', name: 'Tiết', meaning: 'Ấn tín / người quỳ lĩnh mệnh' },
    ],
    memoryFormula: 'Trên có mái (人+一), dưới có miệng (口) và dấu ấn (卩) → lời truyền định đoạt, cũng là MẠNG SỐNG quý giá.',
    dharmaNote: '"Nhân mệnh vô thường, xúc ư hô hấp" — mạng người mong manh chỉ nằm trong một hơi thở ra vào.',
  },
  '無': {
    char: '無',
    hanViet: 'Vô',
    pinyin: 'wú',
    shortMeaning: 'Không có, chẳng tồn tại mãi',
    isKey: true,
    radicals: [
      { symbol: '𠂉', name: 'Nhân nghiêng', meaning: 'Dáng người múa' },
      { symbol: '灬', name: 'Hỏa (4 chấm)', meaning: 'Tà áo bay tan vào không trung' },
    ],
    memoryFormula: 'Hình người múa tay cầm lông chim rồi tan biến vào khoảng không → KHÔNG CÓ (Vô).',
    dharmaNote: 'Ghép với 常 (Thường) thành 無常 (Vô thường): không có gì đứng yên mãi mãi.',
  },
  '常': {
    char: '常',
    hanViet: 'Thường',
    pinyin: 'cháng',
    shortMeaning: 'Bền lâu, thường xuyên, cố định',
    radicals: [
      { symbol: '小', name: 'Tiểu (biến thể trên)', meaning: 'Tia sáng trên cao' },
      { symbol: '巾', name: 'Cân', meaning: 'Tấm khăn / xiêm áo' },
    ],
    memoryFormula: 'Dưới cùng có bộ Cân (巾 — khăn áo mặc hằng ngày) → cái gì dùng hằng ngày, giữ mãi gọi là THƯỜNG.',
    dharmaNote: 'Thường trụ (常住) là ngôi chùa bền vững; Vô thường (無常) là lẽ biến đổi không ngừng của vạn vật.',
  },
  '老': {
    char: '老',
    hanViet: 'Lão',
    pinyin: 'lǎo',
    shortMeaning: 'Già yếu, tuổi cao',
    isKey: true,
    radicals: [
      { symbol: '老', name: 'Lão', meaning: 'Người già tóc dài chống gậy' },
      { symbol: '土', name: 'Thổ (nét trên)', meaning: 'Gần về với đất' },
    ],
    memoryFormula: 'Khổ 1 câu 10: "Ruộng Điền, thôn Ấp, què Uông, LÃO (老) – già" — nhìn dáng chữ như cụ già còng lưng chống gậy.',
    dharmaNote: 'Lão đường cảnh sách nhắc quán sát cảnh già (mắt mờ, tai điếc, tóc bạc, lưng gù) để kịp thời quyết chí tu Tịnh Độ.',
  },
  '病': {
    char: '病',
    hanViet: 'Bệnh',
    pinyin: 'bìng',
    shortMeaning: 'Ốm đau, bệnh tật',
    isKey: true,
    radicals: [
      { symbol: '疒', name: 'Nạch', meaning: 'Giường bệnh, ốm đau' },
      { symbol: '冂', name: 'Quynh', meaning: 'Khung bao bên trong (trong 丙)' },
    ],
    memoryFormula: 'Bên ngoài có bộ NẠCH (疒 — "Bốc là xem bói, Nạch thời ốm đau") như chiếc giường bệnh ôm lấy người sốt (丙) bên trong → BỆNH!',
    dharmaNote: 'Bệnh đường cảnh sách nhắc thân tứ đại bất điều như cá trong vạc, đèn trước gió — hãy buông vạn duyên nhất tâm niệm Phật.',
    recallQuestion: 'Hễ thấy bộ thủ nào bao bên ngoài là biết ngay chữ liên quan đến ốm đau, bệnh tật?',
    recallOptions: ['Bộ Nạch (疒)', 'Bộ Miên (宀)', 'Bộ Môn (門)'],
    recallCorrectIdx: 0,
  },
  '死': {
    char: '死',
    hanViet: 'Tử',
    pinyin: 'sǐ',
    shortMeaning: 'Cái chết, hết mạng',
    isKey: true,
    radicals: [
      { symbol: '歹', name: 'Đãi', meaning: 'Xương tàn' },
      { symbol: '匕', name: 'Bỉ', meaning: 'Người nằm biến hóa' },
    ],
    memoryFormula: 'Bên trái là bộ ĐÃI (歹 — xương tàn: "Đãi xương, Huyết máu, Tâm lòng"), bên phải là người nằm xuống (匕) → TỬ (chết).',
    dharmaNote: '"Sinh tử sự đại" (生死事大) — việc sinh tử là đại sự bậc nhất, khắc thẳng lên Mộc bản để nhắc mình mỗi ngày.',
  },
  '生': {
    char: '生',
    hanViet: 'Sinh',
    pinyin: 'shēng',
    shortMeaning: 'Sống, nảy nở, vãng sinh',
    isKey: true,
    radicals: [
      { symbol: '屮', name: 'Triệt', meaning: 'Mầm cỏ non vươn lên' },
      { symbol: '土', name: 'Thổ', meaning: 'Mặt đất' },
    ],
    memoryFormula: 'Mầm non (屮) đâm lên khỏi mặt đất (土) — Khổ 4 câu 38: "Sống SINH (生), Lực khỏe, Đãi theo bắt về".',
    dharmaNote: 'Vãng sinh (往生) là sinh về cõi Cực Lạc thanh tịnh; Sinh tử (生死) là vòng luân hồi sống chết.',
  },
  '職': {
    char: '職',
    hanViet: 'Chức',
    pinyin: 'zhí',
    shortMeaning: 'Chức sự, nhiệm vụ được giao',
    isKey: true,
    radicals: [
      { symbol: '耳', name: 'Nhĩ', meaning: 'Đôi tai lắng nghe' },
      { symbol: '音', name: 'Âm', meaning: 'Tiếng gọi, lời phân công' },
      { symbol: '戈', name: 'Qua', meaning: 'Vũ khí, sự gìn giữ nghiêm mật' },
    ],
    memoryFormula: 'Tai (耳) lắng nghe tiếng phân công (音) rồi giữ gìn nghiêm túc như người cầm binh khí (戈) → CHỨC SỰ!',
    dharmaNote: 'Chúng chức cảnh sách dạy: làm tròn chức sự trong tùng lâm chính là cúng dường Tam Bảo, phục vụ người cũng là tu cho mình.',
  },
  '力': {
    char: '力',
    hanViet: 'Lực',
    pinyin: 'lì',
    shortMeaning: 'Sức lực, gắng sức',
    radicals: [{ symbol: '力', name: 'Lực', meaning: 'Hình chiếc cày / cánh tay gân guốc' }],
    memoryFormula: 'Khổ 4 câu 38: "Sống Sinh, LỰC (力) – khỏe, Đãi theo bắt về".',
    dharmaNote: '"Tận tâm kiệt lực" (盡心竭力) — dốc hết tâm trí và sức lực phụng sự đại chúng.',
  },
  '道': {
    char: '道',
    hanViet: 'Đạo',
    pinyin: 'dào',
    shortMeaning: 'Con đường, đạo lý giải thoát',
    isKey: true,
    radicals: [
      { symbol: '辶', name: 'Sước', meaning: 'Bước chân đi xa' },
      { symbol: '首', name: 'Thủ', meaning: 'Cái đầu (suy nghĩ, dẫn đường)' },
    ],
    memoryFormula: 'Dùng cái ĐẦU sáng suốt (首) để BƯỚC ĐI XA (辶) trên đường đúng → ĐẠO!',
    dharmaNote: '"Ban sài vận thủy, vô phi thị đạo" (Gánh củi gánh nước, thảy đều là Đạo) — lao tác với chánh niệm chính là tu hành.',
    recallQuestion: 'Chữ 道 (Đạo) gồm bộ Sước (辶 — đi xa) chở bộ nào ở trên?',
    recallOptions: ['Bộ Thủ (首 — cái đầu)', 'Bộ Tâm (心 — trái tim)', 'Bộ Sơn (山 — núi)'],
    recallCorrectIdx: 0,
  },
  '暮': {
    char: '暮',
    hanViet: 'Mộ',
    pinyin: 'mù',
    shortMeaning: 'Chiều tà, hoàng hôn',
    isKey: true,
    radicals: [
      { symbol: '艹', name: 'Thảo', meaning: 'Bụi cỏ' },
      { symbol: '日', name: 'Nhật', meaning: 'Mặt trời' },
      { symbol: '大', name: 'Đại', meaning: 'Khoảng trời rộng' },
    ],
    memoryFormula: 'Mặt trời (日) lặn dần xuống dưới bụi cỏ (艹 + 日) vào lúc cuối ngày → CHIỀU MỘ (Hoàng hôn)!',
    dharmaNote: 'Mở đầu bài Mộc bản buổi chiều: "Cảnh tống tang du mộ" — bóng chiều đã ngả, nhắc người tu kiểm điểm công phu cuối ngày.',
  },
  '山': {
    char: '山',
    hanViet: 'Sơn',
    pinyin: 'shān',
    shortMeaning: 'Ngọn núi',
    radicals: [{ symbol: '山', name: 'Sơn', meaning: 'Ba đỉnh núi cao vút' }],
    memoryFormula: 'Nhìn thẳng chữ 山 là thấy 3 ngọn núi nhô lên — Khổ 1 câu 3: "Xuyên sông, SƠN (山) – núi, Phụ đồi".',
    dharmaNote: '"Tây sơn nhật dĩ trầm" — mặt trời đã khuất sau núi Tây.',
  },
  '光': {
    char: '光',
    hanViet: 'Quang',
    pinyin: 'guāng',
    shortMeaning: 'Ánh sáng, thời gian',
    radicals: [
      { symbol: '火', name: 'Hỏa (biến thể trên)', meaning: 'Ngọn lửa sáng' },
      { symbol: '儿', name: 'Nhân chân người', meaning: 'Người cầm đuốc đi' },
    ],
    memoryFormula: 'Người (儿) giơ cao ngọn lửa trên đầu → tỏa ÁNH SÁNG (Quang).',
    dharmaNote: '"Quang âm nan cửu trú" — bóng sáng (ngày) và bóng tối (đêm) trôi qua rất nhanh, khó dừng lại lâu.',
    variantNote: 'Trang 81 sách giáo khoa in 光音 (Quang âm), bản Khóa Hư Lục thường ghi 光陰 (Quang âm — sáng tối, chỉ thời gian).',
  },
  '眼': {
    char: '眼',
    hanViet: 'Nhãn',
    pinyin: 'yǎn',
    shortMeaning: 'Con mắt, cái nhìn tỉnh táo',
    radicals: [
      { symbol: '目', name: 'Mục', meaning: 'Con mắt' },
      { symbol: '艮', name: 'Cấn', meaning: 'Dừng lại nhìn kỹ' },
    ],
    memoryFormula: 'Con mắt (目) dừng lại quan sát kỹ (艮) → con MẮT (Nhãn).',
    dharmaNote: '"Chư nhân tu trược nhãn" — mọi người phải mở mắt tỉnh táo để tâm quan sát.',
  },
  '昏': {
    char: '昏',
    hanViet: 'Hôn',
    pinyin: 'hūn',
    shortMeaning: 'Tối mù, hôn trầm buồn ngủ',
    isKey: true,
    radicals: [
      { symbol: '氏', name: 'Thị', meaning: 'Hạ xuống thấp' },
      { symbol: '日', name: 'Nhật', meaning: 'Mặt trời' },
    ],
    memoryFormula: 'Mặt trời (日) tụt xuống thấp (氏) rồi → trời tối mù, tâm trí uể oải buồn ngủ (HÔN TRẦM)!',
    dharmaNote: 'Hôn tán (昏散) là hai chướng ngại lớn nhất khi công phu: Hôn trầm (mê mờ buồn ngủ) và Tán loạn (tâm chạy lung tung).',
  },
  '散': {
    char: '散',
    hanViet: 'Tán',
    pinyin: 'sàn',
    shortMeaning: 'Tan rã, tản mác, tán loạn',
    radicals: [
      { symbol: '月', name: 'Nguyệt / Nhục', meaning: 'Cơ thể' },
      { symbol: '攵', name: 'Phốc', meaning: 'Gõ đập cho rời ra' },
    ],
    memoryFormula: 'Bên phải có bộ Phốc (攵 — đánh gõ) làm tách rời ra từng mảnh → TAN TÁC, TÁN LOẠN.',
    dharmaNote: 'Tránh cả hai thái cực: tâm chìm xuống là Hôn (昏), tâm bay nhảy phóng ra ngoài là Tán (散).',
  },
  '覺': {
    char: '覺',
    hanViet: 'Giác',
    pinyin: 'jué',
    shortMeaning: 'Tỉnh thức, giác ngộ',
    isKey: true,
    radicals: [
      { symbol: '見', name: 'Kiến', meaning: 'Nhìn thấy rõ ràng' },
    ],
    memoryFormula: 'Dưới cùng có bộ KIẾN (見 — nhìn thấy: "Kiến nhìn, Mục mắt") — mở mắt ra nhìn thấy rõ sự thật gọi là GIÁC (tỉnh giác)!',
    dharmaNote: '"Các nghi tỉnh giác, thận vật phóng dật" — mỗi người nên tự tỉnh thức, cẩn thận chớ buông lung.',
  },
  '木': {
    char: '木',
    hanViet: 'Mộc',
    pinyin: 'mù',
    shortMeaning: 'Cây cối, gỗ',
    isKey: true,
    radicals: [{ symbol: '木', name: 'Mộc', meaning: 'Thân cây, cành và rễ' }],
    memoryFormula: 'Câu 1 bài thơ 214 bộ thủ: "MỘC (木) – cây, Thủy nước, Kim vàng" — nhìn giống thân cây có cành lá và rễ!',
    dharmaNote: 'Mộc bản (木版) là tấm bảng gỗ pháp khí dùng báo giờ và cảnh tỉnh đại chúng trong thiền môn.',
  },
  '起': {
    char: '起',
    hanViet: 'Khởi',
    pinyin: 'qǐ',
    shortMeaning: 'Bắt đầu, đứng dậy',
    isKey: true,
    radicals: [
      { symbol: '走', name: 'Tẩu', meaning: 'Chạy, bước tới' },
      { symbol: '己', name: 'Kỷ', meaning: 'Tự mình' },
    ],
    memoryFormula: 'Tự mình (己) cất bước đứng dậy đi (走) → KHỞI ĐẦU!',
    dharmaNote: '"Khởi thất thư từ, lạc bát bình" — quy tắc Tiền thất hậu bát khi đánh Kiền chùy (khởi 7 tiếng thong thả, dứt 8 tiếng êm đều).',
  },
  '聽': {
    char: '聽',
    hanViet: 'Thính',
    pinyin: 'tīng',
    shortMeaning: 'Lắng nghe chăm chú',
    isKey: true,
    radicals: [
      { symbol: '耳', name: 'Nhĩ', meaning: 'Đôi tai' },
      { symbol: '目', name: 'Mục', meaning: 'Ánh mắt (nằm ngang)' },
      { symbol: '一', name: 'Nhất', meaning: 'Chuyên nhất' },
      { symbol: '心', name: 'Tâm', meaning: 'Trái tim' },
    ],
    memoryFormula: 'LẮNG NGHE thật sự phải dùng Tai (耳) + Mắt nhìn (目) + Một lòng (一) + Trái tim (心) → chữ THÍNH phồn thể cực kỳ sâu sắc!',
    dharmaNote: '"Chư Phật Long Thiên trắc nhĩ thính" — khi đánh đủ 3 hồi 108 tiếng trang nghiêm, chư Phật và Long Thiên đều nghiêng tai lắng nghe.',
    recallQuestion: 'Chữ 聽 (Thính — lắng nghe) phồn thể dạy ta lắng nghe bằng những bộ phận nào?',
    recallOptions: ['Tai (耳), Mắt (目), Một lòng (一) và Tâm (心)', 'Chỉ cần mỗi Miệng (口)', 'Chỉ cần Tay (手) và Chân (足)'],
    recallCorrectIdx: 0,
  },
  '禪': {
    char: '禪',
    hanViet: 'Thiền',
    pinyin: 'chán',
    shortMeaning: 'Thiền định, tâm tĩnh lặng',
    isKey: true,
    radicals: [
      { symbol: '礻', name: 'Thị', meaning: 'Lễ nghi, tâm linh' },
      { symbol: '田', name: 'Điền', meaning: 'Thửa ruộng bằng phẳng (trong 單)' },
    ],
    memoryFormula: 'Bên trái là bộ Thị tâm linh (礻), bên phải là ĐƠN (單 — đơn nhất, không rối rắm) → đưa tâm về chỗ đơn thuần tĩnh lặng là THIỀN.',
    dharmaNote: 'Tham thiền, niệm Phật, tu quán — ba cửa lớn dẫn vào đạo giải thoát được nhắc trong Thảo Đường cảnh sách.',
  },
  '慧': {
    char: '慧',
    hanViet: 'Tuệ',
    pinyin: 'huì',
    shortMeaning: 'Trí tuệ sáng suốt',
    radicals: [
      { symbol: '心', name: 'Tâm', meaning: 'Trái tim ở dưới' },
    ],
    memoryFormula: 'Ở trên là hình hai cây chổi cầm tay quét sạch bụi mờ cho Trái tim (心) bên dưới → tâm sạch sáng là TRÍ TUỆ!',
    dharmaNote: '"Như vô Bát-nhã chi tuệ, hãn năng giai chứng" — quán tâm vi tế nếu không có trí tuệ Bát-nhã thì khó chứng nhập.',
  },
  '空': {
    char: '空',
    hanViet: 'Không',
    pinyin: 'kōng',
    shortMeaning: 'Trống không, hư không, huyễn hóa',
    radicals: [
      { symbol: '穴', name: 'Huyệt', meaning: 'Cái hang trống' },
      { symbol: '工', name: 'Công', meaning: 'Người thợ đục rỗng' },
    ],
    memoryFormula: 'Thợ (工) đục thành cái hang trống (穴) → KHÔNG (trống rỗng, hư không).',
    dharmaNote: '"Thế giới không hoa, nhân thân mộng huyễn" — thế giới như hoa đốm giữa hư không, thân người như giấc chiêm bao.',
  },
  '火': {
    char: '火',
    hanViet: 'Hỏa',
    pinyin: 'huǒ',
    shortMeaning: 'Ngọn lửa',
    radicals: [{ symbol: '火', name: 'Hỏa', meaning: 'Ngọn lửa đang bốc cháy' }],
    memoryFormula: 'Khổ 1 câu 2: "HỎA (火) – lửa, Thổ đất, Nguyệt trăng, Nhật trời" — nhìn chữ y hệt ngọn lửa đang cháy bập bùng!',
    dharmaNote: '"Tam giới do hỏa trạch" — ba cõi Dục, Sắc, Vô Sắc nóng bức phiền não như ngôi nhà đang cháy.',
  },
  '樂': {
    char: '樂',
    hanViet: 'Lạc / Nhạc',
    pinyin: 'lè',
    shortMeaning: 'An vui, Cực Lạc',
    isKey: true,
    radicals: [
      { symbol: '木', name: 'Mộc', meaning: 'Giá gỗ đàn trống' },
      { symbol: '白', name: 'Bạch', meaning: 'Trống trắng ở giữa' },
      { symbol: '糸', name: 'Mịch', meaning: 'Dây đàn tơ hai bên' },
    ],
    memoryFormula: 'Trên giá gỗ (木) có dây tơ (糸) và mặt trống trắng (白) gảy lên âm nhạc → nghe nhạc thấy AN VUI (Lạc)!',
    dharmaNote: 'Cực Lạc (極樂) là cảnh giới an vui rốt ráo, không còn khổ đau sinh tử.',
  },
};

// ══════════════════════════════════════════════════════════════════════════════
// DỮ LIỆU ĐẠI CƯƠNG & THỰC HÀNH MỘC BẢN – CẢNH SÁCH (TỪ LO-TRINH-TU-HOC-DATA)
// ══════════════════════════════════════════════════════════════════════════════
export const MOC_BAN_FOUNDATION = {
  inscription: {
    title: '16 Chữ Vàng Khắc Trên Mộc Bản',
    chuHan: '生死事大，無常迅速，各宜醒覺，慎勿放逸。',
    hanViet: 'Sinh tử sự đại, vô thường tấn tốc, các nghi tỉnh giác, thận vật phóng dật.',
    dichNghia: 'Việc sinh tử là lớn, vô thường đến rất nhanh; mỗi người nên tỉnh giác, cẩn thận chớ buông lung.',
  },
  shapes: [
    {
      name: 'Mộc bản hình khánh',
      description: 'Tạo tác dáng khánh cân đối, giữa thân đục mặt hình nguyệt làm vị trí tạo âm, chạm khắc hoa văn biểu tượng.',
    },
    {
      name: 'Mộc bản hình cá chép (Mộc ngư)',
      description: 'Tạo tác dáng con cá — biểu trưng tinh thần tỉnh thức ngày đêm không ngủ, nhắc người tu không biếng trễ.',
    },
  ],
  practiceSteps: [
    { title: '1. Tư thế đứng', detail: 'Thân ngay ngắn, hai chân đứng vững vừa phải, vai thả lỏng, mắt hướng về Mộc bản giữ tâm chuyên chú.' },
    { title: '2. Cách cầm dùi', detail: 'Tay thuận cầm chắc nhưng linh hoạt, cổ tay thả lỏng; đánh lực vừa phải để âm rõ, tròn, không chát nặng.' },
    { title: '3. Quy tắc Tiền thất hậu bát', detail: 'Mỗi hồi gồm: khởi 7 tiếng thong thả (khởi thất thư từ), giữa 20 tiếng phân minh, cuối 8 tiếng êm đều (lạc bát bình) = 35 tiếng/hồi.' },
    { title: '4. Đủ 3 hồi = 108 tiếng', detail: 'Đánh 3 hồi (3 × 35 = 105 tiếng) rồi điểm thêm 3 tiếng kết thúc = 108 tiếng (biểu trưng đoạn trừ 108 phiền não).' },
    { title: '5. Nhịp đọc Cảnh sách', detail: 'Đúng chữ – Rõ tiếng – Đủ âm – Không nuốt chữ. Gặp dấu ● thì nghỉ lấy hơi; hơi ngắn đọc 2 câu nghỉ, hơi dài đọc 4 câu liền.' },
  ],
  commonMistakes: [
    'Đọc sai chữ hoặc tự ý đổi từ ngữ trong văn bản',
    'Đọc nuốt âm, mất âm cuối, ngắt câu sai mạch ý',
    'Nhịp đọc lúc nhanh lúc chậm tùy tiện, âm lượng thất thường',
    'Lạm dụng kỹ thuật giọng (ép trầm/cao quá) hoặc tâm thiếu tỉnh giác',
  ],
};

// ══════════════════════════════════════════════════════════════════════════════
// TRỌN BỘ 8 BÀI HỌC MỘC BẢN – CẢNH SÁCH (ĐỐI CHIẾU SÁCH TRANG 64–88 & GIÁO TRÌNH)
// ══════════════════════════════════════════════════════════════════════════════
export const MOC_BAN_LESSONS: CanhSachLesson[] = [
  // ── BÀI 1: MỘC BẢN BUỔI SÁNG ──
  {
    id: 'moc-ban-buoi-sang',
    order: 1,
    shortCode: 'Sáng · 01',
    session: 'sang',
    title: 'Mộc Bản Buổi Sáng (Triều Thì Mộc Bản)',
    chuHanTitle: '朝時木版',
    author: 'Vua Trần Thái Tông (1218–1277) · Trích Khóa Hư Lục',
    bookPages: { ngayThuong: 'Trang 64–65', ngayTrai: 'Trang 75–76' },
    segments: [
      {
        id: 'sang-1',
        label: 'Đoạn 1 · Khởi niệm A Di Đà Phật & 4 câu đầu',
        chuHan: ['南無阿彌陀佛。', '暘谷明將啟，', '漫漫黑地開。', '觸心塵競起，', '眩目色爭排。'],
        hanViet: [
          'Nam mô A Di Đà Phật. (3 lần)',
          'Dương cốc minh tương khải,',
          'Man man hắc địa khai.',
          'Xúc tâm trần cạnh khởi,',
          'Huyễn mục sắc tranh bài.',
        ],
        dienNom: [
          'Nam mô A Di Đà Phật (niệm 3 lần).',
          'Vầng ô sắp hé phương đông,',
          'Lờ mờ mặt đất ánh hồng rạng soi.',
          'Tự tâm xúc cảnh đổi dời,',
          'Muôn màu ngàn sắc mắt người choáng đi.',
        ],
        dichNghia: [
          'Dốc lòng quy mạng Đức Phật A Di Đà — bậc Vô Lượng Quang, Vô Lượng Thọ (niệm 3 tiếng).',
          'Ánh mặt trời phương Đông sắp mở sáng,',
          'Mặt đất tối mịt mênh mông đang dần khai mở.',
          'Khi tâm chạm cảnh, bụi trần tranh nhau dấy khởi,',
          'Muôn màu sắc huyễn ảo bày ra làm hoa mắt người.',
        ],
      },
      {
        id: 'sang-2',
        label: 'Đoạn 2 · 4 câu sau & Kính lễ Thường Tinh Tiến Bồ Tát',
        chuHan: ['臭殼休貪抱，', '埋頭早願臺。', '慇懃專六念，', '次得契方來。', '南無常精進菩薩摩訶薩。'],
        hanViet: [
          'Xú xác hưu tham bão,',
          'Mai đầu tảo nguyện đài.',
          'Ân cần chuyên lục niệm,',
          'Thứ đắc khế phương lai.',
          'Nam mô Thường Tinh Tiến Bồ-tát Ma-ha-tát. (3 lần)',
        ],
        dienNom: [
          'Xác phàm đắm chấp làm chi,',
          'Cất đầu tỉnh dậy tu trì hôm mai.',
          'Chuyên cần sáu niệm không sai,',
          'Sao cho công quả tương lai tròn đầy.',
          'Kính lễ Thường Tinh Tiến Bồ-tát Ma-ha-tát (niệm 3 lần).',
        ],
        dichNghia: [
          'Thân xác phàm tục ô uế chớ tham đắm ôm ấp,',
          'Đừng vùi đầu ngủ mê, hãy sớm hướng về Phật đài.',
          'Ân cần chuyên tâm thực hành Sáu niệm (Phật, Pháp, Tăng, Giới, Thí, Thiên),',
          'Mới có thể khế hợp công quả tốt đẹp trong tương lai.',
          'Dốc lòng quy kính Đại Bồ-tát Thường Tinh Tiến — bậc Bồ-tát lớn luôn tinh chuyên tu tập không ngơi nghỉ (niệm 3 tiếng).',
        ],
      },
    ],
    glossary: [
      { term: 'Nam mô A Di Đà Phật', chuHan: '南無阿彌陀佛', meaning: 'Dốc lòng quy mạng Đức Phật Vô Lượng Quang – Vô Lượng Thọ (niệm 3 tiếng khởi đầu bài kệ).' },
      { term: 'Dương cốc', chuHan: '暘谷', meaning: 'Nơi mặt trời mọc ở phương Đông (chỉ ánh bình minh).' },
      { term: 'Man man', chuHan: '漫漫', meaning: 'Mênh mông, mịt mù bóng đêm sắp tan.' },
      { term: 'Xúc tâm trần cạnh khởi', chuHan: '觸心塵競起', meaning: 'Tâm tiếp xúc ngoại cảnh khiến trần duyên tranh nhau dấy khởi.' },
      { term: 'Xú xác hưu tham bão', chuHan: '臭殼休貪抱', meaning: 'Chớ ôm ấp tham đắm thân xác giả tạm.' },
      { term: 'Lục niệm', chuHan: '六念', meaning: 'Sáu phép niệm: Niệm Phật, Pháp, Tăng, Giới, Thí, Thiên.' },
      { term: 'Thứ đắc khế phương lai', chuHan: '次得契方來', meaning: 'Từng bước (hoặc bản Khóa Hư Lục ghi 庶: ngõ hầu) khế hợp quả lành mai sau.' },
      { term: 'Thường Tinh Tiến Bồ-tát Ma-ha-tát', chuHan: '常精進菩薩摩訶薩', meaning: 'Đại Bồ-tát luôn dũng mãnh tinh tấn ngày đêm không giải đãi — tấm gương cho người xuất gia buổi sớm.' },
    ],
    readingAnalysis: [
      {
        title: '1. Nhắc nhở thời gian & giữ tâm trước cảnh trần',
        paragraphs: [
          'Hai câu đầu mượn cảnh bình minh ló dạng phương Đông báo hiệu ngày mới mở ra, đánh thức người xuất gia rời khỏi giấc ngủ, chuẩn bị thân tâm bước vào thời khóa buổi sáng.',
          'Hai câu kế chuyển vào nội tâm: ngay khi mắt thấy sắc, tai nghe tiếng, muôn trần cảnh lập tức tranh nhau kéo tâm ra ngoài. Người tu phải nhận diện sớm để giữ sự tỉnh giác.',
        ],
      },
      {
        title: '2. Không đắm chấp thân phàm, bền bỉ chuyên Sáu niệm',
        paragraphs: [
          'Thân xác phàm tục vốn vô thường, nên không vùi đầu trong giải đãi hưởng thụ mà lấy thân này làm phương tiện sớm hướng về Phật đài.',
          'Công phu tu tập không dựa vào cảm hứng nhất thời mà cần siêng năng chuyên cần Sáu niệm từng ngày để vun bồi công quả lâu dài.',
        ],
      },
    ],
    mainIdea:
      'Mượn hình ảnh bình minh để nhắc người tu tỉnh thức đúng giờ, không để trần cảnh chi phối, không đắm chấp thân phàm mà chuyên cần thực hành Sáu niệm ngay trong hiện tại.',
    takeaways: [
      { name: 'Tỉnh thức đúng giờ', description: 'Nghe tiếng Mộc bản liền thức dậy, không rơi vào hôn trầm giải đãi.' },
      { name: 'Giữ tâm trước sáu trần', description: 'Nhận biết sự tác động của ngoại cảnh để không bị cuốn theo.' },
      { name: 'Chuyên cần Sáu niệm', description: 'Duy trì công phu bền bỉ hằng ngày hướng về quả lành.' },
    ],
  },

  // ── BÀI 2: TỊNH NGHIỆP ĐƯỜNG CẢNH SÁCH ──
  {
    id: 'tinh-nghiep-duong-canh-sach',
    order: 2,
    shortCode: 'Sáng · 02',
    session: 'sang',
    title: 'Tịnh Nghiệp Đường Cảnh Sách',
    chuHanTitle: '淨業堂警策',
    author: 'Liên Trì Đại Sư — Tổ Vân Thê Châu Hoằng (1535–1615) · Vân Thê Pháp Vựng',
    bookPages: { ngayThuong: 'Trang 65–66', ngayTrai: 'Trang 76–77' },
    ritualOpening: 'Chắp tay bạch: “A Di Đà Phật, bạch Hòa thượng chư Tăng bố thí con tuyên cảnh sách, thỉnh Hòa thượng chư Tăng niệm Phật.”',
    ritualClosing: 'Vào mõ niệm Phật (Kệ tán A Di Đà Phật thân kim sắc · Niệm Phật 3 tràng · Hồi hướng)',
    segments: [
      {
        id: 'tn-1',
        label: 'Đoạn 1 · Thanh tịnh Ba nghiệp',
        chuHan: ['古德云：欲修淨土，', '須清三業，', '三業既潔，淨土可成，', '三業不淳，淨土無因。'],
        hanViet: [
          'Cổ đức vân: Dục tu Tịnh độ,',
          'tu thanh tam nghiệp.',
          'Tam nghiệp ký khiết, Tịnh độ khả thành;',
          'tam nghiệp bất thuần, Tịnh độ vô nhân. ●',
        ],
        dienNom: [
          'Bài cảnh sách trong nhà Tịnh nghiệp / Tuân nhời vàng cổ triết thuyền tông',
          'Muốn tu Tịnh độ thành công / Cốt sao ba nghiệp sạch trong làu làu.',
          'Thân khẩu ý trước sau tinh khiết / Thời hiện tiền Tịnh nghiệp mới nên',
          'Trau giồi ba nghiệp chưa chuyên / Vãng sinh Tịnh độ nhân duyên lu mờ.',
        ],
        dichNghia: [
          'Bậc cổ đức dạy rằng: Muốn tu pháp môn Tịnh Độ,',
          'trước hết phải làm thanh tịnh ba nghiệp (thân, khẩu, ý).',
          'Một khi ba nghiệp đã trong sạch, cảnh giới Tịnh Độ có thể thành tựu;',
          'ba nghiệp chưa thuần tịnh, thì không có nhân lành để sinh về Tịnh Độ.',
        ],
      },
      {
        id: 'tn-2',
        label: 'Đoạn 2 · Nhị lục thời chuyên tu',
        chuHan: ['故於二六時中，', '勤策身口意業。', '身勤則坐禪禮拜，', '口勤則諷誦默言，', '意勤則淨念相繼。'],
        hanViet: [
          'Cố ư nhị lục thời trung,',
          'cần sách thân khẩu, ý nghiệp. ●',
          'Thân cần tắc tọa thiền lễ bái.',
          'Khẩu cần tắc phúng tụng mặc ngôn.',
          'Ý cần tắc tịnh niệm tương kế. ●',
        ],
        dienNom: [
          'Ngày đêm phải sáu giờ tinh tiến,',
          'Ý miệng thân ba nghiệp cần chuyên.',
          'Thân cần lễ bái tọa thuyền,',
          'Miệng cần phúng tụng lặng yên ít nhời.',
          'Ý cần chuyên không rời tịnh niệm.',
        ],
        dichNghia: [
          'Cho nên suốt trong mười hai thời ngày đêm (sáu thời ngày, sáu thời đêm),',
          'phải siêng năng đốc thúc ba nghiệp thân, khẩu, ý.',
          'Thân siêng năng thì ngồi thiền, lễ bái;',
          'miệng siêng năng thì đọc tụng kinh chú và giữ lời nói tĩnh mặc;',
          'ý siêng năng thì giữ tịnh niệm nối tiếp nhau không gián đoạn.',
        ],
      },
      {
        id: 'tn-3',
        label: 'Đoạn 3 · Hiện tiền Tam-muội & Giữ thanh quy',
        chuHan: ['如是晝夜六時做去，', '即淨土現前，三昧可辦矣。', '六時之外，不得言談接對，', '往來相看，以廢淨業功夫。', '如有違此規約者，堂主舉罰。', '三諫不從者，饒他出堂，東去西去。'],
        hanViet: [
          'Như thị trú dạ lục thời tố khứ.',
          'Tức Tịnh độ hiện tiền tam muội khả biện hỹ! ●',
          'Lục thời chi ngoại, bất đắc ngôn đàm tiếp đối,',
          'vãng lai tương khán, dĩ phế tịnh nghiệp công phu. ●',
          'Như hữu vi thử quy ước giả, đường chủ cử phạt;',
          'tam gián bất tòng giả, nhiêu tha xuất đường, đông khứ tây khứ. ●',
        ],
        dienNom: [
          'Đêm và ngày kế tiếp không ngơi / Mới hay Tịnh độ hiện thời / Rõ ràng tam muội sáng ngời tự tâm.',
          'Ngoài sáu thời chuyên tâm tu tập / Không chuyện trò đón tiếp vãng lai / Nếu còn giao thiệp bề ngoài / Chỉ e tịnh nghiệp phí hoài công phu.',
          'Qui ước ấy ai dù không giữ / Ngôi Chủ đường xét cử phạt ngay / Ba lần can gián cố chây / Thời mời ra khỏi nhà này không dung.',
        ],
        dichNghia: [
          'Cứ như thế sáu thời ngày đêm bền bỉ hành trì,',
          'thì Tịnh Độ hiện ngay trước mắt, chánh định tam-muội có thể thành tựu vậy!',
          'Ngoài sáu thời khóa ra, không được chuyện trò tiếp khách,',
          'qua lại thăm viếng nhau mà làm bỏ phế công phu tịnh nghiệp.',
          'Nếu có ai làm trái quy ước này, vị Đường chủ sẽ nêu lỗi cử phạt;',
          'kẻ nào được khuyên can đến ba lần vẫn không nghe theo, thì cho ra khỏi đường tu, mặc tình đi đông đi tây.',
        ],
      },
    ],
    glossary: [
      { term: 'Tam nghiệp', chuHan: '三業', meaning: 'Thân nghiệp (hành vi), Khẩu nghiệp (lời nói), Ý nghiệp (tâm niệm).' },
      { term: 'Nhị lục thời', chuHan: '二六時', meaning: '2 × 6 = 12 thời (trọn vẹn 6 thời ban ngày và 6 thời ban đêm).' },
      { term: 'Tam-muội', chuHan: '三昧', meaning: 'Chánh định, tâm an trụ sáng suốt không loạn động.' },
      { term: 'Đường chủ cử phạt', chuHan: '堂主舉罰', meaning: 'Vị đứng đầu nhà Tịnh nghiệp nêu lỗi nhắc nhở, kỷ luật theo thanh quy.' },
    ],
    readingAnalysis: [
      {
        title: '1. Nền tảng của tu Tịnh nghiệp là thanh tịnh Ba nghiệp',
        paragraphs: [
          'Việc tu Tịnh Độ không chờ đến tương lai mới tính, mà đặt gốc ngay hiện tại qua việc gột rửa thân – khẩu – ý. Ba nghiệp chưa thuần khiết thì chưa đủ nhân vãng sinh.',
        ],
      },
      {
        title: '2. Công phu 6 thời liên tục & kỷ luật đạo tràng',
        paragraphs: [
          'Cả ngày lẫn đêm siêng năng lễ bái – tọa thiền (thân), phúng tụng – giữ tĩnh mặc (khẩu), nối tiếp tịnh niệm (ý). Ngoài giờ công phu cũng hạn chế trò chuyện vãng lai làm tán tâm.',
          'Thanh quy chung bảo hộ công phu đại chúng: có lỗi được khuyên răn ba lần; nếu cố tình không sửa thì phải rời khỏi đường tu.',
        ],
      },
    ],
    mainIdea:
      'Lấy thanh tịnh ba nghiệp làm gốc tu Tịnh Độ, giữ công phu sáu thời liên tục, tiết chế ngoại duyên và nghiêm trì thanh quy đại chúng.',
    takeaways: [
      { name: 'Soi xét Thân – Khẩu – Ý', description: 'Chuyển hóa từng cử chỉ, lời nói và ý niệm ngay trong hiện tại.' },
      { name: 'Bảo hộ tịnh niệm', description: 'Hạn chế chuyện trò xã giao vô ích ngoài thời khóa.' },
      { name: 'Tôn trọng thanh quy', description: 'Hoan hỷ tiếp nhận lời nhắc nhở để cùng đại chúng tinh tiến.' },
    ],
  },

  // ── BÀI 3: LÃO ĐƯỜNG CẢNH SÁCH ──
  {
    id: 'lao-duong-canh-sach',
    order: 3,
    shortCode: 'Sáng · 03',
    session: 'sang',
    title: 'Lão Đường Cảnh Sách',
    chuHanTitle: '老堂警策',
    author: 'Liên Trì Đại Sư — Tổ Vân Thê Châu Hoằng (1535–1615) · Vân Thê Pháp Vựng (Biệt Tập 11)',
    bookPages: { ngayTrai: 'Trang 77–79' },
    segments: [
      {
        id: 'lao-1',
        label: 'Đoạn 1 · Nhân mệnh vô thường',
        chuHan: ['佛言。人命無常，促於呼吸。', '少年亦爾，何況老乎。', '我今慇懃來相警策。', '唯願大德，勿以人微，而輕其語。'],
        hanViet: [
          'Phật ngôn: “Nhân mệnh vô thường, xúc ư hô hấp”. ●',
          'Thiếu niên diệc nhĩ, hà huống lão hồ? Ngã kim ân cần, lai tương cảnh sách. ●',
          'Duy nguyện Đại đức, vật dĩ nhân vi nhi khinh kỳ ngữ. ●',
        ],
        dienNom: [
          'Nhời đức Thế Tôn dạy rằng: “Mệnh con người ta chẳng thường, ví như bóng đèn mây nổi, lửa chớp chiêm bao chợt về cõi âm ty tới khi tắt hơi thoi thóp”. ●',
          'Ví đương thủa sức dài vai rộng, má phấn môi son, tơ mành mành mà bỏ cách cõi trần, cũng chan chan thấy vậy. ● Phương chi lúc tuổi già mệnh yếu, làm sao cho trốn khỏi vậy ôi! ●',
          'Thầy Thượng tọa khắn đáu trong lòng, vậy đem để làm nhời khuyên nhủ. ● Kính xin trong đại chúng chớ thấy rằng người hèn mà khinh rẻ thủa nhời. ●',
        ],
        dichNghia: [
          'Đức Phật dạy: “Mạng sống con người vô thường, ngắn ngủi gấp rút chỉ ở trong một hơi thở ra vào.”',
          'Người tuổi trẻ còn mong manh như thế, huống chi người tuổi đã già!',
          'Nay tôi ân cần đến đây khuyên răn, sách tấn lẫn nhau.',
          'Chỉ mong chư vị Đại đức chớ thấy người nói thân phận nhỏ mọn mà xem nhẹ lời khuyên này.',
        ],
      },
      {
        id: 'lao-2',
        label: 'Đoạn 2 · Quán thân già & bóng xế',
        chuHan: ['當觀此身，目暗耳聾。', '髮白面皺，背傴要曲。', '骨痛筋攣，步履龍鍾，精神昏塞。', '譬諸夕陽西照，光景無多。', '衰草迎秋，凋零頃刻。'],
        hanViet: [
          'Đương quán thử thân, mục ám, nhĩ lung, phát bạch, diện sứa, bối khu, yêu khúc, cốt thống, cân loan, bộ lý long chung, tinh thần hôn tắc. ●',
          'Thí chư tịch dương tây chiếu, quang cảnh vô đa, suy thảo nghinh thu, điêu linh khoảnh khắc. ●',
        ],
        dienNom: [
          'Xin ai ai xem lấy thân này, tới khi già thời mắt lòa tai điếc, tóc bạc, da nhăn, ● lưng gù, sườn vạy, gân chuyển xương đau, bước bước gập ghềnh, tinh thần mờ mịt. ●',
          'Ví như non đoài bóng xế, còn sáng là bao, ngọn cỏ tới mùa thu, dầu dầu héo hắt. ●',
        ],
        dichNghia: [
          'Hãy quán chiếu thân này: khi về già thì mắt mờ, tai điếc;',
          'Tóc bạc trắng, mặt nhăn nheo, lưng còng gù, eo cong vẹo;',
          'Xương cốt đau nhức, gân cốt co rút (cân loan), bước đi lẩy bẩy không được vững chắc (bộ lý long chung), tinh thần mờ tối nghẽn tắc.',
          'Ví như ánh sáng mặt trời buổi chiều tà lặn về phía phương Tây lúc gần tối (tịch dương tây chiếu), thời giờ sáng sủa chẳng còn nhiều nữa (quang cảnh vô đa);',
          'Như ngọn cỏ già héo úa đón gió sương mùa thu (suy thảo nghinh thu), héo tàn rơi rụng chỉ trong chốc lát (điêu linh khoảnh khắc).',
        ],
      },
      {
        id: 'lao-3',
        label: 'Đoạn 3 · Quyết chí vãng sinh',
        chuHan: ['故知此身不久，必赴死門。', '前路茫茫，畢竟何往。', '大德誠如己事已辦，非愚所知。', '其或未然，可不猛省無常，戰兢惕勵。', '諦思淨土，決志往生。', '放下萬緣，一心念佛。'],
        hanViet: [
          'Cố tri thử thân bất cửu, tất phó tử môn. Tiền lộ mang mang, tất kính hà vãng. ●',
          'Đại đức, thành như kỷ sự dĩ biện, phi ngu sở tri. Kỳ hoặc vị nhiên, khả bất mãnh tỉnh vô thường, chiến căng dịch lệ. ●',
          'Đế tư Tịnh độ quyết chí vãng sinh, phóng hạ vạn duyên nhất tâm niệm Phật. ●',
        ],
        dienNom: [
          'Vì vậy biết thân này là hư dối, cửa tử môn đã hé cánh đợi chờ, bước chân ra mờ mịt chốn hôn cù, đường trước ấy biết qua đâu chăng nhẽ. ●',
          'Xin bạch trong đại chúng! Thực như mệnh con người ta đã tỏ, chẳng phải rằng ai dám ngỏ hay. ● Những ai ai chưa biết nguồn cơn, nỗi lão bệnh tử sinh là thế thế. ●',
          'Há chẳng nên xét mình tinh tiến, gắng sức tu hành cơn nhất đán nữa lấy gì mà trông cậy. ● Sao bằng tu Tịnh độ pháp môn, xin cùng nhau niệm Phật tu hành, khi lâm chung thác chất liên đài, về Tịnh độ theo đòi đức Phật. ●',
        ],
        dichNghia: [
          'Cho nên biết thân này chẳng ở được lâu, chắc chắn phải đi vào cửa chết.',
          'Con đường phía trước mịt mù vô định, rốt cuộc rồi sẽ đi về đâu?',
          'Chư vị Đại đức! Thật thà mà nói, nếu việc lớn của bản thân (chứng nhập Thánh quả, liễu sanh thoát tử) các vị đã thành tựu xong rồi, thì kẻ ngu như tôi chẳng thể nào biết được.',
          'Nếu giả như vẫn chưa thành tựu, thì há chẳng nên mãnh liệt cảnh tỉnh vô thường, chiến đấu căng mình thận trọng tự răn trước ma vô thường hay sao?',
          'Hãy suy xét thật sâu sắc, tin chắc về cảnh giới Tịnh Độ (Tín), quyết chí phát nguyện vãng sinh (Nguyện);',
          'Buông xả muôn duyên trần thế, nhất tâm thực hành niệm Phật (Hạnh).',
        ],
      },
    ],
    glossary: [
      { term: 'Xúc ư hô hấp', chuHan: '促於呼吸', meaning: 'Ngắn ngủi gấp rút chỉ trong một hơi thở ra vào.' },
      { term: 'Bối khu, yêu khúc', chuHan: '背傴要曲', meaning: 'Lưng còng gù, eo lưng cong vẹo khi về già.' },
      { term: 'Cốt thống, cân loan', chuHan: '骨痛筋攣', meaning: 'Xương cốt đau nhức, gân bị co rút lại không duỗi thẳng được (Loan 攣 = co rút).' },
      { term: 'Bộ lý long chung', chuHan: '步履龍鍾', meaning: 'Bước đi lẩy bẩy, chậm chạp, không được vững chắc (trang 77 sách in khuyết chữ 龍, đã đối chiếu bổ khuyết chuẩn).' },
      { term: 'Tinh thần hôn tắc', chuHan: '精神昏塞', meaning: 'Tinh thần mờ tối, trí nhớ lẫn lộn, nghẽn tắc không còn minh mẫn.' },
      { term: 'Thí chư tịch dương tây chiếu', chuHan: '譬諸夕陽西照', meaning: 'Ví như ánh sáng mặt trời buổi chiều tà lặn về phía đằng Tây lúc gần tối.' },
      { term: 'Quang cảnh vô đa', chuHan: '光景無多', meaning: 'Ánh sáng và quỹ thời gian chẳng còn nhiều nữa.' },
      { term: 'Suy thảo nghinh thu', chuHan: '衰草迎秋', meaning: 'Ngọn cỏ già héo úa đón gió sương mùa thu.' },
      { term: 'Điêu linh khoảnh khắc', chuHan: '凋零頃刻', meaning: 'Héo tàn, rơi rụng nhanh chóng chỉ trong khoảnh khắc.' },
      { term: 'Đại đức thành như kỷ sự dĩ biện', chuHan: '大德誠如己事已辦', meaning: 'Thật thà mà nói (thành như), nếu việc lớn của bản thân các vị — bao gồm chứng nhập Thánh quả, liễu sanh thoát tử — đã thành tựu xong rồi.' },
      { term: 'Phi ngu sở tri', chuHan: '非愚所知', meaning: 'Kẻ ngu như tôi (lời khiêm xưng của Liên Trì Đại Sư) chẳng thể biết được (không dám bàn đến bậc đã chứng đạo).' },
      { term: 'Kỳ hoặc vị nhiên', chuHan: '其或未然', meaning: 'Nếu giả như chưa được như vậy (chưa thành tựu giải thoát).' },
      { term: 'Mãnh tỉnh vô thường, chiến căng dịch lệ', chuHan: '猛省無常，戰兢惕勵', meaning: 'Mãnh liệt cảnh tỉnh vô thường, chiến đấu căng mình, thận trọng tự răn trước tử ma và ma vô thường.' },
      { term: 'Đế tư Tịnh độ · Quyết chí vãng sinh · Nhất tâm niệm Phật', chuHan: '諦思淨土・決志往生・一心念佛', meaning: 'Trọn đủ Tam Tư Lương Tịnh Độ: Đế tư Tịnh độ (suy xét sâu sắc cảnh giới Tịnh Độ = TÍN), Quyết chí vãng sinh (= NGUYỆN), Phóng hạ vạn duyên nhất tâm niệm Phật (= HẠNH).' },
    ],
    readingAnalysis: [
      {
        title: '1. Cảnh tỉnh tuổi già và sự suy hoại tự nhiên của thân mạng',
        paragraphs: [
          'Bài văn dẫn lời Phật về mạng sống mong manh trong hơi thở: người trẻ còn có thể ra đi bất ngờ, huống chi người tuổi đã cao.',
          'Lần lượt quán sát từng dấu hiệu suy yếu (mắt lòa, tai điếc, tóc bạc, lưng gù, xương đau, gân co rút, bước đi không vững chắc, tinh thần mờ tối) như ánh nắng chiều lặn về phương Tây chẳng còn bao lâu và ngọn cỏ héo đón gió thu rơi rụng trong chốc lát, giúp người tu tỉnh mộng.',
        ],
      },
      {
        title: '2. Phân định rõ: Bậc đã xong việc vs. Người chưa thành tựu',
        paragraphs: [
          'Câu “Đại đức thành như kỷ sự dĩ biện, phi ngu sở tri” là lời khiêm cung sâu sắc: thật thà mà nói, nếu các vị đã thành tựu việc lớn sanh tử, chứng nhập Thánh quả xong xuôi rồi thì kẻ ngu chẳng dám bàn tới.',
          'Ngược lại, nếu chưa thành tựu (“kỳ hoặc vị nhiên”), thì phải mãnh liệt tỉnh giác vô thường, chiến đấu căng mình và thận trọng cảnh giác trước ma vô thường (tử ma), tuyệt đối không được chủ quan buông lơi.',
        ],
      },
      {
        title: '3. Trọn vẹn Tam Tư Lương Tịnh Độ (Tín – Nguyện – Hạnh)',
        paragraphs: [
          'Ba vế kết bài gói trọn 3 yếu tố cốt lõi của pháp môn Tịnh Độ: “Đế tư Tịnh độ” (suy xét thật sâu sắc về cảnh giới Tịnh Độ để sanh lòng tin chắc — TÍN), “Quyết chí vãng sinh” (dốc lòng cầu sinh Cực Lạc — NGUYỆN), và “Phóng hạ vạn duyên, nhất tâm niệm Phật” (buông sạch tạp duyên, chuyên tâm thực hành — HẠNH).',
        ],
      },
    ],
    mainIdea:
      'Quán chiếu sự già yếu và hữu hạn của thân mạng như bóng chiều tà, cỏ mùa thu để mạnh mẽ tỉnh thức vô thường, buông xả vạn duyên và nhất tâm niệm Phật.',
    takeaways: [
      { name: 'Quý trọng từng hơi thở', description: 'Đời người ngắn ngủi trong một hơi thở, chớ hẹn ngày mai mới tu.' },
      { name: 'Buông xả vạn duyên', description: 'Thu gọn bớt những dính mắc ngoài thân để tâm hướng trọn về Tịnh Độ.' },
    ],
  },

  // ── BÀI 4: CHÚNG CHỨC / CHỨC SỰ CẢNH SÁCH ──
  {
    id: 'chung-chuc-canh-sach',
    order: 4,
    shortCode: 'Sáng · 04',
    session: 'sang',
    title: 'Chúng Chức Cảnh Sách (Phân Công)',
    chuHanTitle: '眾職警策',
    author: 'Liên Trì Đại Sư — Tổ Vân Thê Châu Hoằng (1535–1615) · Vân Thê Cộng Trụ Quy Ước',
    bookPages: { ngayThuong: 'Trang 69–71', ngayTrai: 'Trang 79–80' },
    segments: [
      {
        id: 'cc-1',
        label: 'Đoạn 1 · Bổn phận chức sự tùng lâm',
        chuHan: ['夫為職事者。本是輔翼叢林，', '供養佛法僧寶，成辦所修，', '自利利他之務，故須盡心竭力。', '猶恐心之不盡，力之未竭，', '何可厭煩，託事偷安。', '至有所失，彼此不備。'],
        hanViet: [
          'Phù vi chức sự giả: Bản thị phụ dực tùng lâm cúng dàng Phật - Pháp - Tăng Bảo, thành biện sở tu, tự lợi lợi tha chi vụ, cố tu tận tâm kiệt lực. ●',
          'Do khủng tâm chi bất tận, lực chi vị kiệt, hà khả yếm phiền thác sự thâu an? Chí hữu sở thất bỉ thử bất bị. ●',
        ],
        dienNom: [
          'Đây bài cảnh sách phân công / Đảm đang chức sự trong tùng lâm ta',
          'Cúng dàng Phật, Pháp, Tăng-già / Làm tròn nhiệm vụ lợi ta lợi người.',
          'Nên chẳng quản hao hơi nhọc sức / Cố gắng làm công đức vẹn tuyền',
          'Nhẽ đâu ngại khó ngại phiền / Mượn điều lẩn tránh ngồi yên sao đành.',
          'Lỡ ra khuyết điểm phát sinh / Công việc chúng cũng trở thành dở dang.',
        ],
        dichNghia: [
          'Phàm người đảm nhận chức sự trong chùa vốn là để nâng đỡ, hộ trì tùng lâm,',
          'cúng dường ba ngôi Phật – Pháp – Tăng Bảo, giúp thành tựu việc tu học,',
          'làm tròn phận sự tự lợi và lợi tha, cho nên phải hết lòng dốc sức.',
          'Còn e tâm mình chưa hết lòng, sức mình chưa dốc cạn,',
          'sao lại có thể ngại nhọc chán phiền, mượn cớ trốn việc để cầu an nhàn riêng?',
          'Đến nỗi để xảy ra thiếu sót hư hỏng, khiến đôi bên đều không trọn vẹn.',
        ],
      },
      {
        id: 'cc-2',
        label: 'Đoạn 2 · Gánh củi gánh nước đều là Đạo',
        chuHan: ['然供他即是供己，各各成辦事業。', '所以搬柴運水，無非是道，', '作用唯在當人，豈可欣此厭彼，憚勞自逸。'],
        hanViet: [
          'Nhiên cung tha tức thị cung kỷ, các các thành biện sự nghiệp. ●',
          'Sở dĩ ban sài vận thủy, vô phi thị đạo. Tác dụng duy tại đương nhân, khởi khả hân thử yếm bỉ, đạn lao tự dật. ●',
        ],
        dienNom: [
          'Nên suy xét đảm đang nghiêm túc / Phục vụ người tức phục vụ mình.',
          'Chăm lo củi nước hoàn thành / Cũng là đường lối tu hành cần chuyên',
          'Giúp ta giác ngộ cơ thuyền / So đo hơn thiệt não phiền càng tăng.',
        ],
        dichNghia: [
          'Song phụng sự cúng dường người khác chính là cúng dường cho mình, ai nấy đều nhờ đó thành tựu đạo nghiệp.',
          'Cho nên việc bửa củi gánh nước chẳng có việc gì không phải là Đạo;',
          'diệu dụng cốt ở ngay nơi người đương cơ, há lại thích việc nhàn ghét việc khó, sợ nhọc mà tự buông lung?',
        ],
      },
      {
        id: 'cc-3',
        label: 'Đoạn 3 · Gương lao tác chư Tổ & Phát tâm gánh vác',
        chuHan: ['胡不見曹溪負舂，雪峰司飯，溈山典食。', '徑山洗籌，百丈不作不食，壽昌終身力耕。', '俱有榜樣，悉成傳燈諸祖。', '由斯觀之，執勞服役，殊非分外事也。', '現前共住，如是大眾。而常住各職事，每每缺人。', '有力者，即宜挺身向前，奚當退縮私安。', '除其不樂為佛為祖者，吾末如之何也已矣！'],
        hanViet: [
          'Hồ bất kiến: Tào Khê phụ thung, Tuyết Phong ty phạn, Quy Sơn điển thực. ●',
          'Kính Sơn tẩy trù, Bách Trượng bất tác bất thực, Thọ Xương chung thân lực canh. Câu hữu bảng dạng tất thành truyền đăng chư Tổ. ●',
          'Do tư quan chi, chấp lao phục dịch, thù phi phận ngoại sự dã. ●',
          'Hiện tiền cộng trụ, như thị đại chúng nhi thường trụ, các chức sự mỗi mỗi khuyết nhân. ●',
          'Hữu lực giả, tức nghi đĩnh thân hướng tiền, hề đương thoái xúc tư an? ●',
          'Trừ kỳ bất nhạo vi Phật vi Tổ giả, ngô mạt như chi hà dã dĩ hĩ. ●',
        ],
        dienNom: [
          'Tổ Tào Khê siêng năng giã gạo / Tổ Tuyết Phong tần tảo làm cơm / Quy Sơn bếp núc chăm nom / Kính Sơn quét tước thường làm vệ sinh.',
          'Tổ Bách Trượng thanh minh trong chúng / Ngày không làm thời cũng không ăn / Thọ Xương cày cấy chung thân / Đều là những bậc vĩ nhân cửa thuyền.',
          'Gương xưa mãi mãi còn truyền / Cần lao phục vụ lực điền tận tâm / Nay đại chúng tùng lâm cộng trụ / Chức vụ thường thiếu sự gắng công.',
          'Ai đủ sức nên xung phong / Rụt rè khoáng phế việc chung sao đành / Có công Phật, Tổ mới thành / Không thời biển khổ lênh đênh đời đời.',
        ],
        dichNghia: [
          'Sao chẳng thấy xưa kia Tổ Tào Khê đeo đá giã gạo, Tổ Tuyết Phong nấu cơm, Tổ Quy Sơn làm Điển tọa coi việc ăn uống;',
          'Tổ Kính Sơn rửa thẻ nhà xí, Tổ Bách Trượng một ngày không làm một ngày không ăn, Tổ Thọ Xương suốt đời cày ruộng!',
          'Các Ngài đều nêu gương sáng, thảy đều thành bậc Tổ sư truyền đăng nối pháp.',
          'Từ đó mà xét, việc chịu nhọc chấp tác phụng sự tuyệt nhiên chẳng phải việc ngoài bổn phận vậy!',
          'Hiện tiền đại chúng đông đảo cùng ở chung như thế, mà các ban chức sự của thường trụ lại luôn thiếu người gánh vác.',
          'Người có sức lực nên dũng mãnh đứng ra nhận lãnh tiến lên phía trước, cớ sao lại rụt rè thoái lui cầu an nhàn riêng?',
          'Chỉ trừ kẻ chẳng muốn làm Phật làm Tổ thì tôi cũng đành chịu không biết nói sao nữa vậy!',
        ],
      },
    ],
    glossary: [
      { term: 'Phụ dực tùng lâm', chuHan: '輔翼叢林', meaning: 'Nâng đỡ, hộ trì ngôi chùa và sinh hoạt chung của đại chúng.' },
      { term: 'Ban sài vận thủy', chuHan: '搬柴運水', meaning: 'Gánh củi gánh nước — chỉ mọi việc chấp tác giản dị hằng ngày.' },
      { term: 'Tào Khê phụ thung', chuHan: '曹溪負舂', meaning: 'Lục Tổ Huệ Năng xưa đeo đá giã gạo tại chùa Đông Thiền.' },
      { term: 'Bách Trượng bất tác bất thực', chuHan: '百丈不作不食', meaning: 'Thiền sư Bách Trượng giữ gia phong: một ngày không làm thì một ngày không ăn.' },
    ],
    readingAnalysis: [
      {
        title: '1. Chấp tác là tu tập — Phụng sự đại chúng là phụng sự chính mình',
        paragraphs: [
          'Đảm nhận chức sự trong chùa không phải việc tạp bên ngoài đạo, mà là phương tiện trực tiếp cúng dường Tam Bảo và mài giũa tâm nhẫn nại, bình đẳng, không so đo hơn thiệt.',
        ],
      },
      {
        title: '2. Sáu tấm gương Tổ sư cần lao',
        paragraphs: [
          'Từ Lục Tổ Tào Khê giã gạo, Tổ Tuyết Phong nấu cơm, Tổ Quy Sơn coi bếp, Tổ Kính Sơn quét dọn, Tổ Bách Trượng đến Tổ Thọ Xương cày cấy suốt đời — các bậc chứng ngộ đều thành tựu từ tâm phụng sự không ngại nhọc nhằn.',
        ],
      },
    ],
    mainIdea:
      'Khuyến tấn tinh thần trách nhiệm, chủ động gánh vác chức sự đại chúng, xem lao tác phụng sự Tam Bảo là con đường thực tu theo gương chư Tổ.',
    takeaways: [
      { name: 'Trách nhiệm với việc chung', description: 'Làm tròn phận sự, không thoái thác để công việc đại chúng dở dang.' },
      { name: 'Tu ngay trong lao tác', description: 'Gánh củi gánh nước với chánh niệm đều là cơ duyên giác ngộ.' },
    ],
  },

  // ── BÀI 5: MỘC BẢN BUỔI CHIỀU ──
  {
    id: 'moc-ban-buoi-chieu',
    order: 5,
    shortCode: 'Chiều · 05',
    session: 'chieu',
    title: 'Mộc Bản Buổi Chiều (Hoàng Hôn Khuyến Chúng)',
    chuHanTitle: '暮時木版',
    author: 'Vua Trần Thái Tông (1218–1277) · Trích Khóa Hư Lục',
    bookPages: { ngayThuong: 'Trang 71', ngayTrai: 'Trang 81' },
    segments: [
      {
        id: 'chieu-1',
        label: 'Đoạn 1 · Khởi niệm A Di Đà Phật & 4 câu đầu',
        chuHan: ['南無阿彌陀佛。', '景送桑榆暮，', '西山日已沈。', '光音難久駐，', '老病易相侵。'],
        hanViet: [
          'Nam mô A Di Đà Phật. (3 lần)',
          'Cảnh tống tang du mộ,',
          'Tây sơn nhật dĩ trầm.',
          'Quang âm nan cửu trú,',
          'Lão bệnh dị tương xâm.',
        ],
        dienNom: [
          'Nam mô A Di Đà Phật (niệm 3 lần).',
          'Bóng chiều đã xế ngàn dâu,',
          'Mặt trời thấp thoáng gác đầu non Tây.',
          'Thời giờ thấm thoắt mau thay,',
          'Cái già cái bệnh theo ngay bên mình.',
        ],
        dichNghia: [
          'Dốc lòng quy mạng Đức Phật A Di Đà — bậc Vô Lượng Quang, Vô Lượng Thọ (niệm 3 tiếng).',
          'Cảnh chiều tà ngả bóng trên nương dâu cây du,',
          'Mặt trời nơi núi Tây đã lặn khuất.',
          'Thời gian thấm thoắt khó dừng lại lâu,',
          'Già yếu và bệnh tật rất dễ xâm chiếm thân này.',
        ],
      },
      {
        id: 'chieu-2',
        label: 'Đoạn 2 · 4 câu sau & Kính lễ Bản Sư Thích Ca',
        chuHan: ['死至誰能戀，', '期來孰可禁。', '諸人須著眼，', '昏散勿觀心。', '南無本師釋迦牟尼佛。'],
        hanViet: [
          'Tử chí thùy năng luyến,',
          'Kỳ lai thục khả khâm.',
          'Chư nhân tu trược nhãn,',
          'Hôn tán vật quan tâm.',
          'Nam mô Bản sư Thích Ca Mâu Ni Phật. (3 lần)',
        ],
        dienNom: [
          'Chẳng ai có thuốc trường sinh,',
          'Hàng ngày cái chết vẫn rình bên ta.',
          'Hôn trầm tán loạn tránh xa,',
          'Mọi người tự giác để mà tiến tu.',
          'Nam mô Bản sư Thích Ca Mâu Ni Phật (niệm 3 lần).',
        ],
        dichNghia: [
          'Cái chết đến ai có thể lưu luyến giữ lại,',
          'Kỳ hạn tới không ai ngăn cấm nổi.',
          'Mọi người cần mở mắt tỉnh táo để ý,',
          'Chớ để hôn trầm, tán loạn xâm chiếm tâm mình.',
          'Dốc lòng quy mạng Đức Bản Sư Thích Ca Mâu Ni Phật — bậc Thầy gốc Năng nhân tịch mặc của cõi Ta-bà (niệm 3 tiếng).',
        ],
      },
    ],
    glossary: [
      { term: 'Tang du', chuHan: '桑榆', meaning: 'Nương dâu, cây du — chỉ hướng Tây lúc mặt trời sắp lặn.' },
      { term: 'Quang âm', chuHan: '光音 / 光陰', meaning: 'Thời gian ngày tháng trôi qua (sách trang 81 in 光音, Khóa Hư Lục in 光陰).' },
      { term: 'Kỳ lai thục khả khâm', chuHan: '期來孰可禁', meaning: 'Kỳ hạn vô thường đã đến thì ai ngăn cấm được.' },
      { term: 'Hôn tán', chuHan: '昏散', meaning: 'Hôn trầm (mờ mịt buồn ngủ) và Tán loạn (tâm chạy theo vọng niệm).' },
      { term: 'Bản sư Thích Ca Mâu Ni Phật', chuHan: '本師釋迦牟尼佛', meaning: 'Đức Phật Thích Ca Mâu Ni — bậc Thầy gốc khai sáng Chánh pháp tại cõi Ta-bà.' },
    ],
    readingAnalysis: [
      {
        title: '1. Hoàng hôn nhắc thời gian qua mau & quy luật sinh lão bệnh tử',
        paragraphs: [
          'Ánh nắng xế bóng trên ngọn cây dâu báo hiệu một ngày sắp hết, nhắc người tu soi lại công phu từ sáng đến chiều: thời gian không chờ đợi, già bệnh luôn theo sát.',
        ],
      },
      {
        title: '2. Tránh hôn trầm, tán loạn — Tự giác tiến tu',
        paragraphs: [
          'Cái chết không hẹn trước và không có thuốc trường sinh. Thay vì buông xuôi, hai câu kết nhắc mở mắt tỉnh táo ("tu trược nhãn"), giữ tâm không rơi vào hôn trầm hay tán loạn.',
        ],
      },
    ],
    mainIdea:
      'Mượn bóng chiều xế núi Tây để cảnh tỉnh sự trôi nhanh của thời gian và vô thường (già, bệnh, chết); khuyên tránh hôn trầm tán loạn, tự giác tiến tu.',
    takeaways: [
      { name: 'Quý trọng từng ngày qua', description: 'Tranh thủ khi còn khỏe mạnh để tinh tấn hành trì.' },
      { name: 'Nhận diện hôn trầm – tán loạn', description: 'Thấy tâm uể oải hoặc phóng dật liền thu nhiếp về chánh niệm.' },
    ],
  },

  // ── BÀI 6: THẢO ĐƯỜNG HÒA THƯỢNG TRUY TỐ CẢNH SÁCH ──
  {
    id: 'thao-duong-canh-sach',
    order: 6,
    shortCode: 'Chiều · 06',
    session: 'chieu',
    title: 'Thảo Đường Hòa Thượng Truy Tố Cảnh Sách',
    chuHanTitle: '草堂和尚緇素警策',
    author: 'Thảo Đường Hòa Thượng (草堂和尚 · có dẫn Tứ Liệu Giản của Tổ Vĩnh Minh Diên Thọ)',
    bookPages: { ngayThuong: 'Trang 71–74', ngayTrai: 'Trang 81–84' },
    ritualClosing: 'Vào mõ niệm Phật · Hồi hướng (Niệm Phật công đức thù thắng hạnh...)',
    segments: [
      {
        id: 'td-1',
        label: 'Đoạn 1 · Thế giới không hoa & Ba cửa tu hành',
        chuHan: ['世界空花，人身夢幻。', '一切諸法，悉屬無常，無可恃怙。', '若不修行，則隨其幻境，飄流長劫，無有返期。', '是故如來愍此，出現於世，以法教之。', '令其息煩惱火，竭愛欲流。處涅槃城，脫生死殼。', '然修行徑路非一，要而言之有三。曰參禪，念佛，修觀。'],
        hanViet: [
          'Thế giới không hoa, nhân thân mộng huyễn. Nhất thiết chư pháp tất thuộc vô thường, vô khả thị hỗ. ●',
          'Nhược bất tu hành, tắc tùy kỳ huyễn cảnh, phiêu lưu trường kiếp, vô hữu phản kỳ. ●',
          'Thị cố Như Lai mẫn thử, xuất hiện ư thế dĩ pháp giáo chi. Linh kỳ tức phiền não hỏa, kiệt ái dục lưu. Xử Niết-bàn thành thoát sinh tử xác. ●',
          'Nhiên tu hành kính lộ phi nhất, yếu nhi ngôn chi hữu tam. ● Viết: Sam thuyền, niệm Phật, tu quán.',
        ],
        dienNom: [
          'Bài cảnh sách Thảo Đường phúng tụng / Xin bạch cùng thất chúng thiền gia / Thế giới nào khác không hoa / Thân người huyễn hóa như là chiêm bao.',
          'Mọi sự vật trước sau đều thế / Là vô thường không thể cậy trông / Nhân tu nếu chẳng sớm giồng / Thời theo cảnh huyễn mãi trong luân hồi.',
          'Cũng vì vậy Như Lai thương xót / Hiện ra đời thuyết pháp dạy khuyên / Khiến cho tắt lửa não phiền / Cạn dòng ái dục thoát miền hôn mê / Hết sinh tử xa lìa khổ não / Chứng Niết-bàn vui đạo nhiệm mầu.',
          'Phép tu giải thoát có nhiều / Tóm tắt chỉ có ba điều như sau / Sam thiền, tu quán làm đầu / Với môn niệm Phật để cầu vãng sinh.',
        ],
        dichNghia: [
          'Thế giới như hoa đốm giữa hư không, thân người như giấc mộng huyễn ảo.',
          'Tất cả các pháp đều thuộc về vô thường biến dị (thay đổi liên tục), cõi nước và thân mạng đều mong manh dễ vỡ (nguy thúy), không thể nương cậy mãi được.',
          'Nếu chẳng tu hành, thì sẽ trôi theo cảnh huyễn, phiêu dạt suốt kiếp dài không biết ngày quay về.',
          'Vì thế Đức Như Lai thương xót cảnh ấy mà thị hiện ra đời, dùng Chánh pháp giáo hóa,',
          'khiến chúng sanh dập tắt lửa phiền não, làm cạn dòng ái dục, an trú tòa thành Niết-bàn và thoát khỏi vỏ xác sinh tử.',
          'Tuy con đường tu hành không chỉ có một, nhưng tóm lược yếu chỉ gồm ba cửa: Tham thiền, Niệm Phật và Tu quán.',
        ],
      },
      {
        id: 'td-2',
        label: 'Đoạn 2 · Pháp môn Niệm Phật là đường tắt phổ thông',
        chuHan: ['禪本無門，非宿具靈根，多墮歧塗。末劫庸流，誠難悟入。', '觀心微細，如無般若之慧，罕能階證。', '唯有念佛一門，最為捷徑。', '自古至今，愚智同修，男女共趣，萬無一失，如四料揀所明。'],
        hanViet: [
          'Thuyền bản vô môn, phi túc cụ linh căn, đa đọa kỳ đồ. Mạt kiếp dong lưu, thành nan ngộ nhập. ●',
          'Quán tâm vi tế, như vô Bát-nhã chi tuệ, hãn năng giai chứng. ●',
          'Duy hữu niệm Phật nhất môn, tối vi tiệp kính. Tự cổ chí kim, ngu trí đồng tu, nam nữ cộng thú, vạn vô nhất thất, như tứ liệu giản sở minh. ●',
        ],
        dienNom: [
          'Phép sam thiền không thành không lập / Phải tự mình khế hợp Chân Như / Túc căn nếu chẳng giồng sâu / Đường đi lắm ngả dễ hầu tới nơi / Huống đời mạt pháp lòng người / Kém phần phúc tuệ chây lười ngả nghiêng.',
          'Phép tu quán thâm huyền mầu nhiệm / Xét cho cùng tâm niệm sát-na / Hữu - Vô hai chữ đều xa / Nếu không trí tuệ khó mà thành công.',
          'Môn niệm Phật phổ thông đệ nhất / Thật rõ ràng đường tắt không hai / Kể từ cổ vãng kim lai / Hiền ngu, già trẻ, gái trai đều thành / Tứ liệu giản rành rành kể rõ / Tu môn nào dễ khó phân minh.',
        ],
        dichNghia: [
          'Thiền vốn không cửa cố định; nếu không phải người từ đời trước sẵn có linh căn thì dễ rơi lạc vào ngã rẽ sai lầm; hàng phàm phu thời mạt pháp quả thật khó ngộ nhập.',
          'Phép Quán tâm thì rất sâu kín vi tế; nếu không có trí tuệ Bát-nhã lớn thì hiếm ai bước lên được quả vị chứng ngộ.',
          'Chỉ có một cửa Niệm Phật là con đường tắt nhanh gọn nhất.',
          'Từ xưa đến nay, kẻ ngu người trí đều cùng tu, nam nữ đều cùng hướng về, muôn người tu không sót một ai — như bài Tứ Liệu Giản của Tổ Vĩnh Minh đã chỉ rõ.',
        ],
      },
      {
        id: 'td-3',
        label: 'Đoạn 3 · Tâm tâm không quên Lục tự Hồng danh',
        chuHan: ['祇要自辦肯心，勿疑自之不得。', '但心心不忘六字洪名，目觀耳聽，歷歷分明。', '稍不分明，非昏沈，即散亂。速宜發起精進，續前淨念。', '光陰不棄，自然淨念相繫。縱未相繫，而心心淨土，念念彌陀，即寸步不移，現處極樂。', '又何待身後，神歸安養。有斯勝利，可不努力向前。', '將此生老病死數十年之幻質，換得常樂我淨，無量壽之法身。寧不快哉，寧不快哉。'],
        hanViet: [
          'Chỉ yếu tự biện khẳng tâm, vật nghi tự chi bất đắc. ●',
          'Đãn tâm tâm bất vong lục tự hồng danh, mục quan nhĩ thính, lịch lịch phân minh. Sảo bất phân minh, phi hôn trầm tức tán loạn. ●',
          'Tốc nghi phát khởi tinh tiến, tục tiền tịnh niệm. Quang âm bất khí, tự nhiên tịnh niệm tương kế. ●',
          'Túng vị tương kế, nhi tâm tâm Tịnh độ, niệm niệm Di Đà, tức thốn bộ bất di, hiện xử Cực Lạc. ●',
          'Hựu hà đãi thân hậu, thần quy An Dưỡng. Hữu tư thắng lợi, khả bất nỗ lực hướng tiền. ●',
          'Tương thử sinh lão bệnh tử, sổ thập niên chi huyễn chất, hoán đắc Thường - Lạc - Ngã - Tịnh, Vô Lượng Thọ chi Pháp thân. Ninh bất khoái tai! Ninh bất khoái tai! ●',
        ],
        dienNom: [
          'Cốt sao chuyên nhất cho tinh / Chớ ngờ rằng Phật với mình cách xa / Đem sáu chữ Di Đà ấn tượng / Tâm tưởng đều không vướng tạp duyên / Tai nghe bụng nghĩ mắt nhìn / Rõ ràng như Phật hiện tiền trước ta.',
          'Ví phút chốc lơ là tản mạn / Thời hôn trầm tán loạn hiện ngay / Phát tâm tinh tiến cho đầy / Nối liền tịnh niệm đêm ngày chớ ngơi.',
          'Dầu Tịnh niệm còn chưa kế tiếp / Cứ giữ gìn Tịnh nghiệp cho chuyên / Tâm tâm Tịnh độ tưởng liền / Dốc lòng cứ niệm thường xuyên Di Đà / Thời hiện tại không xa gang tấc / Ngay chốn này Cực Lạc rồi đây.',
          'Đem thân giả tạm thúy nguy / Sinh già bệnh chết thọ kỳ bấp bênh / Mà đổi lấy thân Vô Lượng Thọ / Là Pháp thân không có động dao / Vui này há chẳng vui sao / Vãng sinh Cực Lạc vui nào còn hơn.',
        ],
        dichNghia: [
          'Chỉ cần tự mình chuẩn bị tấm lòng thật sự bằng lòng quyết tâm, chớ nghi ngờ mình không đạt được.',
          'Chỉ cần tâm tâm không quên sáu chữ hồng danh (Nam Mô A Di Đà Phật), mắt nhìn, tai nghe rõ ràng rành mạch từng chữ.',
          'Hễ vừa hơi mờ không rõ, chẳng phải hôn trầm thì chính là tán loạn — phải mau chóng khởi tâm tinh tấn, nối lại tịnh niệm trước đó.',
          'Ngày đêm thời giờ không bỏ phí (quang âm bất khí), tự nhiên tịnh niệm sẽ liên kết nối tiếp nhau. Dù chưa nối tiếp khít khao, nhưng tâm tâm hướng Tịnh Độ, niệm niệm nhớ Di Đà thì ngay một tấc bước không dời đã hiện ở cõi Cực Lạc rồi.',
          'Còn đợi gì đến sau khi bỏ thân này thần thức mới về cõi An Dưỡng! Có được thắng lợi lớn lao như vậy, há chẳng nỗ lực tiến thẳng về trước sao?',
          'Đem tấm thân huyễn chất mong manh dễ vỡ (thúy nguy), trải qua sinh già bệnh chết vài chục năm này mà đổi lấy Pháp thân Vô Lượng Thọ đầy đủ Thường – Lạc – Ngã – Tịnh: há chẳng vui sướng lắm thay! Há chẳng vui sướng lắm thay!',
        ],
      },
      {
        id: 'td-4',
        label: 'Đoạn 4 · Bài Kệ Tụng (頌曰)',
        chuHan: ['三界猶火宅，八德本清涼。', '欲離堪忍土，棲心安養鄉。', '六字如輪轉，淨念自相將。', '彌陀非別有，智人當自強。', '八萬四千相，不離我心王。', '何勞再按指，方為極樂邦。'],
        hanViet: [
          'Tam giới do hỏa trạch, Bát đức bản thanh lương. Dục ly kham nhẫn độ, Thê tâm An Dưỡng hương. ●',
          'Lục tự như luân chuyển, Tịnh niệm tự tương tương. Di Đà phi biệt hữu, Trí nhân đương tự cường. ●',
          'Bát vạn tứ thiên tướng, Bất ly ngã tâm vương. Hà lao tái án chỉ, Phương vi Cực Lạc bang. ●',
        ],
        dienNom: [
          'Trong ba cõi lửa phiền nóng bức / Nước tám dòng công đức thanh lương / Muốn xa cõi uế vô thường / Đem thân an trụ Lạc Bang quê nhà.',
          'Thời sáu chữ Di Đà kế niệm / Như bánh xe liên tiếp quay hoài / Di Đà Phật chẳng riêng ai / Chí nhân ngày tháng hôm mai tự cường.',
          'Kìa tám vạn bốn ngàn hảo tướng / Vốn không ngoài tâm tưởng người ta / Há phiền đức Phật Thích-Ca / Ấn chân biến cõi Sa-bà trang nghiêm.',
        ],
        dichNghia: [
          'Ba cõi ví như ngôi nhà đang bốc cháy, còn ao nước Tám công đức vốn mát mẻ thanh lương.',
          'Muốn rời xa cõi Ta-bà kham nhẫn đầy khổ đau này, hãy gởi tâm an trú về quê hương An Dưỡng.',
          'Sáu chữ danh hiệu xoay chuyển đều đặn như bánh xe, thì tịnh niệm tự nhiên nối tiếp giữ gìn nhau.',
          'Đức Phật A Di Đà chẳng ở đâu riêng biệt bên ngoài, bậc có trí tuệ hãy tự mình gắng sức tinh cường.',
          'Tám vạn bốn ngàn tướng tốt của Phật vốn không rời tâm vương của chính ta.',
          'Há phải nhọc Đức Phật Thích Ca ấn ngón chân xuống đất một lần nữa mới hiện ra cõi nước Cực Lạc sao!',
        ],
      },
    ],
    glossary: [
      { term: 'Truy tố', chuHan: '緇素', meaning: 'Người áo thâm (xuất gia) và người áo trắng (tại gia) — tức cả Tăng lẫn tục.' },
      { term: 'Tứ liệu giản', chuHan: '四料揀', meaning: 'Bốn phép so sánh nổi tiếng của Thiền sư Vĩnh Minh Diên Thọ giữa Thiền và Tịnh.' },
      { term: 'Lục tự hồng danh', chuHan: '六字洪名', meaning: 'Sáu chữ danh hiệu lớn: Nam Mô A Di Đà Phật.' },
      { term: 'Lịch lịch phân minh', chuHan: '歷歷分明', meaning: 'Rõ ràng, rành mạch từng tiếng niệm Phật không mập mờ lơ đãng.' },
      { term: 'Quang âm bất khí', chuHan: '光陰不棄', meaning: 'Thời giờ ngày đêm không bỏ phí — quý trọng từng khắc để nối liền tịnh niệm.' },
      { term: 'Thúy nguy / Nguy thúy', chuHan: '脆危 / 危脆', meaning: 'Mong manh, giòn yếu dễ vỡ (chỉ thân giả tạm và cõi nước vô thường rất mong manh, biến dị thay đổi không bền).' },
      { term: 'Biến dị', chuHan: '變異', meaning: 'Thay đổi, biến chuyển liên tục theo luật vô thường.' },
      { term: 'Bát đức', chuHan: '八德', meaning: 'Nước ao tám công đức nơi cõi Cực Lạc (trong, mát, ngọt, nhẹ, êm, yên, trừ đói khát, tăng thiện căn).' },
    ],
    readingAnalysis: [
      {
        title: '1. Quán chiếu thế giới như hoa đốm hư không — So sánh 3 cửa tu',
        paragraphs: [
          'Vạn pháp vô thường như hoa đốm giữa hư không. Đức Như Lai mở bày ba nẻo chính: Tham thiền, Tu quán và Niệm Phật. Với người đời mạt pháp căn cơ còn mỏng, pháp môn Niệm Phật là con đường tắt vững chắc nhất.',
        ],
      },
      {
        title: '2. Bí quyết hành trì: Mắt nhìn – Tai nghe – Tâm rõ ràng sáu chữ',
        paragraphs: [
          'Giữ câu Lục tự hồng danh rõ ràng rành mạch ("lịch lịch phân minh"); hễ vừa hơi mờ là hôn trầm hoặc tán loạn liền lập tức đề khởi tinh tiến. Tâm tâm Tịnh Độ thì ngay nơi hiện tại chẳng rời Cực Lạc.',
        ],
      },
    ],
    mainIdea:
      'Chỉ bày lẽ vô thường huyễn hóa, so sánh ba pháp môn và khẳng định Niệm Phật là đường tắt chắc chắn nhất giúp chuyển thân huyễn thành Pháp thân thanh tịnh.',
    takeaways: [
      { name: 'Rõ ràng từng tiếng niệm Phật', description: 'Miệng niệm, tai lắng nghe, tâm nhớ rõ ràng để đẩy lùi hôn trầm tán loạn.' },
      { name: 'Chuyển hóa ngay hiện tại', description: 'Tâm thanh tịnh ở đâu thì cõi Cực Lạc hiện tiền ngay nơi đó.' },
    ],
  },

  // ── BÀI 7: BỆNH ĐƯỜNG CẢNH SÁCH ──
  {
    id: 'benh-duong-canh-sach',
    order: 7,
    shortCode: 'Chiều · 07',
    session: 'chieu',
    title: 'Bệnh Đường Cảnh Sách',
    chuHanTitle: '病堂警策',
    author: 'Liên Trì Đại Sư — Tổ Vân Thê Châu Hoằng (1535–1615) · Vân Thê Pháp Vựng (Biệt Tập 12)',
    bookPages: { ngayTrai: 'Trang 84–86' },
    ritualClosing: 'Vào mõ niệm Phật · Hồi hướng (trang 87–88)',
    segments: [
      {
        id: 'benh-1',
        label: 'Đoạn 1 · Người khỏe còn vô thường, huống người bệnh',
        chuHan: ['佛言。人命無常，促於呼吸。', '平人亦爾，何況病乎。', '我今慇懃，來相警策。', '唯願大德，勿以人微，而輕其語。'],
        hanViet: [
          'Phật ngôn: Nhân mệnh vô thường, xúc ư hô hấp. ●',
          'Bình nhân diệc nhĩ hà huống bệnh hồ? Ngã kim ân cần, lai tương cảnh sách. ●',
          'Duy nguyện Đại đức, vật dĩ nhân vi nhi khinh kỳ ngữ.',
        ],
        dienNom: [
          'Nhời đức Phật dạy rằng: “Mệnh con người ta chẳng thường ví như trời xuân tuyết sớm, miệng giếng mối dây”. ● Cái vô thường có hẹn với ai đâu, thấm thoắt đổi dời tới khi hơi tắt nghỉ. ●',
          'Kìa kìa những tóc xanh ngặt ngặt, da đỏ hây hây, duỗi hai tay xếp gánh giang sơn cũng thường thấy vậy. ● Phương chi nữa hoa dầu nắng hạ, lá điểm sương đông, bệnh yếu lư khư đã vậy, lại sức nào trốn khỏi vậy ôi! ●',
          'Thầy Thượng tọa khăn khắn một lòng, đem nhời trước lại cùng khuyên nhủ. Kính xin trong đại chúng chớ thấy rằng người hèn mà khinh bỏ nhời này. ●',
        ],
        dichNghia: [
          'Đức Phật dạy: “Mạng sống con người vô thường, ngắn ngủi gấp rút chỉ ở trong một hơi thở ra vào.”',
          'Người khỏe mạnh lúc bình thường (bình nhân) còn mong manh như thế, huống chi người đang lâm bệnh!',
          'Nay tôi ân cần đến đây khuyên răn, sách tấn lẫn nhau.',
          'Chỉ mong chư vị Đại đức chớ vì thấy người nói nhỏ bé tầm thường mà xem nhẹ lời khuyên này.',
        ],
      },
      {
        id: 'benh-2',
        label: 'Đoạn 2 · Thân bệnh như cá trong vạc, đèn trước gió',
        chuHan: ['當觀此身，四大不調，百骸欲散。', '飲食漸減，醫藥無靈。便利床敷，呻吟枕席。', '譬之魚遊釜內，倏忽焦糜。', '燈在風前，剎那熄滅。'],
        hanViet: [
          'Đương quán thử thân: ● Tứ đại bất điều, bách hài dục tán, ẩm thực tiệm giảm, y dược vô linh, tiện lợi sàng phu, thân ngâm chẩm tịch. ●',
          'Thí chi ngư du phủ nội, thúc hốt tiêu mi, đăng tại phong tiền, sát-na tức diệt. ●',
        ],
        dienNom: [
          'Hãy nhìn xem thân ai, thân ấy, cái túi da bốn ngả muốn tan tành, cốt cách nọ trăm chiều hầu sơ xác. ● Mùi ăn uống không gì vừa miệng, nỗi thuốc thang nào thấy ai hay, ê trệ dầm dìa, sớm tối mặc chiếu giường nâng giấc, thở than, rên rỉ đêm ngày cùng chăn gối ủ ê. ●',
          'Khác nào như cá chơi trong vạc, thịt xương hòa tính nước pha phôi, ngọn đèn tàn hướng trước cơn giông, cảnh tượng đuổi lưng trời thấp thoáng. ●',
        ],
        dichNghia: [
          'Hãy quán chiếu thân này: bốn đại (Đất, Nước, Gió, Lửa) mất điều hòa sinh bệnh, trăm đốt xương khớp muốn tan rã rời rạc (bách hài dục tán);',
          'Việc ăn uống ngày càng giảm sút (ẩm thực tiệm giảm), thầy thuốc và thuốc thang đều chẳng còn hiệu nghiệm (y dược vô linh); việc đi đại tiểu tiện phải nằm tại chỗ trên giường đệm trải nằm (tiện lợi sàng phu), ngày đêm đau đớn rên rỉ trên gối chiếu (thân ngâm chẩm tịch).',
          'Ví như con cá đang bơi trong nồi nước sôi (ngư du phủ nội), thoắt một cái liền nhanh chóng bị cháy xém chín nhừ tan nát (thúc hốt tiêu mi);',
          'Như ngọn đèn đặt trước ngọn gió lớn (đăng tại phong tiền), chỉ trong một sát-na cực ngắn liền vụt tắt ngấm (sát-na tức diệt).',
        ],
      },
      {
        id: 'benh-3',
        label: 'Đoạn 3 · Buông vạn duyên, nhất tâm niệm Phật',
        chuHan: ['故知此身不久，必赴死門。前路茫茫，畢竟何往。', '大德誠如己事已辦，非愚所知。', '其或未然，可不猛省無常，戰兢惕勵。', '諦思淨土，決志往生。放下萬緣，一心念佛。'],
        hanViet: [
          'Cố tri thử thân bất cửu, tất phó tử môn. Tiền lộ mang mang, tất kính hà vãng. ●',
          'Đại đức! Thành như kỷ sự dĩ biện, phi ngu sở tri. Kỳ hoặc vị nhiên, khả bất mãnh tỉnh vô thường, chiến căng dịch lệ. ●',
          'Đế tư Tịnh độ, quyết chí vãng sinh, phóng hạ vạn duyên, nhất tâm niệm Phật. ●',
        ],
        dienNom: [
          'Vậy cho biết thân này là khách, cảnh nhân gian làm quán trú chân, cửa âm ty trước ngỏ đợi chờ, đường mờ mịt biết hẳn về đâu đó. ●',
          'Quỷ vô thường tranh đua trộm cướp, huyễn thân này ắt hẳn lấy không, sao chẳng lo tìm trước công phu, nghĩ ngợi siêng cần trông lên cõi tịnh. ●',
          'Đức Di Đà nguyện mong tiếp dẫn, người hành nhân quyết chí sinh sang, thảnh thơi rũ bỏ mọi duyên trần, xin cùng nhau dốc một lòng niệm Phật. ●',
        ],
        dichNghia: [
          'Cho nên biết thân này chẳng ở được lâu, chắc chắn phải đi vào cửa chết; đường trước mịt mù, rốt cuộc sẽ đi về đâu?',
          'Chư vị Đại đức! Thật thà mà nói, nếu việc lớn của bản thân (chứng nhập Thánh quả, liễu sanh thoát tử) các vị đã thành tựu xong rồi, thì kẻ ngu như tôi chẳng thể nào biết được.',
          'Nếu giả như vẫn chưa thành tựu, há chẳng nên mãnh liệt cảnh tỉnh vô thường, chiến đấu căng mình, thận trọng tự răn trước tử ma và ma vô thường hay sao?',
          'Hãy suy nghĩ thật sâu sắc, tin chắc về cảnh giới Tịnh Độ (Tín), quyết chí phát nguyện vãng sinh (Nguyện); buông xả muôn duyên, nhất tâm thực hành niệm Phật (Hạnh).',
        ],
      },
    ],
    glossary: [
      { term: 'Bình nhân', chuHan: '平人', meaning: 'Người khỏe mạnh lúc bình thường (chưa đau ốm).' },
      { term: 'Tứ đại bất điều', chuHan: '四大不調', meaning: 'Bốn yếu tố Đất – Nước – Gió – Lửa trong thân mất cân bằng sinh ra bệnh tật.' },
      { term: 'Bách hài dục tán', chuHan: '百骸欲散', meaning: 'Trăm đốt xương khớp trong cơ thể rã rời như muốn tan rã.' },
      { term: 'Ẩm thực tiệm giảm', chuHan: '飲食漸減', meaning: 'Việc ăn uống giảm sút dần từng ngày.' },
      { term: 'Y dược vô linh', chuHan: '醫藥無靈', meaning: 'Thầy thuốc và thuốc thang không còn hiệu nghiệm, chẳng cứu vãn nổi nữa.' },
      { term: 'Tiện lợi sàng phu', chuHan: '便利床敷', meaning: 'Đi đại tiểu tiện không còn tự chủ, phải nằm ngay tại chỗ trên giường đệm trải nằm (Sàng phu = giường chiếu).' },
      { term: 'Thân ngâm chẩm tịch', chuHan: '呻吟枕席', meaning: 'Đau đớn rên rỉ ngày đêm trên gối chiếu (Thân ngâm = rên rỉ; Chẩm tịch = gối chiếu).' },
      { term: 'Ngư du phủ nội', chuHan: '魚遊釜內', meaning: 'Cá bơi trong nồi nước sôi — ví thân bệnh sắp cạn mạng sống.' },
      { term: 'Thúc hốt tiêu mi', chuHan: '倏忽焦糜', meaning: 'Thoắt một cái liền nhanh chóng cháy xém, chín nhừ tan nát.' },
      { term: 'Đăng tại phong tiền', chuHan: '燈在風前', meaning: 'Ngọn đèn đặt trước gió lớn, cực kỳ mong manh.' },
      { term: 'Sát-na tức diệt', chuHan: '剎那熄滅', meaning: 'Chỉ trong một sát-na (chớp mắt cực ngắn) liền vụt tắt ngấm.' },
      { term: 'Đại đức thành như kỷ sự dĩ biện, phi ngu sở tri', chuHan: '大德誠如己事已辦，非愚所知', meaning: 'Thật thà mà nói, nếu việc lớn sanh tử (chứng nhập Thánh quả) của các vị đã thành tựu xong rồi thì kẻ ngu chẳng thể biết được.' },
      { term: 'Đế tư Tịnh độ · Quyết chí vãng sinh · Nhất tâm niệm Phật', chuHan: '諦思淨土・決志往生・一心念佛', meaning: 'Trọn đủ Tín (suy xét sâu sắc cảnh giới Tịnh Độ) – Nguyện (quyết chí vãng sinh) – Hạnh (buông vạn duyên, nhất tâm niệm Phật).' },
    ],
    readingAnalysis: [
      {
        title: '1. Nhìn thẳng nỗi khổ bệnh duyên để sinh tâm xuất ly',
        paragraphs: [
          'Ngay cả người khỏe mạnh lúc bình thường (“bình nhân”) mạng sống còn mong manh trong hơi thở, huống hồ khi tứ đại bất điều, trăm xương muốn rã, ăn uống giảm dần, thuốc men không còn hiệu nghiệm, tiểu tiện trên giường đệm và rên rỉ trên gối chiếu.',
          'Hai hình ảnh “cá bơi trong nồi sắp chín nhừ” (ngư du phủ nội, thúc hốt tiêu mi) và “ngọn đèn trước gió tắt trong sát-na” (đăng tại phong tiền, sát-na tức diệt) đánh thức mạnh mẽ nhất tâm ý người tu.',
        ],
      },
      {
        title: '2. Nương tựa trọn vẹn Tam Tư Lương (Tín – Nguyện – Hạnh) lúc bệnh khổ',
        paragraphs: [
          'Cảnh sách bệnh đường không làm người bệnh bi quan mà chỉ thẳng chỗ nương tựa an ổn nhất: nếu chưa thành tựu Thánh quả thì phải mãnh liệt cảnh tỉnh vô thường, chiến đấu căng mình trước ma vô thường.',
          'Từ đó thu nhiếp trọn vẹn ba tư lương: Tín (đế tư Tịnh độ — suy xét tin sâu cảnh giới Tịnh Độ), Nguyện (quyết chí vãng sinh) và Hạnh (buông sạch vạn duyên, nhất tâm niệm Phật).',
        ],
      },
    ],
    mainIdea:
      'Quán sát sự mong manh đau đớn của thân bệnh như cá trong vạc, đèn trước gió để buông bỏ vạn duyên, nương tựa trọn vẹn vào câu niệm Phật.',
    takeaways: [
      { name: 'Chuẩn bị tư lương khi còn khỏe', description: 'Đừng đợi tới lúc bệnh nặng mệt lả mới bắt đầu tập niệm Phật.' },
      { name: 'An nhiên khi gặp bệnh duyên', description: 'Biết thân là quán trọ vô thường, giữ tâm vững chãi niệm Phật.' },
    ],
  },

  // ── BÀI 8: PHÁP KHÍ MỘC BẢN & KỆ KÍCH KIỀN CHÙY ──
  {
    id: 'phap-khi-va-ke-kien-chuy',
    order: 8,
    shortCode: 'Pháp khí · 08',
    session: 'phap-khi',
    title: 'Câu Khắc Mộc Bản & Kệ Kích Kiền Chùy',
    chuHanTitle: '木版銘文・犍椎偈',
    author: 'Cổ đức Thiền môn & Luật sư Đọc Thể Kiến Nguyệt (1601–1679) · Tỳ-Ni Nhật Dụng Thiết Yếu',
    bookPages: { ngayThuong: 'Giáo trình Sơ Cấp' },
    segments: [
      {
        id: 'pk-1',
        label: '16 Chữ Vàng Khắc Trên Mộc Bản',
        chuHan: ['生死事大，', '無常迅速，', '各宜醒覺，', '慎勿放逸。'],
        hanViet: ['Sinh tử sự đại,', 'Vô thường tấn tốc,', 'Các nghi tỉnh giác,', 'Thận vật phóng dật.'],
        dichNghia: [
          'Việc sinh tử là việc lớn bậc nhất,',
          'Vô thường đến rất mau chóng,',
          'Mỗi người đều nên tự tỉnh giác,',
          'Cẩn thận chớ hề buông lung phóng dật.',
        ],
      },
      {
        id: 'pk-2',
        label: 'Kệ Hướng Dẫn Kích Kiền Chùy (108 Tiếng)',
        chuHan: ['起七舒徐落八平，', '中間二十要分明。', '纔打三通饒三下，', '諸佛龍天側耳聽。'],
        hanViet: [
          'Khởi thất thư từ lạc bát bình,',
          'Trung gian nhị thập yếu phân minh.',
          'Tài đả tam thông, nhiêu tam hạ,',
          'Chư Phật Long Thiên trắc nhĩ thính.',
        ],
        dichNghia: [
          'Khởi đầu 7 tiếng thong thả, kết thúc 8 tiếng êm ái đều đặn (Tiền thất hậu bát),',
          'Ở giữa 20 tiếng cần đánh rành mạch phân minh (mỗi hồi 7 + 20 + 8 = 35 tiếng).',
          'Đánh đủ 3 hồi (105 tiếng) rồi điểm thêm 3 tiếng kết thúc (tổng 108 tiếng),',
          'Chư Phật và Long Thiên đều nghiêng tai lắng nghe.',
        ],
      },
    ],
    glossary: [
      { term: 'Tiền thất hậu bát', chuHan: '前七後八', meaning: 'Quy tắc chung đánh pháp khí: mở 7 tiếng thong thả, kết 8 tiếng êm đều.' },
      { term: 'Tam thông nhiêu tam hạ', chuHan: '三通饒三下', meaning: '3 hồi (3 × 35 = 105) cộng thêm 3 tiếng cuối = 108 tiếng, tượng trưng trừ 108 phiền não.' },
      { term: 'Trắc nhĩ thính', chuHan: '側耳聽', meaning: 'Nghiêng tai lắng nghe một cách kính trọng.' },
    ],
    readingAnalysis: [
      {
        title: '1. Mối quan hệ mật thiết giữa Mộc bản và Cảnh sách',
        paragraphs: [
          'Mộc bản tạo sự thống nhất kỷ luật thời gian cho đại chúng; Cảnh sách hướng người học trở về quán chiếu nội tâm. Nghe tiếng Mộc bản để tỉnh thức, hiểu lời Cảnh sách để soi xét thân tâm, từ đó đưa vào thực hành hằng ngày.',
        ],
      },
    ],
    mainIdea:
      'Ghi nhớ 16 chữ vàng khắc trên Mộc bản và quy tắc đánh 108 tiếng Kiền chùy (Tiền thất hậu bát) để phối hợp hài hòa giữa âm thanh pháp khí và chánh niệm nội tâm.',
    takeaways: [
      { name: 'Ba bước học: Nghe – Hiểu – Thực hành', description: 'Nghe mộc bản tỉnh thức, hiểu cảnh sách soi tâm, thực hành đều đặn.' },
      { name: 'Đúng nhịp 35 × 3 + 3 = 108', description: 'Giữ tiết tấu trang nghiêm, không gấp gáp chồng âm.' },
    ],
  },
];
