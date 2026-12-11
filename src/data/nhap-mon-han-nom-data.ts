/**
 * GIÁO TRÌNH NHẬP MÔN HÁN NÔM, BÚT THUẬN & CHIẾT TỰ PHẬT HỌC
 * Tổng hợp đầy đủ từ bài giảng trên lớp Sơ cấp Phật học kết hợp đối chiếu cổ thư
 * (Thuyết Văn Giải Tự, Kinh Thi, Quốc Ngữ, Hoài Nam Tử, Mộc Bản Cảnh Sách & Hán Việt Tự Điển Thiều Chửu 1942).
 * Quy tắc bắt buộc: Mọi khái niệm Hán – Nôm luôn hiển thị chữ Hán ngay bên cạnh để học viên nhận mặt chữ trực quan.
 */

export interface RadicalPart {
  symbol: string;
  name: string;
  meaning: string;
}

export interface HanziVariantForm {
  glyph: string;
  label: string;
  structure: string;
  note: string;
}

export interface HanziLessonItem {
  id: string;
  char: string;
  hanViet: string;
  pinyin: string;
  shortMeaning: string;
  isKey: boolean;
  streamCol: number;
  orderIndex: number;
  strokeRule?: string;
  radicals: RadicalPart[];
  variants?: HanziVariantForm[];
  compounds?: { word: string; hanViet: string; meaning: string }[];
  etymologyHook: string;
  dharmaNote: string;
  storyTitle: string;
  storyBody: string;
  illustrationUrl?: string;
  illustrationCaption?: string;
  recallQuestion: string;
  recallOptions: string[];
  recallCorrectIdx: number;
}

export interface LectureConceptCard {
  title: string;
  hanziBadge: string;
  hanViet: string;
  summary: string;
  bullets: string[];
}

export interface ClassicalQuoteBox {
  source: string;
  chuHan: string;
  phienAm: string;
  dichNghia: string;
  teachingPoint: string;
}

export interface ConfusableGroup {
  id: string;
  title: string;
  subtitle: string;
  items: {
    char: string;
    hanViet: string;
    pinyin: string;
    structure: string;
    meaning: string;
    example: string;
    caution?: string;
  }[];
}

export interface StrokeRuleItem {
  order: number;
  nameVi: string;
  chuHan: string;
  hanViet: string;
  handMechanics: string;
  examples: { char: string; hanViet: string; meaning: string; note: string }[];
}

export interface NhapMonLesson {
  id: string;
  code: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  headerCalligraphy: string;
  headerHanViet: string;
  sealLeft: string;
  sealRight: string;
  overviewLead: string;
  overviewParagraphs: string[];
  chars: HanziLessonItem[];
  conceptCards: LectureConceptCard[];
  quotes: ClassicalQuoteBox[];
  practiceTip: string;
}

/** 7 Quy tắc bút thuận chuẩn theo đúng thứ tự Thầy hệ thống trên bảng */
export const SEVEN_STROKE_RULES: StrokeRuleItem[] = [
  {
    order: 1,
    nameVi: 'Ngang trước, sổ sau',
    chuHan: '先橫後豎',
    hanViet: 'Tiên hoành hậu thụ',
    handMechanics:
      'Định khung ngang vững chãi trước rồi mới hạ nét sổ dọc xuyên tâm hoặc chốt trụ, giúp chữ cân bằng không xiêu vẹo.',
    examples: [
      { char: '十', hanViet: 'Thập', meaning: 'Số mười', note: 'Nét ngang (一) viết trước, nét sổ (丨) xuyên giữa sau.' },
      { char: '干', hanViet: 'Can', meaning: 'Làm, can dự, thiên can', note: 'Hai nét ngang trước, nét sổ thẳng xuyên xuống dưới.' },
      { char: '土', hanViet: 'Thổ', meaning: 'Đất đai', note: 'Ngang trên ngắn, sổ giữa, chốt ngang đáy dài như mặt đất.' },
      { char: '士', hanViet: 'Sĩ', meaning: 'Học trò, kẻ sĩ', note: 'Ngang trên dài hơn ngang dưới — phân biệt rõ với chữ Thổ (土).' },
      { char: '王', hanViet: 'Vương', meaning: 'Nhà vua', note: 'Viết ngang trên, ngang giữa, sổ xuyên tâm rồi chốt ngang đáy cuối cùng.' },
    ],
  },
  {
    order: 2,
    nameVi: 'Trên trước, dưới sau',
    chuHan: '先上後下',
    hanViet: 'Tiên thượng hậu hạ',
    handMechanics:
      'Thuận chiều mắt nhìn và đà hạ cổ tay từ đỉnh trang giấy xuống dưới, không làm tay quệt nhòe mực tươi vừa viết.',
    examples: [
      { char: '二', hanViet: 'Nhị', meaning: 'Số hai', note: 'Nét ngang ngắn ở trên trước, nét ngang dài ở dưới sau.' },
      { char: '三', hanViet: 'Tam', meaning: 'Số ba', note: 'Lần lượt ba tầng Thiên – Nhân – Địa từ trên xuống.' },
      { char: '丁', hanViet: 'Đinh', meaning: 'Can Đinh, họ Đinh, suất đinh / số lượng', note: 'Nét ngang trên viết trước, nét sổ móc (亅) ở dưới viết sau.' },
      { char: '旦', hanViet: 'Đán', meaning: 'Buổi sáng sớm (bình minh)', note: 'Mặt trời (日) ở trên viết trước, đường chân trời (一) dưới viết sau.' },
      { char: '文', hanViet: 'Văn', meaning: 'Văn chương, hoa văn, văn tự', note: 'Chấm đầu (亠) trên cùng viết trước, hai nét giao nhau bên dưới viết sau.' },
    ],
  },
  {
    order: 3,
    nameVi: 'Trái trước, phải sau',
    chuHan: '先左後右',
    hanViet: 'Tiên tả hậu hữu',
    handMechanics:
      'Thuận theo độ mở tự nhiên của bàn tay phải cầm bút lông từ trái sang phải, giữ khoảng cách các bộ phận đều đặn.',
    examples: [
      { char: '川', hanViet: 'Xuyên', meaning: 'Con sông (Long Xuyên 龍川, Tứ Xuyên 四川)', note: 'Ba dòng nước chảy lần lượt từ trái sang phải.' },
      { char: '江', hanViet: 'Giang', meaning: 'Sông lớn (bộ Thủy 氵 + chữ Công 工)', note: 'Ba chấm Thủy bên trái viết trước, chữ Công bên phải viết sau.' },
      { char: '行', hanViet: 'Hành / Hạnh / Hàng', meaning: 'Đa âm đa nghĩa: hành động · phẩm hạnh (百行孝為先) · hàng lối', note: 'Bộ Xích (彳) bên trái trước, phần phải (亍) sau.' },
      { char: '請', hanViet: 'Thỉnh', meaning: 'Thỉnh mời trang trọng (Cung thỉnh 恭請)', note: 'Bộ Ngôn (言 — lời nói) bên trái trước, chữ Thanh (青) bên phải sau.' },
      { char: '順', hanViet: 'Thuận', meaning: 'Xuôi thuận (Bút thuận 筆順)', note: 'Bộ Xuyên (川) bên trái trước, bộ Hiệt (頁) bên phải sau.' },
    ],
  },
  {
    order: 4,
    nameVi: 'Phẩy trước, mác sau',
    chuHan: '先撇後捺',
    hanViet: 'Tiên phiệt hậu nại',
    handMechanics:
      'Nét phẩy (丿) vuốt nhẹ sang trái tạo thế tựa trước, nét mác (㇏) nhấn đầm sang phải sau để thu bút vững như hai chân đứng.',
    examples: [
      { char: '人', hanViet: 'Nhân', meaning: 'Con người', note: 'Nét phẩy vươn cao trước, nét mác tựa vào lưng nét phẩy sau.' },
      { char: '八', hanViet: 'Bát', meaning: 'Số tám', note: 'Phẩy ngắn bên trái trước, mác dài bên phải sau, đầu hai nét mở thoáng.' },
      { char: '入', hanViet: 'Nhập', meaning: 'Đi vào', note: 'Phẩy thấp bên trái viết trước, mác cao trùm lên trên viết sau.' },
      { char: '木', hanViet: 'Mộc', meaning: 'Cây gỗ (thêm nét gốc thành Bản/Bổn 本)', note: 'Ngang, sổ trước; tán cây Phẩy trái trước – Mác phải sau.' },
      { char: '李', hanViet: 'Lý', meaning: 'Quả mận, họ Lý (Mộc 木 + Tử 子 — sấm Thập bát tử thành 十八子成)', note: 'Viết bộ Mộc (phẩy trước mác sau) ở trên rồi chữ Tử (子) ở dưới.' },
    ],
  },
  {
    order: 5,
    nameVi: 'Ngoài trước, trong sau',
    chuHan: '先外後內',
    hanViet: 'Tiên ngoại hậu nội',
    handMechanics:
      'Dựng khung vách bao che bên ngoài trước để định hình độ rộng của chữ, rồi mới điền phần ruột bên trong cho vừa vặn.',
    examples: [
      { char: '月', hanViet: 'Nguyệt / Ngoạt', meaning: 'Mặt trăng & tháng (Chính nguyệt 正月 = tháng Giêng)', note: 'Viết khung bao ngoài trước, hai nét ngang bên trong sau.' },
      { char: '風', hanViet: 'Phong', meaning: 'Ngọn gió (tục tự xưa gạch 2 nét chéo 风; câu đố 虫二 = 風月無邊)', note: 'Viết khung Kỷ (几) ngoài trước, nét phẩy và bộ Trùng (虫) trong sau.' },
      { char: '向', hanViet: 'Hướng', meaning: 'Phương hướng (方向), Hồi hướng (回向)', note: 'Nét phẩy trên và khung bao ngoài viết trước, bộ Khẩu (口) bên trong sau.' },
      { char: '同', hanViet: 'Đồng', meaning: 'Cùng chung (Đồng văn 同文)', note: 'Viết khung Quynh (冂) ngoài trước, điền (一 + 口) bên trong sau.' },
    ],
  },
  {
    order: 6,
    nameVi: 'Vào trước, đóng sau',
    chuHan: '先進後關',
    hanViet: 'Tiên tiến hậu quan',
    handMechanics:
      'Với các chữ có khung vây kín bốn phía (như bộ Vi 囗, bộ Nhật 日, bộ Mục 目), phải đặt hết nét vào trong nhà rồi mới đóng cửa đáy cuối cùng.',
    examples: [
      { char: '日', hanViet: 'Nhật', meaning: 'Mặt trời & ngày (tích Hậu Nghệ bắn Kim Ô 金烏 đối Ngọc Thố 玉兔)', note: 'Viết khung 3 mặt và nét ngang giữa trước, đóng nét ngang đáy sau cùng.' },
      { char: '國', hanViet: 'Quốc', meaning: 'Đất nước (囗 bao lấy 或 hoặc 玉 → 国)', note: 'Viết trọn phần ruột bên trong (或) trước rồi mới khép nét ngang bộ Vi (囗) cuối cùng.' },
      { char: '四', hanViet: 'Tứ', meaning: 'Số bốn (Tứ mục 四目)', note: 'Đặt đôi chân (儿) vào trong trước rồi mới kéo nét ngang khóa đáy.' },
      { char: '目', hanViet: 'Mục', meaning: 'Con mắt, đề mục', note: 'Điền hai nét ngang con ngươi bên trong trước rồi mới đóng đáy.' },
    ],
  },
  {
    order: 7,
    nameVi: 'Giữa trước, hai bên sau',
    chuHan: '先中間後兩邊',
    hanViet: 'Tiên trung gian hậu lưỡng biên',
    handMechanics:
      'Với chữ có trục đối xứng hai cánh, hạ trục chính giữa trước như cột cái ngôi chùa, rồi mới điểm hai cánh trái – phải cân xứng.',
    examples: [
      { char: '水', hanViet: 'Thủy', meaning: 'Dòng nước', note: 'Viết nét sổ móc dòng chảy chính giữa trước, rồi cánh trái và cánh phải sau.' },
      { char: '小', hanViet: 'Tiểu', meaning: 'Nhỏ bé', note: 'Sổ móc giữa trước, chấm phẩy trái rồi chấm phải sau.' },
      { char: '山', hanViet: 'Sơn', meaning: 'Ngọn núi (Tam Đảo 三島, Tiên 仙)', note: 'Đỉnh núi cao chính giữa viết trước, hai sườn non hai bên ôm lại sau.' },
    ],
  },
];

/** Bảng phân biệt các cặp / bộ ba chữ Hán hình gần nghĩa khác thầy nhấn mạnh trên lớp */
export const CONFUSABLE_GROUPS: ConfusableGroup[] = [
  {
    id: 'can-tho-si',
    title: 'Bộ Ba Nét Ngang – Sổ: Can (干) · Thổ (土) · Sĩ (士)',
    subtitle: 'Ba chữ cực giống nhau chỉ hơn kém nhau vị trí xuyên nét sổ và độ dài nét ngang trên – dưới',
    items: [
      {
        char: '干',
        hanViet: 'Can',
        pinyin: 'gān / gàn',
        structure: 'Ngang trên ngắn + ngang dưới dài + nét sổ đâm xuyên thẳng xuống đáy',
        meaning: 'Làm, can dự, thiên can, cái khiên che',
        example: 'Can chi (干支), Can thiệp (干涉), Tài can (才幹)',
      },
      {
        char: '土',
        hanViet: 'Thổ',
        pinyin: 'tǔ',
        structure: 'Ngang trên NGẮN + sổ giữa dừng lại + ngang đáy DÀI vững chãi',
        meaning: 'Đất đai, mặt đất nâng đỡ muôn vật (Bộ Thổ thứ 32)',
        example: 'Thủy thổ (水土), Quốc thổ (國土), Tịnh độ / Tịnh thổ (淨土)',
      },
      {
        char: '士',
        hanViet: 'Sĩ',
        pinyin: 'shì',
        structure: 'Ngang trên DÀI + sổ giữa + ngang đáy NGẮN gọn gàng',
        meaning: 'Học trò, người có học thức, kẻ sĩ, cư sĩ (Bộ Sĩ thứ 33)',
        example: 'Cư sĩ (居士), Sĩ tử (士子), Đại sĩ (大士)',
        caution: 'Nhớ mẹo: Đất (土) nền dưới phải rộng dài; Kẻ sĩ (士) vai rộng gánh vác nên nét trên dài hơn nét dưới!',
      },
    ],
  },
  {
    id: 'nhan-bat-nhap',
    title: 'Bộ Ba Phẩy – Mác: Nhân (人) · Bát (八) · Nhập (入)',
    subtitle: 'Cùng chỉ có 2 nét Phẩy (丿) và Mác (㇏) nhưng cách chạm đỉnh quyết định hoàn toàn nghĩa chữ',
    items: [
      {
        char: '人',
        hanViet: 'Nhân',
        pinyin: 'rén',
        structure: 'Nét Phẩy (丿) vươn cao làm trụ, nét Mác (㇏) bắt đầu thấp hơn tựa vào lưng nét phẩy',
        meaning: 'Con người, nhân loại (Bộ Nhân thứ 9)',
        example: 'Nhân gian (人間), Tiên nhân (先人), Đại trượng phu (大丈夫)',
      },
      {
        char: '八',
        hanViet: 'Bát',
        pinyin: 'bā',
        structure: 'Nét Phẩy trái và nét Mác phải TÁCH RỜI nhau ở đỉnh, mở rộng sang hai bên',
        meaning: 'Số tám, chia tách ra hai phía (Bộ Bát thứ 12)',
        example: 'Bát chánh đạo (八正道), Bát-nhã (般若), Tứ phương bát hướng (四方八向)',
      },
      {
        char: '入',
        hanViet: 'Nhập',
        pinyin: 'rù',
        structure: 'Nét Phẩy thấp bên dưới, nét Mác vươn CAO TRÙM LÊN đỉnh nét phẩy',
        meaning: 'Đi vào bên trong (như dáng người cúi đầu bước qua cửa)',
        example: 'Nhập môn (入門), Nhập định (入定), Chứng nhập (證入)',
        caution: 'Dù nét Mác cao hơn ở chữ Nhập (入), khi viết vẫn giữ quy tắc Phẩy trước – Mác sau!',
      },
    ],
  },
  {
    id: 'hung-thu-gau',
    title: 'Biển Chùa Tuyệt Đối Không Nhầm: Hùng (雄) · Thư (雌) · Hùng Gấu (熊)',
    subtitle: 'Phân biệt đức hiệu "Đại Hùng Bảo Điện" (大雄寶殿) của Đức Phật với chữ Hùng chỉ loài gấu',
    items: [
      {
        char: '雄',
        hanViet: 'Hùng',
        pinyin: 'xióng',
        structure: 'Trái là chữ Hoành (厷 = 𠂇 + 厶) + phải là bộ Chuy (隹 — chim đuôi ngắn); dị thể cổ: 䧺',
        meaning: 'Chim trống, con đực, mạnh mẽ, bậc đại anh hùng dũng mãnh',
        example: 'Đại Hùng Bảo Điện (大雄寶殿), Anh hùng (英雄), Thư hùng (雌雄)',
        caution: 'Đại Hùng (大雄 = Mahāvīra) là tôn hiệu Đức Phật Thích Ca bậc đại hùng lực hàng phục ma quân phiền não!',
      },
      {
        char: '雌',
        hanViet: 'Thư',
        pinyin: 'cí',
        structure: 'Trái là chữ Thử (此 — này) + phải là bộ Chuy (隹 — chim đuôi ngắn)',
        meaning: 'Chim mái, giống cái, nhu thuận',
        example: 'Quyết một trận thư hùng (決一雌雄 = phân định trống mái, thắng thua)',
      },
      {
        char: '熊',
        hanViet: 'Hùng',
        pinyin: 'xióng',
        structure: 'Trên là chữ Năng (能) + dưới là 4 chấm Hỏa (灬 — bốn bàn chân gấu / hơi ấm dữ dội)',
        meaning: 'Con gấu đen (điềm Mộng Hùng Bi 夢熊羆 sinh con trai trong Kinh Thi)',
        example: 'Hùng bi (熊羆 — gấu đen gấu vằn), Hùng tâm (熊心)',
        caution: 'CẢNH BÁO: Tuyệt đối KHÔNG viết chữ 熊 (con gấu) lên hoành phi Đại Hùng Bảo Điện (大雄寶殿)!',
      },
    ],
  },
  {
    id: 'cuong-vong-muc',
    title: 'Triết Lý Tấm Lưới: Cương (綱) · Võng (網) · Mục (目)',
    subtitle: 'Hiểu hình ảnh sợi dây cái và mắt lưới để nắm trọn nghĩa Tam Cương, Cương Lĩnh, Đề Mục',
    items: [
      {
        char: '綱',
        hanViet: 'Cương',
        pinyin: 'gāng',
        structure: 'Bộ Mịch (糸/糹 — sợi dây tơ) + chữ Cương (岡 — sống núi cứng cáp)',
        meaning: 'Sợi dây cái to khỏe viền trên cùng giữ toàn bộ tấm lưới → giềng mối cốt tủy',
        example: 'Tam cương (三綱), Cương lĩnh (綱領), Đề cương (提綱)',
      },
      {
        char: '網',
        hanViet: 'Võng',
        pinyin: 'wǎng',
        structure: 'Bộ Mịch (糸) + chữ Võng cổ (/亡); bộ gốc là bộ Võng (网 / 罒 — tấm lưới đan)',
        meaning: 'Tấm lưới đánh cá, mạng lưới đan kết (như lưới Đế Thích Nhân Đà La Võng 因陀羅網)',
        example: 'Pháp võng (法網), Thiên la địa võng (天羅地網), Bộ Võng ngang (罒)',
        caution: 'Đừng nhầm chữ Cương (綱 — dây cái giữ lưới) với chữ Võng (網 — toàn bộ tấm lưới)!',
      },
      {
        char: '目',
        hanViet: 'Mục',
        pinyin: 'mù',
        structure: 'Hình con mắt dựng dọc (5 nét), đồng thời chỉ từng ô mắt lưới nhỏ',
        meaning: 'Con mắt người; từng mắt lưới nhỏ → mục chi tiết trong văn bản',
        example: 'Đề mục (題目), Mục lục (目錄), Cương cử mục trương (綱舉目張)',
      },
    ],
  },
  {
    id: 'tien-mai-mai',
    title: 'Cặp Đồng Âm & Cận Âm Dễ Lẫn: Tiên (先 / 仙) · Mãi (買) / Mại (賣)',
    subtitle: 'Học chữ Hán giúp dùng tiếng Việt chuẩn xác từng từ trong giao tiếp và hành chính',
    items: [
      {
        char: '先',
        hanViet: 'Tiên',
        pinyin: 'xiān',
        structure: 'Bước chân ở trên + đôi chân người (儿) bên dưới',
        meaning: 'Trước, đầu tiên, bậc đi trước',
        example: 'Tiên học lễ (先學禮), Tiên tổ (先祖), Tiên sinh (先生), Tiên phong (先鋒)',
      },
      {
        char: '仙',
        hanViet: 'Tiên',
        pinyin: 'xiān',
        structure: 'Bộ Nhân đứng (亻 — người) + bộ Sơn (山 — ngọn núi); cổ thể: 僊',
        meaning: 'Bậc thần tiên tu luyện thanh tịnh nơi núi cao',
        example: 'Thần tiên (神仙), Linh Tiên quán (靈仙觀), Tiên cảnh (仙境)',
      },
      {
        char: '買',
        hanViet: 'Mãi',
        pinyin: 'mǎi',
        structure: 'Bộ Võng ngang (罒 — lưới gom về) + bộ Bối (貝 — tiền vỏ sò); giản thể: 买',
        meaning: 'MUA vào (bỏ tiền thu hàng về)',
        example: 'Khuyến mãi (勸買 = khuyến khích khách mua), Thu mãi (收買)',
      },
      {
        char: '賣',
        hanViet: 'Mại',
        pinyin: 'mài',
        structure: 'Thêm chữ Sĩ/Xuất (士 ← 出 xuất hàng ra) đội lên trên chữ Mãi (買); giản thể: 卖',
        meaning: 'BÁN ra (đưa hàng đi đổi lấy tiền)',
        example: 'Thương mại (商賣/商業), Khuyến mại (勸賣 = xúc tiến bán hàng), Hậu mãi/mại (售後)',
      },
    ],
  },
  {
    id: 'van-van-but-le-hoc',
    title: 'Biến Thể Cổ Kim: Văn (文) / Vân (紋) · Bút (筆 / 笔) · Lễ (禮 / 礼)',
    subtitle: 'Thấy rõ mạch tiến hóa từ chữ tượng hình cổ sang chữ hình thanh, hội ý và tục tự Việt Nam',
    items: [
      {
        char: '文',
        hanViet: 'Văn',
        pinyin: 'wén',
        structure: 'Nét chấm đầu + hai đường chéo giao nhau (象交文 — đường vân gốc)',
        meaning: 'Nghĩa gốc là đường vân, hoa văn; sau mở rộng chỉ văn tự, văn chương, lễ văn',
        example: 'Văn tự (文字), Văn chương (文章), Văn thạch (文石 — đá có vân)',
      },
      {
        char: '紋',
        hanViet: 'Vân / Văn',
        pinyin: 'wén',
        structure: 'Bộ Mịch (糹 — sợi tơ có 3 chấm dưới) + chữ Văn (文, dễ nhìn nhầm thành bộ Phốc 攵)',
        meaning: 'Đường vân tơ lụa, vân ngọc (玉紋), hoa văn (花紋), gợn sóng (波紋)',
        example: 'Hoa văn (花紋), Ngọc vân (玉紋), Vân tay (指紋)',
      },
      {
        char: '筆',
        hanViet: 'Bút',
        pinyin: 'bǐ',
        structure: 'Phồn thể 筆 = Trúc (⺮ ống tre làm quản bút) + Duật (聿 tay cầm bút); Giản thể 笔 = Trúc (⺮) + Mao (毛 lông thú)',
        meaning: 'Danh từ: cây bút lông; Động từ: viết, hạ bút chép sách',
        example: 'Bút thuận (筆順), Hạ bút (下筆), Bút ký (筆記)',
      },
      {
        char: '禮',
        hanViet: 'Lễ',
        pinyin: 'lǐ',
        structure: 'Bộ Thị (礻 hoặc 示) + chữ Phong (豐); Cổ văn & Giản thể: 礼 (礻 + nét móc Ất 乚)',
        meaning: 'Nghi lễ, lễ nghĩa cung kính, đảnh lễ Tam Bảo',
        example: 'Tiên học lễ (先學禮), Đảnh lễ (頂禮), Lễ bái (禮拜)',
      },
    ],
  },
];

/** Chuẩn đầu ra Sơ cấp Phật học & Hồ sơ Học giả Thiều Chửu Nguyễn Hữu Kha */
export const SO_CAP_GRADUATION_AND_THIEU_CHUU = {
  graduationGoals: [
    {
      code: '01',
      title: 'Làm chủ trọn vẹn Âm – Hình – Nghĩa (音 · 形 · 義)',
      detail:
        'Nhìn mặt chữ nhận ra kết cấu bộ thủ (Hình 形), đọc chuẩn âm Hán-Việt (Âm 音), và hiểu thấu nghĩa gốc lẫn nghĩa Phật học theo ngữ cảnh (Nghĩa 義).',
    },
    {
      code: '02',
      title: 'Thành thạo kỹ năng tra Từ điển chữ Hán',
      detail:
        'Xác định nhanh bộ thủ chính trong 214 Bộ Thủ Khang Hi (康熙部首), đếm chính xác số nét phụ còn lại để tra cứu độc lập trong Hán Việt Tự Điển Thiều Chửu.',
    },
    {
      code: '03',
      title: 'Thực hành trực tiếp ngay trên lớp: Phiên âm – Dịch nghĩa – Viết chữ',
      detail:
        'Ngồi nghe giảng trên lớp có thể tự đọc phiên âm Hán-Việt văn bản kinh luật, diễn giải nghĩa câu và tự tay chép chữ Hán đúng 7 quy tắc bút thuận (筆順).',
    },
  ],
  thieuChuuProfile: {
    name: 'Cư sĩ Thiều Chửu – Nguyễn Hữu Kha',
    chuHan: '韶帚 · 阮有珂 (1902 – 1954)',
    dictionaryTitle: 'Hán Việt Tự Điển (漢越辭典, xuất bản tại Hà Nội năm 1942 — 9.897 mục từ chữ đơn & từ ghép)',
    homeland: 'Làng Đông Tác, phường Trung Tự, quận Đống Đa, Hà Nội (dòng họ khoa bảng Nguyễn Đông Tác gắn với Khâm Thiên Giám xưa; thân phụ là cụ Nguyễn Hữu Cầu — người sáng lập Đông Kinh Nghĩa Thục).',
    penNameMeaning:
      'Bút hiệu Thiều Chửu (韶帚) nghĩa là “chiếc chổi cùn quét bụi” — lời tự khiêm cao quý của bậc đại học giả nguyện làm chiếc chổi dọn đường cho người sơ cơ bước vào rừng kinh điển chữ Hán và Phật pháp.',
    highlights: [
      'Hoàn toàn tự học từ thuở thiếu thời mà tinh thông uyên bác cả chữ Hán cổ, tiếng Pháp và tiếng Anh.',
      'Trụ cột của phong trào Chấn hưng Phật giáo Bắc Kỳ tại Tổ đình chùa Quán Sứ (館使寺): ủy viên sáng lập Hội Phật giáo Bắc Kỳ, quản lý tạp chí Đuốc Tuệ, chăm lo trường cô nhi và trực tiếp giảng dạy các lớp Tăng học, Ni học.',
      'Là người thầy dạy Hán học của nhiều bậc cao tăng trụ cột Giáo hội, tiêu biểu là Đức Đệ Nhị Pháp Chủ GHPGVN — Đại lão Hòa thượng Thích Tâm Tịch (釋心寂, 1915–2005) thuở tu học tại chùa Quán Sứ.',
      'Được tôn kính như bậc Hộ pháp Cư sĩ kiệt xuất miền Bắc (tưởng niệm trang trọng tại chùa Quán Sứ), sánh đôi công đức biên dịch kinh điển cùng Cư sĩ Đoàn Trung Còn (段中存, 1908–1988) ở miền Nam.',
    ],
  },
};

export const NHAP_MON_LESSONS: NhapMonLesson[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // BÀI 01: KHÁI LƯỢC HÁN – NHO – NÔM – ĐỒNG VĂN & NGUỒN GỐC VĂN TỰ THƯƠNG HIỆT
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'han-nho-nom-thuong-hiet',
    code: 'Bài 01',
    shortTitle: 'Hán · Nho · Nôm & Thương Hiệt',
    title: 'Khái Lược Hán – Nho – Nôm – Đồng Văn & Nguồn Gốc Văn Tự',
    subtitle: 'Từ huyền sử Thương Hiệt tạo chữ, Giáp cốt văn trên mai rùa đến kho tàng Hán Nôm Đại Việt',
    headerCalligraphy: '漢儒喃 · 同文字',
    headerHanViet: 'Hán Nho Nôm · Đồng Văn Tự',
    sealLeft: '文',
    sealRight: '字',
    overviewLead:
      'Mở đầu khóa học Nhập Môn Hán Nôm (漢喃入門), người học cần gọi đúng tên và hiểu rõ cội nguồn từng danh xưng văn tự gắn bó hàng ngàn năm với lịch sử dân tộc và kinh điển Phật giáo.',
    overviewParagraphs: [
      'Trong truyền thống Đông Á, các quốc gia cùng sử dụng hệ thống ký tự chữ Hán (漢字) gồm Việt Nam, Trung Quốc, Nhật Bản và Triều Tiên được gọi chung là các dân tộc Đồng văn (同文 — cùng chung hệ văn tự viết ký tự). Tại Việt Nam, cha ông ta gọi chữ Hán là Chữ Nho (字儒 — chữ dùng truyền tải tư tưởng giáo hóa của bậc hiền triết), đồng thời sáng tạo ra Chữ Nôm (𡨸喃 / 字喃 = bộ Khẩu 口 + chữ Nam 南) để ghi lại trực tiếp tiếng nói tâm tình của người phương Nam.',
      'Truy về thuở hồng hoang của lịch sử văn tự, truyền thuyết tôn vinh cụ Thương Hiệt (倉頡 — hữu sử quan của Hoàng Đế, bậc dị tướng hai mắt bốn tròng 雙瞳四目) đã quan sát dấu chân chim muông trên cát (鳥跡) mà vạch ra chữ viết đầu tiên. Đến thời Thương – Ân, cổ nhân khắc lời cầu khấn lên mai rùa (龜甲) và xương thú (獸骨), đem hơ trên lửa thiêng cho nứt ra đường vân để đoán quẻ Bốc (卜) xem Cát (吉) hay Hung (凶) — tạo nên Giáp cốt văn (甲骨文). Bên cạnh bậc đế vương xưa luôn có hai vị quan nắm giữ thiên cơ và ký ức quốc gia: quan Chiêm bốc (về sau đến triều Nguyễn quy tụ tại Khâm Thiên Giám 欽天監) và quan Chép sử (Sử quan 史).',
    ],
    chars: [
      {
        id: 'b1-han',
        char: '漢',
        hanViet: 'Hán',
        pinyin: 'hàn',
        shortMeaning: 'Sông Hán, chữ Hán, bậc đại trượng phu',
        isKey: true,
        streamCol: 0,
        orderIndex: 0,
        strokeRule: 'Trái trước, phải sau (先左後右)',
        radicals: [
          { symbol: '氵', name: 'Thủy (3 chấm)', meaning: 'Dòng nước sông lớn' },
          { symbol: '𦰩', name: 'Hán / Cận cổ', meaning: 'Vùng đất trù phú ven sông' },
        ],
        compounds: [
          { word: '漢字', hanViet: 'Hán tự', meaning: 'Chữ Hán' },
          { word: '漢喃', hanViet: 'Hán Nôm', meaning: 'Kho tàng chữ Hán và chữ Nôm Việt Nam' },
          { word: '大丈夫', hanViet: 'Đại trượng phu', meaning: 'Bậc nam nhi chí lớn, hào hán (好漢 / 男子漢)' },
        ],
        etymologyHook:
          'Khởi nguồn từ dòng sông Hán Thủy (漢水 — phụ lưu lớn sông Trường Giang), đặt tên cho triều Hán, chữ Hán (漢字), và chỉ khí phách bậc Đại trượng phu (大丈夫)!',
        dharmaNote:
          'Kinh điển Phật giáo Bắc truyền được dịch sang chữ Hán (Hán tạng 漢藏), trở thành chiếc thuyền chuyên chở lời Phật dạy lan tỏa khắp vùng văn hóa Đồng văn.',
        storyTitle: 'Hán Thủy & Khí Phách Đại Trượng Phu',
        storyBody:
          'Trong cổ văn và thiền ngữ, chữ Hán (漢) ngoài nghĩa tên triều đại và văn tự còn dùng để khen ngợi người nam tử có chí khí hiên ngang: "Hảo hán" (好漢), "Nam tử hán đại trượng phu" (男子漢大丈夫). Thiền tông gọi người tự làm chủ sinh tử, không bị ngoại cảnh xoay chuyển là "Bản sắc đạo nhân, chân đại trượng phu"!',
        recallQuestion: 'Ngoài nghĩa chỉ chữ Hán và sông Hán Thủy, chữ 漢 (Hán) trong cổ ngữ còn dùng để gọi ai?',
        recallOptions: [
          'Bậc đại trượng phu, hảo hán chí khí hiên ngang (大丈夫 / 好漢)',
          'Người chuyên nghề buôn bán đường biển',
          'Tên một loài cây lương thực phương Bắc',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b1-nho',
        char: '儒',
        hanViet: 'Nho',
        pinyin: 'rú',
        shortMeaning: 'Chữ Nho, người có học, truyền tải tư tưởng',
        isKey: true,
        streamCol: 0,
        orderIndex: 1,
        strokeRule: 'Trái trước, phải sau (先左後右)',
        radicals: [
          { symbol: '亻', name: 'Nhân đứng', meaning: 'Con người' },
          { symbol: '需', name: 'Nhu (Vũ 雨 + Nhi 而)', meaning: 'Điều cần thiết như mưa tưới mát' },
        ],
        compounds: [
          { word: '字儒', hanViet: 'Chữ Nho', meaning: 'Tên gọi truyền thống của người Việt dành cho chữ Hán' },
          { word: '儒道', hanViet: 'Nho đạo', meaning: 'Đạo Nho (đặt chữ Đạo 道 bên cạnh để phân biệt)' },
          { word: '釋道', hanViet: 'Thích đạo', meaning: 'Đạo Phật (lấy theo họ Thích 釋 của Đức Phật Thích Ca)' },
        ],
        etymologyHook:
          'Người (亻) đem đạo lý cần thiết như cơn mưa lành (需) để giáo hóa nhân tâm → Chữ Nho (字儒) dùng truyền tải tư tưởng!',
        dharmaNote:
          'Cha ông ta luôn đặt chữ Đạo (道) bên cạnh để phân định rõ Tam giáo: Nho đạo (儒道 — đạo nhập thế trị quốc), Thích đạo (釋道 — đạo Phật giải thoát giác ngộ) và Lão đạo (老道 — đạo thuận tự nhiên).',
        storyTitle: 'Vì Sao Gọi Là Nho Đạo (儒道) & Thích Đạo (釋道)?',
        storyBody:
          'Từ thời Đông Tấn, Pháp sư Đạo An thống nhất Tăng đoàn lấy họ của Đức Phật Thích Ca Mâu Ni (釋迦牟尼) làm họ chung là họ Thích (釋). Bởi vậy trong thư tịch cổ Việt Nam, đạo Phật được gọi trang trọng là Thích đạo (釋道) hay Thích giáo (釋教), sánh cùng Nho đạo (儒道) và Lão đạo (老道).',
        recallQuestion: 'Trong cổ thư, để phân biệt các dòng tư tưởng với Nho đạo (儒道), đạo Phật được viết kèm chữ Đạo như thế nào?',
        recallOptions: ['Thích đạo (釋道)', 'Tâm đạo (心道)', 'Văn đạo (文道)'],
        recallCorrectIdx: 0,
      },
      {
        id: 'b1-nom',
        char: '喃',
        hanViet: 'Nôm / Nam',
        pinyin: 'nán',
        shortMeaning: 'Chữ Nôm — tiếng nói của người phương Nam',
        isKey: true,
        streamCol: 0,
        orderIndex: 2,
        strokeRule: 'Trái trước, phải sau (先左後右)',
        radicals: [
          { symbol: '口', name: 'Khẩu', meaning: 'Miệng nói, lời ăn tiếng nói' },
          { symbol: '南', name: 'Nam', meaning: 'Phương Nam (nước Nam)' },
        ],
        compounds: [
          { word: '字喃', hanViet: 'Tự Nôm (𡨸喃)', meaning: 'Chữ Nôm của dân tộc Việt' },
          { word: '喃北', hanViet: 'Nôm – Bắc', meaning: 'Tiếng Nôm phương Nam đối sánh với chữ Bắc phương' },
        ],
        etymologyHook:
          'Lời nói (口 Khẩu) của người phương Nam (南 Nam) → Chữ Nôm (喃), bản sắc văn tự độc sáng của cha ông Đại Việt!',
        dharmaNote:
          'Nhờ chữ Nôm, chư Tổ Việt Nam như Phật hoàng Trần Nhân Tông (Cư Trần Lạc Đạo Phú 居塵樂道賦) và các bản diễn Nôm Mộc Bản Cảnh Sách đã đưa Phật pháp thấm sâu vào từng lời ru tiếng mẹ.',
        storyTitle: 'Tiếng Nói Phương Nam Trên Mộc Bản Chùa Việt',
        storyBody:
          'Nếu chữ Hán (chữ Bắc) dùng trong sớ điệp và kinh văn nguyên bản, thì chữ Nôm (喃) chính là hơi thở tiếng Việt. Các bộ ván khắc chùa cổ miền Bắc thường khắc song hành: trên là nguyên văn chữ Hán, dưới là thơ lục bát diễn Nôm để ai đọc lên cũng thấu tỏ đạo lý.',
        recallQuestion: 'Chữ 喃 (Nôm) được cấu tạo bởi hai thành phần nào để chỉ "tiếng nói người phương Nam"?',
        recallOptions: [
          'Bộ Khẩu (口 — miệng nói) + chữ Nam (南 — phương Nam)',
          'Bộ Ngôn (言 — lời nói) + chữ Việt (越)',
          'Bộ Trúc (竹 — tre) + chữ Văn (文)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b1-dong',
        char: '同',
        hanViet: 'Đồng',
        pinyin: 'tóng',
        shortMeaning: 'Cùng chung (Đồng văn 同文)',
        isKey: false,
        streamCol: 0,
        orderIndex: 3,
        strokeRule: 'Ngoài trước, trong sau (先外後內)',
        radicals: [
          { symbol: '冂', name: 'Quynh', meaning: 'Khung vòm bao rộng bên ngoài' },
          { symbol: '口', name: 'Nhất (一) + Khẩu (口)', meaning: 'Một lời cùng hòa hợp' },
        ],
        compounds: [
          { word: '同文', hanViet: 'Đồng văn', meaning: 'Các dân tộc cùng hệ thống văn tự chữ viết' },
          { word: '和合共同', hanViet: 'Hòa hợp cộng đồng', meaning: 'Cùng chung sống hòa thuận' },
        ],
        etymologyHook:
          'Dưới cùng một mái vòm (冂), muôn người chung một tiếng nói (一 + 口) → Đồng (同), ghép thành các dân tộc Đồng văn (同文)!',
        dharmaNote:
          'Trong Lục Hòa (六和) của nhà Phật có "Kiến hòa đồng giải" (見和同解) — cùng chia sẻ sự hiểu biết chân chánh để đại chúng an hòa.',
        storyTitle: 'Sứ Mệnh Bang Giao Vùng Đồng Văn & Hạt Giống Bắc Hòa (北禾)',
        storyBody:
          'Năm 1597, Trạng Bùng Phùng Khắc Khoan (馮克寬) đi sứ nhà Minh, dùng tài thơ văn chữ Hán khiến sứ thần các nước Đồng văn (Triều Tiên, Trung Hoa) kính phục. Cũng trong chuyến đi ấy, cụ thấy giống bắp hạt vàng óng như ngọc gọi là Ngọc mễ (玉米 — gạo ngọc), bèn khéo léo mang hạt giống về làng Bùng truyền dạy dân trồng. Sách xưa gọi trang trọng là Bắc hòa (北禾 — giống lúa quý từ phương Bắc, viết bộ Hòa 禾 cây lúa chứ không phải chữ Hoa 花), còn dân gian gọi thân thuộc là cây Ngô!',
        recallQuestion: 'Tên cổ "Bắc hòa" chỉ cây bắp ngô do cụ Phùng Khắc Khoan mang về được viết bằng chữ Hòa nào?',
        recallOptions: [
          '北禾 (Bộ Hòa 禾 — cây lúa/ngũ cốc phương Bắc, còn gọi là Ngọc mễ 玉米)',
          '北花 (Chữ Hoa 花 — bông hoa phương Bắc)',
          '北和 (Chữ Hòa 和 — hòa bình)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b1-van',
        char: '文',
        hanViet: 'Văn',
        pinyin: 'wén',
        shortMeaning: 'Đường vân gốc, hoa văn, văn tự, văn chương',
        isKey: true,
        streamCol: 1,
        orderIndex: 4,
        strokeRule: 'Trên trước, dưới sau (先上後下)',
        radicals: [{ symbol: '文', name: 'Bộ Văn (thứ 67)', meaning: 'Các đường nét đan chéo thành hoa văn' }],
        compounds: [
          { word: '文字', hanViet: 'Văn tự', meaning: 'Từ ghép đẳng lập: nét vẽ độc thể (文) và chữ ghép (字)' },
          { word: '文章', hanViet: 'Văn chương', meaning: 'Lời văn rực rỡ có chương mục' },
          { word: '文石', hanViet: 'Văn thạch', meaning: 'Đá ngọc có đường vân đẹp tự nhiên' },
        ],
        etymologyHook:
          'Thuyết Văn Giải Tự giảng: "Văn, thác họa dã" (文，錯畫也) — nghĩa gốc chính là ĐƯỜNG VÂN đan chéo trên đá ngọc, mai rùa, sắc chim muông; sau mới mở rộng thành Văn tự (文字), Văn chương (文章)!',
        dharmaNote:
          'Văn tự Bát-nhã (文字般若) là ngón tay chỉ mặt trăng — nhờ học thấu văn tự mà hành giả quán chiếu và chứng ngộ Thực tướng Bát-nhã.',
        storyTitle: 'Thánh Nhân Thương Hiệt (倉頡) Hai Mắt Bốn Tròng Tạo Ra Văn Tự',
        storyBody:
          'Truyền thuyết kể rằng cụ Thương Hiệt (倉頡) — sử quan của Hoàng Đế — bẩm sinh có dị tướng "song đồng tứ mục" (雙瞳四目 — hai mắt bốn tròng con ngươi), thấu thị cả tinh tú trên trời lẫn vạn vật dưới đất. Một hôm nhìn dấu chân chim muông in trên bãi cát (鳥獸蹄迒之跡 — dân gian hay truyền tụng hình tượng chân chim mình người), cụ bỗng ngộ ra mỗi loài đều có đường vân dấu vết riêng, liền sáng tạo ra văn tự (倉頡造字). Sách Hoài Nam Tử chép: khi chữ viết ra đời, "Thiên vũ túc, quỷ dạ khốc" (天雨粟，鬼夜哭 — Trời mưa xuống thóc lúa mừng văn minh mở lối, quỷ thần đêm khóc vì bí mật trời đất đã lộ qua con chữ)!',
        recallQuestion: 'Theo truyền thuyết cổ sử, ai là bậc "bốn mắt" quan sát dấu chân chim để khai sinh ra chữ Hán?',
        recallOptions: [
          'Cụ Thương Hiệt (倉頡 — Chế tự tiên sư)',
          'Cụ Khổng Tử (孔子)',
          'Cụ Lão Tử (老子)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b1-van-ngoc',
        char: '紋',
        hanViet: 'Vân / Văn',
        pinyin: 'wén',
        shortMeaning: 'Đường vân ngọc, hoa văn gấm lụa',
        isKey: true,
        streamCol: 1,
        orderIndex: 5,
        strokeRule: 'Trái trước, phải sau (先左後右)',
        radicals: [
          { symbol: '糹', name: 'Bộ Mịch (糸)', meaning: 'Sợi tơ lụa (viết Khải thư có 3 nét chấm ở dưới)' },
          { symbol: '文', name: 'Chữ Văn', meaning: 'Đường nét đan chéo (nhìn thoáng dễ lầm với bộ Phốc 攵)' },
        ],
        compounds: [
          { word: '花紋', hanViet: 'Hoa văn', meaning: 'Đường nét trang trí tinh xảo' },
          { word: '玉紋', hanViet: 'Ngọc vân', meaning: 'Đường vân tự nhiên luôn ẩn hiện trong viên ngọc quý' },
          { word: '兆紋', hanViet: 'Triệu vân', meaning: 'Vết vân rạn trên mai rùa khi hơ lửa bói quẻ' },
        ],
        etymologyHook:
          'Viên ngọc quý hay tấm lụa lúc nào cũng có đường VÂN! Khi chữ Văn (文) chuyển sang chỉ chữ viết, cổ nhân thêm bộ Mịch (糹 — có 3 chấm dưới) bên trái chữ Văn (文) thành chữ Vân (紋) để chuyên chỉ hoa văn, vân ngọc!',
        dharmaNote:
          'Cổ đức dạy: "Ngọc bất trác bất thành khí" (玉不琢不成器) — ngọc dù sẵn vân đẹp cũng phải mài giũa mới thành pháp khí, người có Phật tính cũng nhờ học tập giới định tuệ mà sáng tâm.',
        storyTitle: 'Từ Đường Vân Của Ngọc Đến Chữ Vân (紋) Bộ Mịch',
        storyBody:
          'Nhiều người mới học nhìn chữ 紋 thường băn khoăn: bên trái có bộ Mịch (糸 viết thành 糹 với 3 chấm nhỏ ở chân), còn bên phải trông thoáng rất giống bộ Phốc (攵). Thực chất bên phải chính là chữ Văn (文)! Chữ Vân (紋) là chữ hậu khởi giữ lại nghĩa gốc "đường vân trên ngọc, trên tơ lụa" của chữ Văn (文) thuở ban đầu.',
        recallQuestion: 'Chữ 紋 (Vân — hoa văn, vân ngọc) gồm bộ Mịch (糹 có 3 chấm dưới) ghép với chữ nào bên phải?',
        recallOptions: [
          'Chữ Văn (文 — nghĩa gốc là đường vân giao nhau)',
          'Bộ Phốc (攵 — tay cầm roi gõ)',
          'Chữ Hựu (又 — bàn tay)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b1-boc',
        char: '卜',
        hanViet: 'Bốc',
        pinyin: 'bǔ',
        shortMeaning: 'Bói quẻ, vết rạn trên mai rùa hơ lửa thiêng',
        isKey: false,
        streamCol: 1,
        orderIndex: 6,
        strokeRule: 'Sổ trước, chấm sau (2 nét)',
        radicals: [{ symbol: '卜', name: 'Bộ Bốc (thứ 25)', meaning: 'Vết nứt dọc – chéo trên mai rùa khi hơ lửa' }],
        compounds: [
          { word: '甲骨文', hanViet: 'Giáp cốt văn', meaning: 'Chữ khắc trên mai rùa (甲) và xương thú (骨)' },
          { word: '吉凶', hanViet: 'Cát hung', meaning: 'Điềm lành (吉) hay dữ (凶) hiện qua đường vân quẻ bốc' },
          { word: '欽天監', hanViet: 'Khâm Thiên Giám', meaning: 'Cơ quan thiên văn, lịch pháp & chiêm bốc triều Nguyễn' },
        ],
        etymologyHook:
          'Vẽ đúng hình vết nứt dọc (丨) và nhánh rạn ngang (丶) phát tiếng kêu "bốc!" khi hơ mai rùa, xương thú trên lửa thiêng để xem Cát – Hung (吉凶)!',
        dharmaNote:
          'Hiểu lịch sử chữ Bốc (卜) để thấy nguồn gốc Giáp cốt văn, còn người con Phật lấy Nhân Quả (因果) làm kim chỉ nam: chuyển nghiệp bằng thiện tâm ngay hiện tại thì ngày nào cũng là ngày Cát tường.',
        storyTitle: 'Lửa Thiêng Mai Rùa & Cơ Quan Khâm Thiên Giám (欽天監)',
        storyBody:
          'Thời nhà Thương, trước mỗi việc trọng đại, người xưa khắc lời khấn lên mai rùa hoặc xương bả vai bò rồi châm lửa thiêng hơ nóng. Nhìn đường vân nứt (兆紋) hiện ra chữ Bốc (卜), quan thái bốc giải đoán Cát hay Hung rồi khắc kết quả ngay cạnh vết nứt — tạo nên kho tàng Giáp cốt văn. Truyền thống thiên văn – lịch số ấy về sau được triều đình quản lý chặt chẽ, tiêu biểu ở Việt Nam là cơ quan Khâm Thiên Giám (欽天監) dưới triều Nguyễn.',
        recallQuestion: 'Hình dáng chữ 卜 (Bốc) mô phỏng trực tiếp hiện tượng gì trong lịch sử văn tự cổ đại?',
        recallOptions: [
          'Đường vân nứt trên mai rùa, xương thú khi hơ trên lửa thiêng (Giáp cốt văn)',
          'Cành cây tre dùng làm quản bút',
          'Dấu chân chim trên bãi cát',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b1-su',
        char: '史',
        hanViet: 'Sử',
        pinyin: 'shǐ',
        shortMeaning: 'Quan chép sử, lịch sử trung thực',
        isKey: false,
        streamCol: 1,
        orderIndex: 7,
        strokeRule: 'Vào trước, phẩy mác giao nhau',
        radicals: [
          { symbol: '中', name: 'Trung', meaning: 'Ngay thẳng, giữ lòng trung chính không thiên lệch' },
          { symbol: '又', name: 'Hựu', meaning: 'Bàn tay cầm bút ghi chép' },
        ],
        compounds: [
          { word: '史官', hanViet: 'Sử quan', meaning: 'Quan chép sử đứng cạnh nhà vua' },
          { word: '歷史', hanViet: 'Lịch sử', meaning: 'Dòng chảy sự việc trải qua các thời đại' },
        ],
        etymologyHook:
          'Bàn tay (又) cầm thẻ bút giữ trọn chữ Trung (中 — ngay thẳng không thiên vị) → Sử quan (史官) ghi chép sự thật bên cạnh nhà vua!',
        dharmaNote:
          'Mỗi kinh Phật mở đầu bằng bốn chữ "Như thị ngã văn" (如是我聞 — Tôi nghe như vầy) cũng mang tinh thần trung thực tuyệt đối của bậc Thánh đệ tử A-nan kết tập lời Phật.',
        storyTitle: 'Hai Vị Quan Luôn Đứng Bên Cạnh Nhà Vua: Bốc (卜) & Sử (史)',
        storyBody:
          'Trong thiết chế vương triều cổ đại, bên cạnh bậc quân vương luôn có hai chức quan gắn liền với văn tự: một là Bốc quan / Khâm Thiên Giám (欽天監) trông coi thiên tượng, lịch pháp, bốc phệ để kính sợ mệnh Trời; hai là Sử quan (史官 — Tả sử ghi lời nói, Hữu sử ghi việc làm) cầm bút chép thẳng sự thật để răn dạy muôn đời.',
        recallQuestion: 'Bên cạnh nhà vua thời xưa luôn có hai chức quan nào gắn liền với thiên văn bốc phệ và ghi chép văn tự?',
        recallOptions: [
          'Quan Chiêm bốc / Khâm Thiên Giám (卜 · 欽天監) và Sử quan (史)',
          'Quan Vũ lâm và Quan Tư mã',
          'Quan Thị vệ và Quan Thái y',
        ],
        recallCorrectIdx: 0,
      },
    ],
    conceptCards: [
      {
        title: 'Hệ Danh Xưng Cốt Lõi: Hán – Nho – Nôm – Đồng Văn',
        hanziBadge: '漢 · 儒 · 喃 · 同文',
        hanViet: 'Hán · Nho · Nôm · Đồng Văn',
        summary: 'Mọi thuật ngữ đều cần đặt chữ Hán tương ứng ngay bên cạnh để phân định rõ hình và nghĩa:',
        bullets: [
          'Hán (漢): Sông Hán Thủy (漢水), triều Hán (漢朝), chữ Hán (漢字); nghĩa nhân cách chỉ bậc Đại trượng phu (大丈夫), Hảo hán (好漢).',
          'Nho (儒): Người (亻) + Nhu (需) — chữ dùng truyền tải tư tưởng đạo lý (Chữ Nho 字儒). Phân biệt rõ: Nho đạo (儒道), Thích đạo (釋道 — đạo Phật), Lão đạo (老道).',
          'Đồng văn (同文): Các dân tộc dùng chung hệ ký tự chữ Hán (Việt Nam, Trung Quốc, Nhật Bản, Triều Tiên).',
          'Nôm (喃): Khẩu (口) + Nam (南) — văn tự ghi tiếng nói người phương Nam (đối sánh cặp Nôm – Bắc 喃北).',
        ],
      },
      {
        title: 'Điển Tích Cây Ngô: Bắc Hòa (北禾) & Ngọc Mễ (玉米)',
        hanziBadge: '北禾 · 玉米',
        hanViet: 'Bắc Hòa · Ngọc Mễ (Mễ Ngọc)',
        summary: 'Từ cổ văn chương chỉ bắp ngô gắn với công ơn đi sứ của Trạng Bùng Phùng Khắc Khoan (馮克寬):',
        bullets: [
          'Năm 1597, cụ Phùng Khắc Khoan (1528–1613) đi sứ nhà Minh, đem hạt giống ngô quý hạt vàng như ngọc về vùng quê Kẻ Bùng (Thạch Thất, Hà Nội).',
          'Tên chữ Hán gọi là Ngọc mễ (玉米 — gạo ngọc, hoặc Ngọc thục thử 玉蜀黍).',
          'Thơ văn cổ Đại Việt gọi trang trọng là Bắc hòa (北禾 — giống lúa quý đưa từ phương Bắc về; dùng bộ Hòa 禾 thứ 115 nghĩa là cây lúa, KHÔNG phải chữ Hoa 花).',
        ],
      },
      {
        title: 'Thương Hiệt (倉頡), Giáp Cốt Văn (甲骨文) & Bốc – Sử (卜史)',
        hanziBadge: '倉頡 · 甲骨文 · 欽天監',
        hanViet: 'Thương Hiệt · Giáp Cốt Văn · Khâm Thiên Giám',
        summary: 'Mạch nguồn ra đời của chữ Hán từ quan sát dấu chân chim đến khắc vân mai rùa:',
        bullets: [
          'Cụ Thương Hiệt (倉頡): Bậc Chế tự tiên sư có dị tướng "hai mắt bốn tròng" (雙瞳四目), nhìn dấu chân chim (鳥跡) mà vạch ra chữ viết đầu tiên.',
          'Giáp cốt văn (甲骨文): Khắc lời cầu cúng lên mai rùa (龜甲), xương thú (獸骨), hơ lửa thiêng cho nứt đường vân (紋) tạo thành quẻ Bốc (卜) đoán Cát – Hung (吉凶).',
          'Hai vị quan bên cạnh Vua: Quan Bốc / Khâm Thiên Giám (欽天監 — xem thiên văn, lịch pháp, chiêm bốc) và Sử quan (史 — cầm bút trung thực chép sử).',
          'Từ Văn (文) đến Vân (紋): Chữ Văn (文) nghĩa gốc là đường vân đan chéo; sau thêm bộ Mịch (糹 — 3 chấm dưới) ghép với chữ Văn (文) thành chữ Vân (紋) chỉ vân ngọc (玉紋), hoa văn (花紋).',
        ],
      },
    ],
    quotes: [
      {
        source: 'Hoài Nam Tử · Bản Kinh Huấn (淮南子·本經訓) — Huyền thoại Thương Hiệt tạo chữ',
        chuHan: '昔者倉頡作書，而天雨粟，鬼夜哭。',
        phienAm: 'Tích giả Thương Hiệt tác thư, nhi thiên vũ túc, quỷ dạ khốc.',
        dichNghia:
          'Thuở xưa khi cụ Thương Hiệt sáng tạo ra chữ viết, trời liền mưa xuống thóc lúa (mừng nhân loại bước vào nền văn hiến), còn quỷ thần ban đêm bật khóc (vì huyền cơ vũ trụ từ nay được con người ghi chép truyền lại).',
        teachingPoint:
          'Thấy được sức mạnh thiêng liêng của văn tự: mỗi nét chữ Hán đều kết tinh sự quan sát tinh tường của cổ nhân trước thiên nhiên.',
      },
      {
        source: 'Thuyết Văn Giải Tự (說文解字) — Hứa Thận giải nghĩa gốc chữ Văn & Vân',
        chuHan: '文，錯畫也，象交文。',
        phienAm: 'Văn, thác họa dã, tượng giao văn.',
        dichNghia:
          'Chữ Văn (文) vốn là các đường nét đan chéo nhau, vẽ hình hoa văn giao thoa (sau thêm bộ Mịch 糹 thành chữ Vân 紋 chỉ vân lụa, vân ngọc).',
        teachingPoint:
          'Giúp phân biệt rành mạch: bên phải chữ Vân (紋) chính là chữ Văn (文), không phải bộ Phốc (攵).',
      },
    ],
    practiceTip:
      'Mỗi khi ghi chép vở Hán Nôm, hãy tập thói quen đặt chữ Hán ngay cạnh thuật ngữ tiếng Việt: Hán (漢), Nho đạo (儒道), Thích đạo (釋道), Đồng văn (同文), Bắc hòa (北禾) — mắt nhìn quen hình, tay tự khắc nhớ nét.',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // BÀI 02: TIÊN HỌC LỄ HẬU HỌC VĂN, 5 BIẾN THỂ CHỮ HỌC & KHÔNG GIAN VĂN HÓA
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'tien-hoc-le-hau-hoc-van',
    code: 'Bài 02',
    shortTitle: 'Tiên Học Lễ · Hậu Học Văn',
    title: 'Tiên Học Lễ, Hậu Học Văn & Không Gian Văn Hóa Tín Ngưỡng Việt',
    subtitle: '5 biến thể chữ Học (學), 2 cách viết chữ Lễ (禮/礼), chùm từ ngữ cảnh và Đình – Miếu – Nghè – Quán – Chùa',
    headerCalligraphy: '先學禮 · 後學文',
    headerHanViet: 'Tiên học lễ · Hậu học văn',
    sealLeft: '禮',
    sealRight: '學',
    overviewLead:
      'Từ sáu chữ vàng "Tiên học lễ, hậu học văn" (先學禮，後學文) thầy viết trên bảng, bài học mở ra phương pháp học từ theo chùm ngữ cảnh, nhận diện các dị thể chữ Học – chữ Lễ của cha ông, và phân biệt chuẩn xác hệ thống di tích văn hóa tâm linh Việt Nam.',
    overviewParagraphs: [
      'Khi học một chữ Hán, tuyệt đối không học rời rạc từng chữ đơn độc mà phải mở rộng ra các cụm từ ghép để đặt đúng ngữ cảnh: từ chữ Tiên (先 — đi trước: tiên tổ 先祖, tiên sinh 先生, tiên phong 先鋒) phân biệt ngay với chữ Tiên (仙 = 亻 + 山 — bậc tiên trên núi); từ chữ Hậu (後 — theo sau: hậu duệ 後裔, hậu bối 後輩, hậu học 後學, hậu thần 後神, hậu mãi) mở sang phân biệt rạch ròi chữ Mãi (買 = mua vào) với chữ Mại (賣 = bán ra).',
      'Đặc biệt trong thư pháp và mộc bản Việt Nam, chữ Học (學) có tới 5 lối viết từ cổ chí kim (tục tự Nôm Việt 2 sổ 2 ngang trên mái nhà 𭓇, thể hai hào quẻ 爻, chính thể có bộ cối 𦥑 giống chữ Dữ 與, cổ văn Văn Tử 斈, và giản thể 学); chữ Lễ (禮) cũng có 2 cách viết bộ Thị (示 hoặc 礻) và thể cổ văn 5 nét 礼 (礻 + nét móc Ất 乚). Gắn liền với đạo học và đời sống làng xã là các không gian thiêng: Văn miếu (文廟), Văn chỉ (文址), Đình (亭), Miếu (廟), Nghè (祠), Điếm (店), Đạo quán (觀) và Chùa Tam Giáo (三教寺).',
    ],
    chars: [
      {
        id: 'b2-tien',
        char: '先',
        hanViet: 'Tiên',
        pinyin: 'xiān',
        shortMeaning: 'Trước, đầu tiên, bậc đi trước mở đường',
        isKey: true,
        streamCol: 0,
        orderIndex: 0,
        strokeRule: 'Trên trước, dưới sau (先上後下)',
        radicals: [
          { symbol: '𠂒', name: 'Chi / Ngưu biến thể', meaning: 'Bàn chân bước tiến lên phía trước' },
          { symbol: '儿', name: 'Nhân đi', meaning: 'Đôi chân con người' },
        ],
        compounds: [
          { word: '先祖', hanViet: 'Tiên tổ', meaning: 'Ông bà tổ tiên đời trước' },
          { word: '先生', hanViet: 'Tiên sinh', meaning: 'Người sinh trước, tiếng tôn xưng bậc thầy' },
          { word: '先進 · 先鋒', hanViet: 'Tiên tiến · Tiên phong', meaning: 'Đi đầu dẫn dắt; mũi nhọn mở đường' },
          { word: '先知 · 先人', hanViet: 'Tiên tri · Tiên nhân', meaning: 'Biết trước; bậc cổ nhân đi trước' },
        ],
        etymologyHook:
          'Bàn chân bước vượt lên trên đôi chân người (儿) → Tiên (先) nghĩa là TRƯỚC! Khác hẳn chữ Tiên (仙 = Người 亻 ở trên Núi 山)!',
        dharmaNote:
          'Trong tu học, Đức Phật và chư Tổ dạy lấy Giới luật và Oai nghi (Lễ 禮) làm bước đi đầu tiên (Tiên 先), có gốc đạo đức vững rồi văn tuệ mới sinh sôi.',
        storyTitle: 'Phương Pháp Học Theo Chùm Cụm Từ & Phân Biệt Tiên (先) – Tiên (仙)',
        storyBody:
          'Thầy căn dặn: học một chữ Tiên (先) phải gọi ra ngay cả chùm từ: tiên tổ, tiên nhân, tiên sinh, tiên tiến, tiên tri, tiên phong — nhờ vậy gặp câu văn nào cũng hiểu đúng ngữ cảnh "đi trước". Còn khi nói về vị tiên thoát tục trên non cao như ở Linh Tiên Quán (靈仙觀), phải viết chữ Tiên (仙) gồm bộ Nhân đứng (亻) ghép với bộ Sơn (山)!',
        recallQuestion: 'Để chỉ "vị tiên trên núi" (khác với chữ 先 là trước), ta phải viết chữ Tiên có cấu tạo như thế nào?',
        recallOptions: [
          '仙 (Bộ Nhân đứng 亻 + bộ Sơn 山 — người ở trên núi)',
          '先 (Bước chân + đôi chân 儿)',
          '千 (Chữ Thiên — một nghìn)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b2-hoc',
        char: '學',
        hanViet: 'Học',
        pinyin: 'xué',
        shortMeaning: 'Học tập, giác ngộ (5 biến thể cổ – kim)',
        isKey: true,
        streamCol: 0,
        orderIndex: 1,
        strokeRule: 'Trên trước, dưới sau (先上後下)',
        radicals: [
          { symbol: '𦥑', name: 'Cối (2 bàn tay)', meaning: 'Đôi bàn tay bậc thầy truyền trao (giống chữ Dữ 與)' },
          { symbol: '爻', name: 'Hào (2 dấu X)', meaning: 'Tri thức giao thoa biến hóa' },
          { symbol: '冖', name: 'Mịch', meaning: 'Mái trường che chở' },
          { symbol: '子', name: 'Tử', meaning: 'Người con, học trò tiếp nhận' },
        ],
        variants: [
          {
            glyph: '𭓇',
            label: '1. Tục tự Việt Nam (2 sổ 2 ngang)',
            structure: 'Hai nét sổ dọc + hai nét ngang (卝) trên mái Mịch (冖) + Tử (子)',
            note: 'Các cụ Nho gia Việt Nam xưa hay viết gọn lối này trên sách học trò và hoành phi làng xã.',
          },
          {
            glyph: '爻冖子',
            label: '2. Thể nhấn bộ Hào (2 chữ X)',
            structure: 'Hai dấu chéo Hào (爻) đặt thẳng trên mái Mịch (冖) + Tử (子)',
            note: 'Nhấn mạnh sự giao thoa âm dương, tri thức truyền dạy cho con trẻ.',
          },
          {
            glyph: '學',
            label: '3. Chính thể Phồn thể chuẩn (giống đầu chữ Dữ 與)',
            structure: 'Hai bàn tay Cối (𦥑) ôm hai dấu Hào (爻) + mái Mịch (冖) + Tử (子) — 16 nét',
            note: 'Chuẩn mực trong Đại Tạng Kinh chữ Hán và Hán Việt Tự Điển Thiều Chửu.',
          },
          {
            glyph: '斈',
            label: '4. Cổ văn / Dị thể "Văn Tử"',
            structure: 'Chữ Văn (文) ở trên + chữ Tử (子) ở dưới — chỉ 7 nét',
            note: 'Ghi trong Khang Hi Tự Điển: đem Văn đạo (文) truyền dạy cho con trẻ (子) chính là Học!',
          },
          {
            glyph: '学',
            label: '5. Giản thể thông dụng',
            structure: 'Ba nét chấm đầu (⺍) + mái Mịch (冖) + Tử (子) — 8 nét',
            note: 'Lược giản toàn bộ phần đầu phức tạp thành 3 nét chấm thanh thoát.',
          },
        ],
        etymologyHook:
          'Đôi tay thầy (𦥑) trao tri thức (爻) dưới mái nhà (冖) cho trò nhỏ (子) → Học (學)! Nhớ trọn 5 biến thể thầy ghi trên bảng, đặc biệt chữ cổ 斈 (Văn 文 + Tử 子)!',
        dharmaNote:
          'Phật học gồm Tam vô lậu học (三無漏學): Giới học (戒學), Định học (定學) và Tuệ học (慧學).',
        storyTitle: 'Năm Cách Viết Chữ Học (學 · 斈 · 学) Trên Bảng Lớp & Hoành Phi Cổ',
        storyBody:
          'Nếu chỉ biết một chữ Học giản thể (学) hay một chữ Học in máy (學), khi bước vào đình chùa Việt Nam gặp chữ 斈 (Văn Tử) hoặc chữ Học tục tự hai nét sổ hai nét ngang của các cụ xưa sẽ không đọc nổi! Nhờ thầy hệ thống đủ 5 biến thể trên bảng, học viên đi đến chùa nào nhìn hoành phi cũng nhận ra ngay.',
        recallQuestion: 'Biến thể cổ văn 7 nét cực kỳ ý nghĩa của chữ Học (學) ghép bởi hai chữ đơn nào?',
        recallOptions: [
          '斈 = Chữ Văn (文) ở trên + chữ Tử (子) ở dưới',
          '字 = Bộ Miên (宀) ở trên + chữ Tử (子) ở dưới',
          '孝 = Chữ Lão (耂) ở trên + chữ Tử (子) ở dưới',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b2-le',
        char: '禮',
        hanViet: 'Lễ',
        pinyin: 'lǐ',
        shortMeaning: 'Lễ nghĩa, cung kính, nghi lễ (2 cách viết)',
        isKey: true,
        streamCol: 0,
        orderIndex: 2,
        strokeRule: 'Trái trước, phải sau (先左後右)',
        radicals: [
          { symbol: '礻', name: 'Bộ Thị (示 / 礻)', meaning: 'Bàn thờ thiêng liêng (2 cách viết: 示 5 nét hoặc 礻 4 nét)' },
          { symbol: '豐', name: 'Chữ Phong', meaning: 'Bình ngọc (曲) đầy ắp lễ vật đặt trên chân đài Đậu (豆)' },
        ],
        variants: [
          {
            glyph: '禮',
            label: '1. Chính thể Phồn thể (18 nét — Thị 礻/示 + Phong 豐)',
            structure: 'Bộ Thị (礻 4 nét hoặc 示 5 nét trên bia cổ) + chữ Phong (豐 lễ vật đầy đặn)',
            note: 'Dùng trang trọng trong kinh văn: Đảnh lễ (頂禮), Lễ bái (禮拜).',
          },
          {
            glyph: '礼',
            label: '2. Cổ văn & Giản thể thông dụng (5 nét — Thị + móc Ất)',
            structure: 'Bộ Thị (礻 hoặc 示 → 礼) + nét sổ cong móc Ất (乚) bên phải',
            note: 'Đã có từ Thuyết Văn Giải Tự thời Hán: dáng người khom lưng quỳ gối (乚) cung kính trước bàn thờ (礻)!',
          },
        ],
        etymologyHook:
          'Trước bàn thờ thiêng (示/礻), hoặc dâng bình lễ vật đầy đặn (豐 → 禮), hoặc cúi mình khom gối thành kính (乚 → 礼) — cả hai cách viết đều hội tụ trọn chữ LỄ!',
        dharmaNote:
          'Trong nhà Phật, mỗi cái chắp tay xá chào hay năm vóc sát đất (Ngũ thể đầu địa 五體投地) đều giúp chiết phục bản ngã kiêu mạn, nuôi lớn tâm cung kính.',
        storyTitle: 'Hai Cách Viết Bộ Thị (示 · 礻) & Bí Mật Nét Móc Trong Chữ Lễ (礼)',
        storyBody:
          'Nhiều người tưởng chữ 礼 (5 nét) là chữ giản thể mới đặt ra thế kỷ 20. Thực ra ngay trong Thuyết Văn Giải Tự gần 2.000 năm trước đã ghi "Lễ, cổ văn 礼" — bên trái là bộ Thị (礻 hoặc 示), bên phải là nét móc 乚 (bộ Ất 乙) vẽ dáng người cúi mình hành lễ! Lưu ý khi viết bộ Thị đứng trái (礻) chỉ có 1 nét chấm bên phải, đừng viết thành 2 chấm sẽ biến sang bộ Y (衤 — áo quần)!',
        recallQuestion: 'Chữ Lễ viết theo lối cổ văn / giản thể 5 nét (礼) gồm bộ Thị (礻) ghép với nét gì bên phải?',
        recallOptions: [
          'Nét sổ cong móc Ất (乚 — dáng người cúi mình cung kính hành lễ)',
          'Bộ Đao đứng (刂)',
          'Chữ Khẩu (口)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b2-hau',
        char: '後',
        hanViet: 'Hậu',
        pinyin: 'hòu',
        shortMeaning: 'Sau, đời sau, nối tiếp phía sau',
        isKey: true,
        streamCol: 1,
        orderIndex: 3,
        strokeRule: 'Trái trước, phải sau (先左後右)',
        radicals: [
          { symbol: '彳', name: 'Bộ Xích', meaning: 'Bước chân đi trên đường' },
          { symbol: '幺', name: 'Bộ Yêu', meaning: 'Sợi dây nhỏ nối liền' },
          { symbol: '夊', name: 'Bộ Truy', meaning: 'Bước chân chậm rãi theo sau' },
        ],
        compounds: [
          { word: '後裔 · 後輩', hanViet: 'Hậu duệ · Hậu bối', meaning: 'Con cháu đời sau; lớp người đi sau' },
          { word: '後學 · 後勤', hanViet: 'Hậu học · Hậu cần', meaning: 'Người học đời sau; công việc lo liệu phía sau' },
          { word: '後神 · 後佛', hanViet: 'Hậu thần · Hậu Phật', meaning: 'Bậc có công đức lớn được dân làng/chùa phối thờ phía sau' },
        ],
        etymologyHook:
          'Bước chân đi trên đường (彳) có sợi dây nhỏ (幺) níu bước chân theo sau (夊) → Hậu (後 = phía sau, tiếp nối)!',
        dharmaNote:
          'Truyền thống chùa làng Việt Nam có nét đẹp "Hậu Phật" (後佛), đình làng có "Hậu thần" (後神) — tri ân những bậc tiền nhân hiến ruộng đất, công sức xây chùa dựng đình cho muôn đời sau.',
        storyTitle: 'Chùm Từ Chữ Hậu (後) & Cặp Chữ Mãi (買 Mua) – Mại (賣 Bán)',
        storyBody:
          'Khi học từ "Hậu mãi" (chăm sóc khách hàng sau bán hàng), thầy mở rộng sang cặp chữ cực hay bị người Việt dùng lẫn là Mãi (買) và Mại (賣): chữ Mãi (買 = lưới 罒 + tiền vỏ sò 貝) nghĩa là MUA vào; còn chữ Mại (賣 = thêm chữ Sĩ/Xuất 士 đội lên đầu chữ 買) nghĩa là xuất hàng BÁN ra! Bởi vậy người mua được khích lệ gọi là Khuyến mãi (勸買), còn thương nhân xúc tiến việc bán gọi là Khuyến mại (勸賣).',
        recallQuestion: 'Trong cặp chữ Mãi – Mại, chữ nào mang nghĩa là BÁN ra và có thêm nét chữ Sĩ (士) ở trên đầu?',
        recallOptions: [
          '賣 (Mại — bán ra, như Thương mại)',
          '買 (Mãi — mua vào, như Thu mãi)',
          '貝 (Bối — vỏ sò tiền cổ)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b2-mieu',
        char: '廟',
        hanViet: 'Miếu',
        pinyin: 'miào',
        shortMeaning: 'Văn miếu, ngôi miếu thờ bậc thánh hiền / thần linh',
        isKey: false,
        streamCol: 1,
        orderIndex: 4,
        strokeRule: 'Ngoài trước, trong sau (先外後內)',
        radicals: [
          { symbol: '广', name: 'Bộ Nghiễm', meaning: 'Mái điện thờ rộng lớn trang nghiêm' },
          { symbol: '朝', name: 'Chữ Triều', meaning: 'Nơi bá quan và dân chúng hướng về chiêm bái' },
        ],
        compounds: [
          { word: '文廟', hanViet: 'Văn miếu', meaning: 'Nơi thờ Đức Khổng Tử và các bậc Tiên hiền cấp quốc gia / tỉnh trấn' },
          { word: '文址', hanViet: 'Văn chỉ', meaning: 'Nơi thờ Khổng Tử & ghi bia khoa bảng của riêng từng làng xã' },
          { word: '城隍廟', hanViet: 'Thành hoàng miếu / Nghè', meaning: 'Miếu / Nghè thờ vị thần bảo hộ làng xã' },
        ],
        etymologyHook:
          'Dưới mái hiên rộng trang nghiêm (广), mọi người hướng về chầu lễ (朝 Triều) → ngôi Miếu (廟)!',
        dharmaNote:
          'Hiểu rõ tên gọi từng không gian tâm linh giúp người học Phật ứng xử đúng lễ nghi truyền thống khi đi qua mọi miền quê đất Việt.',
        storyTitle: 'Phân Biệt Văn Miếu (文廟) Với Văn Chỉ (文址) Làng Quê Việt Nam',
        storyBody:
          'Nếu kinh đô Thăng Long có Văn Miếu – Quốc Tử Giám (文廟 - 國子監) nguy nga thờ Khổng Tử và dựng 82 bia Tiến sĩ của cả nước, thì ở mỗi làng quê hiếu học Bắc Bộ xưa đều có một Văn chỉ (文址 — nền đất văn hiến của làng). Đó là nơi Hội Tư văn hàng tổng, hàng xã tế lễ Thánh sư mỗi mùa xuân thu và khắc tên các vị đỗ đạt của làng mình để khích lệ con cháu học hành!',
        recallQuestion: 'Ở cấp làng xã Việt Nam xưa, công trình thờ Khổng Tử và tôn vinh các bậc khoa bảng của làng được gọi là gì?',
        recallOptions: [
          'Văn chỉ (文址)',
          'Đạo quán (道觀)',
          'Điếm canh (店)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b2-quan',
        char: '觀',
        hanViet: 'Quán / Quan',
        pinyin: 'guàn / guān',
        shortMeaning: 'Đạo quán thờ tự của Đạo sĩ (đọc âm Quan = quán chiếu)',
        isKey: false,
        streamCol: 1,
        orderIndex: 5,
        strokeRule: 'Trái trước, phải sau (先左後右)',
        radicals: [
          { symbol: '雚', name: 'Chữ Quán (chim hạc / chim quán)', meaning: 'Loài chim mắt sáng đứng nhìn từ trên cao' },
          { symbol: '見', name: 'Bộ Kiến', meaning: 'Nhìn thấy thấu suốt' },
        ],
        compounds: [
          { word: '鎮武觀', hanViet: 'Trấn Vũ Quán', meaning: 'Đền Quán Thánh (Thăng Long Tứ Trấn) thờ Huyền Thiên Trấn Vũ' },
          { word: '靈仙觀 · 林陽觀', hanViet: 'Linh Tiên Quán · Lâm Dương Quán', meaning: 'Những đạo quán cổ danh tiếng xứ Đoài & kinh kỳ' },
          { word: '三教寺', hanViet: 'Chùa Tam Giáo', meaning: 'Ngôi chùa dung hợp hài hòa Phật – Lão – Khổng' },
        ],
        etymologyHook:
          'Chăm chú nhìn sâu (見) như mắt chim hạc (雚): đọc là QUAN (như Thiền quán 禪觀, Quán Thế Âm 觀世音); đọc âm khứ là QUÁN chỉ nơi thờ tự, tu luyện của Đạo sĩ Đạo giáo!',
        dharmaNote:
          'Lịch sử Việt Nam có tinh thần Tam giáo đồng nguyên (三教同源) vô cùng cởi mở: Chùa thờ Phật, Đình – Nghè – Miếu thờ Thần, Văn chỉ thờ Nho, Quán thờ Đạo cùng chung sống hiền hòa trong lòng làng Việt.',
        storyTitle: 'Đình (亭) – Miếu (廟) – Nghè (祠) – Quán (觀) – Chùa (寺) Đất Việt',
        storyBody:
          'Thầy tổng kết bức tranh văn hóa làng Việt cực kỳ súc tích: Chùa (寺 Tự) thờ Phật; Văn miếu (文廟) và Văn chỉ (文址) thờ Khổng Tử cùng tiên hiền; Đình làng (亭) vừa thờ Thành hoàng (城隍) vừa là trung tâm hành chính – nhà văn hóa cộng đồng xưa, đi liền với Miếu (廟), Nghè (nơi thờ riêng Thành hoàng thâm nghiêm) và Điếm (店 — trạm gác tuần đê, họp xóm); còn Quán (觀) là nơi thờ tự của Đạo sĩ Đạo giáo như Trấn Vũ Quán (鎮武觀), Linh Tiên Quán (靈仙觀), Lâm Dương Quán (林陽觀)!',
        recallQuestion: 'Trong hệ thống di tích Việt Nam, "Quán" (觀 — như Trấn Vũ Quán 鎮武觀, Lâm Dương Quán 林陽觀) là không gian thờ tự của truyền thống nào?',
        recallOptions: [
          'Đạo giáo — nơi tu luyện và thờ tự của các Đạo sĩ',
          'Nơi họp việc hành chính của các giáp trong làng',
          'Kho cất giữ thóc lúa của triều đình',
        ],
        recallCorrectIdx: 0,
      },
    ],
    conceptCards: [
      {
        title: '5 Biến Thể Chữ HỌC (學) & 2 Cách Viết Chữ LỄ (禮 / 礼)',
        hanziBadge: '𭓇 · 學 · 斈 · 学 | 禮 · 礼',
        hanViet: 'Ngũ thể chữ Học & Nhị thể chữ Lễ',
        summary: 'Nắm trọn các lối viết cổ – kim để đọc thông cả kinh sách in lẫn hoành phi, mộc bản chùa Việt:',
        bullets: [
          '5 dạng chữ Học: (1) Tục tự Việt Nam có 2 nét sổ + 2 nét ngang trên mái nhà (𭓇); (2) Thể nhấn 2 dấu chéo Hào (爻 + 冖 + 子); (3) Chính thể chuẩn 16 nét (學 — đôi tay cối 𦥑 giống đầu chữ Dữ 與 ôm 爻 + 冖 + 子); (4) Cổ văn 7 nét "Văn Tử" (斈 = 文 + 子); (5) Giản thể 8 nét (学 = ⺍ + 冖 + 子).',
          '2 dạng bộ Thị đứng bên trái: viết đầy đủ 5 nét (示) hoặc biến thể 4 nét (礻 — chỉ 1 chấm phải, tránh nhầm bộ Y 衤 2 chấm).',
          '2 dạng chữ Lễ: Chính thể (禮 = 礻/示 + 豐 bình ngọc đầy lễ vật) và Cổ văn / Giản thể 5 nét (礼 = 礻 + nét móc Ất 乚 dáng người cúi mình hành lễ).',
        ],
      },
      {
        title: 'Học Theo Cụm Từ Ngữ Cảnh: Tiên (先/仙) – Hậu (後) – Mãi/Mại (買/賣)',
        hanziBadge: '先 · 仙 · 後 · 買 · 賣',
        hanViet: 'Đặt chữ vào chùm từ ghép để không bao giờ nhầm nghĩa',
        summary: 'Phương pháp mở rộng vốn từ Hán-Việt chuẩn xác ngay trên lớp:',
        bullets: [
          'Tiên là trước (先): tiên tổ (先祖), tiên nhân (先人), tiên sinh (先生), tiên tiến (先進), tiên tri (先知), tiên phong (先鋒). Phân biệt với Tiên trên núi (仙 = bộ Nhân 亻 + bộ Sơn 山).',
          'Hậu là sau (後): hậu duệ (後裔), hậu bối (後輩), hậu học (後學), hậu cần (後勤), hậu thần (後神), hậu mãi (售後).',
          'Mãi là MUA (買 = lưới 罒 + tiền 貝 → Khuyến mãi 勸買) ≠ Mại là BÁN (賣 = thêm 士/出 xuất hàng ở trên → Thương mại, Khuyến mại 勸賣).',
        ],
      },
      {
        title: 'Bản Đồ Không Gian Tín Ngưỡng Việt: Đình – Miếu – Nghè – Văn Chỉ – Quán – Chùa',
        hanziBadge: '文址 · 亭 · 廟 · 觀 · 三教寺',
        hanViet: 'Di sản kiến trúc tâm linh làng xã Đại Việt',
        summary: 'Phân biệt chính xác chức năng thờ tự của từng thiết chế văn hóa truyền thống:',
        bullets: [
          'Văn miếu (文廟) & Văn chỉ (文址): Thờ Đức Khổng Tử và các bậc Tiên hiền khoa bảng (Văn chỉ là thiết chế hiếu học riêng của từng làng xã).',
          'Đình (亭) – Miếu (廟) – Nghè (祠) – Điếm (店): Cụm thờ Thần & Thành hoàng làng (城隍). Đình kiêm trụ sở hành chính và nhà văn hóa cộng đồng; Điếm là trạm canh đê, họp xóm.',
          'Quán (觀): Nơi thờ tự của Đạo giáo / Đạo sĩ — tiêu biểu Trấn Vũ Quán (鎮武觀), Linh Tiên / Chân Thiên Linh Quán (靈仙觀), Lâm Dương Quán (林陽觀).',
          'Chùa (寺) & Chùa Tam Giáo (三教寺): Thờ Phật và thể hiện tinh thần Tam giáo đồng nguyên (三教同源) bao dung của người Việt.',
        ],
      },
      {
        title: 'Lễ Là Tôn Ti (尊卑), Tùy Thời (禮以時為大) & Đồng Quy Nho – Phật',
        hanziBadge: '尊卑 · 灑掃應對進退 · 六藝',
        hanViet: 'Từ nết "Sái tảo tiến thoái ứng đối" đến "Lục Nghệ" và Tứ Oai Nghi',
        summary: 'Điểm gặp gỡ sâu sắc giữa giáo dục sơ cơ Nho học và phép tắc oai nghi nhà Phật:',
        bullets: [
          'Tôn ti (尊卑 — Kinh Dịch: 天尊地卑): Tôn (尊) là bậc bề trên đáng kính, Ti (卑) là người dưới biết khiêm cung nhún nhường — giữ trật tự trên kính dưới nhường.',
          'Lễ phải tùy thời (禮，時為大): Sống ở thời đại nào thì giữ chuẩn mực lễ giáo hợp thời ấy. Ví dụ xưa các cụ nhuộm răng đen (染齒) bằng nhựa cánh kiến ngâm đường phèn / phèn đen rất đau buốt rồi xỉa thuốc giúp bảo vệ men răng bền chắc không sâu hỏng — nay thời đại đổi thay thì thẩm mỹ đổi theo.',
          'Đồng quy Nho – Phật ở phép tắc sơ cơ: Vào cửa Phật trước hết học Tứ oai nghi (四威儀: đi, đứng, nằm, ngồi, nói năng); vào cửa Nho sơ cơ học 6 nết "Sái tảo, tiến thoái, ứng đối" (灑掃進退應對): Sái (灑 vẩy nước khỏi bụi), Tảo (掃 quét tước), Tiến (進 bước tới), Thoái (退 lui lại), Ứng (應 dạ thưa), Đối (對 đối đáp thưa hỏi ý tứ tinh tế, như Dĩ danh đối 以名對 khi bậc trưởng thượng hỏi).',
          'Từ Hành sang Văn — Lục Nghệ (六藝): Khổng Tử dạy 「行有餘力，則以學文」 (Hành hữu dư lực, tắc dĩ học văn — làm trọn nết hiếu đễ, sái tảo ứng đối còn dư sức mới học sang Văn). Văn của cổ nhân gồm Lục Nghệ (六藝): Lễ (禮), Nhạc (樂), Xạ (射 bắn cung), Ngự (御 cưỡi ngựa đánh xe), Thư (書 viết chữ), Số (數 toán số & thiên văn).',
        ],
      },
    ],
    quotes: [
      {
        source: 'Phương châm Giáo dục Truyền thống Việt Nam & Luận Ngữ · Học Nhi (論語·學而)',
        chuHan: '先學禮，後學文。弟子入則孝，出則悌……行有餘力，則以學文。',
        phienAm: 'Tiên học lễ, hậu học văn. Đệ tử nhập tắc hiếu, xuất tắc đễ... Hành hữu dư lực, tắc dĩ học văn.',
        dichNghia:
          'Trước học lễ nghĩa, sau mới học văn chương. Người học trò ở nhà hiếu thảo, ra ngoài kính nhường... Thực hành trọn vẹn các nết ấy mà còn dư sức lực thì mới đem sức học sang văn nghệ, tri thức.',
        teachingPoint:
          'Giải đáp trọn vẹn vế ghi chú "Hành hữu dư..." trong vở học: đạo đức thực hành (Hành 行) luôn là gốc trước khi bước vào Lục Nghệ (六藝).',
      },
    ],
    practiceTip:
      'Hãy tập viết song song cả chữ Học chính thể (學), cổ thể Văn Tử (斈) và giản thể (学), cùng hai chữ Lễ (禮 — 礼) vào sổ tay để đi vãn cảnh chùa cổ hay đọc sách hiện đại đều thông suốt.',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // BÀI 03: PHÉP CẦM BÚT LÔNG, CHIẾT TỰ "BÚT THUẬN" & 7 QUY TẮC VIẾT CHỮ
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'phep-cam-but-va-but-thuan',
    code: 'Bài 03',
    shortTitle: 'Hổ Quyền & 7 Bút Thuận',
    title: 'Phép Cầm Bút Lông, Chiết Tự “Bút Thuận” (筆順) & 7 Quy Tắc Bút Thuận',
    subtitle: 'Thế tay Hổ quyền (指實掌虛), ống tre quản bút (筆/笔), bộ Hiệt cái đầu (頁/頭/額) và 7 quy tắc hạ bút',
    headerCalligraphy: '執筆 · 筆順七則',
    headerHanViet: 'Chấp bút · Bút thuận thất tắc',
    sealLeft: '筆',
    sealRight: '順',
    overviewLead:
      'Muốn viết chữ Hán ngay ngắn, có thần khí và không mỏi tay, người học cần nắm vững khẩu quyết cầm bút lông của thư gia xưa cùng ý nghĩa sâu sắc ẩn ngay trong hai chữ "Bút Thuận" (筆順).',
    overviewParagraphs: [
      'Khi cầm bút lông (Chấp bút pháp 執筆法), năm ngón tay khum lại chắc khỏe như thế "Hổ quyền" (虎拳) theo nguyên lý "Chỉ thực chưởng hư" (指實掌虛): đầu các ngón tay giữ thân bút thật vững chắc (Chỉ thực), còn lòng bàn tay bên trong phải để rỗng thoáng như đang ngậm hờ một quả trứng chim (Chưởng hư) để khí lực từ cổ tay truyền xuống ngọn bút uyển chuyển linh hoạt.',
      'Ngay tên gọi "Bút thuận" (筆順) đã là một bài học chiết tự tuyệt đẹp: Chữ Bút (筆) trên là bộ Trúc (竹/⺮ — đốt tre) vì quản bút (ống cán bút) làm bằng tre, dưới là bộ Duật (聿 — tay cầm bút vạch nét); còn lối giản thể 笔 ghép thẳng bộ Trúc (⺮) với bộ Mao (毛 — lông thú làm ngọn bút)! Chữ Thuận (順) gồm bộ Xuyên (川 — sông chảy xuôi dòng) ghép với bộ Hiệt (頁 — nghĩa hiện đại là trang giấy, nhưng nghĩa gốc cổ đại chính là CÁI ĐẦU, xuất hiện trong chữ Đầu 頭 của câu kệ "Mai đầu tảo nguyện đài" 埋頭早願臺 và chữ Ngạch 額 là cái trán)!',
    ],
    chars: [
      {
        id: 'b3-but',
        char: '筆',
        hanViet: 'Bút',
        pinyin: 'bǐ',
        shortMeaning: 'Cây bút quản tre (danh từ) · Viết chép (động từ)',
        isKey: true,
        streamCol: 0,
        orderIndex: 0,
        strokeRule: 'Trên trước, dưới sau (先上後下)',
        radicals: [
          { symbol: '⺮', name: 'Bộ Trúc (竹)', meaning: 'Cây tre, đốt tre làm ống quản bút' },
          { symbol: '聿', name: 'Bộ Duật (thứ 129)', meaning: 'Bàn tay cầm ống bút vạch nét chữ' },
        ],
        variants: [
          {
            glyph: '筆',
            label: 'Chính thể Phồn thể (12 nét — Trúc ⺮ + Duật 聿)',
            structure: 'Bộ Trúc (⺮ ống tre) ở trên + bộ Duật (聿 bàn tay cầm quản bút) ở dưới',
            note: 'Nước Sở gọi là Duật (聿), nước Tần lấy tre làm cán nên thêm bộ Trúc thành Bút (筆).',
          },
          {
            glyph: '笔',
            label: 'Giản thể / Hội ý trực quan (10 nét — Trúc ⺮ + Mao 毛)',
            structure: 'Bộ Trúc (⺮ cán tre) ở trên + bộ Mao (毛 chùm lông thú) ở dưới',
            note: 'Mô tả đúng chất liệu làm nên cây bút lông truyền thống: cán tre, ngọn lông thỏ/dê!',
          },
        ],
        compounds: [
          { word: '筆順', hanViet: 'Bút thuận', meaning: 'Thứ tự viết các nét chữ xuôi thuận tự nhiên' },
          { word: '下筆 · 筆記', hanViet: 'Hạ bút · Bút ký', meaning: 'Đặt bút viết (động từ); ghi chép bằng bút' },
        ],
        etymologyHook:
          'Ống tre trúc (⺮) gắn vào bàn tay cầm quản bút (聿) → chữ Bút (筆); hoặc ống tre (⺮) gắn chùm lông (毛) → chữ Bút giản thể (笔)! Nhớ: Bút vừa là danh từ "cây bút", vừa là động từ "viết"!',
        dharmaNote:
          'Khi cầm bút chép kinh (Tả kinh 寫經), thế tay "Chỉ thực chưởng hư" (指實掌虛) cũng chính là pháp tu: tay giữ giới định vững vàng (thực), còn tâm bên trong rỗng rang thanh tịnh không chấp trước (hư).',
        storyTitle: 'Thế Tay Hổ Quyền (虎拳) & Khẩu Quyết Chỉ Thực Chưởng Hư (指實掌虛)',
        storyBody:
          'Các bậc thầy thư pháp truyền dạy: cầm bút không được bóp chặt cứng cả nắm tay vì sẽ làm cứng cổ tay, nét chữ khô gắt; mà các đầu ngón tay giữ chắc ống bút tre (Chỉ thực 指實), lòng bàn tay khum tròn để rỗng như thế Hổ quyền (Chưởng hư 掌虛). Từ vận động mở khép tự nhiên ấy của ngón tay mà sinh ra 7 quy tắc Bút thuận!',
        recallQuestion: 'Trong chữ Bút giản thể (笔), phía dưới bộ Trúc (⺮ — ống tre) là bộ gì để chỉ đầu ngọn bút lông?',
        recallOptions: [
          'Bộ Mao (毛 — chùm lông thú)',
          'Bộ Mộc (木 — thân cây gỗ)',
          'Bộ Thủy (水 — giọt nước)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b3-thuan',
        char: '順',
        hanViet: 'Thuận',
        pinyin: 'shùn',
        shortMeaning: 'Xuôi chiều, hòa thuận, hợp quy luật',
        isKey: true,
        streamCol: 0,
        orderIndex: 1,
        strokeRule: 'Trái trước, phải sau (先左後右)',
        radicals: [
          { symbol: '川', name: 'Bộ Xuyên', meaning: 'Dòng sông ba lạch chảy xuôi êm ả' },
          { symbol: '頁', name: 'Bộ Hiệt (thứ 181)', meaning: 'Cái đầu con người (nghĩa cổ) / Trang sách (nghĩa kim)' },
        ],
        compounds: [
          { word: '筆順', hanViet: 'Bút thuận', meaning: 'Thứ tự nét bút xuôi chiều' },
          { word: '孝順 · 隨順', hanViet: 'Hiếu thuận · Tùy thuận', meaning: 'Hiếu thảo vâng lời; thuận theo lẽ đạo (Hằng thuận chúng sinh 恒順眾生)' },
        ],
        etymologyHook:
          'Tâm ý trong cái ĐẦU (頁 Hiệt) xuôi êm như dòng SÔNG chảy (川 Xuyên) → chữ Thuận (順)!',
        dharmaNote:
          'Hạnh nguyện thứ chín của Đức Phổ Hiền Bồ-tát là "Hằng thuận chúng sinh" (恒順眾生) — thấu hiểu căn cơ muôn loài như dòng nước uyển chuyển xuôi dòng để độ thoát.',
        storyTitle: 'Nghĩa Cổ "Cái Đầu" Của Bộ Hiệt (頁) & Nghĩa Hiện Đại "Trang Giấy"',
        storyBody:
          'Chữ Hiệt (頁, giản thể 页) trong tiếng Trung hiện đại dùng để đánh số trang sách (như trang 1, trang 2). Nhưng trong chữ Hán cổ, Hiệt (頁) vẽ hình cái đầu người thật rõ (phần mặt 目 ở trên đôi chân 儿)! Vì thế hầu hết các chữ ghép với bộ Hiệt đều chỉ các bộ phận trên đầu mặt: Đầu (頭), Đỉnh đầu (頂), Trán / Ngạch (額), Má / Giáp (頰), Nhan sắc (顏), Cổ / Hạng (項)!',
        recallQuestion: 'Nghĩa gốc cổ đại của bộ Hiệt (頁) trong chữ Thuận (順), chữ Đầu (頭), chữ Ngạch (額) là gì?',
        recallOptions: [
          'Cái đầu con người (hiện đại mới mượn chỉ trang giấy)',
          'Chiếc thuyền buồm đi trên sông',
          'Cánh cửa gỗ của ngôi nhà',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b3-dau',
        char: '頭',
        hanViet: 'Đầu',
        pinyin: 'tóu',
        shortMeaning: 'Cái đầu, đứng đầu, khởi đầu',
        isKey: true,
        streamCol: 0,
        orderIndex: 2,
        strokeRule: 'Trái trước, phải sau (先左後右)',
        radicals: [
          { symbol: '豆', name: 'Bộ Đậu (thứ 151)', meaning: 'Đài bát chân cao cổ / hạt đậu (gợi âm đọc)' },
          { symbol: '頁', name: 'Bộ Hiệt (thứ 181)', meaning: 'Cái đầu con người (gợi nghĩa chính)' },
        ],
        compounds: [
          { word: '埋頭早願臺', hanViet: 'Mai đầu tảo nguyện đài', meaning: 'Câu kệ Mộc Bản Cảnh Sách: Đừng vùi đầu ngủ mê, hãy sớm hướng về Phật đài' },
          { word: '話頭 · 回頭', hanViet: 'Thoại đầu · Hồi đầu', meaning: 'Đầu mối câu tham thiền; quay đầu là bờ (Hồi đầu thị ngạn 回頭是岸)' },
        ],
        etymologyHook:
          'Chữ Đậu (豆 — hạt đậu / chân đèn đài cao) đứng cạnh bộ Hiệt (頁 — cái đầu) → chữ Đầu (頭)! Gặp ngay trong câu "Mai đầu tảo nguyện đài" (埋頭早願臺) của Mộc Bản Cảnh Sách!',
        dharmaNote:
          'Trong Mộc Bản Cảnh Sách (Những Điều Căn Bản), Tổ sư cảnh tỉnh buổi sớm: "Xú xác hưu tham bão, Mai đầu tảo nguyện đài" (臭殼休貪抱，埋頭早願臺 — bản khác cũng đọc tảo nguyệt đài 掃月臺): chớ vùi đầu tham ngủ ôm lấy thân xác vô thường, hãy tỉnh thức hướng về đài giác ngộ!',
        storyTitle: 'Kết Nối Giữa Bài Giảng Trên Lớp & Mộc Bản Cảnh Sách',
        storyBody:
          'Khi thầy giảng đến bộ Hiệt (頁) chỉ cái đầu, ghép với chữ Đậu (豆) thành chữ Đầu (頭), học viên nhận ra ngay chữ thứ hai trong câu kệ "Mai đầu tảo nguyện đài" (埋頭早願臺 / 掃月臺) của cuốn Những Điều Căn Bản. Và thêm chữ Khách (客) bên trái bộ Hiệt (頁) thì thành chữ Ngạch (額) — nghĩa là vầng TRÁN, cũng là tấm biển hoành phi treo ngay trán tiền đường ngôi chùa!',
        recallQuestion: 'Chữ 頭 (Đầu) trong câu kệ "Mai đầu tảo nguyện đài" (埋頭早願臺) gồm hai bộ nào ghép lại?',
        recallOptions: [
          'Bộ Đậu (豆) bên trái + bộ Hiệt (頁 — cái đầu) bên phải',
          'Bộ Khẩu (口) bên trái + bộ Mục (目) bên phải',
          'Bộ Thổ (土) bên trái + bộ Sơn (山) bên phải',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b3-ngach',
        char: '額',
        hanViet: 'Ngạch',
        pinyin: 'é',
        shortMeaning: 'Cái trán người · Biển ngạch hoành phi chùa',
        isKey: false,
        streamCol: 0,
        orderIndex: 3,
        strokeRule: 'Trái trước, phải sau (先左後右)',
        radicals: [
          { symbol: '客', name: 'Chữ Khách', meaning: 'Vị khách (gợi âm đọc ngạch/khách)' },
          { symbol: '頁', name: 'Bộ Hiệt', meaning: 'Phần đầu mặt (vầng trán cao sáng)' },
        ],
        compounds: [
          { word: '匾額', hanViet: 'Biển ngạch', meaning: 'Tấm hoành phi đề tên điện Phật treo cao như vầng trán ngôi chùa' },
          { word: '額頭', hanViet: 'Ngạch đầu', meaning: 'Vầng trán trên khuôn mặt' },
        ],
        etymologyHook:
          'Nơi trang trọng đón khách (客) hiện rõ ngay trên đầu mặt (頁 Hiệt) chính là vầng TRÁN → chữ Ngạch (額)!',
        dharmaNote:
          'Khi lễ Phật "Ngũ thể đầu địa", hành giả đặt vầng trán (Ngạch 額) chạm sát đất — biểu trưng cho việc hạ thấp cái tôi tri kiến để đón nhận ánh sáng từ bi trí tuệ.',
        storyTitle: 'Vì Sao Tấm Bảng Tên Chùa Lại Gọi Là Biển Ngạch (匾額)?',
        storyBody:
          'Kiến trúc cổ Đông Á ví mặt tiền ngôi điện thờ như khuôn mặt bậc hiền nhân: hai cột cái là đôi vai, cửa tam quan là miệng cười bao dung, còn khoảng cao chính giữa dưới mái hiên chính là vầng trán — nên tấm bảng chạm chữ vàng treo tại đó gọi là Biển ngạch (匾額)!',
        recallQuestion: 'Vì chứa bộ Hiệt (頁 — cái đầu), nghĩa gốc chỉ bộ phận cơ thể của chữ 額 (Ngạch) là gì?',
        recallOptions: ['Cái trán (vầng trán)', 'Bàn tay', 'Đôi bàn chân'],
        recallCorrectIdx: 0,
      },
      {
        id: 'b3-xuyen',
        char: '川',
        hanViet: 'Xuyên',
        pinyin: 'chuān',
        shortMeaning: 'Con sông chảy (3 nét từ trái sang phải)',
        isKey: false,
        streamCol: 1,
        orderIndex: 4,
        strokeRule: 'Trái trước, phải sau (先左後右)',
        radicals: [{ symbol: '川', name: 'Bộ Xuyên (thứ 47)', meaning: 'Ba luồng nước sông chảy xuôi giữa đôi bờ' }],
        compounds: [
          { word: '龍川 · 四川', hanViet: 'Long Xuyên · Tứ Xuyên', meaning: 'Sông Rồng; vùng đất có bốn con sông lớn chảy qua' },
          { word: '百川歸海', hanViet: 'Bách xuyên quy hải', meaning: 'Trăm sông đều đổ về biển lớn' },
        ],
        etymologyHook:
          'Ba nét sổ phẩy uốn lượn viết lần lượt từ trái sang phải vẽ đúng hình dòng sông đang chảy → chữ Xuyên (川), cùng gốc tượng hình với chữ Thủy (水)!',
        dharmaNote:
          'Muôn pháp môn tu tập tuy khác nhau như trăm con sông (Bách xuyên 百川), nhưng khi chảy trọn về đại dương giải thoát đều cùng một vị mặn của giác ngộ.',
        storyTitle: 'Chữ Xuyên (川) Trong Địa Danh Việt – Hoa',
        storyBody:
          'Hiểu chữ Xuyên (川) là sông, ta giải nghĩa được hàng loạt địa danh quen thuộc: Long Xuyên (龍川 — dòng sông Rồng ở An Giang), Vĩnh Xuyên (永川), hay Tứ Xuyên (四川 — vùng đất trù phú hội tụ bốn dòng sông lớn Gia Lăng, Dân Giang, Đà Giang, Ô Giang).',
        recallQuestion: 'Chữ 川 (Xuyên — con sông) được viết theo quy tắc bút thuận nào?',
        recallOptions: [
          'Trái trước, phải sau (先左後右)',
          'Vào trước, đóng sau (先進後關)',
          'Dưới trước, trên sau',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b3-dinh',
        char: '丁',
        hanViet: 'Đinh / Chênh',
        pinyin: 'dīng',
        shortMeaning: 'Can Đinh, họ Đinh, suất đinh / đứa, số lượng',
        isKey: false,
        streamCol: 1,
        orderIndex: 5,
        strokeRule: 'Trên trước, dưới sau / Ngang trước sổ móc sau',
        radicals: [{ symbol: '丁', name: 'Ngang (一) + Sổ móc (亅)', meaning: 'Hình chiếc đinh chốt vững chắc' }],
        compounds: [
          { word: '壯丁 · 成丁', hanViet: 'Tráng đinh · Thành đinh', meaning: 'Người trai tráng trưởng thành, nhân đinh / số lượng người' },
          { word: '目不識丁', hanViet: 'Mục bất thức đinh', meaning: 'Mắt không biết nổi một chữ Đinh (chữ đơn giản nhất chỉ 2 nét)' },
          { word: '丁寧', hanViet: 'Đinh ninh', meaning: 'Dặn dò kỹ lưỡng khắc cốt ghi tâm' },
        ],
        etymologyHook:
          'Chỉ vỏn vẹn 2 nét (ngang trên viết trước, sổ móc dưới viết sau): vừa là họ Đinh, can Đinh, vừa chỉ người ("đứa", tráng đinh, nhân đinh) và số lượng!',
        dharmaNote:
          'Từ chữ Đinh (丁) chỉ 2 nét đơn sơ nhất mà người xưa đặt câu "Mục bất thức đinh" (目不識丁) để khuyên con cháu chuyên cần học chữ đọc kinh, mở mang trí sáng.',
        storyTitle: 'Tám Nghĩa Của Chữ Đinh (丁) Trong Từ Điển Thiều Chửu',
        storyBody:
          'Nhìn chữ Đinh (丁) nhỏ bé mà hàm chứa cả lịch sử xã hội xưa: can thứ tư trong Thập thiên can (Giáp, Ất, Bính, Đinh); tuổi con trai 18 tuổi vào sổ làng gọi là "thành đinh" (成丁 — tiếng Việt cổ biến âm thành "đứa" / suất đinh); người làm nghề chuyên cần như "viên đinh" (園丁 — người làm vườn); và lời dặn kỹ càng gọi là "đinh ninh" (丁寧)!',
        recallQuestion: 'Thành ngữ "Mục bất thức đinh" (目不識丁) dùng chữ Đinh (2 nét) để diễn tả điều gì?',
        recallOptions: [
          'Người mù chữ, đến chữ đơn giản nhất như chữ Đinh cũng chưa biết',
          'Người thợ rèn đóng đinh rất giỏi',
          'Người có đôi mắt tinh anh nhìn xa',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b3-dan',
        char: '旦',
        hanViet: 'Đán',
        pinyin: 'dàn',
        shortMeaning: 'Buổi sáng sớm, bình minh rạng rỡ',
        isKey: false,
        streamCol: 1,
        orderIndex: 6,
        strokeRule: 'Trên trước, dưới sau (先上後下)',
        radicals: [
          { symbol: '日', name: 'Bộ Nhật', meaning: 'Vầng mặt trời tròn đầy' },
          { symbol: '一', name: 'Bộ Nhất', meaning: 'Đường chân trời / mặt đất phẳng lặng' },
        ],
        compounds: [
          { word: '元旦', hanViet: 'Nguyên đán', meaning: 'Buổi sáng sớm đầu tiên mở đầu năm mới (Tết Nguyên Đán)' },
          { word: '一旦', hanViet: 'Nhất đán', meaning: 'Một sớm mai, thoáng chốc' },
        ],
        etymologyHook:
          'Vầng mặt trời (日) vừa nhô lên khỏi đường chân trời (一) → buổi bình minh sáng sớm Đán (旦)! Viết phần trên (日) trước, nét ngang đáy (一) sau!',
        dharmaNote:
          'Mỗi buổi sớm mai công phu khuya tại thiền đường đều là một "Nguyên đán" của tâm hồn — mặt trời Chánh niệm vừa ló rạng liền xua tan màn đêm hôn trầm.',
        storyTitle: 'Bức Tranh Bình Minh Chỉ Gói Trong Năm Nét Bút',
        storyBody:
          'Chữ Đán (旦) là mẫu mực của phép Chỉ sự / Hội ý trong Lục thư: chẳng cần vẽ mây trời rườm rà, chỉ đặt vầng Nhật (日) ngay trên một nét ngang mặt đất (一) là hiện lên khoảnh khắc mặt trời vừa chạm chân trời buổi sớm!',
        recallQuestion: 'Hình ảnh vầng mặt trời (日) vừa nhô lên trên đường chân trời (一) tạo thành chữ nào?',
        recallOptions: ['Chữ Đán (旦 — buổi sáng sớm)', 'Chữ Minh (明 — sáng tỏ)', 'Chữ Tảo (早 — sớm)'],
        recallCorrectIdx: 0,
      },
      {
        id: 'b3-si',
        char: '士',
        hanViet: 'Sĩ',
        pinyin: 'shì',
        shortMeaning: 'Học trò, kẻ sĩ, cư sĩ (ngang trên dài hơn ngang dưới)',
        isKey: false,
        streamCol: 1,
        orderIndex: 7,
        strokeRule: 'Ngang trước, sổ sau (先橫後豎)',
        radicals: [{ symbol: '士', name: 'Bộ Sĩ (thứ 33)', meaning: 'Người có học vấn, chí hướng tu thân' }],
        compounds: [
          { word: '居士 · 大士', hanViet: 'Cư sĩ · Đại sĩ', meaning: 'Người Phật tử tại gia tu học; bậc Bồ-tát tâm lớn' },
          { word: '士子', hanViet: 'Sĩ tử', meaning: 'Người học trò đi học, đi thi' },
        ],
        etymologyHook:
          'Khác với chữ Thổ (土 — ngang dưới dài như mặt đất) và chữ Can (干 — sổ xuyên thủng đáy): chữ Sĩ (士) có nét ngang trên DÀI, nét ngang dưới NGẮN!',
        dharmaNote:
          'Trong kinh điển, chư Bồ-tát được tôn xưng là Đại sĩ (大士 — bậc kẻ sĩ có chí nguyện rộng lớn cứu độ muôn loài), như Quán Thế Âm Đại Sĩ.',
        storyTitle: 'Một Ly Nét Bút Phân Định Đất Đai (土) Và Kẻ Sĩ (士)',
        storyBody:
          'Khi chấm bài tập viết, thầy luôn nhắc học viên chú ý độ dài hai nét ngang: viết chữ Thổ (土 — đất) thì nền đất bên dưới phải rộng dài hơn nét trên; viết chữ Sĩ (士 — người học trò) thì đôi vai gánh vác đạo lý ở trên rộng dài, bước chân bên dưới thu gọn khiêm cung!',
        recallQuestion: 'Điểm khác biệt cốt lõi về nét bút giữa chữ Sĩ (士 — học trò) và chữ Thổ (土 — đất) là gì?',
        recallOptions: [
          'Chữ Sĩ (士) có nét ngang trên DÀI hơn nét ngang dưới; chữ Thổ (土) có nét ngang dưới DÀI hơn',
          'Chữ Sĩ có 4 nét còn chữ Thổ có 2 nét',
          'Chữ Sĩ có nét sổ đâm xuyên qua đáy như chữ Can (干)',
        ],
        recallCorrectIdx: 0,
      },
    ],
    conceptCards: [
      {
        title: 'Khẩu Quyết Cầm Bút Lông: Hổ Quyền (虎拳) & Chỉ Thực Chưởng Hư (指實掌虛)',
        hanziBadge: '虎拳 · 指實掌虛',
        hanViet: 'Hổ quyền · Chỉ thực chưởng hư',
        summary: 'Tư thế chuẩn mực giúp nét chữ vừa vững chãi như tùng bách vừa uyển chuyển như mây nước:',
        bullets: [
          'Thế Hổ quyền (虎拳): Năm ngón tay khum tròn phối hợp nâng quản bút vững vàng, uy lực mà không gồng cứng.',
          'Chỉ thực (指實): Đầu các ngón tay (ngón cái, trỏ, giữa đỡ ngoài; áp út và út tỳ trong) tiếp xúc chắc chắn vào thân ống bút tre.',
          'Chưởng hư (掌虛): Lòng bàn tay bên trong để rỗng thoáng (như ngậm nhẹ một quả trứng chim) để cổ tay xoay chuyển nét phẩy, mác, móc không bị vướng.',
        ],
      },
      {
        title: 'Chiết Tự Hai Chữ “Bút Thuận” (筆順) & Họ Chữ Bộ Hiệt (頁)',
        hanziBadge: '筆 · 笔 · 順 · 頭 · 額',
        hanViet: 'Từ ống tre quản bút đến bộ Hiệt chỉ cái đầu',
        summary: 'Hiểu tận gốc cấu tạo của chính thuật ngữ mở đầu môn tập viết:',
        bullets: [
          'Chữ Bút phồn thể (筆): Bộ Trúc (竹/⺮ — tre, đốt tre làm quản bút) + bộ Duật (聿 — tay cầm bút). Giản thể (笔): Bộ Trúc (⺮) + bộ Mao (毛 — lông thú). Nghĩa danh từ là cây bút, động từ là viết.',
          'Chữ Thuận (順): Bộ Xuyên (川 — dòng sông chảy xuôi) + bộ Hiệt (頁 — nghĩa cổ là cái đầu, nghĩa hiện đại là trang giấy).',
          'Các chữ tiêu biểu thuộc bộ Hiệt (頁 — cái đầu): Đầu (頭 = Đậu 豆 + Hiệt 頁, trong câu "Mai đầu tảo nguyện đài" 埋頭早願臺), Ngạch (額 = cái trán / biển ngạch), Đỉnh (頂 = đỉnh đầu, đảnh lễ 頂禮).',
        ],
      },
      {
        title: 'Tổng Kết 7 Nguyên Tắc Bút Thuận (筆順七大規則)',
        hanziBadge: '橫豎 · 上下 · 左右 · 撇捺',
        hanViet: 'Bảy quy luật vàng khi hạ bút viết mọi chữ Hán',
        summary: 'Thứ tự chuẩn xác thầy tổng hợp trên lớp (xem chi tiết kèm ví dụ tại Cảnh 03):',
        bullets: [
          '1. Ngang trước, sổ sau (先橫後豎): 十, 干, 土, 士, 王.',
          '2. Trên trước, dưới sau (先上後下): 二, 三, 丁, 旦, 文.',
          '3. Trái trước, phải sau (先左後右): 川, 順, 儒, 喃.',
          '4. Phẩy trước, mác sau (先撇後捺): 人, 八, 入, 大.',
          '5. Ngoài trước, trong sau (先外後內): 同, 月, 風.',
          '6. Vào trước, đóng sau (先進後關): 日, 四, 目, 國.',
          '7. Giữa trước, hai bên sau (先中間後兩邊): 水, 小, 山.',
        ],
      },
    ],
    quotes: [
      {
        source: 'Mộc Bản Cảnh Sách (木版警策) — Câu kệ có chữ Đầu (頭 = 豆 + 頁)',
        chuHan: '臭殼休貪抱，埋頭早願臺。',
        phienAm: 'Xú xác hưu tham bão, mai đầu tảo nguyện đài.',
        dichNghia:
          'Thân xác vô thường này chớ tham luyến ôm ấp ngủ mê, đừng vùi đầu giải đãi mà hãy sớm tinh tấn hướng về Phật đài (bản khác chép "tảo nguyệt đài" 掃月臺 — quét dọn đài trăng thanh tịnh).',
        teachingPoint:
          'Thấy ngay sự liên thông sống động giữa bài học bộ Hiệt (頁) trên lớp và bài kệ công phu khuya hằng ngày.',
      },
    ],
    practiceTip:
      'Khi luyện viết bộ ba 干 (Can) – 土 (Thổ) – 士 (Sĩ) và 人 (Nhân) – 八 (Bát) – 入 (Nhập), hãy đặt 3 chữ cạnh nhau trên cùng một dòng giấy ô ly để so sánh độ dài nét ngang và điểm chạm đỉnh.',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // BÀI 04: ĐIỂN TÍCH BÚT THUẬN (QUY TẮC 3–6) — SẤM VẠN HẠNH, PHONG NGUYỆT, KIM Ô & CHỮ QUỐC
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'dien-tich-but-thuan-ly-phong-nguyet-quoc',
    code: 'Bài 04',
    shortTitle: 'Sấm Nhà Lý · Phong Nguyệt · Kim Ô',
    title: 'Điển Tích Bút Thuận Đặc Sắc: Sấm Vạn Hạnh, Phong Nguyệt Vô Biên, Kim Ô – Ngọc Thố & Chữ Quốc',
    subtitle: 'Từ Bách hạnh hiếu vi tiên (百行孝為先), sấm Thập bát tử thành (十八子成), Trạng Bùng – Trạng Quỳnh đến Hậu Nghệ bắn Kim Ô',
    headerCalligraphy: '風月無邊 · 金烏玉兔',
    headerHanViet: 'Phong nguyệt vô biên · Kim Ô Ngọc Thố',
    sealLeft: '國',
    sealRight: '孝',
    overviewLead:
      'Đi sâu vào các quy tắc Bút thuận thứ 3, 4, 5, 6 (Trái trước phải sau, Phẩy trước mác sau, Ngoài trước trong sau, Vào trước đóng sau), mỗi chữ Hán mở ra cả một bầu trời lịch sử Đại Việt, nghi lễ Phật giáo và thần thoại phương Đông.',
    overviewParagraphs: [
      'Ở nhóm Trái trước phải sau (先左後右) và Phẩy trước mác sau (先撇後捺), ta gặp chữ Giang (江 = Thủy 氵 + Công 工), chữ Thỉnh (請 — thỉnh mời), chữ Hành (行 — đa âm đa nghĩa: Hành động, phẩm Hạnh trong câu vàng "Bách hạnh hiếu vi tiên" 百行孝為先, và Hàng lối), cùng chữ Mộc (木), chữ Lý (李 = Mộc 木 + Tử 子) gắn liền với bài sấm trên cây gạo Mộc Miên của Quốc sư Vạn Hạnh mở đường cho Đức Lý Thái Tổ — Lý Công Uẩn (李公蘊) lên ngôi!',
      'Bước sang nhóm Ngoài trước trong sau (先外後內) và Vào trước đóng sau (先進後關), chữ Nguyệt (月 / Ngoạt — trăng & tháng, gắn với các kỳ Trai nguyệt mở Đàn chay tiếu của Ứng phó đạo tràng 應赴道場) kết đôi cùng chữ Phong (風 / 风) làm nên giai thoại "Phong nguyệt vô biên" (風月無邊 ← 虫二) của Trạng Bùng Phùng Khắc Khoan và lọ tương "Đại Phong" (大風) của Trạng Quỳnh. Tiếp đó là chữ Nhật (日) với tích Hậu Nghệ bắn Kim Ô (金烏 — quạ vàng 3 chân trong Sơn Hải Kinh, phân biệt chữ Ô 烏 quạ hiếu thảo mớm mồi "Ô điểu phản bộ" 烏鳥反哺 với chữ Điểu 鳥, Ô kê 烏雞, Tàu ô 烏艚 – Tàu khựa 客 – Chủ Khách trong Khoa Khao Thí Chúng Sinh) sánh đôi cùng Ngọc Thố (玉兔) cung trăng, và khép lại ở chữ Quốc (國 / 国) uy nghiêm!',
    ],
    chars: [
      {
        id: 'b4n-hanh',
        char: '行',
        hanViet: 'Hành · Hạnh · Hàng',
        pinyin: 'xíng / xìng / háng',
        shortMeaning: 'Đa âm đa nghĩa: Hành động · Phẩm hạnh · Hàng lối',
        isKey: true,
        streamCol: 0,
        orderIndex: 0,
        strokeRule: 'Trái trước, phải sau (先左後右)',
        radicals: [
          { symbol: '彳', name: 'Bộ Xích (bước chân trái)', meaning: 'Bước chân trái bước ra' },
          { symbol: '亍', name: 'Bộ Thục (bước chân phải)', meaning: 'Bước chân phải tiếp nối trên ngả tư đường' },
        ],
        compounds: [
          { word: '百行孝為先', hanViet: 'Bách hạnh hiếu vi tiên', meaning: 'Trong trăm nết lành thì chữ Hiếu đứng đầu tiên' },
          { word: '行為 · 行動', hanViet: 'Hành vi · Hành động', meaning: 'Đọc là Hành: việc làm, thực hành (Kinh hành 經行)' },
          { word: '品行 · 德行', hanViet: 'Phẩm hạnh · Đức hạnh', meaning: 'Đọc là Hạnh: nết ăn ở, đạo đức tốt đẹp' },
          { word: '行列', hanViet: 'Hàng liệt', meaning: 'Đọc là Hàng: hàng lối, xếp hàng ngay ngắn' },
        ],
        etymologyHook:
          'Vẽ ngã tư đường lớn với bước chân trái (彳) trước, bước chân phải (亍) sau → một chữ mà có 3 âm đọc: HÀNH (làm), HẠNH (nết tốt: Bách hạnh hiếu vi tiên 百行孝為先), HÀNG (hàng lối)!',
        dharmaNote:
          'Câu châm ngôn "Bách hạnh hiếu vi tiên" (百行孝為先) hòa quyện trọn vẹn với lời Phật dạy trong Kinh Vu Lan và Kinh Phạm Võng: tâm Hiếu là tâm Phật, hạnh Hiếu là hạnh Phật!',
        storyTitle: 'Tính Đa Âm Đa Nghĩa Của Chữ Hành (行) & Chữ Giang (江), Chữ Thỉnh (請)',
        storyBody:
          'Cùng thuộc quy tắc Trái trước phải sau: chữ Giang (江 = bộ Thủy 氵 nước + chữ Công 工) chỉ con sông lớn; chữ Thỉnh (請 = bộ Ngôn 言 lời nói + chữ Thanh 青 trong sáng) nghĩa là thỉnh mời trang trọng (như Cung thỉnh 恭請); còn chữ Hành (行) là mẫu mực cho tính đa âm đa nghĩa — tùy ngữ cảnh mà đọc là Hành (hành động), Hạnh (nết hạnh), hay Hàng (xếp hàng)!',
        recallQuestion: 'Trong câu danh ngôn "Bách hạnh hiếu vi tiên" (百行孝為先), chữ 行 được đọc âm gì và có nghĩa là gì?',
        recallOptions: [
          'Đọc là HẠNH — nghĩa là nết tốt, phẩm hạnh đạo đức (trăm nết thì chữ Hiếu đứng đầu)',
          'Đọc là HÀNG — nghĩa là xếp thành một trăm hàng dọc',
          'Đọc là HÀNH — nghĩa là đi bộ một trăm dặm',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b4n-ly',
        char: '李',
        hanViet: 'Lý',
        pinyin: 'lǐ',
        shortMeaning: 'Cây mận, họ Lý (Mộc 木 trên + Tử 子 dưới)',
        isKey: true,
        streamCol: 0,
        orderIndex: 1,
        strokeRule: 'Trên trước dưới sau · Phẩy trước mác sau',
        radicals: [
          { symbol: '木', name: 'Bộ Mộc (thứ 75)', meaning: 'Thân cây cành lá tỏa rộng (thêm nét gốc là chữ Bản/Bổn 本)' },
          { symbol: '子', name: 'Bộ Tử (thứ 39)', meaning: 'Quả ngọt sai trĩu nuôi con trẻ' },
        ],
        compounds: [
          { word: '十八子成', hanViet: 'Thập bát tử thành', meaning: 'Chiết tự chữ Lý (十 + 八 = 木 ghép với 子 = 李): nhà Lý thành nghiệp lớn' },
          { word: '桃李', hanViet: 'Đào lý', meaning: 'Cây đào cây mận → chỉ học trò, môn sinh đông đúc hiền tài' },
          { word: '李公蘊', hanViet: 'Lý Công Uẩn', meaning: 'Đức Vua Lý Thái Tổ khai sáng kinh đô Thăng Long' },
        ],
        etymologyHook:
          'Trên là cây Mộc (木 = ghép bởi chữ Thập 十 và chữ Bát 八!), dưới là chữ Tử (子) → chữ Lý (李): quả mận, họ Lý, và câu sấm "Thập bát tử thành" (十八子成)!',
        dharmaNote:
          'Triều đại nhà Lý do Quốc sư Vạn Hạnh (萬行禪師) và Thiền sư Lý Khánh Văn (李慶文) nuôi dưỡng nơi cửa chùa là thời đại hoàng kim rực rỡ bậc nhất của Phật giáo Đại Việt.',
        storyTitle: 'Sấm Ký Cây Gạo Mộc Miên (木綿) & Thân Thế Vua Lý Công Uẩn (李公蘊)',
        storyBody:
          'Đại Việt Sử Ký Toàn Thư chép: tại chùa Tiêu Sơn / làng Cổ Pháp có cây gạo (Mộc miên 木綿) bị sét đánh hiện rõ bài sấm: "Hòa đao mộc lạc, Thập bát tử thành" (禾刀木落，十八子成 — dân gian cũng quen truyền đọc là Hoa đào mộc lạc). Quốc sư Vạn Hạnh giải mã phép chiết tự thiên tài: Hòa (禾) + Đao (刀) + Mộc (木) ghép lại chính là chữ Lê (黎 — nhà Tiền Lê, đồng âm cây lê 梨), Lạc (落) là rụng xuống; còn Thập (十) + Bát (八) ghép thành chữ Mộc (木) đặt trên chữ Tử (子) chính là chữ Lý (李) — báo hiệu họ Lý lên ngôi! Vua Lý Công Uẩn (李公蘊 — chữ Uẩn 蘊 dân gian đọc trại âm gần chữ Oản, gắn với phẩm oản chùa nuôi chú tiểu họ Lý thuở nhỏ dưới tay nghĩa phụ Thiền sư Lý Khánh Văn 李慶文) đã dời đô ra Thăng Long mở vận thái bình hơn 200 năm. Về sau năm 1226 khi tôn thất nhà Lý gặp biến cố bị truy sát gần hết, Hoàng tử Lý Long Tường (李龍祥) vượt biển sang Cao Ly (Hàn Quốc) giữ trọn huyết mạch nhà Lý đến tận ngày nay!',
        recallQuestion: 'Trong câu sấm ký triều Lý "Hòa đao mộc lạc, Thập bát tử thành" (禾刀木落，十八子成), cụm "Thập bát tử" (十八子) ghép lại thành chữ gì?',
        recallOptions: [
          'Chữ Lý (李 = Thập 十 + Bát 八 thành Mộc 木 ở trên, chữ Tử 子 ở dưới)',
          'Chữ Đào (桃)',
          'Chữ Miên (綿)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b4n-nguyet',
        char: '月',
        hanViet: 'Nguyệt · Ngoạt',
        pinyin: 'yuè',
        shortMeaning: 'Mặt trăng & tháng (Chính nguyệt 正月 = tháng Giêng)',
        isKey: false,
        streamCol: 0,
        orderIndex: 2,
        strokeRule: 'Ngoài trước, trong sau (先外後內)',
        radicals: [{ symbol: '月', name: 'Bộ Nguyệt (thứ 74)', meaning: 'Vầng trăng khuyết treo lơ lửng (2 nét vân mây bên trong)' }],
        compounds: [
          { word: '正月 · 一月', hanViet: 'Chính nguyệt · Nhất nguyệt', meaning: 'Tháng Giêng (tháng mở đầu năm mới; miền Nam đọc Nguyệt là Ngoạt)' },
          { word: '三長齋月', hanViet: 'Tam trường trai nguyệt', meaning: 'Ba tháng ăn chay lớn (tháng Giêng, tháng 5, tháng 9 âm lịch)' },
          { word: '應赴道場', hanViet: 'Ứng phó / Ứng phú đạo tràng', meaning: 'Đàn tràng nghi lễ Trai tiếu (齋醮) cử hành theo tuần trăng Sóc Vọng, Trai nguyệt' },
        ],
        etymologyHook:
          'Viết vành trăng khuyết bao ngoài trước, hai nét ngang ánh trăng bên trong sau → Nguyệt (月: vừa là TRĂNG, vừa là THÁNG; phương ngữ Nam Bộ đọc là NGOẠT)!',
        dharmaNote:
          'Mối liên hệ thầy ghi giữa chữ Nguyệt (月) với "Ứng phó đạo tràng, đàn chay tiếu" (應赴道場 · 齋醮): lịch nghi lễ Phật giáo tính theo chu kỳ mặt trăng — ngày Sóc Vọng (mồng 1, ngày Rằm), Lục trai / Thập trai nhật hằng tháng và Tam trường trai nguyệt (tháng Giêng 正月, tháng 5, tháng 9) chính là mùa chư Tăng mở đàn Trai tiếu cầu quốc thái dân an, chẩn tế âm siêu dương thái!',
        storyTitle: 'Vì Sao Miền Nam Đọc "Nguyệt" Là "Ngoạt" & Kỳ Đàn Trai Nguyệt',
        storyBody:
          'Trong âm Hán-Việt phương Nam (do kỵ húy thời chúa Nguyễn / Tây Sơn và biến âm cổ), chữ Nguyệt (月) được đọc trang trọng là "Ngoạt" (như Chánh ngoạt, Nhứt ngoạt). Đồng thời trong chữ Hán, hình dáng bộ Nguyệt (月) cũng trùng với bộ Nhục (肉 — thịt) khi đứng ghép, nên gặp ngày Trai nguyệt (齋月 — tháng chay, ngày chay theo tuần trăng) thì lập đàn chay tịnh (齋醮), xa lìa nhục thực để trưởng dưỡng từ tâm!',
        recallQuestion: 'Từ "Chính nguyệt" (正月 — miền Nam đọc Chánh ngoạt) chỉ tháng nào trong năm âm lịch?',
        recallOptions: ['Tháng Giêng (Nhất nguyệt 一月 — tháng đầu năm)', 'Tháng Chạp (tháng 12)', 'Tháng Bảy mùa Vu Lan'],
        recallCorrectIdx: 0,
      },
      {
        id: 'b4n-phong',
        char: '風',
        hanViet: 'Phong',
        pinyin: 'fēng',
        shortMeaning: 'Ngọn gió (câu đố 虫二 = 風月無邊 · Đại Phong 大風)',
        isKey: true,
        streamCol: 0,
        orderIndex: 3,
        strokeRule: 'Ngoài trước, trong sau (先外後內)',
        radicals: [
          { symbol: '几', name: 'Bộ Kỷ (khung lộng gió)', meaning: 'Vòm trời / cánh buồm căng gió bao bên ngoài' },
          { symbol: '虫', name: 'Bộ Trùng (bên trong)', meaning: 'Gió xuân thổi làm muôn loài sinh sôi (Phong động trùng sinh)' },
        ],
        variants: [
          {
            glyph: '風',
            label: 'Chính thể Phồn thể (9 nét — khung 几 + 丿 + 虫)',
            structure: 'Ngoài là khung Kỷ (几), trong là nét phẩy và chữ Trùng (虫)',
            note: 'Bỏ khung ngoài đi chỉ còn chữ Trùng (虫) → chìa khóa giải câu đố Phong nguyệt vô biên!',
          },
          {
            glyph: '风',
            label: 'Tục tự Việt Nam xưa & Giản thể (4 nét — khung ngoài + 2 nét gạch chéo 乂)',
            structure: 'Khung 几 bên ngoài + hai nét gạch chéo (乂) gọn gàng bên trong',
            note: 'Các cụ Nho gia Việt Nam ngày xưa rất hay viết tốc ký chữ Phong theo lối gạch chéo 2 nét này!',
          },
        ],
        compounds: [
          { word: '風月無邊', hanViet: 'Phong nguyệt vô biên', meaning: 'Trăng gió mênh mông không bờ bến (chiết tự thành hai chữ 虫二)' },
          { word: '大風', hanViet: 'Đại phong', meaning: 'Gió lớn → đổ chùa → tượng lo → "lọ tương" (giai thoại Trạng Quỳnh)' },
        ],
        etymologyHook:
          'Viết vòm buồm (几) ngoài trước, chữ Trùng (虫) hoặc 2 nét gạch chéo (乂 → 风) trong sau! Bỏ viền ngoài của Phong (風) và Nguyệt (月) còn lại "Trùng Nhị" (虫二) = Phong nguyệt vô biên (風月無邊)!',
        dharmaNote:
          'Bát phong (八風 — tám ngọn gió đời: Lợi, Suy, Hủy, Dự, Xưng, Cơ, Khổ, Lạc) thổi mãi không ngừng, nhưng tâm người tu vững như núi Tu-di thì tám gió chẳng thể lay động.',
        storyTitle: 'Hai Giai Thoại Bất Hủ Về Chữ Phong: Trạng Bùng (虫二) & Trạng Quỳnh (大風)',
        storyBody:
          '1) Trạng Bùng Phùng Khắc Khoan đi sứ: Quan nhà Minh chỉ tấm biển trên lầu thắng cảnh đề vỏn vẹn hai chữ kỳ lạ "虫二" (Trùng Nhị — trên chữ Trùng có nét phẩy) hỏi sứ Đại Việt nghĩa là gì. Trạng Bùng mỉm cười giải ngay: Chữ Phong (風) bỏ khung viền ngoài còn chữ Trùng (虫); chữ Nguyệt (月) bỏ khung viền ngoài còn chữ Nhị (二). Bỏ hết bờ viền bao quanh tức là "Phong nguyệt vô biên" (風月無邊 — Gió trăng bát ngát không bờ bến)! Sứ thần phương Bắc thán phục sát đất!\n2) Trạng Quỳnh đãi Chúa Trịnh món "Đại Phong" (大風): Chúa Trịnh chán sơn hào hải vị, Quỳnh cho nấu "mầm đá" để Chúa chờ đói lả từ sáng tới đêm rồi dâng cơm trắng với lọ tương dán chữ "Đại Phong" (大風). Chúa ăn ngon miệng hỏi nghĩa, Quỳnh thưa: "Đại phong là gió lớn, gió lớn thì đổ chùa, đổ chùa thì tượng lo, tượng lo nói lái là lọ tương! Gia vị ngon nhất của chúng ta chính là cái ĐÓI!"',
        recallQuestion: 'Vì sao hai chữ "虫二" (Trùng Nhị) trên lầu thắng cảnh lại đọc thành bốn chữ "Phong nguyệt vô biên" (風月無邊)?',
        recallOptions: [
          'Vì chữ Phong (風) và chữ Nguyệt (月) đã bỏ hết phần khung viền bao bên ngoài (vô biên = không có viền biên)',
          'Vì có hai con côn trùng bay dưới ánh trăng',
          'Vì chữ Phong viết giống chữ Nhị',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b4n-nhat',
        char: '日',
        hanViet: 'Nhật',
        pinyin: 'rì',
        shortMeaning: 'Mặt trời & ban ngày (Vào trước, đóng sau)',
        isKey: true,
        streamCol: 1,
        orderIndex: 4,
        strokeRule: 'Vào trước, đóng sau (先進後關)',
        radicals: [{ symbol: '日', name: 'Bộ Nhật (thứ 72)', meaning: 'Vầng thái dương tỏa sáng có bóng Kim Ô chính giữa' }],
        compounds: [
          { word: '后羿射日', hanViet: 'Hậu Nghệ xạ nhật', meaning: 'Tích Hậu Nghệ giương tên thần bắn rụng 9 mặt trời (9 con Kim Ô)' },
          { word: '金烏玉兔', hanViet: 'Kim Ô – Ngọc Thố', meaning: 'Quạ vàng (Mặt trời) đối Thỏ ngọc (Mặt trăng)' },
        ],
        etymologyHook:
          'Tượng hình vầng mặt trời: viết khung ngoài 3 cạnh trước, đặt nét chấm ngang giữa (bóng chim Kim Ô 金烏) vào trong, rồi mới đóng nét ngang đáy sau cùng!',
        dharmaNote:
          'Trong Mộc Bản Cảnh Sách và văn sám hối thường nhắc "Kim Ô vội lặn, Ngọc Thố mau lên" — mặt trời mặt trăng nối đuôi nhau nhắc người tu trân quý từng ngày tu học.',
        storyTitle: 'Hậu Nghệ Bắn Mặt Trời (后羿射日) & Bí Ẩn Nét Giữa Chữ Nhật (日)',
        storyBody:
          'Sách cổ Sơn Hải Kinh (山海經) kể rằng thuở xưa có 10 mặt trời cùng bay ra thiêu cháy cỏ cây. Thiện xạ Hậu Nghệ (后羿) dùng tên thần bách phát bách trúng bắn hạ 9 mặt trời; khi rơi xuống đất người ta mới phát hiện mỗi mặt trời là một con Kim Ô (金烏 — quạ vàng ba chân 三足金烏)! Chính vì thế cổ nhân vẽ mặt trời (日) luôn có một nét chấm/ngang ở giữa tượng trưng cho bóng chim Kim Ô đậu trong vầng dương!',
        recallQuestion: 'Trong thần thoại Sơn Hải Kinh (山海經), khi Hậu Nghệ bắn hạ 9 mặt trời, người xưa thấy hiện thân của mặt trời là con vật thiêng nào?',
        recallOptions: [
          'Kim Ô (金烏 — con quạ vàng ba chân)',
          'Ngọc Thố (玉兔 — con thỏ ngọc)',
          'Hùng Bi (熊羆 — con gấu lớn)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b4n-o',
        char: '烏',
        hanViet: 'Ô',
        pinyin: 'wū',
        shortMeaning: 'Con quạ hiếu thảo · Màu đen (khác chữ Điểu 鳥 có mắt)',
        isKey: true,
        streamCol: 1,
        orderIndex: 5,
        strokeRule: 'Trên trước, 4 chấm chân dưới sau',
        radicals: [
          { symbol: '烏', name: 'Tượng hình chim quạ (10 nét)', meaning: 'Giống chữ Điểu (鳥 11 nét) nhưng bớt 1 nét mắt vì lông đen tuyền' },
        ],
        compounds: [
          { word: '烏雞', hanViet: 'Ô kê', meaning: 'Con gà ác (gà lông đen xương đen bổ dưỡng; chữ Kê 雞 chứa bộ Điểu 鳥 / Chuy 隹)' },
          { word: '烏鳥反哺', hanViet: 'Ô điểu phản bộ', meaning: 'Chim quạ con mớm mồi nuôi lại cha mẹ già — biểu tượng chí hiếu' },
          { word: '烏艚 · 北客', hanViet: 'Tàu ô · Bắc khách', meaning: 'Thuyền đen hải tặc xưa; Khách phương Bắc (âm Quan thoại 客 kè đọc trại thành Khựa)' },
        ],
        etymologyHook:
          'So với chữ Điểu (鳥 — con chim có nét mắt ngang trong đầu), chữ Ô (烏 — con quạ) LƯỢC BỎ NÉT MẮT vì mình quạ đen tuyền không nhìn rõ mắt! Nghĩa mở rộng là MÀU ĐEN (Ô kê 烏雞, Tàu ô 烏艚) và MẶT TRỜI (Kim Ô 金烏)!',
        dharmaNote:
          'Loài quạ tuy đen nhưng cực kỳ thông minh và hiếu thảo, biết mớm mồi báo hiếu cha mẹ già ("Ô điểu phản bộ" 烏鳥反哺). Còn trong Khoa Khao Thí Chúng Sinh (犒施眾生科 / Mông Sơn Thí Thực), lòng từ bi Phật giáo Việt Nam đặt nước Nam làm Chủ (主), mở lượng hải hà chiêu thỉnh cả vong linh người phương Bắc bỏ mạng nơi đất khách ("Bắc khách / Tha hương khách hồn" 北客 · 他鄉客魂) về thọ thực siêu sinh!',
        storyTitle: 'Từ Chim Quạ Hiếu Thảo (烏鳥反哺) Đến Источник "Tàu Ô", "Tàu Khựa" & Khoa Cúng Chúng Sinh',
        storyBody:
          'Một chữ Ô (烏) kết nối 3 tầng kiến thức thú vị thầy giảng:\n1) Tự nguyên & Sinh học: Chim quạ đen tuyền che khuất mắt nên chữ 烏 thiếu 1 nét mắt so với chữ Điểu (鳥). Quạ con khi lớn biết tìm mồi mớm nuôi cha mẹ già yếu gọi là "Ô điểu phản bộ" (烏鳥反哺 — chim Từ ô có hiếu).\n2) Ngôn ngữ lịch sử: Thế kỷ XVIII–XIX bọn cướp biển phương Bắc sơn thuyền màu đen nên dân ta gọi là "Tàu ô" (烏艚). Còn từ "Khựa" bắt nguồn từ chữ Khách (客 — người phương Bắc sang ngụ cư buôn bán gọi là Khách trú 客住), đọc theo âm Bắc Kinh Quan thoại là "kè" (bật hơi nghe như "khựa" → Tàu khách)!\n3) Nghi lễ Phật giáo Đại Việt: Trong các đàn Khoa Khao Thí Chúng Sinh (犒施眾生科 · 施食孤魂), người Việt đứng ở ngôi Chủ (主) đầy tự tôn dân tộc nhưng cũng vô cùng nhân ái, triệu thỉnh đủ Đông Tây Nam Bắc thập loại cô hồn, bao gồm cả các vong linh phương Bắc tử trận hay khách tha hương (北客 / 客魂) cùng về dự trai đàn giải oán siêu độ!',
        recallQuestion: 'Vì sao chữ Ô (烏 — con quạ, màu đen) lại ít hơn chữ Điểu (鳥 — con chim) đúng một nét ngang ở phần đầu?',
        recallOptions: [
          'Vì chim quạ lông đen tuyền từ đầu đến mắt nên nhìn không thấy rõ con mắt',
          'Vì chim quạ không có mỏ',
          'Vì chim quạ bay vào ban đêm',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b4n-tho',
        char: '兔',
        hanViet: 'Thố',
        pinyin: 'tù',
        shortMeaning: 'Con thỏ (Ngọc Thố 玉兔 bên Hằng Nga đối Kim Ô 金烏)',
        isKey: false,
        streamCol: 1,
        orderIndex: 6,
        strokeRule: 'Trên trước, dưới sau, chấm đuôi cuối cùng',
        radicals: [
          { symbol: '𠂊', name: 'Đầu & đôi tai thỏ', meaning: 'Đôi tai dài vểnh lên đặc trưng' },
          { symbol: '丶', name: 'Nét chấm đuôi', meaning: 'Chiếc đuôi bông ngắn xinh xắn (bỏ chấm sẽ biến thành chữ Miễn 免!)' },
        ],
        compounds: [
          { word: '玉兔 · 嫦娥', hanViet: 'Ngọc Thố · Hằng Nga', meaning: 'Chú Thỏ Ngọc giã thuốc trường sinh cùng Hằng Nga nơi cung trăng' },
        ],
        etymologyHook:
          'Vẽ chú thỏ ngồi nghiêng với đôi tai dài trên đỉnh và MỘT DẤU CHẤM ĐUÔI đặc thù ở góc phải dưới → chữ Thố (兔 = con thỏ)!',
        dharmaNote:
          'Trong Tiền Thân Đức Phật (Jātaka), có kiếp Ngài hóa thân làm chú Thỏ trắng (Bạch Thố 白兔) xả thân cúng dường bậc đạo sĩ giữa rừng tuyết, cảm động Đế Thích đem hình bóng Thỏ in lên mặt trăng để muôn đời chiêm ngưỡng hạnh Bố thí!',
        storyTitle: 'Cặp Biểu Tượng Vũ Trụ Kim Ô (金烏) – Ngọc Thố (玉兔)',
        storyBody:
          'Nếu mặt trời Dương rực rỡ có chim Kim Ô (金烏), thì mặt trăng Âm dịu mát có chú Ngọc Thố (玉兔) bầu bạn cùng Hằng Nga (嫦娥). Nghiên cứu các linh vật biểu tượng từ Sơn Hải Kinh và tích cổ Phật giáo giúp chúng ta vừa hiểu sâu văn hóa Á Đông, vừa chắt lọc chất liệu mỹ thuật truyền thống để sáng tạo cho văn hóa Việt Nam đương đại.',
        recallQuestion: 'Điểm đặc thù ở nét cuối cùng của chữ Thố (兔 — con thỏ) giúp không viết nhầm sang chữ Miễn (免) là gì?',
        recallOptions: [
          'Có một nét chấm nhỏ (丶) tượng trưng cho chiếc đuôi thỏ ngắn xinh xắn',
          'Có bốn chấm Hỏa (灬) ở dưới chân',
          'Có bộ Thủy (氵) ở bên trái',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b4n-quoc',
        char: '國',
        hanViet: 'Quốc',
        pinyin: 'guó',
        shortMeaning: 'Đất nước, quốc gia (Quy tắc 6: Vào trước, đóng sau)',
        isKey: true,
        streamCol: 1,
        orderIndex: 7,
        strokeRule: 'Vào trước, đóng sau (先進後關)',
        radicals: [
          { symbol: '囗', name: 'Bộ Vi (thứ 31)', meaning: 'Đường biên cương bốn phía bảo vệ lãnh thổ' },
          { symbol: '或', name: 'Chữ Hoặc (Qua 戈 + Khẩu 口 + Nhất 一)', meaning: 'Dùng binh khí (戈) bảo vệ người dân (口) và mảnh đất (一)' },
        ],
        variants: [
          {
            glyph: '國',
            label: '1. Chính thể Phồn thể chuẩn (11 nét — Vi 囗 bao chữ Hoặc 或)',
            structure: 'Biên cương (囗) + Thiên (一 trên) / Nhân (口) / Địa (一 dưới) + Binh khí giữ nước (戈)',
            note: 'Chữ Hoặc (或) nghĩa là có người, có kẻ sinh sống và giữ gìn giang sơn.',
          },
          {
            glyph: '国',
            label: '2. Giản thể thông dụng (8 nét — Vi 囗 bao chữ Ngọc 玉)',
            structure: 'Bộ Vi (囗) bên ngoài + chữ Ngọc (玉 — quốc bảo ấn ngọc) bên trong',
            note: 'Viết xong trọn chữ Ngọc (玉) bên trong rồi mới kéo nét ngang đáy đóng kín bộ Vi (囗).',
          },
          {
            glyph: '囯',
            label: '3. Dị thể cổ (7 nét — Vi 囗 bao chữ Vương 王)',
            structure: 'Bộ Vi (囗) bên ngoài + chữ Vương (王 — nhà vua trị vì trong cõi bờ) bên trong',
            note: 'Quan niệm quân chủ xưa: có bờ cõi và có minh quân đứng giữa Trời – Đất – Người.',
          },
          {
            glyph: '囶',
            label: '4. Cổ tự đặc biệt (8 nét — Vi 囗 bao chữ 𡉀 [Bát 八 + Thổ 土])',
            structure: 'Bộ Vi (囗) bao lấy Bát (八 — tám phương) ở trên + Thổ (土 — đất đai) ở dưới',
            note: 'Biểu trưng cho đất đai trải khắp tám phương trời trong đường biên cương Tổ quốc!',
          },
        ],
        compounds: [
          { word: '國家社會', hanViet: 'Quốc gia xã hội', meaning: 'Đất nước và cộng đồng (ơn lớn thứ hai trong Tứ Trọng Ân)' },
          { word: '南國山河', hanViet: 'Nam quốc sơn hà', meaning: 'Bản tuyên ngôn độc lập đầu tiên đọc vang trên sông Như Nguyệt (đền Trương Hống – Trương Hát ở Bắc Ninh)' },
          { word: '本固枝榮', hanViet: 'Bản cố chi trường (vinh)', meaning: 'Chữ Cố (固 = 囗 + 古): Gốc rễ bền vững thì cành lá mới vươn dài xanh tốt!' },
        ],
        etymologyHook:
          'Mảnh đất (一) có người dân (口), có bầu trời che chở, có vũ khí giữ nước (戈) nằm trong biên cương khép kín (囗) → Quốc (國)! Trong "Chiết tự" Nhật Ký Trong Tù, Bác Hồ viết: 囚人出去或為國 (Tù nhân xuất khứ hoặc vi quốc) — bỏ chữ Nhân (人) ra khỏi chữ Tù (囚), đưa chữ Hoặc (或) vào thành chữ Quốc (國) để cứu nước!',
        dharmaNote:
          'Phương châm xuyên suốt hai ngàn năm Phật giáo Việt Nam luôn là "Hộ quốc an dân" (護國安民), gắn liền lịch sử giữ nước từ đền thờ hai vị danh tướng Trương Hống – Trương Hát (張洪 · 張喝) bên phòng tuyến sông Như Nguyệt (Bắc Ninh) với bài thần thi "Nam quốc sơn hà" (南國山河).',
        storyTitle: '4 Biến Thể Chữ Quốc, Thơ "Chiết Tự" Của Bác Hồ & "Bản Cố Chi Trường" (固)',
        storyBody:
          '• 4 dạng chữ Quốc (國 · 国 · 囯 · 囶): đều nằm trong bộ Vi (囗), điền ruột (或 Hoặc / 玉 Ngọc / 王 Vương / 𡉀 gồm 八 Bát trên 土 Thổ) trước rồi đóng đáy cuối cùng.\n• Thơ "Chiết tự" (折字) trong Nhật ký trong tù (獄中日記) của Bác Hồ: 「囚人出去或為國，患過頭時始見忠。人有憂愁優點大，籠開竹閂出真龍」 (Chữ Tù 囚 mở cửa cho người 人 đi ra, đưa Hoặc 或 vào làm nên đất nước 國; chữ Hoạn 患 bỏ đi phần đầu thì thấy lòng Trung 忠; chữ Ưu 憂 thêm chữ Nhân 亻 thành Ưu điểm lớn 優; chữ Lung 籠 mở then trúc ⺮ bay ra Rồng thật 龍!).\n• Chữ Cố (固 = 囗 + 古, nghĩa là bền vững, ngoan cố, cố hữu) trong câu gia huấn Minh Đạo: "Bản cố chi trường / chi vinh" (本固枝榮 / 本固枝長) — rễ sâu gốc bền ở đâu thì cành lá vươn dài tới đó!',
        recallQuestion: 'Theo quy tắc bút thuận thứ 6 "Vào trước, đóng sau" (先進後關), nét viết CUỐI CÙNG của chữ Quốc (國 / 国) là nét nào?',
        recallOptions: [
          'Nét ngang dưới đáy khép kín khung bộ Vi (囗) bên ngoài',
          'Nét chấm nhỏ bên trên cây Qua (戈)',
          'Nét sổ thẳng bên trái',
        ],
        recallCorrectIdx: 0,
      },
    ],
    conceptCards: [
      {
        title: 'Sấm Ký Quốc Sư Vạn Hạnh & Huyết Mạch Nhà Lý (禾刀木落 · 十八子成)',
        hanziBadge: '禾刀木落 · 十八子成 · 李公蘊',
        hanViet: 'Chiết tự chữ Lê (黎) & chữ Lý (李) trong lịch sử Đại Việt',
        summary: 'Toàn bộ chữ Hán của bài sấm cây gạo Mộc Miên (木綿) và câu chuyện nhà Lý:',
        bullets: [
          'Câu 1 — 禾刀木落 (Hòa đao mộc lạc — dân gian quen đọc âm gần là Hoa đào mộc lạc): Hòa (禾) + Đao (刀) + Mộc (木) ghép lại thành chữ Lê (黎 — nhà Tiền Lê, đồng âm cây lê 梨); Lạc (落) là rụng rơi.',
          'Câu 2 — 十八子成 (Thập bát tử thành): Thập (十) + Bát (八) ghép thành chữ Mộc (木), đặt trên chữ Tử (子) thành chữ Lý (李 — cây mận, họ Lý); Thành (成) là nên nghiệp đế! Cụm từ Đào lý (桃李) còn chỉ học trò môn sinh.',
          'Đức Lý Thái Tổ — Lý Công Uẩn (李公蘊): Chữ Uẩn (蘊) dân gian đọc trại gần chữ Oản (gắn với tuổi thơ chú tiểu ăn oản chùa Cổ Pháp do nghĩa phụ Thiền sư Lý Khánh Văn 李慶文 và Quốc sư Vạn Hạnh nuôi dạy). Cuối đời Lý năm 1226, Hoàng tử Lý Long Tường (李龍祥) vượt biển sang Cao Ly bảo toàn dòng máu họ Lý.',
        ],
      },
      {
        title: 'Trạng Bùng “Phong Nguyệt Vô Biên” (虫二) & Trạng Quỳnh “Đại Phong” (大風)',
        hanziBadge: '風(风) · 月 · 虫二 → 風月無邊',
        hanViet: 'Trí tuệ chiết tự và triết lý dân gian của bậc Trạng Việt Nam',
        summary: 'Hai giai thoại để đời xoay quanh quy tắc thứ 5 (Ngoài trước, trong sau — Nguyệt 月, Phong 風, Hướng 向):',
        bullets: [
          'Trạng Bùng Phùng Khắc Khoan giải chữ 虫二 (Trùng Nhị): Chữ Phong (風) bỏ khung viền ngoài còn chữ Trùng (虫); chữ Nguyệt (月) bỏ khung viền ngoài còn chữ Nhị (二) → Phong nguyệt vô biên (風月無邊 — Gió trăng không bờ bến)! Các cụ xưa ở Việt Nam còn hay viết chữ Phong giản lược bằng khung ngoài gạch chéo 2 nét (风).',
          'Trạng Quỳnh dâng Chúa Trịnh món Đại Phong (大風): Đại phong = gió lớn → đổ chùa → tượng lo → nói lái là "lọ tương", kèm câu triết lý bất hủ: "Gia vị ngon nhất của chúng ta chính là cái đói!"',
          'Chữ Nguyệt (月 / miền Nam đọc Ngoạt): Vừa là trăng vừa là tháng (Chính nguyệt 正月 = Nhất nguyệt 一月 tháng Giêng), gắn liền các kỳ Trai nguyệt mở Đàn chay tiếu (齋醮) của Ứng phó đạo tràng (應赴道場).',
        ],
      },
      {
        title: 'Hậu Nghệ Bắn Kim Ô (金烏), Ngọc Thố (玉兔), Tàu Ô – Khựa (客) & Khoa Cúng Chúng Sinh',
        hanziBadge: '后羿 · 金烏玉兔 · 烏鳥反哺 · 北客',
        hanViet: 'Linh vật Sơn Hải Kinh và tâm thức Chủ – Khách Đại Việt',
        summary: 'Hệ thống chữ Hán quy tắc thứ 6 (Nhật 日, Quốc 國) và các từ nguyên lịch sử:',
        bullets: [
          'Điểu (鳥 — chim, có nét mắt, ghép trong Kê 雞 con gà) ≠ Ô (烏 — quạ đen không thấy mắt, nghĩa đen như Ô kê 烏雞 gà ác; quạ con mớm mồi nuôi cha mẹ gọi là Ô điểu phản bộ 烏鳥反哺).',
          'Kim Ô (金烏) & Ngọc Thố (玉兔): Hậu Nghệ (后羿) dùng tên thần bắn 9 mặt trời phát hiện ra quạ vàng 3 chân Kim Ô (Sơn Hải Kinh 山海經), đối xứng với Thỏ Ngọc (玉兔 — chữ Thố 兔 có chấm đuôi) bên Hằng Nga (嫦娥) nơi cung trăng.',
          'Tàu ô (烏艚 — thuyền sơn đen của cướp biển phương Bắc) & Tàu khựa (chữ Khách 客 phát âm Quan thoại Bắc Kinh là "kè" → trại thành "khựa" = Tàu khách).',
          'Khoa Khao Thí Chúng Sinh / Thí Thực (犒施眾生科 · 施食): Việt Nam tự tôn ở ngôi Chủ (主), nhưng mở lòng từ bi thỉnh cả thập loại cô hồn bốn phương Đông Tây Nam Bắc, trong đó các vong linh phương Bắc bỏ mình nơi đất Việt được gọi là Khách (北客 / 他鄉客魂) cùng về thụ hưởng pháp thực siêu thoát.',
        ],
      },
    ],
    quotes: [
      {
        source: 'Châm Ngôn Đạo Hiếu Phương Đông & Sấm Ký Thiền Sư Vạn Hạnh (萬行禪師)',
        chuHan: '百行孝為先。 — 禾刀木落，十八子成。',
        phienAm: 'Bách hạnh hiếu vi tiên. — Hòa đao mộc lạc, Thập bát tử thành.',
        dichNghia:
          'Trong trăm nết lành của con người thì chữ Hiếu đứng đầu tiên. — Họ Lê (禾+刀+木 = 黎) rụng xuống, họ Lý (十+八+子 = 李) dựng nên nghiệp lớn.',
        teachingPoint:
          'Ôn trọn cả tính đa âm của chữ Hành/Hạnh (行) lẫn nghệ thuật chiết tự bậc thầy của Quốc sư triều Lý.',
      },
      {
        source: 'Khoa Cúng Thí Thực Chúng Sinh (施食眾生科) — Tinh thần Từ bi Chủ & Khách',
        chuHan: '接引眾生：東西南北、四維上下、他鄉北客、十類孤魂，同來受甘露味。',
        phienAm:
          'Tiếp dẫn chúng sinh: Đông Tây Nam Bắc, tứ duy thượng hạ, tha hương Bắc khách, thập loại cô hồn, đồng lai thụ cam lộ vị.',
        dichNghia:
          'Tiếp dẫn hết thảy chúng sinh khắp Đông Tây Nam Bắc, bốn phương tám hướng trên dưới, cả vong linh khách phương Bắc bỏ mình nơi đất khách cùng mười loại cô hồn, đồng về thọ nhận vị cam lộ thanh lương.',
        teachingPoint:
          'Thấy rõ bản lĩnh văn hóa Đại Việt: rạch ròi vị thế Chủ – Khách (主客), nhưng trong Phật pháp thì oán thân bình đẳng, lấy từ bi hóa giải hận thù.',
      },
    ],
    practiceTip:
      'Hãy đặt 3 cặp chữ cạnh nhau khi ôn tập: 鳥 (Điểu có mắt) – 烏 (Ô quạ không mắt), 免 (Miễn không đuôi) – 兔 (Thố có chấm đuôi thỏ), và 風 (Phong) – 月 (Nguyệt) bỏ viền thành 虫二 (Phong nguyệt vô biên)!',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // BÀI 05: VŨ TRỤ QUAN PHẬT GIÁO (TỨ TRỌNG ÂN) ĐỐI SÁNH NHO GIÁO (TAM TÔN)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'vu-tru-quan-tu-trong-an-tam-ton',
    code: 'Bài 05',
    shortTitle: 'Tứ Trọng Ân & Tam Tôn',
    title: 'Vũ Trụ Quan Rộng Lớn Của Phật Giáo (四重恩) Đối Sánh Nho Giáo (三尊)',
    subtitle: 'Vì sao đạo lý Tứ Trọng Ân nâng tầm Phật giáo thành tôn giáo định hướng đạo đức bền vững cho toàn xã hội?',
    headerCalligraphy: '四重恩 · 三尊道',
    headerHanViet: 'Tứ trọng ân · Tam tôn đạo',
    sealLeft: '恩',
    sealRight: '德',
    overviewLead:
      'Qua lăng kính chữ Hán, sự đối sánh giữa Tam Tôn (三尊) của Nho giáo và Tứ Trọng Ân (四重恩) của Phật giáo làm sáng tỏ tầm vóc vũ trụ quan bao la, từ bi và bình đẳng của Đạo Phật.',
    overviewParagraphs: [
      'Trong khuôn khổ trật tự luân lý gia đình và phong kiến thế gian, Nho giáo đề cao Tam Tôn (三尊) gồm Quân (君 — Vua), Sư (師 — Thầy), Phụ (父 — Cha) qua câu gia huấn nổi tiếng: "Phi phụ bất sinh, phi quân bất vinh, phi sư bất thành" (非父不生，非君不榮，非師不成 — Không có cha thì không sinh ra đời, không có vua/quốc gia bảo bọc thì không được vinh hiển, không có thầy dạy bảo thì không thể trưởng thành nên người).',
      'Bước sang Phật giáo, lòng biết ơn không dừng lại ở ba mối quan hệ con người ấy mà mở rộng mênh mông đến toàn thể vũ trụ thiên nhiên, đất nước, xã hội và vạn loại chúng sinh qua bốn lời quán niệm Tứ Trọng Ân (四重恩): tri ân Trời Đất Nhật Nguyệt che chở soi sáng, tri ân Quốc gia Xã hội Thủy thổ nuôi dưỡng, tri ân Sư trưởng Giáo huấn – Phụ mẫu Sinh thành, và tri ân Thập phương Tín thí bốn sự cúng dường. Chính cái nhìn duyên khởi rộng lớn ấy giúp Phật giáo trở thành nền tảng định hướng đạo đức nhân văn và sinh thái bền vững cho xã hội.',
    ],
    chars: [
      {
        id: 'b4-vuong',
        char: '王',
        hanViet: 'Vương / Vượng',
        pinyin: 'wáng / wàng',
        shortMeaning: 'Nhà vua — thống suốt Thiên · Nhân · Địa',
        isKey: true,
        streamCol: 0,
        orderIndex: 0,
        strokeRule: 'Ngang trước, sổ sau, chốt ngang đáy cuối',
        radicals: [
          { symbol: '三', name: 'Ba nét ngang', meaning: 'Tượng trưng cho Thiên (天) – Nhân (人) – Địa (地)' },
          { symbol: '丨', name: 'Một nét sổ giữa', meaning: 'Đạo lý xuyên suốt nối liền ba cõi' },
        ],
        compounds: [
          { word: '法王', hanViet: 'Pháp Vương', meaning: 'Vua của các pháp lành — tôn hiệu Đức Phật' },
          { word: '興旺', hanViet: 'Hưng vượng', meaning: 'Đọc âm Vượng (wàng): thịnh trị, hưng thịnh' },
        ],
        etymologyHook:
          'Mẹo nhớ của Thầy: Ba gạch ngang là Trời – Người – Đất, một gạch sổ thẳng chính giữa: Vua là bậc "Kêu Trời Trời thấu, gọi Đất Đất thưa, thống suốt nhân gian" (一貫三為王)!',
        dharmaNote:
          'Thế gian có Quốc vương trị vì đất nước; xuất thế gian có Đức Phật là Đấng Pháp Vương (法王) dùng Chánh pháp từ bi nhiếp hóa tam giới.',
        storyTitle: 'Đổng Trọng Thư Chiết Tự Chữ Vương (王) & Biến Hình Bộ Ngọc (⺩)',
        storyBody:
          'Sách Thuyết Văn Giải Tự dẫn lời đại nho Đổng Trọng Thư: "Cổ chi tạo văn giả, tam hoạch nhi liên kỳ trung vị chi Vương" (Ba nét gạch ngang nối liền ở giữa gọi là Vương: Thiên, Địa, Nhân mà bậc vương giả thông suốt cả ba). Đặc biệt lưu ý: khi chữ 王 đứng bên trái các chữ ghép như Lý (理 — vân ngọc, đạo lý), Châu (珠 — hạt ngọc), Hiện (現 — ngọc sáng hiện ra), nó chính là bộ Ngọc (玉 viết lược chấm thành ⺩)!',
        recallQuestion: 'Ba nét ngang và một nét sổ giữa của chữ 王 (Vương) biểu trưng cho ý nghĩa gì theo cách chiết tự thầy dạy?',
        recallOptions: [
          'Kêu Trời (天) Trời thấu, gọi Đất (地) Đất thưa, thống suốt Nhân gian (人)',
          'Ba con sông chảy qua một cánh đồng',
          'Ba bậc thềm dẫn lên ngôi đình làng',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b4-quan',
        char: '君',
        hanViet: 'Quân',
        pinyin: 'jūn',
        shortMeaning: 'Bậc quân vương, người quân tử (Tam Tôn 三尊)',
        isKey: false,
        streamCol: 0,
        orderIndex: 1,
        strokeRule: 'Trên trước, dưới sau (先上後下)',
        radicals: [
          { symbol: '尹', name: 'Chữ Doãn (tay cầm quyền trượng)', meaning: 'Người cầm quy củ điều hành việc chung' },
          { symbol: '口', name: 'Bộ Khẩu', meaning: 'Lời ban bố mệnh lệnh hợp lẽ phải' },
        ],
        compounds: [
          { word: '君師父', hanViet: 'Quân – Sư – Phụ', meaning: 'Tam Tôn (三尊) trong đạo lý Nho giáo' },
          { word: '君子', hanViet: 'Quân tử', meaning: 'Người có phẩm hạnh cao thượng' },
        ],
        etymologyHook:
          'Tay cầm thước mực quản trị (尹) và miệng nói lời chính đáng (口) → chữ Quân (君)!',
        dharmaNote:
          'Trong Phật giáo, ơn Vua thuở xưa được mở rộng thành "Quốc gia xã hội chi ân" (國家社會之恩) — biết ơn tổ quốc thái bình, đồng bào chung sức dựng xây.',
        storyTitle: 'Câu Gia Huấn Nho Giáo: Phi Phụ Bất Sinh, Phi Quân Bất Vinh, Phi Sư Bất Thành',
        storyBody:
          'Khởi nguồn từ sách Quốc Ngữ · Tấn Ngữ ("Dân sinh ư tam, sự chi như nhất: Phụ sinh chi, Sư giáo chi, Quân thực chi"), Nho gia đúc kết thành câu đối xứng dễ thuộc: "Phi phụ bất sinh, phi quân bất vinh, phi sư bất thành" (非父不生，非君不榮，非師不成) — nhắc con người không quên cội nguồn sinh dưỡng, đất nước chở che và thầy hiền khai tâm.',
        recallQuestion: 'Ba ngôi "Tam Tôn" (三尊) trong luân lý Nho giáo gồm những ai?',
        recallOptions: [
          'Quân – Sư – Phụ (君 · 師 · 父: Vua – Thầy – Cha)',
          'Thiên – Địa – Nhân (天 · 地 · 人)',
          'Phật – Pháp – Tăng (佛 · 法 · 僧)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b4-su',
        char: '師',
        hanViet: 'Sư',
        pinyin: 'shī',
        shortMeaning: 'Người thầy dạy đạo lý, bậc Pháp sư',
        isKey: false,
        streamCol: 0,
        orderIndex: 2,
        strokeRule: 'Trái trước, phải sau (先左後右)',
        radicals: [
          { symbol: '𠂤', name: 'Đôi (gò đất cao)', meaning: 'Nơi cao ráo mọi người trông lên làm gương' },
          { symbol: '帀', name: 'Chữ Táp (chu khắp)', meaning: 'Bao dung, che chở trọn vẹn đồ chúng' },
        ],
        compounds: [
          { word: '本師', hanViet: 'Bổn Sư', meaning: 'Bậc Thầy gốc — Đức Phật Thích Ca Mâu Ni' },
          { word: '師長', hanViet: 'Sư trưởng', meaning: 'Thầy Tổ truyền trao giới thân huệ mạng' },
        ],
        etymologyHook:
          'Bậc đứng ở vị trí mẫu mực (𠂤) đem đạo đức bao bọc khắp học trò (帀) → chữ Sư (師 — người Thầy)!',
        dharmaNote:
          '"Sư trưởng giáo huấn chi ân" (師長教訓之恩): Cha mẹ sinh ra thân tứ đại, còn Thầy Tổ sinh ra Pháp thân tuệ mạng.',
        storyTitle: 'Thầy Thế Gian & Bậc Đạo Sư Giải Thoát',
        storyBody:
          'Hàn Dũ đời Đường viết trong Sư Thuyết: "Sư giả, sở dĩ truyền đạo, thụ nghiệp, giải hoặc dã" (Thầy là người truyền đạo lý, dạy nghề nghiệp và cởi mở nỗi nghi hoặc). Trong cửa Thiền, bậc Ân sư còn chỉ thẳng bản tâm giúp đệ tử vượt bờ sinh tử.',
        recallQuestion: 'Trong câu "Phi phụ bất sinh, phi quân bất vinh, phi sư bất thành", vế "phi sư bất thành" viết chữ Hán là gì?',
        recallOptions: ['非師不成', '非父不生', '非君不榮'],
        recallCorrectIdx: 0,
      },
      {
        id: 'b4-phu',
        char: '父',
        hanViet: 'Phụ',
        pinyin: 'fù',
        shortMeaning: 'Người cha (Bộ Phụ thứ 88)',
        isKey: false,
        streamCol: 0,
        orderIndex: 3,
        strokeRule: 'Trên trước, dưới phẩy mác giao nhau',
        radicals: [{ symbol: '父', name: 'Bộ Phụ (thứ 88)', meaning: 'Bàn tay cầm rìu đá / nếp kỷ cương gánh vác gia đình' }],
        compounds: [
          { word: '父母', hanViet: 'Phụ mẫu', meaning: 'Cha mẹ sinh thành dưỡng dục' },
          { word: '慈父', hanViet: 'Từ phụ', meaning: 'Người cha hiền từ (tôn xưng Đức Phật là Tam giới Từ phụ)' },
        ],
        etymologyHook:
          'Hai nét chấm trên là đôi vai gánh vác, hai nét phẩy – mác giao nhau bên dưới là bàn tay cầm rìu lao động che chở cả nhà → người Cha (父)!',
        dharmaNote:
          'Kinh Tâm Địa Quán dạy: Ân cha cao như núi Thái Sơn, đức mẹ sâu như biển cả — hiếu dưỡng cha mẹ chính là tịnh nghiệp thứ nhất.',
        storyTitle: 'Hiếu Đạo Là Gốc Của Muôn Hạnh Lành',
        storyBody:
          'Khi nói về vũ trụ quan Phật giáo, Đức Phật dạy trong Kinh Phạm Võng: "Hiếu danh vi Giới" — chữ Hiếu chính là tên gọi khác của Giới luật thanh tịnh, mở rộng lòng hiếu kính cha mẹ đời này ra muôn loài cha mẹ nhiều đời.',
        recallQuestion: 'Chữ 父 (Phụ — người cha) là bộ thủ thứ 88 gồm bao nhiêu nét?',
        recallOptions: ['4 nét', '6 nét', '8 nét'],
        recallCorrectIdx: 0,
      },
      {
        id: 'b4-an',
        char: '恩',
        hanViet: 'Ân',
        pinyin: 'ēn',
        shortMeaning: 'Ơn nghĩa sâu nặng (Tri ân 知恩 · Báo ân 報恩)',
        isKey: true,
        streamCol: 1,
        orderIndex: 4,
        strokeRule: 'Trên trước, dưới sau (先上後下)',
        radicals: [
          { symbol: '因', name: 'Chữ Nhân (nguyên nhân, nương tựa)', meaning: 'Nhân duyên cội gốc nâng đỡ ta' },
          { symbol: '心', name: 'Bộ Tâm', meaning: 'Trái tim luôn khắc ghi không quên' },
        ],
        compounds: [
          { word: '四重恩', hanViet: 'Tứ trọng ân', meaning: 'Bốn ơn lớn sâu nặng trong Phật giáo' },
          { word: '知恩報恩', hanViet: 'Tri ân báo ân', meaning: 'Biết ơn và đền đáp công ơn' },
        ],
        etymologyHook:
          'Đặt chữ Nhân (因 — cội nguồn nhân duyên ta nương nhờ) ngay trên trái Tim (心) → chữ Ân (恩): người có tâm luôn nhớ cội nguồn duyên khởi!',
        dharmaNote:
          'Chính chữ Nhân (因) nằm trong chữ Ân (恩) đã gói trọn triết lý Duyên khởi: không ai tồn tại đơn độc, mỗi hơi thở và hạt cơm đều mang ơn trời đất và muôn người.',
        storyTitle: 'Tứ Trọng Ân (四重恩) — Tầm Nhìn Sinh Thái & Xã Hội Vượt Thời Đại',
        storyBody:
          'Hãy chiêm nghiệm 4 cặp câu chữ Hán về Tứ Trọng Ân mà chư Tăng Ni hằng tụng niệm: (1) Thiên địa phú tải chi ân, nhật nguyệt chiếu lâm chi đức (ơn trời đất che chở, mặt trời mặt trăng soi sáng — ý thức bảo vệ thiên nhiên vũ trụ); (2) Quốc gia xã hội chi ân, thủy thổ thuần hậu chi đức; (3) Sư trưởng giáo huấn chi ân, phụ mẫu sinh thành chi đức; (4) Thập phương tín thí chi ân, tứ sự cúng dường chi đức!',
        recallQuestion: 'Chữ 恩 (Ân — ơn nghĩa) được ghép bởi hai bộ phận nào đầy triết lý?',
        recallOptions: [
          'Chữ Nhân (因 — nhân duyên cội nguồn) ở trên + bộ Tâm (心 — tấm lòng) ở dưới',
          'Chữ Điền (田 — ruộng) ở trên + bộ Tâm (心) ở dưới',
          'Bộ Miên (宀 — mái nhà) ở trên + chữ Nữ (女) ở dưới',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b4-duc',
        char: '德',
        hanViet: 'Đức',
        pinyin: 'dé',
        shortMeaning: 'Đạo đức, ân đức (cổ tự 悳 = Trực 直 + Tâm 心)',
        isKey: true,
        streamCol: 1,
        orderIndex: 5,
        strokeRule: 'Trái trước, phải sau (先左後右)',
        radicals: [
          { symbol: '彳', name: 'Bộ Xích', meaning: 'Bước chân hành động giữa cuộc đời' },
          { symbol: '十目', name: 'Thập (十) + Mục (目 ngang)', meaning: 'Mười mắt cùng nhìn thẳng công minh (= chữ Trực 直)' },
          { symbol: '一心', name: 'Nhất (一) + Tâm (心)', meaning: 'Một lòng ngay thẳng trong sáng' },
        ],
        variants: [
          {
            glyph: '德',
            label: 'Chính thể Phồn thể chuẩn (15 nét — có nét ngang 一 trên Tâm 心)',
            structure: '彳 + 十 + 罒(目) + 一 + 心',
            note: 'Mười mắt nhìn thẳng, một lòng chân thật trên từng bước đi.',
          },
          {
            glyph: '悳',
            label: 'Cổ tự cực đẹp (12 nét — Trực 直 + Tâm 心)',
            structure: 'Chữ Trực (直 — ngay thẳng) đặt thẳng trên chữ Tâm (心 — tấm lòng)',
            note: 'Định nghĩa ngắn gọn nhất của cổ nhân: Lòng ngay thẳng (直心) chính là ĐỨC!',
          },
          {
            glyph: '徳',
            label: 'Tục tự / Tân tự thể (14 nét — lược nét ngang 一)',
            structure: '彳 + 十 + 罒 + 心',
            note: 'Thường gặp trong các bản khắc gỗ thời Edo/Nguyễn hoặc phông chữ Nhật Bản.',
          },
        ],
        etymologyHook:
          'Bước đi giữa đời (彳), mười mắt nhìn thẳng (十 + 目), giữ trọn một lòng chân chánh (一 + 心) → chữ Đức (德)! Nhớ thêm cổ tự 悳 = Trực (直) + Tâm (心): Trực tâm là Đạo tràng!',
        dharmaNote:
          'Trong bài kệ Tứ Trọng Ân, chữ Ân (恩) và chữ Đức (德) luôn sóng đôi: nhận Ân của vũ trụ và muôn loài thì phải tu bồi Đức lành để hồi hướng đền đáp.',
        storyTitle: 'Ba Biến Thể Của Chữ Đức (德 · 悳 · 徳) Trong Thư Pháp',
        storyBody:
          'Khi treo bức đại tự chữ Đức (德), người học Hán Nôm sành sỏi thường giảng cho gia chủ nghe cả cổ tự 悳 (Trực tâm 直心): chẳng cần tìm đạo đức ở đâu xa xôi huyền bí, chỉ cần đi đứng nói làm giữ cái tâm ngay thẳng (直) không dối người dối mình, ấy đã là trọn chữ Đức!',
        recallQuestion: 'Cổ tự 悳 của chữ Đức (德) ghép bởi hai chữ nào để dạy rằng "lòng ngay thẳng chính là Đức"?',
        recallOptions: [
          'Chữ Trực (直 — thẳng) ở trên + chữ Tâm (心 — lòng) ở dưới',
          'Chữ Văn (文) ở trên + chữ Tâm (心) ở dưới',
          'Chữ Nhật (日) ở trên + chữ Chính (正) ở dưới',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b4-thien',
        char: '天',
        hanViet: 'Thiên',
        pinyin: 'tiān',
        shortMeaning: 'Bầu trời, thiên nhiên rộng lớn',
        isKey: false,
        streamCol: 1,
        orderIndex: 6,
        strokeRule: 'Ngang trên trước, chữ Đại (大) dưới sau',
        radicals: [
          { symbol: '一', name: 'Bộ Nhất', meaning: 'Vòm cao vô tận phía trên đỉnh đầu' },
          { symbol: '大', name: 'Bộ Đại', meaning: 'Con người đứng dang tay giữa đất trời' },
        ],
        compounds: [
          { word: '天地覆載', hanViet: 'Thiên địa phú tải', meaning: 'Trời che phủ ở trên, đất nâng chở ở dưới' },
        ],
        etymologyHook:
          'Phía trên đỉnh đầu con người lớn lao (大) là một vòm cao bao la duy nhất (一) → chữ Thiên (天 — bầu trời)!',
        dharmaNote:
          'Mở đầu Tứ Trọng Ân là "Thiên địa phú tải chi ân, nhật nguyệt chiếu lâm chi đức" — nhắc con người sống hòa điệu, kính trọng bầu khí quyển, nguồn nước và ánh mặt trời.',
        storyTitle: 'Khác Biệt Nét Ngang Trên Của Chữ Thiên (天) Và Chữ Phu (夫)',
        storyBody:
          'Cùng là chữ Đại (大) kết hợp một nét ngang: nếu nét ngang đặt kín trên đỉnh đầu không lộ chỏm là chữ Thiên (天 — bầu trời cao hơn tất cả); còn nếu nét sổ phẩy vươn vượt qua nét ngang (như chiếc trâm cài tóc của người trưởng thành) thì thành chữ Phu (夫 — bậc trượng phu 大丈夫)!',
        recallQuestion: 'Làm sao phân biệt chữ Thiên (天 — bầu trời) với chữ Phu (夫 — trượng phu)?',
        recallOptions: [
          'Chữ Thiên (天) nét phẩy dừng dưới nét ngang trên cùng; chữ Phu (夫) nét phẩy vươn nhô lên trên nét ngang',
          'Chữ Thiên có chấm ở dưới như chữ Thái (太)',
          'Chữ Thiên viết từ dưới lên trên',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b4-dia',
        char: '地',
        hanViet: 'Địa',
        pinyin: 'dì',
        shortMeaning: 'Mặt đất dày rộng nâng đỡ vạn vật',
        isKey: false,
        streamCol: 1,
        orderIndex: 7,
        strokeRule: 'Trái trước, phải sau (先左後右)',
        radicals: [
          { symbol: '土', name: 'Bộ Thổ', meaning: 'Đất đai dày chắc' },
          { symbol: '也', name: 'Chữ Dã', meaning: 'Trải rộng mênh mông nối liền muôn nơi' },
        ],
        compounds: [
          { word: '心地', hanViet: 'Tâm địa', meaning: 'Mảnh đất tâm — nơi gieo hạt giống thiện lành' },
        ],
        etymologyHook:
          'Chất đất (土) trải dài mênh mông khắp chốn (也) nâng đỡ cả cỏ cây, muông thú và con người → chữ Địa (地)!',
        dharmaNote:
          'Bồ-tát Địa Tạng (地藏菩薩) lấy hạnh của Đất làm tên: "An nhẫn bất động như đại địa" — đất lặng lẽ nhận cả hoa thơm lẫn rác bẩn để chuyển hóa thành mầm xanh nuôi đời.',
        storyTitle: 'Học Hạnh Bao Dung Của Đại Địa',
        storyBody:
          'Trong Kinh Giáo Giới La-hầu-la, Đức Phật dạy Tôn giả La-hầu-la hãy tu tâm như Đất (Địa 地): dù người đời đổ nước thơm hay đồ ô uế xuống đất, mặt đất vẫn bình thản dung chứa mà không khởi tâm mừng giận.',
        recallQuestion: 'Chữ 地 (Địa — mặt đất) gồm bộ Thổ (土) bên trái ghép với chữ gì bên phải?',
        recallOptions: ['Chữ Dã (也)', 'Chữ Tha (他)', 'Chữ Trì (池)'],
        recallCorrectIdx: 0,
      },
    ],
    conceptCards: [
      {
        title: 'Nho Giáo: Tam Tôn (三尊) & Đạo Lý Quân – Sư – Phụ',
        hanziBadge: '三尊 · 君師父',
        hanViet: 'Tam Tôn trong trật tự luân lý thế gian',
        summary: 'Nho giáo xác lập ba ngôi tôn kính giữ kỷ cương gia đình và quốc gia:',
        bullets: [
          'Tam Tôn (三尊): Quân (君 — Vua, đại diện quốc gia kỷ cương), Sư (師 — Thầy, người truyền đạo lý), Phụ (父 — Cha, người sinh thành).',
          'Danh ngôn gia huấn: 「非父不生，非君不榮，非師不成」 (Phi phụ bất sinh, phi quân bất vinh, phi sư bất thành).',
          'Xuất xứ cổ điển từ Quốc Ngữ · Tấn Ngữ (國語·晉語): 「民生於三，事之如一。父生之，師教之，君食之。非父不生，非食不長，非教不知。」',
        ],
      },
      {
        title: 'Phật Giáo: Tứ Trọng Ân (四重恩) — Vũ Trụ Quan Rộng Lớn Hơn Cả',
        hanziBadge: '四重恩 · 普世慈悲',
        hanViet: 'Bốn ơn sâu nặng mở rộng tới thiên nhiên, đất nước và vạn loại',
        summary: 'Toàn văn 4 cặp câu chữ Hán đối ngẫu tuyệt đẹp mà người con Phật hằng ghi nhớ:',
        bullets: [
          '1. 天地覆載之恩，日月照臨之德 (Thiên địa phú tải chi ân, nhật nguyệt chiếu lâm chi đức — Ơn trời che đất chở, đức mặt trời mặt trăng soi sáng).',
          '2. 國家社會之恩，水土淳厚之德 (Quốc gia xã hội chi ân, thủy thổ thuần hậu chi đức — Ơn quốc gia xã hội bảo hộ, đức sông núi đất nước thuần hậu nuôi dưỡng).',
          '3. 師長教訓之恩，父母生養之德 (Sư trưởng giáo huấn chi ân, phụ mẫu sinh thành dưỡng dục chi đức — Ơn Thầy Tổ dạy dỗ, đức cha mẹ sinh thành).',
          '4. 十方信施之恩，四事供養之德 (Thập phương tín thí chi ân, tứ sự cúng dường chi đức — Ơn đàn-na tín thí mười phương hộ trì ẩm thực, y phục, ngọa cụ, thang dược).',
        ],
      },
    ],
    quotes: [
      {
        source: 'Gia Huấn Nho Giáo & Quốc Ngữ · Tấn Ngữ (國語·晉語)',
        chuHan: '非父不生，非君不榮，非師不成。',
        phienAm: 'Phi phụ bất sinh, phi quân bất vinh, phi sư bất thành.',
        dichNghia:
          'Không có cha mẹ thì không sinh ra thân này; không có vua / đất nước bảo bọc thì không được vinh hiển yên lành; không có thầy dạy dỗ thì không thể nên người thành đạt.',
        teachingPoint:
          'Câu chữ Hán ngắn gọn chỉ 12 chữ giúp thuộc lòng ngay 3 chữ cốt lõi: Phụ (父), Quân (君), Sư (師).',
      },
      {
        source: 'Văn Phát Nguyện Tri Ân Thiền Môn — Tứ Trọng Ân (四重恩)',
        chuHan: '天地覆載之恩，日月照臨之德；國家社會之恩，水土淳厚之德。',
        phienAm: 'Thiên địa phú tải chi ân, nhật nguyệt chiếu lâm chi đức; Quốc gia xã hội chi ân, thủy thổ thuần hậu chi đức.',
        dichNghia:
          'Ơn trời che đất chở, đức nhật nguyệt chiếu soi; ơn quốc gia xã hội chở che, đức đất nước thuần hậu nuôi dưỡng.',
        teachingPoint:
          'Chính tầm nhìn tri ân cả vũ trụ sinh thái và cộng đồng xã hội này đã nâng tầm Phật giáo thành tôn giáo định hướng đạo đức bền vững cho nhân loại.',
      },
    ],
    practiceTip:
      'Hãy đọc thành tiếng 4 cặp câu Tứ Trọng Ân theo nhịp 4–3: "Thiên địa phú tải / chi ân — Nhật nguyệt chiếu lâm / chi đức", vừa dễ thuộc lòng vừa thấm sâu nghĩa chữ Ân (恩) và chữ Đức (德).',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // BÀI 05: NGHỆ THUẬT CHIẾT TỰ ĐẶC SẮC & GIAI THOẠI LÊ QUÝ ĐÔN, KINH THI
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'chiet-tu-giai-thoai-le-quy-don',
    code: 'Bài 05',
    shortTitle: 'Tam Xuyên Tứ Mục & Đại Hùng',
    title: 'Nghệ Thuật Chiết Tự & Giai Thoại Cổ Nhân: Lê Quý Đôn, Đại Hùng Bảo Điện, Lục Giáp',
    subtitle: 'Tam Xuyên đối Tứ Mục 5 tầng bác học, phân biệt Hùng (雄) – Thư (雌) – Gấu (熊), tích Mộng Hùng Bi – Hỷ Xà',
    headerCalligraphy: '三川對四目 · 大雄',
    headerHanViet: 'Tam Xuyên đối Tứ Mục · Đại Hùng',
    sealLeft: '智',
    sealRight: '福',
    overviewLead:
      'Học chữ Hán qua các câu chuyện đố chữ hóm hỉnh và điển tích văn học cổ giúp một lần nghe giảng là nhớ suốt đời không quên.',
    overviewParagraphs: [
      'Trong kho tàng giai thoại Hán Nôm Việt Nam, thần đồng Lê Quý Đôn (黎貴惇, 1726–1784) lúc mới 7 tuổi đã để lại hai màn ứng đối chữ Hán tuyệt diệu với bạn của cha: từ dáng đứng dang tay chân đố chữ Đại (大) – chữ Thái (太) bên bờ ao làng Diên Hà, đến câu đối thần sầu vỏn vẹn 2 chữ "Tam Xuyên" (三川) đối "Tứ Mục" (四目 / 罒目) hội đủ 5 tầng đối ngẫu từ thanh điệu, từ loại, số nét đến phép xoay hình học 90 độ!',
      'Cũng nhờ nắm vững chiết tự bộ thủ, học viên không bao giờ mắc lỗi sai nghiêm trọng khi viết chữ Đại Hùng Bảo Điện (大雄寶殿 — bắt buộc dùng chữ Hùng 雄 có bộ Chuy 隹 chim trống dũng mãnh, đối với chữ Thư 雌 chim mái; tuyệt đối không viết chữ Hùng 熊 có 4 chấm Hỏa 灬 là con gấu!), đồng thời giải mã trọn vẹn điển tích thầy bói Lục Giáp (六甲), Mộng Hùng Bi (夢熊羆 — điềm sinh con trai) và Mộng Hủy/Hỷ Xà (夢虺蛇 — điềm sinh con gái) trong Kinh Thi và truyện Nôm Quan Âm Thị Kính.',
    ],
    chars: [
      {
        id: 'b5-dai',
        char: '大',
        hanViet: 'Đại / Thái',
        pinyin: 'dà / dài',
        shortMeaning: 'To lớn — dáng người dang rộng hai tay hai chân',
        isKey: false,
        streamCol: 0,
        orderIndex: 0,
        strokeRule: 'Ngang trước, phẩy sau, mác cuối',
        radicals: [{ symbol: '大', name: 'Bộ Đại (thứ 37)', meaning: 'Người trưởng thành đứng dang hai tay hai chân' }],
        compounds: [
          { word: '大雄寶殿', hanViet: 'Đại Hùng Bảo Điện', meaning: 'Ngôi chánh điện thờ Đức Phật Thích Ca (bậc Đại Hùng)' },
          { word: '大丈夫', hanViet: 'Đại trượng phu', meaning: 'Bậc trượng phu chí lớn' },
        ],
        etymologyHook:
          'Vẽ đúng dáng cậu bé Lê Quý Đôn đứng dang rộng hai tay (一) và hai chân (人) chặn đường đố chữ quan khách → chữ Đại (大)!',
        dharmaNote:
          'Tâm rộng lớn không bờ bến như hư không gọi là Đại tâm (大心 — phát tâm Bồ-đề rộng lớn độ khắp chúng sinh).',
        storyTitle: 'Cậu Bé Lê Quý Đôn Đố Chữ Đại (大) – Chữ Thái (太) & Thơ "Rắn Đầu Biếng Học"',
        storyBody:
          'Tương truyền thuở nhỏ Lê Quý Đôn rất thông minh nhưng tinh nghịch. Một hôm bạn của cha đến thăm nhà hỏi đường, cậu bé đang tắm ao liền bước lên đứng dang rộng hai tay hai chân bảo: "Ông giải được chữ gì đây cháu mới chỉ đường!" Vị quan nhìn dáng người cười đáp: "Ấy là chữ Đại (大) chứ còn chữ gì!" Cậu liền chỉ thêm xuống dưới: "Thế thêm một chấm ở dưới là chữ Thái (太) đấy ạ!" Về nhà cha biết chuyện mắng phạt bắt làm thơ tự trách có từ "rắn", cậu ứng khẩu ngay bài thơ Nôm bất hủ: "Chẳng phải liu điu cũng giống nhà / Rắn đầu biếng học quyết không tha..."!',
        recallQuestion: 'Từ chữ Đại (大 — dáng người dang tay chân), chỉ cần thêm một nét chấm nhỏ ở phía dưới sẽ thành chữ gì?',
        recallOptions: [
          'Chữ Thái (太 — rất lớn, thái bình)',
          'Chữ Khuyển (犬 — con chó, chấm ở góc trên phải)',
          'Chữ Thiên (天 — bầu trời)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b5-thai',
        char: '太',
        hanViet: 'Thái',
        pinyin: 'tài',
        shortMeaning: 'Rất lớn, bậc tôn cao, thái hòa',
        isKey: false,
        streamCol: 0,
        orderIndex: 1,
        strokeRule: 'Chữ Đại (大) trước, chấm dưới (丶) sau cùng',
        radicals: [
          { symbol: '大', name: 'Bộ Đại', meaning: 'Rộng lớn' },
          { symbol: '丶', name: 'Bộ Chủ (nét chấm)', meaning: 'Điểm nhấn chỉ mức độ tột bậc (Thái cực)' },
        ],
        compounds: [
          { word: '太平 · 太極', hanViet: 'Thái bình · Thái cực', meaning: 'Yên ổn rộng lớn; nguyên lý tối cao' },
          { word: '太子', hanViet: 'Thái tử', meaning: 'Ngôi con trưởng kế vị nhà vua (Thái tử Tất-đạt-đa)' },
        ],
        etymologyHook:
          'Chữ Đại (大) thêm một dấu chấm (丶) ở dưới chân → Thái (太 = lớn đến mức tột cùng)! Lưu ý: nếu dấu chấm nhảy lên vai phải (犬) lại biến thành chữ Khuyển (con chó)!',
        dharmaNote:
          'Thái tử Tất-đạt-đa (悉達多太子) buông bỏ ngôi vị Đông cung Thái tử cao sang để tìm con đường giải thoát khổ đau cho muôn loài.',
        storyTitle: 'Cẩn Trọng Vị Trí Một Nét Chấm: Thái (太) Và Khuyển (犬)',
        storyBody:
          'Trong Hán học có câu chuyện vui răn người viết ẩu: cùng là chữ Đại (大) có 1 dấu chấm, đặt dưới chân là Thái (太 — Thái sư, Thái tử cao quý), đặt lệch lên vai phải là Khuyển (犬 — chú khuyển giữ nhà)! Chỉ sai vị trí một chấm là nghĩa xoay 180 độ.',
        recallQuestion: 'Nếu viết dấu chấm của chữ Thái (太) nhảy lên góc trên bên phải chữ Đại, nó sẽ biến thành chữ gì?',
        recallOptions: ['Chữ Khuyển (犬 — con chó)', 'Chữ Ngọc (玉 — viên ngọc)', 'Chữ Chủ (主 — ông chủ)'],
        recallCorrectIdx: 0,
      },
      {
        id: 'b5-hung',
        char: '雄',
        hanViet: 'Hùng',
        pinyin: 'xióng',
        shortMeaning: 'Chim trống, mạnh mẽ, bậc Đại Hùng (Đức Phật)',
        isKey: true,
        streamCol: 0,
        orderIndex: 2,
        strokeRule: 'Trái trước, phải sau (先左後右)',
        radicals: [
          { symbol: '厷', name: 'Chữ Hoành (𠂇 + 厶)', meaning: 'Cánh tay vươn rộng mạnh mẽ (âm thanh)' },
          { symbol: '隹', name: 'Bộ Chuy (thứ 172)', meaning: 'Loài chim đuôi ngắn (nghĩa gốc: chim trống)' },
        ],
        compounds: [
          { word: '大雄寶殿', hanViet: 'Đại Hùng Bảo Điện', meaning: 'Ngôi bảo điện thờ Đức Phật bậc Đại Hùng (Mahāvīra)' },
          { word: '決一雌雄', hanViet: 'Quyết nhất thư hùng', meaning: 'Phân định thắng thua (trống – mái)' },
        ],
        etymologyHook:
          'Bên trái là chữ Hoành (厷 — cánh tay khỏe), bên phải là bộ Chuy (隹 — chim đuôi ngắn) → Hùng (雄 = chim trống, dũng mãnh)! Ghép với Thư (雌 = 此 + 隹 chim mái) thành "Thư hùng"!',
        dharmaNote:
          'Trong Kinh Pháp Hoa, Đức Phật được tôn xưng là "Thế Tôn Đại Ân, Đại Hùng Mãnh Lực" — bậc có trí tuệ và dũng lực vô thượng hàng phục trọn vẹn phiền não ma quân, nên chánh điện thờ Phật gọi là Đại Hùng Bảo Điện (大雄寶殿).',
        storyTitle: 'Bài Học Nhớ Đời: Đừng Viết "Đại Gấu Bảo Điện" (*大熊寶殿)!',
        storyBody:
          'Vì cùng đọc âm Hán-Việt là "Hùng" (và cùng phát âm Pinyin là xióng), người dùng bộ gõ máy tính không rành chiết tự rất dễ gõ nhầm Đại Hùng Bảo Điện thành chữ 熊 (con gấu, có 4 chấm lửa 灬 dưới chữ Năng 能)! Thầy dặn kỹ: chữ Hùng của Đức Phật bắt buộc phải là 雄 (bên phải là bộ Chuy 隹 — chim vỗ cánh đại hùng lực)!',
        recallQuestion: 'Chữ "Hùng" trong hoành phi "Đại Hùng Bảo Điện" (大雄寶殿) bắt buộc phải viết chữ nào?',
        recallOptions: [
          '雄 (Có bộ Chuy 隹 bên phải — bậc đại dũng mãnh)',
          '熊 (Có 4 chấm Hỏa 灬 bên dưới — nghĩa là con gấu)',
          '洪 (Có bộ Thủy 氵 bên trái — nghĩa là nước lũ lớn)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b5-thu',
        char: '雌',
        hanViet: 'Thư',
        pinyin: 'cí',
        shortMeaning: 'Chim mái, giống cái (Thư hùng 雌雄)',
        isKey: false,
        streamCol: 0,
        orderIndex: 3,
        strokeRule: 'Trái trước, phải sau (先左後右)',
        radicals: [
          { symbol: '此', name: 'Chữ Thử (Chỉ 止 + Bỉ 匕)', meaning: 'Này, đây (gợi âm đọc thư/thử)' },
          { symbol: '隹', name: 'Bộ Chuy', meaning: 'Loài chim đuôi ngắn (chim mái hiền hòa)' },
        ],
        compounds: [
          { word: '雌雄', hanViet: 'Thư hùng', meaning: 'Con mái và con trống; phân định hơn thua' },
        ],
        etymologyHook:
          'Chữ Thử (此) đứng cạnh bộ Chuy (隹 — con chim) → chữ Thư (雌 = chim mái), sóng đôi hoàn hảo với chữ Hùng (雄 = chim trống)!',
        dharmaNote:
          'Hiểu rõ âm dương, trống mái (Thư hùng 雌雄) trong ngôn ngữ cổ giúp đọc thông các điển tích triết học Đông phương.',
        storyTitle: 'Nguồn Gốc Thành Ngữ "Quyết Một Trận Thư Hùng" (決一雌雄)',
        storyBody:
          'Sách Sử Ký · Hạng Vũ Bản Kỷ chép: khi Hạng Vũ thách Lưu Bang giao đấu tay đôi để khỏi làm khổ muôn dân hai nước Sở – Hán, ông nói "Nguyện dữ Hán Vương quyết nhất thư hùng" (Muốn cùng Hán Vương phân định một phen trống – mái, tức là ai mạnh thắng làm chủ, ai yếu chịu nhường). Từ đó "quyết một trận thư hùng" đi vào tiếng Việt!',
        recallQuestion: 'Trong thành ngữ "Quyết một trận thư hùng" (決一雌雄), cặp chữ Thư – Hùng nghĩa gốc là gì?',
        recallOptions: [
          'Con mái (雌) và con trống (雄) → nghĩa bóng là phân định thắng thua',
          'Bức thư (書) và người anh hùng (雄)',
          'Mùa thu và mùa đông',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b5-gau',
        char: '熊',
        hanViet: 'Hùng',
        pinyin: 'xióng',
        shortMeaning: 'Con gấu (Mộng Hùng Bi 夢熊羆 — điềm sinh con trai)',
        isKey: true,
        streamCol: 1,
        orderIndex: 4,
        strokeRule: 'Trên trước, 4 chấm Hỏa dưới sau',
        radicals: [
          { symbol: '能', name: 'Chữ Năng', meaning: 'Vốn là hình dáng loài thú khỏe mạnh có vóc lớn' },
          { symbol: '灬', name: 'Hỏa (4 chấm)', meaning: 'Bốn bàn chân gấu vững chãi / khí lực nóng ấm mùa đông' },
        ],
        compounds: [
          { word: '夢熊羆', hanViet: 'Mộng hùng bi', meaning: 'Chiêm bao thấy gấu đen, gấu vằn — điềm sinh quý tử' },
          { word: '夢虺蛇', hanViet: 'Mộng hủy (hỷ) xà', meaning: 'Chiêm bao thấy rắn nhỏ, rắn lớn — điềm sinh con gái' },
        ],
        etymologyHook:
          'Chữ Năng (能 — sức mạnh dũng mãnh) đặt trên 4 bàn chân chấm lửa (灬) → con GẤU (熊 Hùng)! Nhớ tích Kinh Thi: mơ thấy gấu Hùng Bi sinh con trai, mơ thấy rắn Hủy Xà sinh con gái!',
        dharmaNote:
          'Trong truyện Nôm Phật giáo Quan Âm Thị Kính, hình ảnh ông thầy bói mù nói dựa "Lục Giáp, mộng hùng bi..." nhưng lại nói trúng câu chân lý Nhân Quả: "Ở hiền thì lại gặp lành" — ứng nghiệm cuộc đời nhẫn nhục hóa Phật Bà của Thị Kính!',
        storyTitle: 'Điển Tích Thầy Bói Lục Giáp (六甲) & Mộng Hùng Bi – Hỷ Xà Trong Kinh Thi',
        storyBody:
          'Trong Kinh Thi · Tiểu Nhã · Tư Can có câu chúc mừng tân gia và sinh nở nổi tiếng: "Duy hùng duy bi, nam tử chi tường; Duy hủy duy xà, nữ tử chi tường" (維熊維羆，男子之祥；維虺維蛇，女子之祥 — Chiêm bao thấy gấu đen 熊, gấu vằn 羆 là điềm lành sinh con trai; chiêm bao thấy rắn nhỏ 虺 hủy/hỷ, rắn lớn 蛇 xà là điềm lành sinh con gái). Cùng với phép bấm độn 60 Hoa Giáp gọi là Lục Giáp (六甲 — dân gian còn gọi phụ nữ mang thai là "thân hoài Lục Giáp" 身懷六甲), các thầy bói xưa trong truyện Thị Kính, Lục Vân Tiên rất hay đem ra đọc vanh vách để lòe gia chủ!',
        recallQuestion: 'Theo Kinh Thi (詩經·斯干), chiêm bao thấy "Hùng Bi" (熊羆) và "Hủy/Hỷ Xà" (虺蛇) lần lượt là điềm gì?',
        recallOptions: [
          'Mộng Hùng Bi (gấu) là điềm sinh con trai; Mộng Hủy Xà (rắn) là điềm sinh con gái',
          'Cả hai đều là điềm đi thi đỗ Trạng nguyên',
          'Mộng Hùng Bi là điềm trời mưa; Mộng Hủy Xà là điềm trời nắng',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b5-phap',
        char: '法',
        hanViet: 'Pháp',
        pinyin: 'fǎ',
        shortMeaning: 'Phép tắc công bằng, Chánh pháp (cổ tự 灋)',
        isKey: true,
        streamCol: 1,
        orderIndex: 5,
        strokeRule: 'Trái trước, phải sau (先左後右)',
        radicals: [
          { symbol: '氵', name: 'Bộ Thủy (3 chấm)', meaning: 'Mặt nước luôn phẳng lặng công bằng, không thiên vị cao thấp' },
          { symbol: '去', name: 'Chữ Khứ (Thổ 土 + Tư 厶)', meaning: 'Trừ bỏ đi điều tà vạy, sai quấy' },
        ],
        variants: [
          {
            glyph: '法',
            label: 'Chính thể thông dụng (8 nét — Thủy 氵 + Khứ 去)',
            structure: '氵 (bình đẳng như mặt nước) + 去 (bỏ điều ác)',
            note: 'Ngắn gọn mà hàm súc: giữ tâm bình như nước, bỏ điều tà vạy là Pháp.',
          },
          {
            glyph: '灋',
            label: 'Cổ tự Thuyết Văn (22 nét — Thủy 氵 + thần thú Giải Trãi 廌 + Khứ 去)',
            structure: '氵 + 廌 (thần thú một sừng biết húc kẻ gian tà) + 去',
            note: 'Biểu tượng nguyên thủy của luật pháp công minh cổ đại.',
          },
        ],
        etymologyHook:
          'Công bằng phẳng lặng như mặt NƯỚC (氵) và dứt khoát BỎ ĐI (去 Khứ) điều sai quấy → chữ Pháp (法)!',
        dharmaNote:
          'Đức Phật dạy "Chư ác mạc tác, chúng thiện phụng hành, tự tịnh kỳ ý, thị chư Phật giáo" — bỏ ác (去), giữ tâm bình tịnh như nước trong (氵) chính là cốt tủy Phật Pháp!',
        storyTitle: 'Mặt Nước Công Bằng & Con Thần Thú Giải Trãi Trong Cổ Tự 灋',
        storyBody:
          'Hứa Thận giải thích chữ Pháp cổ (灋): pháp luật và đạo lý phải phẳng đều như mặt nước (平之如水), dù đổ vào chén nghiêng hay chậu rộng mặt nước vẫn giữ đường ngang tuyệt đối; lại có thần thú Giải Trãi (廌) chạm vào kẻ bất chính để loại trừ (去) cái ác!',
        recallQuestion: 'Bộ Thủy (氵 — nước) và chữ Khứ (去 — bỏ đi) trong chữ Pháp (法) gợi ý nghĩa gì?',
        recallOptions: [
          'Công bằng phẳng lặng như mặt nước và trừ bỏ điều tà vạy sai trái',
          'Đi thuyền vượt qua dòng sông lớn',
          'Lấy nước tưới cho cây cối mọc lên',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b5-phuc',
        char: '福',
        hanViet: 'Phúc / Phước',
        pinyin: 'fú',
        shortMeaning: 'Phước lành viên mãn (Hòa Phúc 和福)',
        isKey: true,
        streamCol: 1,
        orderIndex: 6,
        strokeRule: 'Trái trước, phải sau (先左後右)',
        radicals: [
          { symbol: '礻', name: 'Bộ Thị (示)', meaning: 'Đời sống tâm linh hướng thiện, Tam Bảo gia hộ' },
          { symbol: '一', name: 'Bộ Nhất', meaning: 'Một mái nhà che mưa nắng' },
          { symbol: '口', name: 'Bộ Khẩu', meaning: 'Nhân khẩu trong nhà êm ấm hòa thuận' },
          { symbol: '田', name: 'Bộ Điền', meaning: 'Ruộng vườn sinh kế lương thiện no đủ (Phúc điền 福田)' },
        ],
        compounds: [
          { word: '和福', hanViet: 'Hòa Phúc', meaning: 'Có Hòa hợp ắt sinh Phước lành (Tùng Lâm Hòa Phúc 叢林和福)' },
          { word: '福田', hanViet: 'Phước điền', meaning: 'Ruộng phước báu gieo trồng hạt giống từ bi và hiếu kính' },
        ],
        etymologyHook:
          'Chiết tự chữ Phúc (福) ấm áp vô ngần: bên trái có đạo lý tâm linh che chở (礻), bên phải có MỘT mái nhà (一), gia đình HÒA THUẬN tiếng cười (口), và có RUỘNG VƯỜN (田) làm ăn lương thiện!',
        dharmaNote:
          'Ngay tên gọi đạo tràng Tùng Lâm Hòa Phúc (叢林和福) đã nhắc nhở: nơi nào đại chúng sống Lục Hòa (和), biết gieo trồng ruộng tâm lành (田), nơi ấy Phước báu (福) tự nhiên tròn đầy.',
        storyTitle: 'Định Nghĩa Hạnh Phúc Giản Dị Ngàn Đời Trong Chữ Phúc (福)',
        storyBody:
          'Người xưa không vẽ vàng bạc châu báu chất đầy kho để làm chữ Phúc! Chữ Phúc (福) chỉ cần: có niềm tin tâm linh hướng thiện (礻), một mái ấm (一), người thân sum vầy hòa ái (口) và mảnh ruộng cần lao tự nuôi sống mình (田). Biết đủ (Tri túc 知足) như thế đã là đại phúc!',
        recallQuestion: 'Phần bên phải (畐) của chữ Phúc (福) gồm ba thành phần nào xếp từ trên xuống dưới?',
        recallOptions: [
          'Nhất (一 một mái nhà) + Khẩu (口 nhân khẩu hòa thuận) + Điền (田 ruộng vườn no đủ)',
          'Thập (十) + Mục (目) + Tâm (心)',
          'Sơn (山) + Thủy (水) + Thổ (土)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b5-tu',
        char: '四',
        hanViet: 'Tứ',
        pinyin: 'sì',
        shortMeaning: 'Số bốn (Tứ Mục 四目 đối Tam Xuyên 三川)',
        isKey: false,
        streamCol: 1,
        orderIndex: 7,
        strokeRule: 'Vào trước, đóng sau (先進後關)',
        radicals: [
          { symbol: '囗', name: 'Bộ Vi', meaning: 'Khung vuông bốn phương' },
          { symbol: '儿', name: 'Bộ Nhân đi / Bát chia', meaning: 'Phân chia đều bốn góc bên trong' },
        ],
        compounds: [
          { word: '四目', hanViet: 'Tứ mục', meaning: 'Bốn con mắt — vế đối tuyệt diệu của Lê Quý Đôn đối với Tam xuyên (三川)' },
        ],
        etymologyHook:
          'Chữ Tứ cổ / bộ Võng ngang (罒 — khung ngang chia 3 ô dọc, 5 nét) khi XOAY DỌC 90° biến ngay thành chữ Mục (目 — khung dọc chia 3 ô ngang, 5 nét) — đối xứng thần sầu với Tam (三) xoay 90° thành Xuyên (川)!',
        dharmaNote:
          'Số bốn gắn liền với nền tảng giáo lý Phật đà: Tứ Diệu Đế (四諦), Tứ Vô Lượng Tâm (四無量心: Từ – Bi – Hỷ – Xả), Tứ Trọng Ân (四重恩).',
        storyTitle: 'Phân Tích 5 Tầng Bác Học Của Tuyệt Phẩm Câu Đối "Tam Xuyên (三川) — Tứ Mục (四目)"',
        storyBody:
          'Một vị quan lớn (tương truyền là bạn cụ Lê Trọng Thứ) đến chơi nhà, thấy trước ngõ có ba nhánh sông bèn chỉ tay ra vế đối vỏn vẹn 2 chữ: "Tam Xuyên" (三川 — ba con sông). Tưởng đâu dễ mà cực hiểm hóc! Thế nhưng cậu bé Lê Quý Đôn 7 tuổi ngước nhìn cặp kính lão (mục kỉnh) trên mặt vị khách thành bốn con mắt, liền ứng khẩu đối ngay: "Tứ Mục" (四目 / 罒目)! Cả nhà vỗ đùi tán thưởng vì 5 tầng đối chuẩn tuyệt đối:\n1) Từ loại: Số từ (三 Tam / 四 Tứ) đối Số từ; Danh từ (川 Xuyên / 目 Mục) đối Danh từ.\n2) Thanh điệu: Song Bằng (Tam xuyên) đối Song Trắc (Tứ mục).\n3) Biến hóa hình học xoay 90°: Chữ 三 (3 nét ngang) dựng dọc 90° biến thành chữ 川 (3 nét sổ sông); chữ Tứ cổ 罒 (khung ngang 3 ô dọc) dựng dọc 90° biến ngay thành chữ 目 (khung dọc 3 ô ngang)!\n4) Cân xứng số nét từng cặp: 三 (3 nét) – 川 (3 nét) đối với 四/罒 (5 nét) – 目 (5 nét)!\n5) Tức cảnh hóm hỉnh: Ba nhánh sông trước ngõ đối bốn con mắt trên gương mặt vị khách đeo kính!',
        recallQuestion: 'Điều kỳ diệu về mặt hình học chữ Hán trong cặp câu đối "Tam Xuyên (三川) — Tứ Mục (罒目 / 四目)" của Lê Quý Đôn là gì?',
        recallOptions: [
          'Chữ 三 xoay dọc 90° thành chữ 川 (cùng 3 nét); chữ Tứ ngang 罒 xoay dọc 90° thành chữ 目 (cùng 5 nét)',
          'Cả bốn chữ đều có bộ Thủy (氵)',
          'Cả bốn chữ đều có 10 nét bằng nhau',
        ],
        recallCorrectIdx: 0,
      },
    ],
    conceptCards: [
      {
        title: '5 Tầng Đối Ngẫu Thần Sầu Trong “Tam Xuyên (三川) — Tứ Mục (四目 / 罒目)”',
        hanziBadge: '三 ↔ 川 | 罒(四) ↔ 目',
        hanViet: 'Kiệt tác câu đối 2 chữ của thần đồng Lê Quý Đôn lúc 7 tuổi',
        summary: 'Lý giải trọn vẹn vì sao bậc đại khoa bảng phải ngả mũ trước vế đối chỉ hai chữ:',
        bullets: [
          'Tầng 1 (Ngữ pháp & Nghĩa): Số từ + Danh từ thiên nhiên (Ba con sông 三川) đối Số từ + Danh từ con người (Bốn con mắt 四目).',
          'Tầng 2 (Luật Bằng – Trắc): "Tam xuyên" (Bằng – Bằng) đối chuẩn xác với "Tứ mục" (Trắc – Trắc).',
          'Tầng 3 (Xoay hình học 90°): Chữ Tam (三 — 3 vạch ngang) xoay 90° thành chữ Xuyên (川 — 3 vạch dọc); chữ Tứ cổ / Giáp cốt – Kim văn (罒 — khung ngang 3 khoang dọc) xoay 90° thành chữ Mục (目 — khung dọc 3 khoang ngang)!',
          'Tầng 4 (Số nét cân đối): 三 (3 nét) đi với 川 (3 nét); 四/罒 (5 nét) đi với 目 (5 nét).',
          'Tầng 5 (Tức cảnh sinh tình): Nhìn 3 ngả sông trước nhà đối ngay với 2 mắt thật + 2 mắt kính lão trên mặt vị quan khách!',
        ],
      },
      {
        title: 'Điển Tích Thầy Bói: Lục Giáp (六甲), Mộng Hùng Bi (夢熊羆) & Mộng Hủy Xà (夢虺蛇)',
        hanziBadge: '六甲 · 維熊維羆 · 維虺維蛇',
        hanViet: 'Giải mã ngôn từ cổ trong Quan Âm Thị Kính & Kinh Thi',
        summary: 'Hiểu điển tích cổ để đọc thông văn học Nôm và thành ngữ dân gian:',
        bullets: [
          'Lục Giáp (六甲): Sáu ngày Giáp mở đầu lục thập hoa giáp (Giáp Tý, Giáp Dần, Giáp Thìn, Giáp Ngọ, Giáp Thân, Giáp Tuất) thầy bói dùng bấm đốt tay đoán mệnh; cổ ngữ còn gọi phụ nữ mang thai là "thân hoài Lục Giáp" (身懷六甲).',
          'Mộng Hùng Bi (夢熊羆 — Kinh Thi · Tư Can): 「維熊維羆，男子之祥」 — mơ thấy gấu đen (熊), gấu vằn (羆) là điềm lành sinh con trai.',
          'Mộng Hủy/Hỷ Xà (夢虺蛇 — Kinh Thi · Tư Can): 「維虺維蛇，女子之祥」 — mơ thấy rắn nhỏ (虺 hủy, dân gian đọc trại là hỷ), rắn lớn (蛇 xà) là điềm sinh con gái.',
          'Lời nói dựa "Ở hiền gặp lành" của thầy bói trong Quan Âm Thị Kính lại vô tình nói đúng luật Nhân Quả nhiệm mầu của Đạo Phật!',
        ],
      },
    ],
    quotes: [
      {
        source: 'Kinh Thi · Tiểu Nhã · Tư Can (詩經·小雅·斯干) — Điển tích Mộng Hùng Bi & Mộng Hủy Xà',
        chuHan: '維熊維羆，男子之祥；維虺維蛇，女子之祥。',
        phienAm: 'Duy hùng duy bi, nam tử chi tường; Duy hủy duy xà, nữ tử chi tường.',
        dichNghia:
          'Chiêm bao thấy gấu đen, gấu vằn ấy là điềm lành sinh con trai mạnh mẽ; chiêm bao thấy rắn nhỏ, rắn lớn ấy là điềm lành sinh con gái hiền thục.',
        teachingPoint:
          'Phân biệt rạch ròi chữ Hùng là con gấu (熊 — trong Mộng Hùng Bi) với chữ Hùng là anh hùng dũng mãnh (雄 — trong Đại Hùng Bảo Điện 大雄寶殿)!',
      },
    ],
    practiceTip:
      'Mỗi khi bước qua cổng chùa ngước nhìn biển ngạch "Đại Hùng Bảo Điện" (大雄寶殿), hãy nhẩm lại bộ Chuy (隹) bên phải chữ Hùng (雄) để khắc sâu đức hiệu Đại Hùng Đại Lực Đại Từ Bi của Đức Thế Tôn.',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // BÀI 06: CHỦ ĐỀ CON SỐ "TAM" (三), CƯƠNG – MỤC (綱目) & TỪ ĐIỂN THIỀU CHỬU
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'tam-cuong-muc-va-thieu-chuu',
    code: 'Bài 06',
    shortTitle: 'Chủ Đề Tam · Cương Mục & Thiều Chửu',
    title: 'Học Theo Chủ Đề Số “Tam” (三), Cặp Cương – Mục (綱目) & Từ Điển Thiều Chửu',
    subtitle: 'Thế chân vạc bền vững, dây giềng – mắt lưới, chuẩn tốt nghiệp Sơ cấp (音·形·義) & Cư sĩ Nguyễn Hữu Kha',
    headerCalligraphy: '綱舉目張 · 音形義',
    headerHanViet: 'Cương cử mục trương · Âm Hình Nghĩa',
    sealLeft: '綱',
    sealRight: '目',
    overviewLead:
      'Khép lại phần nền tảng nhập môn, thầy truyền授 phương pháp hệ thống hóa từ vựng theo con số chủ đề ("Tam" 三), triết lý tổ chức tư duy qua cặp chữ Cương – Mục (綱目), và chuẩn bị hành trang tra cứu Hán Việt Tự Điển của Cụ Thiều Chửu Nguyễn Hữu Kha.',
    overviewParagraphs: [
      'Trong tư duy phương Đông, số 3 ("Tam" 三) là thế kiềng ba chân vững chãi nhất để định hình vũ trụ và đời sống: Tam Tài (三才: Thiên – Địa – Nhân), Tam Hoàng (三皇), Tam Tôn (三尊), Tam Đảo (三島), Tam Phủ mở rộng thành Tứ Phủ (三府 → 四府: Thiên – Địa – Thoải dung hợp thêm Nhạc Phủ Thượng Ngàn), và Tam Cương (三綱). Khi phân tích chữ Cương (綱 = bộ Mịch 糸 sợi dây tơ + chữ Cương 岡 sống núi), thầy chỉ rõ: nếu Võng (網 / 网) là toàn bộ tấm lưới, thì Cương (綱) là sợi dây cái to khỏe viền trên cùng giữ cả tấm lưới (nên có Cương lĩnh 綱領, Đề cương 提綱), còn Mục (目) là từng mắt lưới nhỏ chi tiết bên trong (nên có Đề mục 題目, Mục lục 目錄)!',
      'Để đạt chuẩn tốt nghiệp Sơ cấp Phật học môn Hán Nôm, người học phải nắm chắc ba trụ cột Âm – Hình – Nghĩa (音 · 形 · 義), biết tra từ điển theo bộ thủ – số nét, và ngồi trên lớp có thể trực tiếp phiên âm, dịch nghĩa, tự tay viết chữ Hán. Người bạn đồng hành quý báu nhất chính là bộ Hán Việt Tự Điển (1942) gồm 9.897 mục từ của bậc đại cư sĩ Hộ pháp Thiều Chửu – Nguyễn Hữu Kha (韶帚 · 阮有珂, 1902–1954) tại Tổ đình Quán Sứ — nay đã được tích hợp trực tiếp vào hệ thống tra cứu của Tùng Lâm Hòa Phúc!',
    ],
    chars: [
      {
        id: 'b6-tam',
        char: '三',
        hanViet: 'Tam / Tám',
        pinyin: 'sān',
        shortMeaning: 'Số ba — thế chân vạc Thiên · Địa · Nhân bền vững',
        isKey: true,
        streamCol: 0,
        orderIndex: 0,
        strokeRule: 'Trên trước, dưới sau (3 nét ngang)',
        radicals: [{ symbol: '一', name: 'Bộ Nhất (lặp 3 tầng)', meaning: 'Thiên ở trên, Địa ở dưới, Nhân ở giữa' }],
        compounds: [
          { word: '三寶 · 三才', hanViet: 'Tam Bảo · Tam Tài', meaning: 'Phật – Pháp – Tăng; Thiên – Địa – Nhân' },
          { word: '三皇 · 三島', hanViet: 'Tam Hoàng · Tam Đảo', meaning: 'Ba vị vua tổ thượng cổ; ba ngọn núi nổi giữa mây' },
          { word: '三府 → 四府', hanViet: 'Tam Phủ → Tứ Phủ', meaning: 'Thiên – Địa – Thoải phủ mở rộng thêm Nhạc phủ Thượng Ngàn' },
        ],
        etymologyHook:
          'Ba vạch ngang hài hòa (ngang giữa ngắn gọn khéo léo, ngang đáy dài vững chãi) tạo thế kiềng ba chân không bao giờ đổ → chữ Tam (三)!',
        dharmaNote:
          'Ngôi nhà tâm linh người con Phật đứng vững trên ba ngôi Tam Bảo (三寶: Phật – Pháp – Tăng), tu rèn Tam Vô Lậu Học (Giới – Định – Tuệ).',
        storyTitle: 'Học Từ Vựng Theo Chùm Số Ba ("Tam" 三) Từ Vũ Trụ Đến Văn Hóa Việt',
        storyBody:
          'Từ một chữ Tam (三), thầy dẫn dắt học viên đi dọc chiều dài văn hóa: trên vũ trụ có Tam Tài (三才: Thiên – Địa – Nhân); trong cổ sử có Tam Hoàng (三皇: Toại Nhân, Phục Hy, Thần Nông); trong đạo lý có Tam Tôn (三尊: Phật giáo quy kính Phật – Pháp – Tăng / Tây Phương Tam Thánh; Nho giáo trọng Quân – Sư – Phụ); trên địa lý đất Việt có dãy Tam Đảo (三島 — ba đỉnh Thiên Thị, Thạch Bàn, Phù Nghĩa nhô trên biển mây); và trong tín ngưỡng bản địa có Tam Phủ (三府: Thiên, Địa, Thoải) về sau dung hợp thêm miền rừng núi Thượng Ngàn (Nhạc Phủ 岳府 / Sơn Trang 山莊) thành Tứ Phủ (四府)!',
        recallQuestion: 'Trong tín ngưỡng dân gian Việt Nam, từ Tam Phủ (Thiên, Địa, Thoải) đã mở rộng thêm miền nào để thành Tứ Phủ (四府)?',
        recallOptions: [
          'Nhạc Phủ (岳府 — miền rừng núi Thượng Ngàn / Sơn Trang)',
          'Hải Phủ (miền hải đảo xa)',
          'Phong Phủ (miền gió mây)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b6-cuong',
        char: '綱',
        hanViet: 'Cương',
        pinyin: 'gāng',
        shortMeaning: 'Sợi dây cái giữ tấm lưới, giềng mối (Cương lĩnh 綱領)',
        isKey: true,
        streamCol: 0,
        orderIndex: 1,
        strokeRule: 'Trái trước, phải sau (先左後右)',
        radicals: [
          { symbol: '糸', name: 'Bộ Mịch (糹)', meaning: 'Sợi dây tơ bện chắc chắn' },
          { symbol: '岡', name: 'Chữ Cương (sống núi)', meaning: 'Trục sống lưng vững cứng (kiêm gợi âm đọc cương)' },
        ],
        compounds: [
          { word: '綱領 · 提綱', hanViet: 'Cương lĩnh · Đề cương', meaning: 'Dây cái của lưới và cổ áo → điều cốt tủy; tóm tắt ý chính' },
          { word: '三綱', hanViet: 'Tam cương', meaning: 'Ba giềng mối xã hội thời xưa' },
          { word: '綱舉目張', hanViet: 'Cương cử mục trương', meaning: 'Nhấc sợi dây cái lên thì muôn mắt lưới đều mở rõ' },
        ],
        etymologyHook:
          'Có bộ Mịch (糸/糹 — sợi dây) ghép với sống núi cứng cáp (岡) → Cương (綱) là SỢI DÂY CÁI to khỏe làm trục chính giữ toàn bộ tấm lưới (khác với chữ Võng 網/网 là tấm lưới)!',
        dharmaNote:
          'Đọc một bộ kinh lớn cũng cần nắm "Tông cương" (宗綱 — sợi dây giềng chính của bộ kinh) thì hàng vạn chữ chi tiết tự nhiên sáng tỏ không rối.',
        storyTitle: 'Hình Ảnh Tuyệt Đẹp Của Cặp Chữ Cương Lĩnh (綱領) & Đề Mục (題目)',
        storyBody:
          'Người đánh cá muốn tung hay thu cả tấm lưới rộng không bao giờ đi gỡ từng mắt lưới nhỏ, mà chỉ cần nắm sợi dây trục to ở viền trên gọi là Cương (綱); giống như nhấc chiếc áo dài chỉ cần nắm lấy phần cổ áo gọi là Lĩnh (領 = 令 + 頁)! Ghép lại thành từ "Cương lĩnh" (綱領) và "Đề cương" (提綱 — nhấc dây cái lên). Khi dây Cương đã giương lên, hàng ngàn mắt lưới nhỏ gọi là Mục (目) lập tức căng đều phân minh — từ đó có "Đề mục" (題目) và thành ngữ "Cương cử mục trương" (綱舉目張)!',
        recallQuestion: 'Trong hình ảnh tấm lưới cổ đại, chữ Cương (綱 — có bộ Mịch 糸) và chữ Mục (目) lần lượt chỉ bộ phận nào?',
        recallOptions: [
          'Cương (綱) là sợi dây cái viền giữ cả tấm lưới; Mục (目) là từng mắt lưới nhỏ chi tiết',
          'Cương là con cá lớn; Mục là chiếc thuyền đánh cá',
          'Cả hai đều chỉ con mắt của người đan lưới',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b6-vong',
        char: '網',
        hanViet: 'Võng',
        pinyin: 'wǎng',
        shortMeaning: 'Tấm lưới (gốc từ bộ Võng 网 / 罒)',
        isKey: false,
        streamCol: 0,
        orderIndex: 2,
        strokeRule: 'Trái trước, phải sau (先左後右)',
        radicals: [
          { symbol: '糸', name: 'Bộ Mịch', meaning: 'Sợi dây đan kết' },
          { symbol: '罔', name: 'Chữ Võng cổ (网 + 亡)', meaning: 'Tấm lưới đan chéo (bộ gốc là 网 / 罒)' },
        ],
        compounds: [
          { word: '梵網 · 法網', hanViet: 'Phạm võng · Pháp võng', meaning: 'Lưới châu Đế Thích (Kinh Phạm Võng); lưới pháp luật' },
        ],
        etymologyHook:
          'Trông bên phải gần giống chữ Cương (岡), nhưng chữ Võng (網) bên trong là chữ Vong (亡) chứ không phải chữ Sơn (山) — chỉ toàn bộ TẤM LƯỚI!',
        dharmaNote:
          'Kinh Hoa Nghiêm và Kinh Phạm Võng mượn hình ảnh lưới châu Nhân-đà-la (因陀羅網): mỗi mắt lưới treo một viên ngọc minh châu phản chiếu lung linh vô tận tất cả các viên ngọc khác — biểu trưng cho lý Trùng trùng duyên khởi.',
        storyTitle: 'Phân Biệt Nét Chữ Giữa Cương (綱) Và Võng (網)',
        storyBody:
          'Thầy lưu ý rất kỹ vì hai chữ nhìn lướt cực giống nhau: bên phải chữ Cương (綱) là chữ Cương (岡 — dưới có bộ Sơn 山 sống núi vững chắc); còn bên phải chữ Võng (網) là chữ Võng cổ (罔 — dưới là chữ Vong 亡, gốc từ bộ Võng 网/罒 vẽ các mắt lưới đan chéo)!',
        recallQuestion: 'Làm sao phân biệt nhanh phần bên phải của chữ Cương (綱 — giềng mối) và chữ Võng (網 — tấm lưới)?',
        recallOptions: [
          'Chữ Cương (綱) bên dưới có hình núi Sơn (山); chữ Võng (網) bên dưới là chữ Vong (亡)',
          'Chữ Cương không có bộ Mịch còn chữ Võng có bộ Mịch',
          'Hai chữ viết hoàn toàn giống hệt nhau',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b6-muc',
        char: '目',
        hanViet: 'Mục',
        pinyin: 'mù',
        shortMeaning: 'Con mắt người · Mắt lưới · Đề mục chi tiết',
        isKey: true,
        streamCol: 0,
        orderIndex: 3,
        strokeRule: 'Vào trước, đóng sau (先進後關)',
        radicals: [{ symbol: '目', name: 'Bộ Mục (thứ 109)', meaning: 'Hình con mắt với tròng mắt bên trong (5 nét)' }],
        compounds: [
          { word: '題目 · 目錄', hanViet: 'Đề mục · Mục lục', meaning: 'Các mục nhỏ phân loại rành mạch; bảng kê các mục' },
          { word: '正法眼藏', hanViet: 'Chánh pháp nhãn tạng', meaning: 'Con mắt tuệ thấy thấu Chánh pháp' },
        ],
        etymologyHook:
          'Vừa là con mắt nhìn (Tứ mục 四目), vừa là từng ô mắt lưới nhỏ (đối ứng với dây cái Cương 綱 tạo thành Cương mục 綱目)!',
        dharmaNote:
          'Người học Phật đầy đủ cả hai phần: nắm vững Đại cương giáo lý (Cương 綱) và thực hành tỉ mỉ từng giới điều oai nghi nhỏ nhặt (Mục 目).',
        storyTitle: 'Từ Tấm Lưới Đánh Cá Đến Các Bộ Sử & Luận Thư "Cương Mục" (綱目)',
        storyBody:
          'Chu Hy đời Tống soạn bộ Thông Giám Cương Mục, và Quốc Sử Quán triều Nguyễn soạn bộ Khâm Định Việt Sử Thông Giám Cương Mục (欽定越史通鑑綱目): phần chữ to tóm tắt sự kiện chính yếu gọi là Cương (綱 — dây cái), phần chữ nhỏ giải thích chi tiết từng nhân vật, địa danh bên dưới gọi là Mục (目 — mắt lưới)!',
        recallQuestion: 'Trong các bộ sách cổ mang tên "Cương Mục" (綱目), phần "Mục" (目) dùng để trình bày nội dung gì?',
        recallOptions: [
          'Các mục chi tiết, diễn giải cụ thể làm sáng tỏ cho phần ý chính (Cương 綱)',
          'Lời tựa ngắn ở bìa sách',
          'Tên nhà xuất bản và năm in',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b6-am',
        char: '音',
        hanViet: 'Âm',
        pinyin: 'yīn',
        shortMeaning: 'Âm thanh, cách đọc Hán-Việt (trụ cột 1: Âm 音)',
        isKey: true,
        streamCol: 1,
        orderIndex: 4,
        strokeRule: 'Trên trước, dưới sau (先上後下)',
        radicals: [
          { symbol: '立', name: 'Bộ Lập', meaning: 'Đứng vững' },
          { symbol: '日', name: 'Bộ Nhật / Viết (曰)', meaning: 'Miệng ngậm một nét ngân vang thành tiếng nhạc, tiếng đọc' },
        ],
        compounds: [
          { word: '音形義', hanViet: 'Âm – Hình – Nghĩa', meaning: 'Ba yếu tố bắt buộc phải nắm vững của mỗi chữ Hán' },
          { word: '觀世音', hanViet: 'Quán Thế Âm', meaning: 'Lắng nghe tiếng kêu khổ của thế gian mà cứu độ' },
        ],
        etymologyHook:
          'Từ chữ Ngôn (言 — lời nói) thêm một nét ngân vang bên trong miệng (曰) → chữ Âm (音): tiếng đọc chuẩn xác của con chữ!',
        dharmaNote:
          'Đọc chuẩn âm Hán-Việt giúp hành giả tụng kinh hòa nhịp trang nghiêm cùng đại chúng và tra cứu từ điển nhanh chóng.',
        storyTitle: 'Chuẩn Đầu Ra Thứ Nhất Của Sơ Cấp Phật Học: Âm – Hình – Nghĩa (音 · 形 · 義)',
        storyBody:
          'Khác với chữ viết ghi âm thuần túy, mỗi chữ Hán là một thể thống nhất của 3 chiều kích: Hình (形 — kết cấu bộ thủ, nét bút), Âm (音 — âm đọc Hán-Việt và Pinyin), và Nghĩa (義 — nghĩa gốc tự nguyên và nghĩa mở rộng trong kinh điển). Thiếu một trong ba chân kiềng ấy thì việc học chữ chưa trọn vẹn.',
        recallQuestion: 'Ba yếu tố cốt lõi bắt buộc phải nắm vững đối với mỗi chữ Hán trong chuẩn tốt nghiệp Sơ cấp Phật học là gì?',
        recallOptions: [
          'Âm – Hình – Nghĩa (音 · 形 · 義)',
          'Nhanh – Nhiều – Rẻ',
          'Nghe – Nhìn – Chạy',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b6-hinh',
        char: '形',
        hanViet: 'Hình',
        pinyin: 'xíng',
        shortMeaning: 'Hình dáng chữ, kết cấu bộ thủ (trụ cột 2: Hình 形)',
        isKey: true,
        streamCol: 1,
        orderIndex: 5,
        strokeRule: 'Trái trước, phải sau (先左後右)',
        radicals: [
          { symbol: '幵', name: 'Chữ Kiên (khung cân đối)', meaning: 'Khung hình ngay ngắn đều đặn' },
          { symbol: '彡', name: 'Bộ Sam (3 nét phẩy)', meaning: 'Đường nét trang sức, bóng dáng hiện rõ' },
        ],
        compounds: [
          { word: '象形 · 形聲', hanViet: 'Tượng hình · Hình thanh', meaning: 'Hai phép cấu tạo chữ quan trọng bậc nhất trong Lục thư' },
        ],
        etymologyHook:
          'Khung xương cân xứng (幵) điểm thêm ba nét phẩy sắc sảo (彡 Sam) → hiện rõ Hình dáng (形) của chữ để tra 214 Bộ Thủ và tự tay viết ra được!',
        dharmaNote:
          'Kinh Kim Cang dạy "Phàm sở hữu tướng giai thị hư vọng" — học thấu hình tướng con chữ để mượn thuyền qua sông, không chấp kẹt trên danh tướng.',
        storyTitle: 'Kỹ Năng Tra Từ Điển Theo Bộ Thủ & Tự Viết Chữ Trên Lớp',
        storyBody:
          'Gặp một chữ Hán hoàn toàn mới trong kinh mà chưa biết âm đọc (音), người học dùng ngay mắt nhìn Hình (形): tách bộ thủ chính (trong 214 bộ Khang Hi), đếm số nét còn lại rồi mở Từ điển Thiều Chửu tra ra ngay âm và nghĩa!',
        recallQuestion: 'Khi gặp một chữ Hán lạ chưa biết âm đọc, người học Sơ cấp dựa vào yếu tố Hình (形) để tra từ điển bằng cách nào?',
        recallOptions: [
          'Xác định bộ thủ chính trong 214 Bộ Thủ rồi đếm số nét phụ còn lại',
          'Đo chiều cao của chữ bằng thước kẻ',
          'Đoán đại theo chữ đứng bên cạnh',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b6-nghia',
        char: '義',
        hanViet: 'Nghĩa',
        pinyin: 'yì',
        shortMeaning: 'Ý nghĩa, đạo nghĩa chân chánh (trụ cột 3: Nghĩa 義)',
        isKey: true,
        streamCol: 1,
        orderIndex: 6,
        strokeRule: 'Trên trước, dưới sau (先上後下)',
        radicals: [
          { symbol: '羊', name: 'Bộ Dương (con dê)', meaning: 'Biểu tượng của điều thiện lành, tốt đẹp (Mỹ 美, Thiện 善)' },
          { symbol: '我', name: 'Chữ Ngã (bản thân ta)', meaning: 'Chính mình giữ vững lẽ phải và lòng thiện lành' },
        ],
        compounds: [
          { word: '意義 · 義理', hanViet: 'Ý nghĩa · Nghĩa lý', meaning: 'Nội dung sâu xa bên trong câu chữ; đạo lý chân thật' },
          { word: '第一義諦', hanViet: 'Đệ nhất nghĩa đế', meaning: 'Chân lý tối hậu vượt lên ngôn từ' },
        ],
        etymologyHook:
          'Đội điều Thiện lành tốt đẹp (羊 Dương) lên chính bản thân mình (我 Ngã) → chữ Nghĩa (義): vừa là đạo nghĩa làm người, vừa là ý nghĩa thâm sâu của kinh văn!',
        dharmaNote:
          'Trong Tứ Y Pháp (四依法), Đức Phật dạy "Y nghĩa bất y ngữ" (依義不依語) — nương vào nghĩa lý giác ngộ chân thật chứ không chấp cứng câu chữ bề ngoài.',
        storyTitle: 'Tấm Gương Đại Cư Sĩ Thiều Chửu – Nguyễn Hữu Kha (韶帚 · 阮有珂, 1902–1954)',
        storyBody:
          'Sinh ra trong dòng họ khoa bảng Nguyễn Đông Tác tại Hà Nội (thân phụ là cụ Nguyễn Hữu Cầu — sáng lập Đông Kinh Nghĩa Thục), cụ Nguyễn Hữu Kha hoàn toàn tự học mà thông suốt Hán – Pháp – Anh. Mang pháp hiệu khiêm cung Thiều Chửu ("cây chổi quét bụi"), cụ dâng trọn đời cho phong trào Chấn hưng Phật giáo Bắc Kỳ tại chùa Quán Sứ: điều hành báo Đuốc Tuệ, nuôi dạy cô nhi, mở lớp dạy Hán học cho chư Tăng Ni trẻ (trong đó có Đức Đệ Nhị Pháp Chủ GHPGVN — Đại lão Hòa thượng Thích Tâm Tịch). Năm 1942, cụ xuất bản bộ Hán Việt Tự Điển kinh điển — sánh đôi công đức dịch thuật cùng cư sĩ Đoàn Trung Còn ở miền Nam!',
        recallQuestion: 'Tác giả bộ "Hán Việt Tự Điển" (1942) — bậc cư sĩ Hộ pháp giảng dạy tại chùa Quán Sứ và là thầy dạy Hán học của Đức Đệ Nhị Pháp Chủ Thích Tâm Tịch — có tên thật là gì?',
        recallOptions: [
          'Cụ Nguyễn Hữu Kha (bút hiệu Thiều Chửu 韶帚 · 阮有珂, 1902–1954)',
          'Cụ Đoàn Trung Còn (cư sĩ dịch giả nổi tiếng ở miền Nam)',
          'Cụ Phùng Khắc Khoan (Trạng Bùng)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b6-kha',
        char: '珂',
        hanViet: 'Kha',
        pinyin: 'kē',
        shortMeaning: 'Viên ngọc trắng trong (tên thật cụ Nguyễn Hữu Kha 阮有珂)',
        isKey: false,
        streamCol: 1,
        orderIndex: 7,
        strokeRule: 'Trái trước, phải sau (先左後右)',
        radicals: [
          { symbol: '⺩', name: 'Bộ Ngọc (玉)', meaning: 'Đá quý thanh khiết' },
          { symbol: '可', name: 'Chữ Khả', meaning: 'Xứng đáng, khả kính (kiêm gợi âm đọc kha/khả)' },
        ],
        compounds: [
          { word: '阮有珂', hanViet: 'Nguyễn Hữu Kha', meaning: 'Thế danh của học giả – cư sĩ Thiều Chửu (1902–1954)' },
          { word: '韶帚', hanViet: 'Thiều Chửu', meaning: 'Bút hiệu khiêm cung: chiếc chổi nhỏ quét lá mở đường học đạo' },
        ],
        etymologyHook:
          'Bộ Ngọc (⺩ — viết giống chữ Vương đứng bên trái) ghép với chữ Khả (可) → chữ Kha (珂 = viên ngọc trắng thanh khiết), chính là tên thật Nguyễn Hữu Kha (阮有珂) của cụ Thiều Chửu!',
        dharmaNote:
          'Tâm hạnh người cư sĩ hộ pháp trong sáng như ngọc Kha (珂), khiêm nhường như chiếc chổi Thiều Chửu (韶帚), để lại pháp bảo từ điển nuôi dưỡng trí tuệ cho bao thế hệ Tăng Ni, Phật tử.',
        storyTitle: 'Hai Bậc Cư Sĩ Hộ Pháp Hai Miền Nam – Bắc Thế Kỷ XX',
        storyBody:
          'Nhắc đến công cuộc phiên dịch kinh điển và biên soạn từ điển Phật học Việt Nam nửa đầu thế kỷ XX, lịch sử luôn kính ngưỡng song bích hai miền: miền Bắc có Cư sĩ Thiều Chửu Nguyễn Hữu Kha (阮有珂) gắn liền với chùa Quán Sứ và bộ Hán Việt Tự Điển; miền Nam có Cư sĩ Hồng Liên Đoàn Trung Còn (段中存) với Phật Học Từ Điển và hàng chục bộ kinh Đại thừa Việt dịch!',
        recallQuestion: 'Chữ Kha (珂 — trong tên cụ Nguyễn Hữu Kha 阮有珂) có bộ thủ bên trái là bộ gì?',
        recallOptions: [
          'Bộ Ngọc (⺩ / 玉 — viên ngọc trắng quý)',
          'Bộ Mộc (木 — cây gỗ)',
          'Bộ Ngôn (言 — lời nói)',
        ],
        recallCorrectIdx: 0,
      },
    ],
    conceptCards: [
      {
        title: 'Hệ Thống Từ Vựng Theo Con Số “Tam” (三 — Thế Chân Vạc Vững Chãi)',
        hanziBadge: '三才 · 三皇 · 三尊 · 三島 · 三府',
        hanViet: 'Mở rộng trường từ vựng từ một con số căn bản',
        summary: 'Các cụm từ "Tam..." thầy giảng trên lớp kèm chữ Hán đầy đủ:',
        bullets: [
          'Tam Tài (三才): Thiên (天) – Địa (地) – Nhân (人).',
          'Tam Hoàng (三皇): Toại Nhân (燧人) – Phục Hy (伏羲) – Thần Nông (神農).',
          'Tam Tôn (三尊): Phật giáo tôn thờ Phật – Pháp – Tăng (佛法僧) / Tam Thánh; Nho giáo trọng Quân – Sư – Phụ (君師父).',
          'Tam Đảo (三島): Ba đỉnh núi lớn vươn lên giữa biển mây (Thiên Thị, Thạch Bàn, Phù Nghĩa).',
          'Tam Phủ → Tứ Phủ (三府 → 四府): Thiên Phủ (天府), Địa Phủ (地府), Thoải/Thủy Phủ (水府), sau thêm Nhạc Phủ Thượng Ngàn (岳府 · 山莊) thành Tứ Phủ.',
        ],
      },
      {
        title: 'Triết Lý Tấm Lưới: Cương (綱) – Võng (網) – Mục (目)',
        hanziBadge: '三綱 · 綱領 · 提綱 · 題目',
        hanViet: 'Nắm dây cái thì muôn mắt lưới đều mở rõ',
        summary: 'Phân biệt cấu tạo chữ và ứng dụng trong học thuật, soạn bài:',
        bullets: [
          'Cương (綱 = bộ Mịch 糸 dây tơ + Cương 岡 sống núi): Sợi dây cái to khỏe viền giữ toàn bộ tấm lưới → Tam cương (三綱), Cương lĩnh (綱領), Đề cương (提綱).',
          'Võng (網 = bộ Mịch 糸 + Võng cổ 罔; bộ gốc 网/罒): Toàn bộ tấm lưới đan.',
          'Mục (目): Con mắt, đồng thời là từng mắt lưới nhỏ đan bên trong → Đề mục (題目), Mục lục (目錄), thành ngữ Cương cử mục trương (綱舉目張).',
        ],
      },
      {
        title: 'Chuẩn Tốt Nghiệp Sơ Cấp & Kho 9.897 Mục Từ Điển Thiều Chửu',
        hanziBadge: '音形義 · 韶帚阮有珂',
        hanViet: 'Hành trang bắt buộc của người học chữ Hán Phật học',
        summary: 'Đã tích hợp toàn bộ 9.897 mục từ Hán Việt Tự Điển Thiều Chửu (1942) ngay tại Cảnh 05:',
        bullets: [
          'Chuẩn đầu ra: (1) Nắm vững Âm – Hình – Nghĩa (音·形·義); (2) Biết tra từ điển theo 214 bộ thủ & số nét; (3) Ngồi học trên lớp phiên âm, dịch nghĩa và tự viết chữ Hán ra được.',
          'Cư sĩ Thiều Chửu – Nguyễn Hữu Kha (韶帚 · 阮有珂, 1902–1954): Quê làng Đông Tác (Hà Nội), tự học tinh thông Hán – Pháp – Anh, thầy dạy Hán học của Đức Đệ Nhị Pháp Chủ Thích Tâm Tịch tại chùa Quán Sứ, sánh cùng cư sĩ Đoàn Trung Còn ở miền Nam.',
        ],
      },
    ],
    quotes: [
      {
        source: 'Lữ Thị Xuân Thu · Dụng Dân (呂氏春秋) — Nguyên lý Cương & Mục',
        chuHan: '壹引其綱，萬目皆張。',
        phienAm: 'Nhất dẫn kỳ cương, vạn mục giai trương.',
        dichNghia:
          'Chỉ cần một tay kéo sợi dây giềng cái (Cương 綱) lên, thì muôn vạn mắt lưới (Mục 目) đều đồng loạt mở ra ngay ngắn (gọi gọn là Cương cử mục trương 綱舉目張).',
        teachingPoint:
          'Học Phật pháp hay học chữ Hán cũng vậy: nắm vững bộ thủ và nguyên lý gốc (Cương) thì hàng ngàn từ vựng chi tiết (Mục) tự khắc sáng tỏ.',
      },
      {
        source: 'Nhật Ký Trong Tù (獄中日記) · Chủ tịch Hồ Chí Minh — Bài thơ "Chiết Tự"',
        chuHan: '囚人出去或為國，患過頭時始見忠。人有憂愁優點大，籠開竹閂出真龍。',
        phienAm: 'Tù nhân xuất khứ hoặc vi quốc, Hoạn quá đầu thì thủy kiến trung. Nhân hữu ưu sầu ưu điểm đại, Lung khai trúc san xuất chân long.',
        dichNghia:
          'Người ra khỏi chữ Tù (囚), đưa Hoặc (或) vào làm nên đất nước (國); Hoạn nạn (患) bỏ đầu đi thì mới thấy lòng Trung kiên (忠); người biết lo âu (憂) thêm chữ Nhân (亻) hóa thành Ưu điểm lớn (優); lồng giam (籠) mở then trúc (⺮) ắt bay ra Rồng thật (龍).',
        teachingPoint:
          'Một bài thơ bốn câu gói trọn 4 phép chiết tự kinh điển: 国 (國), 忠 (忠), 優 (優), 龍 (龍) — vừa học chữ vừa rèn chí lớn.',
      },
    ],
    practiceTip:
      'Hãy mở Cảnh 05 hoặc nút "Tra Từ Điển Thiều Chửu (9.897 chữ)" trên thanh đầu trang, thử tra theo Bộ 181 (頁 Hiệt) + 3 nét để tự tay tìm ra chữ Thuận (順) đúng chuẩn học viên Sơ cấp!',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // BÀI 07: QUY TẮC 7, VĨNH TỰ BÁT PHÁP, BỘ QUAI XƯỚC & VĂN MIẾU – DĨ NHO NHẬP THÍCH
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'quy-tac-7-vinh-tu-van-mieu-phuc-dien',
    code: 'Bài 07',
    shortTitle: 'Vĩnh Tự · Quai Xước · Văn Miếu',
    title: 'Quy Tắc 7 (Giữa Trước Hai Bên Sau), Vĩnh Tự Bát Pháp, Văn Miếu & Dĩ Nho Nhập Thích',
    subtitle: 'Tiểu (小) · Thủy (水) · Băng (冰) · Vĩnh (永字八法), Tiến vi quan thoái vi sư (進為官，退為師) & Hòa thượng Phúc Điền',
    headerCalligraphy: '永字八法 · 以儒入釋',
    headerHanViet: 'Vĩnh tự bát pháp · Dĩ Nho nhập Thích',
    sealLeft: '進',
    sealRight: '達',
    overviewLead:
      'Khép lại 7 quy tắc bút thuận với nguyên tắc thứ 7 "Giữa trước, hai bên sau" (先中間後兩邊) qua bộ Tiểu (小) – Thủy (水) – Băng (冰) – Vĩnh (永), bài học mở ra kỹ thuật "Vĩnh tự bát pháp" (永字八法), bộ Quai Xước / Dẫn (辶 / 廴) chỉ sự đi lại, và bức tranh giao thoa Nho – Phật nơi Văn Miếu đến chư Tổ mộc bản chùa Liên Trì.',
    overviewParagraphs: [
      'Ở khối chữ vuông Đông Á (漢字) lấy hình ý làm trọng — khác với khối chữ Latinh lấy ghi âm làm trọng — mỗi nét chữ đều mang sinh khí. Chỉ riêng một chữ Vĩnh (永 — mãi mãi, trong "Thiên thu vĩnh biệt" 千秋永別) đã hội tụ trọn vẹn cả 8 nét cơ bản của thư pháp cổ truyền gọi là Vĩnh tự bát pháp (永字八法).',
      'Khi chuyển sang các chữ gắn với bước chân đi lại như Tiến (進 = 辶 + 隹 truy), Thoái (退 = 辶 + 艮 cấn), Đạt (達 — thông suốt, thông đạt), bộ Quai Xước (辶 — dáng đi nối liền) cùng bộ Dẫn (廴) đóng vai trò dẫn đường, gợi nhắc lý tưởng hành xử của kẻ sĩ xưa: "Tiến vi quan, thoái vi sư" (進為官，退為師 — tiến ra làm quan giúp dân, lui về làm thầy dạy học; không đỗ đạt làm lương tướng thì về quê làm thầy đồ, thầy thuốc cứu người). Tại Văn Miếu Quốc Tử Giám (文廟 - 國子監) — nơi mở hai cổng Thành Đức (成德) và Đạt Tài (達才) tôn thờ Đức Khổng Tử cùng Tứ Phối (Nhan Hồi, Tăng Tử, Tử Tư, Mạnh Tử) — tinh hoa Nho học đã bồi dưỡng biết bao cao tăng "Dĩ Nho nhập Thích" (以儒入釋), tiêu biểu là Hòa thượng Phúc Điền (福田和尚, 1784–1863) cùng Tổng đốc Nguyễn Đăng Giai (阮登楷) xây chùa Báo Ân – Liên Trì (報恩寺 · 蓮池寺), trùng tu chùa Trăm Gian và san khắc các bộ Mộc bản giáo dục Sa-di, Xuất gia!',
    ],
    chars: [
      {
        id: 'b7-vinh',
        char: '永',
        hanViet: 'Vĩnh',
        pinyin: 'yǒng',
        shortMeaning: 'Mãi mãi, lâu dài (Vĩnh tự bát pháp 永字八法)',
        isKey: true,
        streamCol: 0,
        orderIndex: 0,
        strokeRule: 'Giữa trước, hai bên sau (先中間後兩邊)',
        radicals: [
          { symbol: '永', name: 'Chữ Vĩnh (Bộ Thủy 5 nét)', meaning: 'Dòng nước ngầm tuôn chảy dài lâu vô tận' },
        ],
        compounds: [
          { word: '永字八法', hanViet: 'Vĩnh tự bát pháp', meaning: 'Tám phép viết nét cơ bản đều nằm trọn trong chữ Vĩnh (永)' },
          { word: '千秋永別', hanViet: 'Thiên thu vĩnh biệt', meaning: 'Ngàn năm vĩnh biệt (lời viếng trang trọng)' },
        ],
        etymologyHook:
          'Một chữ Vĩnh (永) thu gọn đủ cả 8 phép viết bút lông kinh điển (Trắc chấm · Lặc ngang · Nỗ sổ · Địch móc · Sách hất · Lược phẩy dài · Trác phẩy ngắn · Kiệt mác)! Viết trụ trục giữa trước, cánh trái (hất) rồi cánh phải (phẩy mác) sau!',
        dharmaNote:
          'Nguyện lực cứu độ của chư Phật Bồ-tát trường tồn qua vô lượng kiếp như dòng nước chữ Vĩnh (永) không bao giờ cạn khô.',
        storyTitle: 'Khối Chữ Vuông Biểu Ý (漢字) & Khối Chữ Latinh Ghi Âm',
        storyBody:
          'Nếu chữ Latinh ghép các chữ cái để ghi lại âm thanh (nghe âm hiểu nghĩa), thì chữ Hán là "khối chữ vuông biểu đạt ý" — từng bộ thủ và nét bút tự thân đã kể một bức tranh. Luyện thông 8 nét trong chữ Vĩnh (永字八法) cùng 4 chữ Tiểu (小 nhỏ), Thủy (水 nước), Băng (冰 băng tuyết) theo quy tắc Giữa trước hai bên sau là nắm được chiếc chìa khóa mở mọi cấu trúc đối xứng!',
        recallQuestion: 'Khái niệm "Vĩnh tự bát pháp" (永字八法) trong thư pháp chữ Hán dùng để chỉ điều gì?',
        recallOptions: [
          'Tám nét cơ bản và kỹ thuật viết bút lông hội tụ đầy đủ chỉ trong một chữ Vĩnh (永)',
          'Tám ngôi chùa cổ ở vùng Kinh Bắc',
          'Tám quy tắc đọc phiên âm Hán-Việt',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b7-thuy',
        char: '水',
        hanViet: 'Thủy',
        pinyin: 'shuǐ',
        shortMeaning: 'Dòng nước (giống Tiểu 小 & Băng 冰 — giữa trước hai bên sau)',
        isKey: false,
        streamCol: 0,
        orderIndex: 1,
        strokeRule: 'Giữa trước, hai bên sau (先中間後兩邊)',
        radicals: [{ symbol: '水', name: 'Bộ Thủy (thứ 85)', meaning: 'Dòng nước chính ở giữa uốn lượn cùng hai bọt sóng hai bên' }],
        compounds: [
          { word: '氷 / 冰', hanViet: 'Băng', meaning: 'Thêm nét chấm (nước đóng lại) thành 氷/冰 = nước đóng băng lạnh giá' },
          { word: '水土淳厚', hanViet: 'Thủy thổ thuần hậu', meaning: 'Nguồn nước và đất đai nuôi sống muôn người' },
        ],
        etymologyHook:
          'Hạ nét sổ móc trục giữa trước, sau đó viết nét hất trái rồi mới tới cặp phẩy ngắn + mác bên phải → chữ Thủy (水)! Đặt thêm dấu chấm bên cạnh thành chữ Băng cổ (氷) hoặc 2 chấm băng (冫) + Thủy (水) thành chữ Băng (冰)!',
        dharmaNote:
          'Nước tượng trưng cho tâm bình đẳng thanh lương; Bồ-tát Quán Thế Âm cầm bình cam lộ sái tịnh phiền não nóng bức cho chúng sinh.',
        storyTitle: 'Bộ Tam Thủy (氵), Bộ Băng (冫) & Bút Thuận Trục Giữa',
        storyBody:
          'Để viết chữ Tiểu (小), Thủy (水), Băng (冰) cân đối không bị lệch tâm, quy tắc thứ 7 bắt buộc đặt cột trụ chính giữa trước làm chuẩn mực, giống như dựng cột cái mái đình rồi mới lắp hai mái tả hữu. Khi Thủy đứng bên trái thu gọn còn 3 chấm (氵), còn Băng đứng bên trái thu gọn còn 2 chấm (冫 — băng giá lạnh)!',
        recallQuestion: 'Khi viết các chữ có trục đối xứng như Tiểu (小), Thủy (水), Vĩnh (永), ta áp dụng quy tắc bút thuận thứ 7 nào?',
        recallOptions: [
          'Giữa trước, hai bên sau (先中間後兩邊)',
          'Ngoài trước, trong sau (先外後內)',
          'Dưới trước, trên sau',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b7-tien',
        char: '進',
        hanViet: 'Tiến',
        pinyin: 'jìn',
        shortMeaning: 'Tiến tới, thăng tiến (Bộ Quai Xước 辶 + Truy 隹)',
        isKey: true,
        streamCol: 0,
        orderIndex: 2,
        strokeRule: 'Viết chữ Truy (隹) bên trong trước, bộ Quai Xước (辶) nâng đỡ sau cùng',
        radicals: [
          { symbol: '辶', name: 'Bộ Quai Xước (⻍)', meaning: 'Bước chân đi trên đường dài (bộ Dẫn 廴 cũng cùng chức năng đi lại!)' },
          { symbol: '隹', name: 'Bộ Truy / Chuy (chim đuôi ngắn)', meaning: 'Con chim chỉ bay tiến về phía trước chứ không lùi lại' },
        ],
        compounds: [
          { word: '進為官，退為師', hanViet: 'Tiến vi quan, thoái vi sư', meaning: 'Tiến ra thì làm quan giúp nước, lui về thì làm thầy dạy học' },
          { word: '精進', hanViet: 'Tinh tiến', meaning: 'Siêng năng tiến bước không thối lui trên đường giác ngộ' },
        ],
        etymologyHook:
          'Chim đuôi ngắn (隹 Truy) trên đường đi (辶 Quai Xước) chỉ biết bay TIẾN tới mà không bay lùi → chữ Tiến (進)! Đặc biệt nhớ: với bộ Quai Xước (辶) và bộ Dẫn (廴), luôn viết phần chữ bên trên TRƯỚC rồi mới kéo bộ 辶/廴 nâng đỡ sau cùng!',
        dharmaNote:
          'Bậc Sa-di và Phật tử hằng xưng niệm "Nam mô Thường Tinh Tiến Bồ-tát" (常精進菩薩) — lấy chữ Tiến (進) làm hạnh nguyện không bao giờ dừng bước giữa đường tu.',
        storyTitle: 'Bộ Quai Xước (辶) & Bộ Dẫn (廴): Nguyên Tắc Quy Nạp & Châm Ngôn "Tiến Vi Quan, Thoái Vi Sư"',
        storyBody:
          'Để ý hình dáng bộ Quai Xước (辶 — nhìn nét gấp khúc rồi kéo dài mác chân như chân chữ Túc 足 nối vào, thường viết 3 nét; còn bộ Dẫn 廴 thì đi chậm hơn 1 chấm như trong Kiến 建, Dẫn 延). Cả hai bộ đều theo quy tắc: viết ruột trước rồi mới kéo nét đáy nâng dưới sau cùng! Và trong tâm thức Nho – Việt, câu "Tiến vi quan, thoái vi sư" (進為官，退為師) nhắc nhở bậc học giả: có cơ hội gánh vác việc công thì làm quan thanh liêm; khi lui về hay chưa đỗ đạt thì về mở lớp làm thầy đồ hoặc làm thầy thuốc cứu người!',
        recallQuestion: 'Con vật nào biểu trưng cho ý chí "chỉ bay thẳng tiến về phía trước không lùi" nằm bên trong chữ Tiến (進 = 辶 + 隹)?',
        recallOptions: [
          'Bộ Truy / Chuy (隹 — loài chim đuôi ngắn)',
          'Bộ Ngưu (牛 — con trâu)',
          'Bộ Dương (羊 — con dê)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b7-thoai',
        char: '退',
        hanViet: 'Thoái',
        pinyin: 'tuì',
        shortMeaning: 'Lui lại, khiêm nhường (Quai Xước 辶 + Cấn 艮)',
        isKey: true,
        streamCol: 0,
        orderIndex: 3,
        strokeRule: 'Viết chữ Cấn (艮) trước, bộ Quai Xước (辶) kéo dưới sau cùng',
        radicals: [
          { symbol: '辶', name: 'Bộ Quai Xước (⻍)', meaning: 'Bước chân di chuyển trên đường' },
          { symbol: '艮', name: 'Bộ Cấn (quẻ Cấn = dừng lại)', meaning: 'Dừng lại ngoái nhìn, biết điểm dừng đúng lúc' },
        ],
        compounds: [
          { word: '進退', hanViet: 'Tiến thoái', meaning: 'Bước tiến và bước lui hợp thời thế' },
          { word: '退為師', hanViet: 'Thoái vi sư', meaning: 'Lui về ở ẩn dạy học, làm thầy truyền đạo nghĩa' },
        ],
        etymologyHook:
          'Bước đi (辶) gặp quẻ Cấn (艮 — biết dừng đúng chỗ) → chữ Thoái (退): lui một bước để giữ khí tiết và soi lại mình!',
        dharmaNote:
          'Cổ đức dạy: "Thoái nhất bộ hải khoát thiên không" (退一步海闊天空 — Lùi lại một bước thấy biển rộng trời cao): nhường nhịn trước sân si là thắng lợi lớn nhất của người tu.',
        storyTitle: 'Chữ Tiến (進), Chữ Thoái (退) & Đạo Làm Thầy (師)',
        storyBody:
          'Thầy nhắc học viên sửa cho chuẩn câu châm ngôn cổ: phải đọc là "Tiến vi quan, thoái vi sư" (進為官，退為師) mới cân đối giữa cặp đối lập Tiến – Thoái và cặp Quan – Sư! Ngày xưa sĩ tử đi thi hương, thi hội dù không đỗ làm quan cũng đem chữ nghĩa về làng làm thầy đồ dạy trẻ hoặc học y lý làm thầy thuốc cứu dân ("Bất vi lương tướng, đương vi lương y" — Không làm tướng giỏi thì làm thầy thuốc giỏi).',
        recallQuestion: 'Bên trong bộ Quai Xước (辶) của chữ Thoái (退 — lui lại) là bộ thủ nào biểu thị sự dừng lại?',
        recallOptions: ['Bộ Cấn (艮 — quẻ Cấn, nghĩa là dừng)', 'Bộ Truy (隹)', 'Bộ Cổ (古)'],
        recallCorrectIdx: 0,
      },
      {
        id: 'b7-dat',
        char: '達',
        hanViet: 'Đạt',
        pinyin: 'dá',
        shortMeaning: 'Thông suốt, đạt đến (Cổng Đạt Tài 達才 Văn Miếu)',
        isKey: true,
        streamCol: 1,
        orderIndex: 4,
        strokeRule: 'Viết phần ruột (土 + 羊/幸) trước, bộ Quai Xước (辶) sau cùng',
        radicals: [
          { symbol: '辶', name: 'Bộ Quai Xước (⻍)', meaning: 'Con đường đi thông suốt' },
          { symbol: '𦍒', name: 'Thổ (土) + Dương (羊)', meaning: 'Bước đi thuận hòa may mắn vượt mọi trở ngại' },
        ],
        compounds: [
          { word: '通達 · 達才', hanViet: 'Thông đạt · Đạt tài', meaning: 'Hiểu biết thông suốt; thành đạt tài năng (cổng phải Văn Miếu)' },
          { word: '成德達才', hanViet: 'Thành Đức · Đạt Tài', meaning: 'Hai cổng tả hữu vào Văn Miếu: Tu đức thành người rồi mới đạt tài giúp nước' },
          { word: '達摩', hanViet: 'Đạt-ma', meaning: 'Sơ Tổ Bồ-đề-đạt-ma (chữ phiên âm Pháp Dharma)' },
        ],
        etymologyHook:
          'Bước trên con đường lớn (辶) không gặp chướng ngại, thuận lợi may mắn (𦍒) đi tới đích → chữ Đạt (達 = thông suốt, đạt đến)! Gặp ngay tại cổng bên phải Văn Miếu mang tên "Đạt Tài" (達才) đối với cổng trái "Thành Đức" (成德)!',
        dharmaNote:
          'Tên gọi Bồ-đề-đạt-ma (菩提達摩 — Bodhidharma) dùng chữ Đạt (達) để phiên âm chữ Dharma (Pháp — chân lý thông suốt ba đời).',
        storyTitle: 'Kiến Trúc & Chư Hiền Thờ Tại Văn Miếu – Quốc Tử Giám (文廟 - 國子監)',
        storyBody:
          '• Mục đích lập Văn Miếu – Quốc Tử Giám (từ năm 1070–1076): nơi dạy học cho Hoàng thái tử, con quan và những sĩ tử ưu tú toàn quốc.\n• Hai cửa nhỏ hai bên Khuê Văn Các / Đại Thành Môn đề 2 chữ vàng: bên trái là Thành Đức (成德 — rèn đức trước), bên phải là Đạt Tài (達才 — phát huy tài năng sau), cùng mang tinh thần Tiên học lễ hậu học văn!\n• Các bậc được phối thờ trong Điện Đại Thành cùng Đức Khổng Tử (孔子): chính giữa thờ Vạn Thế Sư Biểu Khổng Tử, hai bên có Tứ Phối (四配 — bốn đại đệ tử/hậu duệ kiệt xuất): Phục Thánh Nhan Hồi (顏回), Tông Thánh Tăng Tử (曾子), Thuật Thánh Tử Tư (子思), Á Thánh Mạnh Tử (孟子), cùng Thập Triết và các bậc hiền nho Đại Việt như Tư nghiệp Chu Văn An (朱文安)!',
        recallQuestion: 'Hai cửa nhỏ hai bên tại Văn Miếu – Quốc Tử Giám mang tên cặp danh hiệu nào thể hiện mục tiêu giáo dục đức – tài?',
        recallOptions: [
          'Thành Đức (成德) và Đạt Tài (達才)',
          'Văn Chỉ (文址) và Đạo Quán (道觀)',
          'Hòa Phúc (和福) và Thiện Tâm (善心)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b7-co',
        char: '固',
        hanViet: 'Cố',
        pinyin: 'gù',
        shortMeaning: 'Bền vững, kiên cố, cố hữu ("Bản cố chi trường" 本固枝榮)',
        isKey: false,
        streamCol: 1,
        orderIndex: 5,
        strokeRule: 'Vào trước, đóng sau (先進後關)',
        radicals: [
          { symbol: '囗', name: 'Bộ Vi', meaning: 'Bức tường thành bao bọc bốn phía' },
          { symbol: '古', name: 'Chữ Cổ (lâu đời)', meaning: 'Truyền thống xưa cũ bền lâu' },
        ],
        compounds: [
          { word: '本固枝榮 / 本固枝長', hanViet: 'Bản cố chi vinh / trường', meaning: 'Gốc rễ có vững chắc thì cành lá mới vươn dài xum xuê' },
          { word: '固有 · 頑固', hanViet: 'Cố hữu · Ngoan cố', meaning: 'Vốn sẵn có lâu bền; cố chấp bảo thủ' },
        ],
        etymologyHook:
          'Bức tường thành kiên cố (囗) bảo vệ nền tảng lâu đời (古 Cổ) → chữ Cố (固 = bền vững, chắc chắn)!',
        dharmaNote:
          '"Bản cố chi trường" (本固枝長 / 本固枝榮): Đạo đức và giới luật là gốc rễ (本); gốc có bám sâu chắc chắn (固) thì trí tuệ và công hạnh cành lá (枝) mới tự nhiên vươn dài xanh tốt!',
        storyTitle: 'Triết Lý Sinh Học & Tu Học Trong Câu “Bản Cố Chi Trường” (本固枝長)',
        storyBody:
          'Người xưa quan sát quy luật tự nhiên rất tinh tế: cây cổ thụ muốn tán vươn rộng bao nhiêu thì bộ rễ dưới đất phải ăn sâu và bám chắc bấy nhiêu — "gốc có bền thì cành mới vươn dài" (Bản cố chi trường 本固枝長 / Bản cố chi vinh 本固枝榮, rút từ Minh Đạo Gia Huấn). Trong Mộc Bản Cảnh Sách cũng dạy: giữ giới và tâm khiêm hạ là bồi gốc; gốc chưa vững mà vội tìm thần thông chữ nghĩa cao siêu chẳng khác nào cây không rễ!',
        recallQuestion: 'Câu thành ngữ cổ "Bản cố chi trường" (本固枝長 / 本固枝榮) khuyên người học điều gì?',
        recallOptions: [
          'Gốc rễ nền tảng phải bền vững (本固) thì cành lá mới vươn dài phát triển (枝長)',
          'Chỉ cần tỉa lá trên ngọn cho thật đẹp',
          'Nên trồng cây vào mùa đông',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b7-thich',
        char: '釋',
        hanViet: 'Thích',
        pinyin: 'shì',
        shortMeaning: 'Đạo Phật (Dĩ Nho nhập Thích 以儒入釋), giải thoát, buông nhẹ',
        isKey: true,
        streamCol: 1,
        orderIndex: 6,
        strokeRule: 'Trái trước, phải sau (先左後右)',
        radicals: [
          { symbol: '釆', name: 'Bộ Biện (thứ 165)', meaning: 'Phân biệt rạch ròi dấu vết muông thú, rõ lẽ đúng sai' },
          { symbol: '睪', name: 'Chữ Dịch', meaning: 'Rũ bỏ gông cùm, cởi trói giải thoát nhẹ nhàng' },
        ],
        compounds: [
          { word: '以儒入釋', hanViet: 'Dĩ Nho nhập Thích', meaning: 'Từ cửa Khổng sân Trình bước vào cửa Thiền hoằng dương Phật pháp' },
          { word: '福田和尚', hanViet: 'Hòa thượng Phúc Điền', meaning: 'Cao tăng thế kỷ XIX khắc nhiều bộ Mộc bản tại chùa Liên Trì – Báo Ân' },
          { word: '阮登楷', hanViet: 'Nguyễn Đăng Giai', meaning: 'Vị quan Tổng đốc Hà Ninh thụ Bồ-tát giới, hộ pháp xây chùa Báo Ân – Liên Trì, trùng tu chùa Trăm Gian' },
        ],
        etymologyHook:
          'Phân biệt sáng suốt lẽ chánh tà (釆 Biện) để tự tháo cởi gông cùm phiền não (睪 Dịch) → chữ Thích (釋): họ chung của người xuất gia con Phật (Thích-ca Mâu-ni 釋迦牟尼)!',
        dharmaNote:
          'Truyền thống "Dĩ Nho nhập Thích" (以儒入釋 — lấy nền tảng Hán Nho tinh thâm bước vào hoằng dương Đạo Phật) là sợi chỉ đỏ xuyên suốt lịch sử Phật giáo Việt Nam, đỉnh cao ở thế kỷ XIX là Hòa thượng Phúc Điền (福田和尚) và Cư sĩ Tổng đốc Nguyễn Đăng Giai (阮登楷).',
        storyTitle: 'Hòa Thượng Phúc Điền, Quan Tổng Đốc Nguyễn Đăng Giai & Mộc Bản Xuất Gia Tại Chùa Liên Trì',
        storyBody:
          'Giữa thế kỷ XIX dưới triều Nguyễn, phong trào chấn hưng kinh điển Bắc Kỳ rực sáng nhờ sự hội ngộ kỳ duyên theo tinh thần "Dĩ Nho nhập Thích" (以儒入釋):\n• Hòa thượng Phúc Điền (Thiền sư An Thiền 福田和尚, 1784–1863, quê Ứng Hòa, Hà Nội): uyên bác Tam giáo, trực tiếp dịch giải Nôm và san khắc hàng loạt tác phẩm nhập môn tu học như Thiền uyển truyền đăng lục, Đạo giáo nguyên lưu, Sa di luật nghi giải âm, Thiền môn tu trì kinh chú luật nghi, và tập Kim Cương Di Đà Kệ Chú Châm Minh chứa Quy Sơn Cảnh Sách & Xuất Gia Châm — chính là mạch nguồn trực tiếp của bộ sách "Những Điều Căn Bản Dành Cho Người Mới Xuất Gia"!\n• Tổng đốc Hà – Ninh Nguyễn Đăng Giai (阮登楷, ?–1854): vị đại thần thanh liêm đã thọ Bồ-tát giới, đứng ra hộ pháp cho Hòa thượng Phúc Điền, hưng công dựng chùa Báo Ân / chùa Liên Trì (報恩寺 · 蓮池寺 — tháp Báo Ân / Hòa Phong bên hồ Hoàn Kiếm) thành đại tàng bản khắc in mộc bản kinh sách – khoa cúng lớn nhất Bắc Kỳ, đồng thời phát tâm trùng tu ngôi danh lam chùa Trăm Gian (百間寺)!',
        recallQuestion: 'Hòa thượng Phúc Điền (1784–1863) cùng Tổng đốc Nguyễn Đăng Giai đã hợp tác lập trung tâm khắc Mộc bản kinh sách, khoa cúng và sách hướng dẫn người mới xuất gia nổi tiếng tại ngôi chùa nào bên hồ Hoàn Kiếm?',
        recallOptions: [
          'Chùa Báo Ân – Chùa Liên Trì (報恩寺 · 蓮池寺)',
          'Chùa Một Cột',
          'Chùa Keo Thái Bình',
        ],
        recallCorrectIdx: 0,
      },
    ],
    conceptCards: [
      {
        title: 'Văn Miếu Quốc Tử Giám (文廟 - 國子監) & Lý Tưởng “Tiến Vi Quan, Thoái Vi Sư”',
        hanziBadge: '成德 · 達才 · 進為官，退為師',
        hanViet: 'Danh sách chư Hiền thờ tại Văn Miếu & đạo làm Thầy',
        summary: 'Hệ thống chính xác tên Hán tự các bậc được thờ trong Văn Miếu và hai cổng giáo dục:',
        bullets: [
          'Đối tượng giáo dục xưa: Dạy cho hoàng tử, con quan lại và các sĩ tử (士子) ưu tú trên cả nước.',
          'Hai cửa nhỏ hai bên: Thành Đức (成德 — hoàn thiện đạo đức) và Đạt Tài (達才 — thành đạt tài năng).',
          'Chư Hiền thờ phụng tại Điện Đại Thành: Chính giữa là Đức Khổng Tử (孔子); Tứ Phối (四配) gồm Nhan Hồi (顏回), Tăng Tử (曾子), Tử Tư (子思) và Mạnh Tử (孟子); cùng Thập Triết và bậc Thầy muôn đời nước Việt Chu Văn An (朱文安).',
          'Lý tưởng Kẻ Sĩ: 「進為官，退為師」 (Tiến vi quan, thoái vi sư) — dù thi không đỗ đạt làm quan cũng về quê làm thầy đồ (師) dạy chữ hoặc thầy thuốc (醫) cứu người.',
        ],
      },
      {
        title: 'Dĩ Nho Nhập Thích (以儒入釋): Hòa Thượng Phúc Điền & Quan Nguyễn Đăng Giai',
        hanziBadge: '福田和尚 · 阮登楷 · 蓮池報恩',
        hanViet: 'Cội nguồn Mộc Bản Cảnh Sách & các Khoa cúng thế kỷ XIX',
        summary: 'Mạch nối lịch sử giữa lớp học Hán Nôm hôm nay và cuốn "Những Điều Căn Bản Dành Cho Người Mới Xuất Gia":',
        bullets: [
          'Hòa thượng Phúc Điền (福田和尚 / An Thiền, 1784–1863): Tác giả và dịch giả đại tài của Sa di luật nghi giải âm, Đạo giáo nguyên lưu, Thiền môn tu trì kinh chú luật nghi, và tập châm minh khuyên tu (Quy Sơn Cảnh Sách, Xuất Gia Châm) nuôi dưỡng người mới xuất gia.',
          'Tổng đốc Nguyễn Đăng Giai (阮登楷, ?–1854): Vị đại thần triều Nguyễn thọ Bồ-tát giới, bảo trợ tàng bản khắc in mộc bản kinh sách & khoa cúng tại chùa Liên Trì – Báo Ân (報恩寺 · 蓮池寺, nay còn tháp Hòa Phong – Báo Ân bên hồ Gươm) và trùng tu chùa Trăm Gian (百間寺).',
        ],
      },
    ],
    quotes: [
      {
        source: 'Minh Đạo Gia Huấn & Châm Ngôn Kẻ Sĩ Đông Phương',
        chuHan: '本固枝榮（長）。 — 進為官，退為師。',
        phienAm: 'Bản cố chi vinh (trường). — Tiến vi quan, thoái vi sư.',
        dichNghia:
          'Gốc rễ có bền vững thì cành lá mới vươn dài tốt tươi. — Tiến bước thì làm quan giúp nước giúp dân, lui về thì làm thầy dạy chữ truyền đạo.',
        teachingPoint:
          'Ghi nhớ trọn vẹn ba chữ trọng tâm: Cố (固 = 囗 + 古), Tiến (進 = 辶 + 隹) và Thoái (退 = 辶 + 艮).',
      },
    ],
    practiceTip:
      'Với mọi chữ có bộ Quai Xước (辶) hay bộ Dẫn (廴) như Tiến (進), Thoái (退), Đạt (達), Kiến (建), hãy luôn viết phần ruột bên trong TRƯỚC rồi mới kéo nét thuyền bộ Quai Xước ở dưới sau cùng!',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // BÀI 08: THUẬT TÁN CHỮ (散字) & LUYỆN VIẾT 8 NÉT CƠ BẢN (NGANG · SỔ · HẤT · BÁT PHÁP)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'thuat-tan-chu-va-luyen-net-co-ban',
    code: 'Bài 08',
    shortTitle: 'Thuật Tán Chữ & Luyện Nét Bút',
    title: 'Thuật Tán Chữ Cổ Truyền (散字) & Kỹ Thuật Viết Các Nét Cơ Bản (橫豎提)',
    subtitle: 'Vè chữ Hiếu (孝), Miệng trình Vua (呈), Tâm tưởng Tướng (想/相/將), Chữ Thư (書), Nét Ngang chấm 2 đầu & Nét Hất đòn xóc',
    headerCalligraphy: '散字妙訣 · 一點橫提',
    headerHanViet: 'Tán chữ diệu quyết · Nhất điểm hoành đề',
    sealLeft: '書',
    sealRight: '相',
    overviewLead:
      'Làm sao nhớ hàng ngàn chữ Hán mà không bị nhầm lẫn? Cha ông ta sáng tạo nên "Thuật tán chữ" (散字 — tản cấu tạo chữ ra thành từng hình ảnh cụ thể gắn thành câu vè, câu nói) kết hợp với rèn luyện chuẩn xác từng nét bút cơ bản: Ngang chấm 2 đầu, Sổ thẳng, Hất đòn xóc và Vĩnh tự bát pháp.',
    overviewParagraphs: [
      'Trong Thuật tán chữ (散字): chỉ một bài vè 4 câu "Đất thì là đất bùn ao / Ai cắm cây sào sao lại chẳng ngay / Con ai mà đứng ở đây / Đứng thì chẳng đứng vịn ngay vào sào" đã tóm gọn từng nét chữ Hiếu (孝)! Tương tự: "Miệng (口) trình Vua (王)" ra ngay chữ Trình (呈); "Tâm (心) tưởng Tướng (相)" ra ngay chữ Tưởng (想); còn bản thân chữ Tương/Tướng (相 = Mộc 木 + Mục 目 — trèo lên cây mới quan sát được nhau) sinh ra từ ghép tương ái (相愛), tương tư (相思), Thủ tướng (首相) — gọi là Tướng văn, để phân biệt hẳn với Tướng võ (將 = bộ Tường/Giường 爿 + Trảo 爫 + Nhục 月 + Thốn 寸 — cũng đọc âm Tương nghĩa là sẽ, Tương lai 將來)!',
      'Khi đặt bút xuống giấy viết các nét cơ bản, kỹ thuật bút lông đòi hỏi: Nét Ngang (橫) không bao giờ kéo tuột phẳng lì mà phải nhấn tàng phong chấm ở hai đầu tạo thế xương rồng chắc khỏe; mọi nét ngang bằng sổ thẳng phải chuẩn mực như Oai nghi nhà Thiền, thấm nhuần tinh thần "Xấu đều hơn tốt lỏi" — chữ đều đặn cân xứng quý hơn một nét đẹp mà lạc điệu! Còn với Nét Hất (提 — hất chéo từ dưới trái lên phải trong bộ Băng 冫, bộ Thủy 氵, bộ Tài gảy 扌), thầy liên tưởng ngay tới cái đòn xóc tre vót nhọn 2 đầu của nhà nông, nhắc nhở tránh tật "Lưỡng thiệt" (兩舌 — lưỡi hai chiều như đòn xóc hai đầu)!',
    ],
    chars: [
      {
        id: 'b8-hieu',
        char: '孝',
        hanViet: 'Hiếu',
        pinyin: 'xiào',
        shortMeaning: 'Hiếu thảo — vè Thuật Tán Chữ "Đất bùn ao, cây sào, con vịn sào"',
        isKey: true,
        streamCol: 0,
        orderIndex: 0,
        strokeRule: 'Trên (bộ Lão 耂: 土 + 丿) trước, chữ Tử (子) dưới sau',
        radicals: [
          { symbol: '耂', name: 'Bộ Lão (老 rút gọn = 土 + 丿)', meaning: 'Đất bùn ao (土) cắm cây sào nghiêng (丿) — bậc cha mẹ già yếu' },
          { symbol: '子', name: 'Bộ Tử', meaning: 'Người con đứng vịn dưới sào nâng đỡ cõng cha mẹ già' },
        ],
        compounds: [
          { word: '百行孝為先', hanViet: 'Bách hạnh hiếu vi tiên', meaning: 'Trăm nết lành thì chữ Hiếu đứng hàng đầu' },
          { word: '孝順父母', hanViet: 'Hiếu thuận phụ mẫu', meaning: 'Hiếu thảo kính thuận cha mẹ' },
        ],
        etymologyHook:
          'Thuật tán chữ (散字) bất hủ của các cụ: "Đất (土) thì là đất bùn ao / Ai cắm cây sào (丿) sao lại chẳng ngay / Con (子) ai mà đứng ở đây / Đứng thì chẳng đứng vịn ngay vào sào" → Chữ HIẾU (孝)!',
        dharmaNote:
          'Đức Phật dạy trong Kinh Tăng Chi Bộ: hai vai cõng cha mẹ đi khắp thế gian suốt trăm năm cũng chưa đáp đền hết ân sinh thành; phải hướng cha mẹ quy y Tam Bảo, giữ giới, bố thí, tu tuệ mới là Đại hiếu.',
        storyTitle: 'Thuật Tán Chữ (散字) — Trí Tuệ Sư Phạm Dân Gian Việt Nam',
        storyBody:
          'Người mới học chữ Hán thường sợ khó nhớ hàng nghìn con chữ, nhưng các cụ đồ xưa biến mỗi chữ thành một bài đồng dao sống động (gọi là Thuật tán chữ 散字 — phân tách chữ thành các mảnh nhỏ có vần có chuyện). Chỉ nghe một lần bài vè 4 câu là đứa trẻ lên 6 đã viết ngay được đủ 7 nét của chữ Hiếu (孝) mà không bao giờ viết sót!',
        recallQuestion: 'Trong bài vè Thuật tán chữ đọc là chữ Hiếu (孝), hình ảnh "Đất bùn ao + cây sào cắm chéo + đứa con vịn sào" tương ứng với 3 thành phần nào?',
        recallOptions: [
          'Thổ (土) + nét phẩy (丿) [tạo bộ Lão 耂] + chữ Tử (子)',
          'Thủy (氵) + Mộc (木) + Tâm (心)',
          'Nhân (人) + Vương (王) + Khẩu (口)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b8-trinh',
        char: '呈',
        hanViet: 'Trình',
        pinyin: 'chéng',
        shortMeaning: 'Dâng trình lên trên (Thuật tán chữ: "Miệng trình Vua")',
        isKey: false,
        streamCol: 0,
        orderIndex: 1,
        strokeRule: 'Trên (Khẩu 口) trước, dưới (Vương 王) sau',
        radicals: [
          { symbol: '口', name: 'Bộ Khẩu (cái miệng)', meaning: 'Lời thưa tấu bằng miệng ở trên' },
          { symbol: '王', name: 'Chữ Vương (vua)', meaning: 'Đức vua lắng nghe bên dưới (cổ viết 𡈼)' },
        ],
        compounds: [
          { word: '呈上 · 呈報', hanViet: 'Trình thượng · Trình báo', meaning: 'Dâng sớ trình lên cấp trên; trình bày rõ ràng' },
        ],
        etymologyHook:
          'Khẩu quyết Thuật tán chữ 3 tiếng gọn lỏn: "MIỆNG (口) TRÌNH VUA (王)" → Chữ Trình (呈)! Quá dễ nhớ!',
        dharmaNote:
          'Trong thiền môn, đệ tử cầu pháp trình bày sở đắc sở ngộ lên Thiền sư gọi là "Trình kiến giải" (呈見解) hay "Trình kệ".',
        storyTitle: 'Mẹo Nhớ Siêu Tốc Bằng Cụm 3 Tiếng: "Miệng Trình Vua" (呈)',
        storyBody:
          'Chỉ cần ghép Khẩu (口 = miệng) đặt ngay lên trên chữ Vương (王 = vua) là được ngay chữ Trình (呈 — thưa trình lên bậc tôn trưởng)! Ngoài ra, khi học lượng từ đi với Khẩu (口), ta còn có cụm "Nhất khẩu" (一口 — một miếng, một hớp, một ngụm) để hiểu cách kết hợp số từ + lượng từ trong Hán cổ.',
        recallQuestion: 'Khẩu quyết Thuật tán chữ "Miệng trình Vua" giúp ta viết ngay chữ Trình (呈) bằng hai bộ phận nào?',
        recallOptions: ['Bộ Khẩu (口) ở trên + chữ Vương (王) ở dưới', 'Bộ Ngôn (言) + chữ Đinh (丁)', 'Chữ Mục (目) + chữ Tài (才)'],
        recallCorrectIdx: 0,
      },
      {
        id: 'b8-tuong',
        char: '想',
        hanViet: 'Tưởng',
        pinyin: 'xiǎng',
        shortMeaning: 'Suy tưởng, nhớ nhung (Thuật tán chữ: "Tâm tưởng Tướng")',
        isKey: true,
        streamCol: 0,
        orderIndex: 2,
        strokeRule: 'Trên (Tương 相) trước, dưới (Tâm 心) sau',
        radicals: [
          { symbol: '相', name: 'Chữ Tương / Tướng', meaning: 'Hình ảnh, tướng mạo đối chiếu nhau' },
          { symbol: '心', name: 'Bộ Tâm', meaning: 'Tấm lòng đang nhớ nhung nghĩ ngợi' },
        ],
        compounds: [
          { word: '思想 · 想像', hanViet: 'Tư tưởng · Tưởng tượng', meaning: 'Dòng suy nghĩ sâu sắc; hình dung trong tâm trí' },
          { word: '觀想', hanViet: 'Quán tưởng', meaning: 'Tập trung tâm trí quán chiếu hình ảnh Phật, Tịnh độ' },
        ],
        etymologyHook:
          'Khẩu quyết Thuật tán chữ 3 tiếng: "TÂM (心) TƯỞNG TƯỚNG (相)" — trong lòng (心) luôn nhớ về hình bóng người kia (相) → chữ Tưởng (想)!',
        dharmaNote:
          'Tưởng (想 saṃjñā) là một trong Ngũ Uẩn (Sắc – Thọ – Tưởng – Hành – Thức): tâm bắt giữ hình ảnh sự vật. Người tu chuyển vọng tưởng (妄想) thành Chánh niệm Quán tưởng (觀想).',
        storyTitle: 'Liên Hoàn Hai Bước: "Mộc Mục Tương" (相) → "Tâm Tưởng Tướng" (想)',
        storyBody:
          'Học chữ Hán theo chuỗi liên hoàn cực kỳ thú vị: trước hết nhớ chữ Tương/Tướng (相 = Mộc 木 + Mục 目), sau đó chỉ cần đặt thêm trái tim (心 Tâm) xuống dưới chân chữ 相 là sinh ngay ra chữ Tưởng (想 — lòng nhớ tới nhau)!',
        recallQuestion: 'Khẩu quyết Thuật tán chữ "Tâm tưởng Tướng" ghép hai thành phần nào để tạo thành chữ Tưởng (想)?',
        recallOptions: [
          'Chữ Tương/Tướng (相) ở trên + bộ Tâm (心) ở dưới',
          'Chữ Tướng võ (將) + bộ Mục (目)',
          'Chữ Nhân (人) + chữ Tâm (心)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b8-tuong-van',
        char: '相',
        hanViet: 'Tương · Tướng',
        pinyin: 'xiāng / xiàng',
        shortMeaning: 'Nhau, qua lại (Tương) · Quan sát, Tướng Văn (Thủ tướng)',
        isKey: true,
        streamCol: 0,
        orderIndex: 3,
        strokeRule: 'Trái trước (Mộc 木), phải sau (Mục 目)',
        radicals: [
          { symbol: '木', name: 'Bộ Mộc (cây gỗ)', meaning: 'Trèo lên cây cao quan sát rộng khắp' },
          { symbol: '目', name: 'Bộ Mục (con mắt)', meaning: 'Đôi mắt chăm chú nhìn rõ mọi việc' },
        ],
        compounds: [
          { word: '相愛 · 相思', hanViet: 'Tương ái · Tương tư', meaning: 'Đọc là Tương: yêu thương nhau, nhớ nhung qua lại (A – B tương tác)' },
          { word: '首相 · 丞相', hanViet: 'Thủ tướng · Thừa tướng', meaning: 'Đọc là Tướng: Tướng VĂN giúp vua cai trị trăm họ' },
          { word: '無相', hanViet: 'Vô tướng', meaning: 'Kinh Kim Cang: không chấp trước vào hình tướng bề ngoài' },
        ],
        etymologyHook:
          'Muốn quan sát ai từ xa thì leo lên CÂY (木 Mộc) mà mở MẮT (目 Mục) nhìn → chữ Tương / Tướng (相): A – B qua lại nhau (tương ái 相愛, tương tư 相思), và chỉ TƯỚNG VĂN (Thủ tướng 首相, Thừa tướng 丞相)!',
        dharmaNote:
          'Kinh Kim Cang dạy: "Nhược kiến chư tướng phi tướng, tức kiến Như Lai" (若見諸相非相，即見如來) — thấy thấu các tướng mạo duyên hợp (相) đều không thật cố định, ngay đó thấy Phật tánh.',
        storyTitle: 'Phân Biệt Tướng Văn (相) Với Tướng Võ (將) & Đuôi Âm Tương Lai (將來)',
        storyBody:
          '• Tướng VĂN dùng chữ 相 (Mộc 木 + Mục 目): Thủ tướng (首相), Thừa tướng (丞相), Tể tướng (宰相) — cần con mắt nhìn xa trông rộng.\n• Tướng VÕ dùng chữ 將 (trái là bộ Tường/Mảnh gỗ 爿, trên phải là bộ Trảo 爫 và bộ Nhục 月, dưới là bộ Thốn 寸 — giản thể 将): Đại tướng quân (大將軍)! Đặc biệt, chữ 將 còn đọc âm Tương nghĩa là "sẽ, sắp", tạo nên từ "Tương lai" (將來 — sắp tới) hoặc "đem" (đưa ra)!',
        recallQuestion: 'Trong hai chữ cùng đọc "Tướng", chữ nào chỉ TƯỚNG VĂN (Thủ tướng, Thừa tướng) và chữ nào chỉ TƯỚNG VÕ (Đại tướng quân) / Tương lai?',
        recallOptions: [
          '相 (Mộc + Mục) là Tướng Văn; 將 (bộ Tường 爿 + Trảo 爫 + Thốn 寸) là Tướng Võ và nghĩa Tương lai (將來)',
          'Cả Thủ tướng lẫn Đại tướng đều viết chữ 相',
          'Chữ 將 chỉ dùng để nói về thực vật',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b8-tuong-vo',
        char: '將',
        hanViet: 'Tướng · Tương',
        pinyin: 'jiāng / jiàng',
        shortMeaning: 'Tướng võ (Đại tướng) · Sẽ, sắp (Tương lai 將來) · Đem',
        isKey: false,
        streamCol: 1,
        orderIndex: 4,
        strokeRule: 'Trái (Tường 爿) trước, phải (爫/夕 + 寸) sau',
        radicals: [
          { symbol: '爿', name: 'Bộ Tường (mảnh gỗ / sạp)', meaning: 'Cờ lệnh / trướng quân dựng bên trái' },
          { symbol: '爫', name: 'Bộ Trảo (tay cầm)', meaning: 'Bàn tay vị tướng cầm nắm quân lệnh' },
          { symbol: '寸', name: 'Bộ Thốn (phép đo)', meaning: 'Bàn tay giữ pháp độ quân kỷ trong lòng bàn tay' },
        ],
        variants: [
          {
            glyph: '將',
            label: 'Chính thể Phồn thể (11 nét)',
            structure: '爿 (mảnh gỗ) + 夕/月 (lễ thịt cúng xuất quân) + 寸 (tay giữ ấn kiếm)',
            note: 'Dùng trong Đại tướng (大將) và Tương lai (將來).',
          },
          {
            glyph: '将',
            label: 'Giản thể thông dụng (9 nét)',
            structure: '丬 + 爫/彐 + 寸',
            note: 'Giữ nguyên tay cầm (寸) nhưng rút gọn bên trái thành 丬.',
          },
        ],
        compounds: [
          { word: '大將軍', hanViet: 'Đại tướng quân', meaning: 'Đọc là Tướng: bậc Tướng VÕ thống lĩnh ba quân' },
          { word: '將來', hanViet: 'Tương lai', meaning: 'Đọc là Tương: việc sắp tới, ngày mai (đem lại)' },
        ],
        etymologyHook:
          'Trong trướng gỗ quân doanh (爿), bàn tay (爫) nâng lễ vật & ấn kiếm kỷ luật (寸 Thốn) xuất quân → Tướng VÕ (將)! Khi đọc thanh bằng là TƯƠNG ("sẽ, đem" → Tương lai 將來)!',
        dharmaNote:
          'Bậc Đại tướng thắng vạn quân ngoài chiến trường chưa phải anh hùng bậc nhất; người chiến thắng được tâm tham sân si của chính mình mới là bậc Đại trượng phu vô địch.',
        storyTitle: 'Đa Âm Chữ 將: Tướng Võ (jiàng) & Tương Lai (jiāng)',
        storyBody:
          'Chữ 將 là ví dụ sinh động của thanh điệu phân nghĩa trong Hán ngữ cổ: khi đọc Tướng (thanh khứ / nặng) là danh từ chỉ vị tướng cầm quân, còn khi đọc Tương (thanh bình / ngang) là phó từ thời gian nghĩa là "sắp, sẽ" (Tương lai 將來) hoặc động từ "đem, mang"!',
        recallQuestion: 'Ngoài nghĩa chỉ Tướng Võ (大將), chữ 將 khi đọc là Tương trong "Tương lai" (將來) mang nghĩa gì?',
        recallOptions: ['Sắp, sẽ (và động từ "đem")', 'Màu xanh lục', 'Con sông nhỏ'],
        recallCorrectIdx: 0,
      },
      {
        id: 'b8-nhat',
        char: '一',
        hanViet: 'Nhất',
        pinyin: 'yī',
        shortMeaning: 'Một — mẫu nét Ngang (tàng phong chấm 2 đầu)',
        isKey: true,
        streamCol: 1,
        orderIndex: 5,
        strokeRule: 'Viết từ trái sang phải: Nghịch phong nhập bút → Hành bút → Hồi phong chấm thu bút',
        radicals: [{ symbol: '一', name: 'Bộ Nhất (thứ 1)', meaning: 'Đạo lý thống nhất, đường ngang khai thiên lập địa' }],
        compounds: [
          { word: '一口', hanViet: 'Nhất khẩu', meaning: 'Một miếng, một hớp (số từ + lượng từ) / một nhân khẩu' },
          { word: '一念', hanViet: 'Nhất niệm', meaning: 'Một niệm tỉnh giác ngay trong hiện tại' },
        ],
        etymologyHook:
          'Chỉ 1 nét ngang (一 Nhất) nhưng để viết ra thần khí bút lông phải qua 3 nhịp "chấm 2 đầu": (1) Nhấn ngược đầu bút bên trái (Tàng phong chấm đầu 1) → (2) Kéo nhẹ nhàng hơi chếch lên 2–3 độ → (3) Ấn nhẹ hồi bút chấm giữ đuôi bên phải (chấm đầu 2)!',
        dharmaNote:
          'Cổ đức dạy: "Ngang bằng sổ thẳng" tương ứng với oai nghi đứng đắn của người học Phật; và trong tập viết rèn câu "Xấu đều hơn tốt lỏi" — giữ nhịp đều tâm an là quý nhất.',
        storyTitle: 'Kỹ Thuật Viết Nét Ngang Chấm 2 Đầu & "Ngang Bằng Sổ Thẳng"',
        storyBody:
          'Khi luyện nét Ngang (橫 Hoành), học viên không kéo thẳng đuột như kẻ thước bút bi mà chấm nhẹ ở đầu trái để giấu mũi bút (khởi bút), đi thân nét hơi thắt nhẹ giữa như xương sống khỏe, rồi ấn nhẹ đầu phải kéo hồi lại tạo thành "hai đầu chấm" cân xứng! Xem mô phỏng bút lông tương tác ngay tại Cảnh 03 để thực tập từng bước!',
        recallQuestion: 'Tại sao khi viết nét Ngang (一) bằng bút lông truyền thống, cổ nhân lại nhấn chấm nhẹ ở cả hai đầu nét?',
        recallOptions: [
          'Để tàng phong giấu mũi bút (chấm đầu trái – thu đầu phải), giúp nét chữ tròn đầy có xương có thịt',
          'Để làm rách tờ giấy xuyến chỉ',
          'Vì hết mực nên phải chấm lại',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b8-thu',
        char: '書',
        hanViet: 'Thư',
        pinyin: 'shū',
        shortMeaning: 'Viết (động từ) · Sách vở, thư từ (danh từ)',
        isKey: false,
        streamCol: 1,
        orderIndex: 6,
        strokeRule: 'Phần bút Duật (聿) ở trên trước, khung chữ Viết (曰) ở dưới sau',
        radicals: [
          { symbol: '聿', name: 'Bộ Duật (thứ 129)', meaning: 'Bàn tay cầm cây bút viết' },
          { symbol: '曰', name: 'Bộ Viết (thứ 73)', meaning: 'Lời nói phát ra được ghi chép thành văn (cổ là chữ Giả 者)' },
        ],
        variants: [
          {
            glyph: '書',
            label: 'Chính thể Phồn thể (10 nét — Duật 聿 + Viết 曰)',
            structure: 'Tay cầm bút (聿) + ghi lại lời nói (曰) thành sách',
            note: 'Cả chữ vừa mang nghĩa VIẾT (Thư pháp 書法, Thư tả 書寫), vừa là SÁCH (Kinh thư 經書)!',
          },
          {
            glyph: '书',
            label: 'Giản thể thông dụng (4 nét)',
            structure: 'Nét ngang gập + ngang sổ móc + nét sổ thẳng xuyên + nét chấm',
            note: 'Rút gọn từ lối thảo thư uyển chuyển của chữ 書.',
          },
        ],
        compounds: [
          { word: '書寫 · 書法', hanViet: 'Thư tả · Thư pháp', meaning: 'Viết chữ (như chức quan Thư tả chuyên chép văn bản xưa); nghệ thuật viết chữ' },
          { word: '教科書', hanViet: 'Giáo khoa thư', meaning: 'Sách giáo khoa (Sơ đẳng Phật học Giáo khoa thư 初等佛學教科書)' },
        ],
        etymologyHook:
          'Tay cầm bút (聿 Duật) chép lại lời hay ý đẹp (曰 Viết) → chữ Thư (書): động từ là viết, danh từ là sách (và chức quan "Thư tả")!',
        dharmaNote:
          'Mỗi cuốn sách kinh hay "Giáo khoa thư" (教科書) đều là kết tinh tâm huyết của cổ đức cầm bút chép lại Chánh pháp để trao truyền cho hậu thế.',
        storyTitle: 'Từ Tay Cầm Bút (聿) & Lời Nói (曰) Thành Sách Quý (書)',
        storyBody:
          'Lưu ý đừng nhầm bộ Duật (聿 — bàn tay cầm bút, xuất hiện trong Bút 筆 và Thư 書) với nhau: trong chữ Bút (筆), phía trên có bộ Trúc (⺮) chỉ ống tre cán bút; còn trong chữ Thư (書), bàn tay cầm bút đặt ngay trên chữ Viết (曰 — nói rằng), nghĩa là "ghi chép những lời nói lại thành sách"!',
        recallQuestion: 'Chữ Thư (書 — viết, sách vở, chức Thư tả) gồm hai bộ phận nào ghép theo chiều trên – dưới?',
        recallOptions: [
          'Bộ Duật (聿 — tay cầm bút) ở trên + bộ Viết (曰 — lời nói) ở dưới',
          'Bộ Trúc (⺮) ở trên + bộ Tâm (心) ở dưới',
          'Bộ Miên (宀) ở trên + chữ Tử (子) ở dưới',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b8-de-hat',
        char: '打',
        hanViet: 'Đả',
        pinyin: 'dǎ',
        shortMeaning: 'Nét Hất (提) trong bộ Tài gảy (扌) · Đòn xóc & "Lưỡng thiệt"',
        isKey: true,
        streamCol: 1,
        orderIndex: 7,
        strokeRule: 'Bộ Tài gảy (扌: ngang, sổ móc, HẤT từ dưới lên) trước, chữ Đinh (丁) sau',
        radicals: [
          { symbol: '扌', name: 'Bộ Tài gảy (Thủ 手)', meaning: 'Bàn tay thao tác có NÉT HẤT sắc bén vút từ dưới trái lên trên phải' },
          { symbol: '丁', name: 'Chữ Đinh', meaning: 'Chiếc đinh / gợi âm đọc đả/đinh' },
        ],
        compounds: [
          { word: '氷 / 冫 · 氵', hanViet: 'Bộ Băng · Bộ Thủy', meaning: 'Cùng chứa nét Hất (提) hất vút lên từ trái sang phải' },
          { word: '打坐 · 兩舌', hanViet: 'Đả tọa · Lưỡng thiệt', meaning: 'Ngồi thiền (đánh thức thân tâm); tránh thói "đòn xóc hai đầu" đâm thọc' },
        ],
        etymologyHook:
          'Nhìn nét Hất (提) hất nhọn chéo lên trong bộ Băng (冫), bộ Thủy (氵) và bộ Tài gảy (扌) hệt như mũi cây ĐÒN XÓC vót nhọn để xóc gánh lúa! Từ hình ảnh đòn xóc 2 đầu, các cụ răn tránh thói "Lưỡng thiệt" (兩舌) nói hai lời chia rẽ!',
        dharmaNote:
          'Trong Thập Thiện Nghiệp (十善業), khẩu nghiệp nặng nề nhất cần tránh là Lưỡng thiệt (兩舌 — đòn xóc hai đầu đâm thọc xui nguyên giục bị). Học nét Hất sắc sảo trong thư pháp cũng là tự nhắc giữ lời nói ngay thẳng hòa hợp.',
        storyTitle: 'Nét Hất (提) Trong 氵 – 冫 – 扌 & Hình Tượng Võ Đòn Xóc / Lưỡng Thiệt',
        storyBody:
          'Nét Hất (提 / 挑 — tiếng Hán nghĩa là nhấc hất lên) xuất hiện ở nét cuối bộ Băng 2 chấm (冫), bộ Tam thủy 3 chấm (氵) và bộ Tài gảy (扌): hạ đầu bút mạnh ở phía trái dưới rồi vút nhẹ nhọn lên trên phải, trông sắc nét như đầu cây "đòn xóc" (vũ khí dân gian / nông cụ bằng tre gỗ vót nhọn hai đầu vừa dùng gánh bó mạ lúa vừa có thể tự vệ)! Cổ nhân mượn hình tượng cái đòn xóc hai đầu nhọn hoắt để ví kẻ "lưỡng thiệt" (兩舌 — nói xuôi bên này, nói ngược bên kia đâm thọc mọi người) mà răn mình tu khẩu nghiệp!',
        recallQuestion: 'Ba bộ thủ nào tiêu biểu nhất luôn kết thúc bằng NÉT HẤT (提 — vút chéo từ dưới trái lên trên phải)?',
        recallOptions: [
          'Bộ Băng (冫), bộ Thủy (氵) và bộ Tài gảy (扌)',
          'Bộ Nhân (亻), bộ Xích (彳) và bộ Khẩu (口)',
          'Bộ Mộc (木), bộ Thổ (土) và bộ Sơn (山)',
        ],
        recallCorrectIdx: 0,
      },
    ],
    conceptCards: [
      {
        title: 'Thuật Tán Chữ Cổ Truyền (散字) — Nhớ Mặt Chữ Bằng Thơ Vè & Cụm Ngữ Gợi Ý',
        hanziBadge: '孝 · 呈 · 想 · 相 · 將',
        hanViet: 'Bí quyết của các cụ Đồ xưa giúp thuộc mặt chữ trong nháy mắt',
        summary: 'Lưu ý: là "Thuật Tán Chữ" (tản chữ ra theo câu nhớ), không phải "thuật toán":',
        bullets: [
          'Chữ Hiếu (孝 = 土 + 丿 + 子): "Đất thì là đất bùn ao / Ai cắm cây sào sao lại chẳng ngay / Con ai mà đứng ở đây / Đứng thì chẳng đứng vịn ngay vào sào."',
          'Chữ Trình (呈 = 口 + 王): "Miệng trình Vua" (Khẩu ở trên, Vương ở dưới).',
          'Chữ Tưởng (想 = 相 + 心): "Tâm tưởng Tướng" (chữ Tương/Tướng 相 ở trên, bộ Tâm 心 ở dưới).',
          'Chữ Tương / Tướng Văn (相 = 木 + 目): Trèo lên cây (木) mở mắt (目) nhìn nhau → tương ái (相愛), tương tư (相思), Thủ tướng (首相), Thừa tướng (丞相).',
          'Chữ Tướng Võ (將 / 将 = 爿 + 爫/月 + 寸): Đại tướng quân (大將軍) và nghĩa "sẽ, đem" trong Tương lai (將來).',
          'Số từ + Lượng từ: Nhất khẩu (一口 — một miếng, một hớp, một ngụm).',
        ],
      },
      {
        title: '8 Nét Cơ Bản Trong Vĩnh Tự Bát Pháp (永字八法) & Khẩu Quyết Bút Lông',
        hanziBadge: '側勒努趯 · 策掠啄磔',
        hanViet: 'Trắc · Lặc · Nỗ · Địch · Sách · Lược · Trác · Kiệt',
        summary: 'Kỹ thuật cầm bút lông và nguyên tắc thẩm mỹ khi tập viết chữ Hán (xem khung mô phỏng tại Cảnh 03):',
        bullets: [
          'Nét Ngang (一 Lặc): Hạ bút tàng phong chấm đầu trái → kéo ngang hơi chếch nhẹ 2° giữ xương → hồi phong chấm giữ đầu phải (nét chấm 2 đầu).',
          'Nét Sổ & Quy tắc Ô Oai Nghi: Ngang bằng sổ thẳng ngay ngắn; giữ tinh thần "Xấu đều hơn tốt lỏi" — sự đồng đều nhịp nhàng tạo nên thần khí toàn chữ.',
          'Nét Hất (提 Sách): Xuất hiện ở bộ Băng (冫), Thủy (氵), Tài gảy (扌) — vút nhọn chéo từ dưới trái lên như mũi cây đòn xóc, nhắc răn giữ miệng tránh "Lưỡng thiệt" (đòn xóc hai đầu).',
          'Chữ Thư (書 = 聿 + 曰 / 书): tay cầm bút (聿) chép lời (曰) thành sách, cũng là chữ trong chức "Thư tả" (書寫).',
        ],
      },
    ],
    quotes: [
      {
        source: 'Ca Dao Thuật Tán Chữ Cổ Truyền — Chữ Hiếu (孝)',
        chuHan: '孝 ＝ 耂（土＋丿）＋ 子',
        phienAm: 'Đất thì là đất bùn ao / Ai cắm cây sào sao lại chẳng ngay / Con ai mà đứng ở đây / Đứng thì chẳng đứng vịn ngay vào sào.',
        dichNghia:
          'Bốn câu vè dân gian tách trọn từng nét của chữ Hiếu (孝): phần trên có bộ Thổ (土) và nét phẩy nghiêng (丿), phần dưới là chữ Tử (子) tượng trưng người con cõng đỡ cha mẹ.',
        teachingPoint:
          'Hình mẫu tiêu biểu cho phương pháp Thuật tán chữ (散字) biến việc học chữ Hán thành niềm vui thi ca.',
      },
    ],
    practiceTip:
      'Hãy sang Cảnh 03 của Bài 08 để trực tiếp xem và thực tập trên Khung Tập Viết Bút Lông (Nét Ngang chấm 2 đầu & 8 nét Vĩnh Tự Bát Pháp) trước khi tự viết ra giấy ô ly!',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // BÀI 09: CÁC NÉT GẬP · PHẨY · MÓC · XIÊN (NÉT 3–10) & TÂN XUẤT NGỤC · ĐH TỔNG HỢP · MẪU LIỄU HẠNH · NGUYỄN KHUYẾN
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'cac-net-gap-moc-phay-va-nguon-tich',
    code: 'Bài 09',
    shortTitle: 'Nét Gập Móc · Thơ Bác · Mẫu Nghi',
    title: 'Nét Gập – Phẩy – Móc – Xiên (Nét 3–10) & Điển Tích Tân Xuất Ngục, ĐH Tổng Hợp, Mẫu Liễu Hạnh, Nguyễn Khuyến',
    subtitle: 'Ngang gập (日/曰/月) · Ngang phẩy (又/登) · Ngang móc (冖/宀/冥) · Sổ gập (母/艮/良/長) · Sổ móc · Cong móc · Xiên móc Đồng hồ (我)',
    headerCalligraphy: '新出獄學登山 · 母儀',
    headerHanViet: 'Tân xuất ngục học đăng sơn · Mẫu nghi',
    sealLeft: '冥',
    sealRight: '母',
    overviewLead:
      'Nối tiếp kỹ thuật Nét Ngang chấm 2 đầu và Nét Hất đòn xóc, bài học hoàn thiện trọn bộ các nét gập – phẩy – móc – xiên từ nét thứ 3 đến nét thứ 10, gắn liền với bài thơ chữ Hán của Bác Hồ, lời răn tại Đại học Tổng hợp, Mẫu Liễu Hạnh và giai thoại Tam nguyên Nguyễn Khuyến.',
    overviewParagraphs: [
      'Ở nhóm nét 3–6: Nét 3 Ngang gập (橫折) tạo khung chữ Nhật (日), Viết (曰) và phần vỏ chữ Nguyệt (月); Nét 4 Ngang phẩy (橫撇) làm nên chữ Hữu (又 — khi lặp lại hay viết tắt bằng dấu lặp 々 hoặc nét tựa như chữ Nhân 人) và góc trái trên bộ Bát ngửa chữ Đăng (登 — gợi nhớ tuyệt thi "Tân xuất ngục học đăng sơn" 新出獄學登山 của Bác Hồ); Nét 5 Ngang móc (橫鉤) định hình bộ Mịch (冖 trùm đậy), bộ Miên (宀 mái nhà) và chữ Minh (冥 — U minh tối tăm, trái nghĩa Minh 明 sáng tỏ), dẫn tới câu răn kinh điển từ Minh Đạo Gia Huấn hồi thầy học Đại học Tổng hợp: "Thính thi như tủng (lung), vọng tự như manh" (聽詩如聳/聾，望字如盲 — Nghe thơ như điếc, nhìn chữ như mù)!',
      'Tiếp theo, Nét 6 Sổ gập (豎折) vẽ dáng người mẹ ôm con nhỏ trong chữ Mẫu (母 — tượng hình mẹ ôm giữ chữ Tử / hai bầu sữa nuôi con), tôn vinh phẩm hạnh Mẫu Nghi Thiên Hạ (母儀天下 — phân biệt rõ Nghi lễ 儀, Nghi ngờ 疑, Nghĩ 擬, Nghi hợp 宜) và thần tích Thánh Mẫu Liễu Hạnh (柳杏聖母) giáng sinh tại thôn Vân Cát / Văn Cát, phủ Kiến Hưng xưa (建興府雲葛鄉); kèm nhóm chữ Cấn (艮 quẻ Kinh Dịch), Lương (良 tốt đẹp), Trường/Trưởng/Tràng (長) với tích Tam nguyên Yên Đổ Nguyễn Khuyến đổi tên từ Thắng (勝 bộ Lực nhỏ) sang Khuyến (勸 bộ Lực lớn). Khép lại ở Nét 8 Sổ móc (小, 水), Nét 9 Cong móc (手 Thủ, 犬/犭 Khuyển) và Nét 10 Xiên móc (我 Ngã) viết theo phương pháp Đồng hồ từ 11 giờ kéo chéo xuống góc 4–5 giờ!',
    ],
    chars: [
      {
        id: 'b9-huu',
        char: '又',
        hanViet: 'Hữu',
        pinyin: 'yòu',
        shortMeaning: 'Lại nữa (Nét 4: Ngang phẩy 橫撇 · Ký hiệu lặp chữ 々)',
        isKey: false,
        streamCol: 0,
        orderIndex: 0,
        strokeRule: 'Nét Ngang phẩy (橫撇) viết trước, nét Mác (㇏) sau (2 nét)',
        radicals: [{ symbol: '又', name: 'Bộ Hựu (thứ 29)', meaning: 'Bàn tay phải cầm nắm — dùng chỉ hành động lặp lại' }],
        compounds: [
          { word: '又及 · 々', hanViet: 'Hựu cập · Dấu lặp', meaning: 'Lại nữa; khi chép tay lặp lại 2 chữ giống nhau hay viết tắt như chữ Hữu (又) / dấu nháy 々 trông thoáng tựa chữ Nhân (人)' },
        ],
        etymologyHook:
          'Nét đầu kéo ngang rồi gập phẩy chéo xuống (Ngang phẩy 橫撇), nét hai kéo mác sang phải → chữ Hữu (又)! Trong văn bản Hán Nôm chép tay, khi gặp từ láy như 日々 (nhật nhật) hay chữ lặp lại, người xưa thường viết ký hiệu lặp lại (々 / 〻) gọn như chữ Hữu nghiêng!',
        dharmaNote:
          'Học chữ Hán cũng như công phu hành trì: hôm nay ôn rồi mai lại ôn ("Nhật nhật tân, hựu nhật tân" 日日新，又日新), mỗi ngày làm mới tâm mình một lần.',
        storyTitle: 'Cách Viết Tắt Lặp Chữ (々 / 又) Trong Sổ Chép Tay Hán Nôm',
        storyBody:
          'Khi chép nhanh trên lớp hoặc đọc bản thảo Nho học xưa, gặp hai chữ giống nhau đứng liền (như 漸漸 tiệm tiệm, 處處 xứ xứ), các cụ thường không viết lại chữ thứ hai mà đặt chữ Hữu (又) hoặc ký hiệu trùng tự (々 — nhìn thoáng rất giống chữ Nhân 人 nghiêng) ngay bên dưới!',
        recallQuestion: 'Nét đầu tiên của chữ Hữu (又 — lặp lại) và góc trái trên chữ Đăng (登) là nét cơ bản gì?',
        recallOptions: [
          'Nét Ngang phẩy (橫撇 — kéo ngang rồi phẩy xiên xuống trái)',
          'Nét Sổ móc (豎鉤)',
          'Nét Hất (提)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b9-dang',
        char: '登',
        hanViet: 'Đăng',
        pinyin: 'dēng',
        shortMeaning: 'Lên cao, leo núi (Tân xuất ngục học đăng sơn 新出獄學登山)',
        isKey: true,
        streamCol: 0,
        orderIndex: 1,
        strokeRule: 'Bộ Bát ngửa (癶 — bắt đầu bằng Ngang phẩy 橫撇 bên trái) trước, Đậu (豆) dưới sau',
        radicals: [
          { symbol: '癶', name: 'Bộ Bát (thứ 105)', meaning: 'Hai bàn chân bước lên bậc thềm (góc trái là nét Ngang phẩy)' },
          { symbol: '豆', name: 'Bộ Đậu (thứ 151)', meaning: 'Đài lễ dâng tế trên cao' },
        ],
        compounds: [
          { word: '新出獄學登山', hanViet: 'Tân xuất ngục học đăng sơn', meaning: 'Bài thơ chữ Hán lừng danh của Bác Hồ: Mới ra tù tập leo núi' },
          { word: '登樓 · 登高', hanViet: 'Đăng lâu · Đăng cao', meaning: 'Bước lên lầu cao; leo lên đỉnh núi' },
        ],
        etymologyHook:
          'Đôi bàn chân (癶 — mở đầu bằng nét Ngang phẩy bên trái!) bước từng bậc lên đài cao (豆 Đậu) → chữ Đăng (登 = leo lên)!',
        dharmaNote:
          'Bậc hành giả rèn luyện thân tâm kiên trì như Bác Hồ vừa thoát cảnh lao tù thân còn yếu vẫn tập leo lên đỉnh Tây Phong Lĩnh (西風嶺): "Giang tâm như kính tịnh vô trần" — lòng sông như gương sáng chẳng chút bụi trần!',
        storyTitle: 'Tuyệt Tác "Tân Xuất Ngục Học Đăng Sơn" (新出獄學登山) Trong Nhật Ký Trong Tù',
        storyBody:
          'Tháng 9/1943, vừa được trả tự do sau hơn một năm tù đày tại Quảng Tây, đôi chân còn run yếu nhưng Chủ tịch Hồ Chí Minh vẫn ngày ngày tập leo núi rèn chí lực và đề bài thơ 4 câu cực kỳ hàm súc:\n「雲擁重山山擁雲，江心如鏡淨無塵。培塿(裴回)獨步西風嶺，遙望南天憶故人。」\n(Vân ủng trùng sơn, sơn ủng vân / Giang tâm như kính tịnh vô trần / Bồi hồi độc bộ Tây phong lĩnh / Dao vọng Nam thiên ức cố nhân — Mây ôm núi, núi ôm mây; lòng sông phẳng lặng như gương sạch bụi trần; dạo bước đỉnh Tây Phong mà hướng về trời Nam nhớ bạn cũ quê hương)!',
        recallQuestion: 'Bài thơ "Tân xuất ngục học đăng sơn" (新出獄學登山) của Bác Hồ có câu nào miêu tả sự thanh tịnh trong sáng như tâm thiền?',
        recallOptions: [
          'Giang tâm như kính, tịnh vô trần (江心如鏡淨無塵 — Lòng sông như gương sạch không chút bụi)',
          'Tù nhân xuất khứ hoặc vi quốc',
          'Bách hạnh hiếu vi tiên',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b9-minh',
        char: '冥',
        hanViet: 'Minh',
        pinyin: 'míng',
        shortMeaning: 'U minh, tối tăm (trái nghĩa Minh 明 — Nét Ngang móc 橫鉤 冖)',
        isKey: true,
        streamCol: 0,
        orderIndex: 2,
        strokeRule: 'Bộ Mịch (冖 — nét 2 là Ngang móc 橫鉤) trùm trên 日 và 六',
        radicals: [
          { symbol: '冖', name: 'Bộ Mịch (trùm che)', meaning: 'Tấm khăn đen trùm kín (chứa nét Ngang móc 橫鉤)' },
          { symbol: '日', name: 'Bộ Nhật', meaning: 'Mặt trời bị che khuất bên trong màn đêm' },
          { symbol: '六', name: 'Số Lục (sáu canh)', meaning: 'Sáu canh đêm tối mịt mùng' },
        ],
        compounds: [
          { word: '幽冥 · 冥如夜行', hanViet: 'U minh · Minh như dạ hành', meaning: 'Cõi tối tăm; không học hành thì mịt mờ như đi trong đêm tối' },
          { word: '聽詩如聾，望字如盲', hanViet: 'Thính thi như lung (tủng), vọng tự như manh', meaning: 'Nghe thơ như kẻ điếc, nhìn chữ như người mù (Minh Đạo Gia Huấn)' },
        ],
        etymologyHook:
          'Mặt trời (日) bị tấm màn đêm trùm kín bằng nét Ngang móc (冖) qua sáu canh dài (六) → chữ Minh (冥 = U minh TỐI TĂM), trái ngược hoàn toàn với Minh (明 = Nhật 月 + Nguyệt sáng rực)!',
        dharmaNote:
          'Trong lễ chẩn tế có "U minh giáo chủ Địa Tạng Vương Bồ-tát" (幽冥教主) — ánh sáng nguyện lực soi rọi tận cõi tối tăm nhất của si mê.',
        storyTitle: 'Kỷ Niệm Đại Học Tổng Hợp: "Thính Thi Như Lung, Vọng Tự Như Manh" (聽詩如聾，望字如盲)',
        storyBody:
          'Thầy kể lại một kỷ niệm khó quên thời sinh viên Khoa Ngữ văn Đại học Tổng hợp: buổi đầu vào lớp, vị Tiến sĩ – Giáo sư Hán văn không giảng lý thuyết dài dòng mà cầm phấn viết ngay mấy câu trích từ sách Minh Đạo Gia Huấn (明道家訓) lên bảng:\n「凡人不學，冥如夜行。聽詩如聳（聾），望字如盲！」\n(Phàm nhân bất học, minh như dạ hành. Thính thi như tủng/lung, vọng tự như manh — Người mà không học thì mù mịt (冥) như kẻ đi đêm; nghe đọc thơ mà chẳng hiểu thì như người điếc, ngước nhìn mặt chữ mà chẳng biết nghĩa thì khác nào kẻ mù!). Cả giảng đường hôm ấy nghe xong như bị "xát muối vào mặt", giật mình tỉnh thức và từ đó ai nấy dốc lòng khổ học nghiêm túc thành tài!',
        recallQuestion: 'Trong chữ 冥 (U minh — tối tăm) và bộ Mịch (冖), bộ Miên (宀), nét nằm ngang có móc nhọn xuống phía dưới ở bên phải gọi là nét gì?',
        recallOptions: [
          'Nét Ngang móc (橫鉤)',
          'Nét Ngang gập (橫折)',
          'Nét Xiên móc (斜鉤)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b9-mau',
        char: '母',
        hanViet: 'Mẫu',
        pinyin: 'mǔ',
        shortMeaning: 'Người mẹ ôm con (Nét 6: Sổ gập 豎折 · Mẫu nghi thiên hạ 母儀天下)',
        isKey: true,
        streamCol: 0,
        orderIndex: 3,
        strokeRule: 'Nét 1 là Sổ gập (豎折 𠃑), nét 2 là Ngang gập móc (𠃌), trong chấm/trụ mẹ ôm con',
        radicals: [{ symbol: '母', name: 'Bộ Mẫu (thứ 80)', meaning: 'Tượng hình dáng người mẹ quỳ ôm con nhỏ và hai bầu sữa nuôi nấng' }],
        compounds: [
          { word: '母儀天下', hanViet: 'Mẫu nghi thiên hạ', meaning: 'Người mẹ khuôn mẫu đức hạnh cho cả thiên hạ (khác Nghi nghi ngờ 疑 & Nghĩ 擬)' },
          { word: '柳杏聖母', hanViet: 'Thánh Mẫu Liễu Hạnh', meaning: 'Đức Đệ Nhất Thiên Tiên Quỳnh Hoa Liễu Hạnh Công Chúa tại Vân Cát (Văn Cát), phủ Kiến Hưng' },
        ],
        etymologyHook:
          'Nét đầu là Sổ gập (豎折 — xuống rồi gập ngang sang phải), nét hai bao lại thành khung ôm ấp người con nhỏ / bầu sữa nuôi con → chữ Mẫu (母 = người Mẹ)!',
        dharmaNote:
          'Từ tình mẫu tử thiêng liêng ấy hình thành khái niệm "Mẫu Nghi Thiên Hạ" (母儀天下) và tín ngưỡng thờ Mẫu bản địa Việt Nam hội tụ đức từ bi cứu khổ độ sinh.',
        storyTitle: 'Mẫu Nghi Thiên Hạ (母儀天下) & Tích Thánh Mẫu Liễu Hạnh Phủ Kiến Hưng – Vân Cát',
        storyBody:
          '• Phân biệt 4 chữ dễ lẫn âm "Nghi/Nghĩ": trong Mẫu Nghi Thiên Hạ (母儀天下) phải dùng chữ Nghi (儀 = bộ Nhân 亻 + chữ Nghĩa 義 — dáng vẻ, khuôn phép chuẩn mực); khác với Nghi ngờ (疑), Nghĩ ngợi / mô phỏng (擬 = bộ Tài gảy 扌 + chữ 疑), và Nghi hợp (宜 = bộ Miên 宀 + Thả 且).\n• Sự tích Thánh Mẫu Liễu Hạnh (第一天仙瓊花柳杏公主 — một trong Tứ Bất Tử Việt Nam): Lần giáng trần nổi danh gắn liền với cội nguồn Đạo Mẫu là vào năm Đinh Tỵ (1557), Ngài đầu thai làm nàng Giáng Tiên tại thôn Vân Cát (dân gian cũng quen gọi là Văn Cát 雲葛鄉), xã An Thái (nay là Kim Thái, huyện Vụ Bản), thuộc phủ Kiến Hưng (建興府) xưa — dựng nên quần thể Phủ Giầy uy linh, để lại gương hiếu nghĩa và đức độ "Mẫu nghi thiên hạ" chở che muôn dân!',
        recallQuestion: 'Trong cụm "Mẫu Nghi Thiên Hạ" (người mẹ chuẩn mực của thiên hạ), chữ "Nghi" bắt buộc viết chữ nào?',
        recallOptions: [
          '儀 (Nghi = Nhân đứng 亻 + Nghĩa 義 — khuôn mẫu, nghi lễ)',
          '疑 (Nghi trong nghi ngờ)',
          '宜 (Nghi trong tiện nghi, thích hợp)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b9-luong',
        char: '良',
        hanViet: 'Lương',
        pinyin: 'liáng',
        shortMeaning: 'Tốt đẹp, hiền lương (phân biệt với quẻ Cấn 艮 & chữ Trường 長)',
        isKey: false,
        streamCol: 1,
        orderIndex: 4,
        strokeRule: 'Chấm trên (丶) trước, khung Cấn (艮 — có nét Sổ hất 豎提) dưới sau',
        radicals: [
          { symbol: '丶', name: 'Nét chấm đầu', meaning: 'Ánh sáng thiện lương tỏa từ trên đỉnh' },
          { symbol: '艮', name: 'Bộ Cấn (thứ 138)', meaning: 'Một quẻ trong Bát Quái Kinh Dịch (quẻ Cấn = núi, dừng lại)' },
        ],
        compounds: [
          { word: '善良 · 良醫', hanViet: 'Thiện lương · Lương y', meaning: 'Hiền lành tốt đẹp; thầy thuốc giỏi (Không làm lương tướng thì làm lương y)' },
          { word: '長 (長/長/長)', hanViet: 'Trường · Trưởng · Tràng', meaning: 'Ba âm đọc: Trường (dài lâu), Trưởng (lớn lên, đứng đầu), Tràng (ruột, khoảng dài)' },
        ],
        etymologyHook:
          'Bỏ nét chấm trên đầu là bộ Cấn (艮 — quẻ Cấn trong Kinh Dịch 易經, dùng trong Thoái 退, Ngân 銀); đội thêm nét chấm thiện lành lên đỉnh thành chữ Lương (良 = tốt đẹp hiền lương)!',
        dharmaNote:
          'Đức Phật được tôn xưng là Đại Y Vương (大醫王 — bậc lương y trị lành bệnh tham sân si của muôn loài), và người cư sĩ giữ tâm thiện lương (善良) chính là nền tảng an lạc.',
        storyTitle: 'Quẻ Cấn (艮) – Chữ Lương (良) – Chữ Trường (長) & Danh Hiệu Tam Nguyên Nguyễn Khuyến',
        storyBody:
          '• Cặp hình giống: 艮 là Cấn (một quẻ trong 8 quẻ Kinh Dịch); thêm chấm trên thành 良 là Lương (tốt đẹp); còn 長 đọc 3 âm: Trường (dài), Trưởng (lớn lên, tôn trưởng), Tràng (ruột).\n• Giai thoại Tam Nguyên Yên Đổ Nguyễn Khuyến (三元安堵 · 阮勸): Thuở nhỏ cụ tên là Nguyễn Thắng (阮勝 — chứa bộ Lực 力 nhỏ bé ở góc dưới bên phải). Đỗ Giải nguyên thi Hương năm 1864 nhưng trượt thi Hội năm 1865, cụ quyết tâm đổi tên thành Nguyễn Khuyến (阮勸 — có bộ Lực 力 to lớn cả nửa bên phải) tự nhắc mình dốc toàn lực đèn sách! Quả nhiên năm 1871 cụ đỗ đầu luôn cả thi Hội (Hội nguyên) và thi Đình (Đình nguyên), thành bậc Tam Nguyên Yên Đổ lẫy lừng ("không liên trúng" vì thi Hương 1864 cách thi Hội – Đình 1871 bảy năm chứ không liền một mạch 3 kỳ cùng năm)!',
        recallQuestion: 'Vì sao cụ Nguyễn Thắng lại đổi tên thành Nguyễn Khuyến (阮勸) để rồi đỗ Tam Nguyên Yên Đổ?',
        recallOptions: [
          'Chữ Thắng (勝) chỉ có bộ Lực (力) nhỏ ở góc dưới, còn chữ Khuyến (勸) có bộ Lực (力) to lớn thể hiện quyết tâm dốc toàn lực học hành',
          'Vì chữ Khuyến có nhiều nét hơn chữ Thắng',
          'Để tránh trùng tên với nhà vua',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b9-khuon',
        char: '勸',
        hanViet: 'Khuyến',
        pinyin: 'quàn',
        shortMeaning: 'Khuyên bảo, dốc lực cố gắng (Bộ Lực 力 lớn — Nguyễn Khuyến 阮勸)',
        isKey: false,
        streamCol: 1,
        orderIndex: 5,
        strokeRule: 'Chữ Quán (雚) bên trái trước, bộ Lực (力) lớn bên phải sau',
        radicals: [
          { symbol: '雚', name: 'Chữ Quán', meaning: 'Con chim hạc cất tiếng vang (cùng phần trái chữ Quán 觀)' },
          { symbol: '力', name: 'Bộ Lực (thứ 19)', meaning: 'Sức mạnh lớn lao (viết to đứng cả vế phải, khác 力 nhỏ trong chữ Thắng 勝)' },
        ],
        compounds: [
          { word: '阮勸 · 三元', hanViet: 'Nguyễn Khuyến · Tam Nguyên', meaning: 'Cụ Tam Nguyên Yên Đổ (1835–1909) — từ Nguyễn Thắng (阮勝) đổi sang Nguyễn Khuyến' },
          { word: '勸善 · 勸買', hanViet: 'Khuyến thiện · Khuyến mãi', meaning: 'Khuyên làm điều lành; khuyến khích người mua (買)' },
        ],
        etymologyHook:
          'Chữ Quán (雚) cất lời khuyên nhủ kết hợp bộ Lực (力) mạnh mẽ đứng trọn bên phải → chữ Khuyến (勸)!',
        dharmaNote:
          'Mười đại nguyện Phổ Hiền có "Thỉnh chuyển Pháp luân" và "Khuyến thỉnh" — dùng lời ái ngữ khích lệ mọi người hướng về nẻo thiện.',
        storyTitle: 'Chữ Thắng (勝 — Lực Nhỏ) Sang Chữ Khuyến (勸 — Lực Lớn)',
        storyBody:
          'Nhìn cấu trúc hai chữ đặt cạnh nhau sẽ thấy ngay thâm ý của cổ nhân: trong chữ 勝 (Thắng), bộ Lực (力) chỉ chiếm một góc nhỏ phía dưới bên phải; sang chữ 勸 (Khuyến), bộ Lực (力) vươn dài thẳng đứng chiếm trọn nửa phải! Học chữ Hán không chỉ để đọc sách mà còn biết ý nghĩa sâu sắc gửi trong tên gọi.',
        recallQuestion: 'Hai chữ nào biểu trưng cho câu chuyện đổi tên tự nhắc nhở nỗ lực vượt bậc của Tam Nguyên Yên Đổ?',
        recallOptions: [
          'Nguyễn Thắng (阮勝 — bộ Lực nhỏ) đổi sang Nguyễn Khuyến (阮勸 — bộ Lực lớn)',
          'Nguyễn Văn đổi sang Nguyễn Võ',
          'Nguyễn Nhất đổi sang Nguyễn Nhị',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b9-khuyen',
        char: '犬',
        hanViet: 'Khuyển',
        pinyin: 'quǎn',
        shortMeaning: 'Loài thú trung thành (Nét 9: Cong móc 彎鉤 — 犬/犭/手)',
        isKey: false,
        streamCol: 1,
        orderIndex: 6,
        strokeRule: 'Khi biến hình thành bộ Khuyển bên trái (犭): phẩy, CONG MÓC (彎鉤) trục lưng, phẩy nhỏ',
        radicals: [
          { symbol: '犭', name: 'Bộ Khuyển phản (犭)', meaning: 'Nét lưng cong vồng có móc hướng lên là mẫu của nét Cong Móc (彎鉤)' },
        ],
        compounds: [
          { word: '手 · 犭 · 狐 · 猛', hanViet: 'Thủ · Bộ Khuyển (Hồ, Mãnh)', meaning: 'Nét Cong móc (彎鉤) nằm ở trục lưng chữ Thủ (手 — bàn tay) và bộ Khuyển (犭 chỉ muông thú)' },
        ],
        etymologyHook:
          'Nét số 9 Cong Móc (彎鉤) cong nhẹ như sống lưng dẻo dai của bàn tay nắm lại (手 Thủ) hay loài thú đang rướn mình (犭 bộ Khuyển — dùng trong các chữ thú như Hồ 狐, Lang 狼, Mãnh 猛; phân biệt với bộ Hổ 虍 trong chữ Hổ 虎)!',
        dharmaNote:
          'Triều đại nhà Lý và văn học Phật giáo có những câu chuyện cảm động về loài vật biết nghe kinh giữ chùa — muôn loài chúng sinh đều có Phật tánh.',
        storyTitle: 'Phân Biệt Sổ Móc (小 · 水) Với Cong Móc (手 · 犭) & Bộ Hổ (虎)',
        storyBody:
          '• Nét 8 Sổ Móc (豎鉤): lưng đi THẲNG tắp rồi mới bật móc nhọn (chữ Tiểu 小, chữ Thủy 水).\n• Nét 9 Cong Móc (彎鉤): lưng hơi CONG hình cánh cung dẻo mềm rồi móc lên (giữa chữ Thủ 手 bàn tay, và trục chính của bộ Khuyển 犭 dùng trong các chữ loài thú). Lưu ý chữ Hổ (虎 — cọp) dùng bộ Hổ (虍) riêng ở trên kết hợp đôi chân 儿 (cổ thể là 几), không viết chung với bộ Khuyển!',
        recallQuestion: 'Điểm khác nhau giữa Nét 8 Sổ Móc (trong 小, 水) và Nét 9 Cong Móc (trong 手, 犭) là gì?',
        recallOptions: [
          'Sổ móc kéo thẳng đứng rồi móc; Cong móc hơi uốn cong lưng cung mềm mại rồi móc lên',
          'Sổ móc viết từ phải sang trái',
          'Cong móc có bốn chấm lửa ở dưới',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b9-nga',
        char: '我',
        hanViet: 'Ngã',
        pinyin: 'wǒ',
        shortMeaning: 'Ta, cái tôi (Nét 10: Xiên móc 斜鉤 — Đồng hồ 11h → 4h30)',
        isKey: true,
        streamCol: 1,
        orderIndex: 7,
        strokeRule: 'Phương pháp Đồng hồ: Nét Xiên móc (斜鉤) đi chéo từ góc 11h xuống 4–5h rồi móc lên!',
        radicals: [
          { symbol: '手', name: 'Thủ biến thể (𠂇 + 亅)', meaning: 'Bàn tay cầm vũ khí bảo vệ thân mình' },
          { symbol: '戈', name: 'Bộ Qua (cây kích)', meaning: 'Chứa Nét 10 Xiên Móc (斜鉤) vươn chéo uy lực' },
        ],
        compounds: [
          { word: '無我 · 真我', hanViet: 'Vô ngã · Chân ngã', meaning: 'Tam pháp ấn: Vô thường – Khổ – Vô ngã; tự tánh chân thật không chấp ngã' },
        ],
        etymologyHook:
          'Tưởng tượng mặt chữ Ngã (我) nằm trong mặt đồng hồ vuông: nét Xiên móc (斜鉤) dài nhất của cây kích Qua (戈) khởi đầu ở vị trí 11 GIỜ, lướt chéo xuống góc 4–5 GIỜ rồi hất móc sắc sảo hướng lên trên!',
        dharmaNote:
          'Chữ Ngã (我) gồm bàn tay cầm cây qua (戈) giữ chặt lấy "cái tôi". Học Phật là biết buông cây vũ khí chấp thủ xuống để chứng ngộ lý Vô Ngã (無我), sống an nhiên tự tại.',
        storyTitle: 'Bí Quyết Mặt Đồng Hồ Cho Nét Xiên Móc (斜鉤): 11 Giờ Xuống 4–5 Giờ!',
        storyBody:
          'Rất nhiều người mới học viết chữ Ngã (我), chữ Quốc (國 — cây Qua 戈), chữ Thành (成), chữ Võ (武) bị nghiêng ngả hoặc ngắn cụt mất dáng. Thầy truyền khẩu quyết "Đồng hồ chữ Hán": chia ô vuông chữ thành mặt đồng hồ, đặt đầu bút nét Xiên móc ở hướng 11 giờ trên cao, lướt cong chéo thật dài xuống tận góc 4–5 giờ rồi bật móc nhọn hướng lên 12 giờ — nét xiên lập tức bung mở đầy khí phách!',
        recallQuestion: 'Theo "Phương pháp Đồng hồ" thầy hướng dẫn cho Nét 10 Xiên móc (斜鉤) trong chữ Ngã (我), đường bút đi theo hướng nào?',
        recallOptions: [
          'Từ khoảng 11 giờ trên cao lướt chéo xuống góc 4–5 giờ rồi bật móc lên',
          'Từ 9 giờ kéo ngang thẳng sang 3 giờ',
          'Từ 6 giờ đi thẳng lên 12 giờ',
        ],
        recallCorrectIdx: 0,
      },
    ],
    conceptCards: [
      {
        title: 'Tổng Kết 4 Nét Mới (Nét 3–10): Ngang Gập · Ngang Phẩy · Ngang Móc · Sổ Gập · Sổ Móc · Cong Móc · Xiên Móc',
        hanziBadge: '橫折 · 橫撇 · 橫鉤 · 豎折 · 斜鉤',
        hanViet: 'Hoàn thiện bảng nét cơ bản chữ Hán kèm phương pháp Đồng hồ',
        summary: 'Mỗi nét đi liền chữ mẫu chuẩn xác để nhìn là hạ bút đúng nhịp:',
        bullets: [
          'Nét 3 Ngang gập (橫折): Kéo ngang rồi gập vuông góc đi xuống → Nhật (日), Viết (曰), vỏ ngoài Nguyệt (月 — Ngang gập móc).',
          'Nét 4 Ngang phẩy (橫撇): Kéo ngang rồi gập phẩy xiên trái → Hữu (又 — lặp chữ viết tắt 々), góc trái trên Đăng (登 = 癶 + 豆).',
          'Nét 5 Ngang móc (橫鉤): Kéo ngang rồi móc nhọn xuống → bộ Mịch (冖), bộ Miên (宀), chữ Minh (冥 = tối tăm).',
          'Nét 6 Sổ gập (豎折): Kéo sổ xuống rồi gập ngang sang phải → chữ Mẫu (母 — mẹ ôm con).',
          'Nét 8 Sổ móc (豎鉤): Tiểu (小), Thủy (水) — lưng thẳng móc lên.',
          'Nét 9 Cong móc (彎鉤): Thủ (手), bộ Khuyển (犭 — các loài thú, khác bộ Hổ 虍 trong chữ 虎) — lưng cong cánh cung.',
          'Nét 10 Xiên móc (斜鉤): Ngã (我), Qua (戈) — theo "Mặt đồng hồ": từ 11 giờ kéo chéo xuống góc 4–5 giờ rồi bật móc!',
        ],
      },
      {
        title: 'Đôi Điều Tâm Đắc: Mẫu Nghi Thiên Hạ & Tam Nguyên Yên Đổ Nguyễn Khuyến',
        hanziBadge: '母儀天下 · 雲葛建興 · 阮勝→阮勸',
        hanViet: 'Mạch văn hóa Việt – Hán hòa quyện trong từng nét chữ',
        summary: 'Những điển tích thầy dặn tìm hiểu kỹ để làm giàu vốn văn hóa cho người học:',
        bullets: [
          'Mẫu Nghi Thiên Hạ (母儀天下): Người mẹ khuôn mẫu cho cả thiên hạ; lưu ý phân biệt Nghi khuôn phép (儀), Nghi ngờ (疑), Nghĩ / mô phỏng (擬) và Nghi hợp (宜). Gắn với sự tích Thánh Mẫu Liễu Hạnh (柳杏聖母) giáng trần tại thôn Vân Cát / Văn Cát, phủ Kiến Hưng xưa (建興府雲葛鄉 — Nam Định).',
          'Quẻ Cấn (艮 Kinh Dịch), Lương (良 tốt đẹp) & Trường/Trưởng/Tràng (長 ba âm đọc).',
          'Cụ Nguyễn Khuyến (阮勸, 1835–1909): Tam Nguyên Yên Đổ ("không liên trúng" — thi Hương 1864 Giải nguyên, thi Hội & Đình 1871 Hội nguyên + Đình nguyên). Sau khi trượt thi Hội 1865, cụ đổi tên từ Nguyễn Thắng (阮勝 — bộ Lực 力 nhỏ) sang Nguyễn Khuyến (阮勸 — bộ Lực 力 lớn) tự răn dốc sức học tập!',
        ],
      },
    ],
    quotes: [
      {
        source: 'Minh Đạo Gia Huấn (明道家訓) — Bài học đầu tiên tại Khoa Văn ĐH Tổng Hợp',
        chuHan: '凡人不學，冥如夜行；聽詩如聳（聾），望字如盲。',
        phienAm: 'Phàm nhân bất học, minh như dạ hành; Thính thi như tủng (lung), vọng tự như manh.',
        dichNghia:
          'Con người bình thường mà không chịu học hành thì tăm tối mịt mờ (冥) như kẻ đi trong đêm tối; nghe người ta ngâm thơ đọc sách thì đờ đẫn như người điếc, nhìn mặt chữ mà chẳng hiểu thì khác nào kẻ mù!',
        teachingPoint:
          'Câu răn sâu sắc khiến bao thế hệ học trò Hán Nôm bừng tỉnh dốc lòng tu dưỡng chữ nghĩa.',
      },
      {
        source: 'Nhật Ký Trong Tù (獄中日記) · Chủ tịch Hồ Chí Minh — "Tân xuất ngục học đăng sơn"',
        chuHan: '雲擁重山山擁雲，江心如鏡淨無塵。培塿獨步西風嶺，遙望南天憶故人。',
        phienAm: 'Vân ủng trùng sơn sơn ủng vân, Giang tâm như kính tịnh vô trần. Bồi hồi độc bộ Tây phong lĩnh, Dao vọng Nam thiên ức cố nhân.',
        dichNghia:
          'Mây ôm núi, núi ôm mây; lòng sông sáng như gương chẳng chút bụi trần. Bồi hồi dạo bước một mình trên đỉnh Tây Phong, ngoảnh trông về trời Nam nhớ bạn cũ cố hương.',
        teachingPoint:
          'Gắn liền chữ Đăng (登 — có nét Ngang phẩy 橫撇 ở góc trái trên) với khí phách ung dung thanh tịnh sau cơn gian khổ.',
      },
    ],
    practiceTip:
      'Hãy sang Cảnh 03 → Khung Tập Viết Bút Lông, bấm thử mục "Mặt Đồng Hồ Xiên Móc (我)" và các nét Ngang Gập (日) – Ngang Phẩy (又) – Ngang Móc (冖) – Sổ Gập (母) để quan sát góc đi của ngọn bút!',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // BÀI 10: CHỮ SỐ CỔ – ĐẠI TẢ (零壹貳參肆伍陸), THỦY LỤC CHƯ KHOA & ÂM DƯƠNG
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'chu-so-dai-ta-va-thuy-luc-chu-khoa',
    code: 'Bài 10',
    shortTitle: 'Số Tự 0–6 & Thủy Lục Chư Khoa',
    title: 'Hệ Thống Chữ Số Cổ – Đại Tả (零壹貳參肆伍陸), Thủy Lục Chư Khoa & Âm – Dương',
    subtitle: 'Cách viết nhiều biến thể từ số 0 đến số 6, chữ Số (數/数), Khoa (科 = 禾+斗), Thủy Lục Chư Khoa (水陸諸科) & cặp Âm Dương (陰陽)',
    headerCalligraphy: '水陸諸科 · 陰陽數',
    headerHanViet: 'Thủy Lục chư khoa · Âm Dương số',
    sealLeft: '陰',
    sealRight: '陽',
    overviewLead:
      'Trong kinh sách cổ, văn bia, khế ước và sớ điệp nhà chùa, các con số không chỉ viết theo lối đơn nét thường ngày mà còn dùng lối Cổ thể (thêm bộ Dặc/Qua 弋) và lối Đại Tả (大寫數字 — viết nét phức tạp trang trọng để tránh sửa xóa làm giả).',
    overviewParagraphs: [
      'Mở đầu bằng chữ Số / Sổ (數 / 数 — ghép bộ Mễ 米 + Nữ 女 + Phốc 攵 trong bản giản thể, hoặc cặp chữ 婁 + 攵 trong bản phồn thể) mang nghĩa định lượng hoặc "vài" khi đọc Sổ (như Sổ nhật 數日 vài ngày, Sổ niên 數年 vài năm). Số 0 là chữ Linh (零) đội bộ Vũ (雨 mưa — hiện tượng tự nhiên trời đất) gợi nét linh thiêng khi chèn đọc như 101 (Bách linh nhất 一百零一), 102. Tiếp đó từ 1 đến 6 hiện ra đầy đủ 2–4 biến thể từng chữ: Nhất (一 · 弌 · 壹), Nhị (二 · 弍 · 貳 · 貮), Tam (三 · 弎 · 參 · 叁), Tứ (四 · 肆), Ngũ (五 · 伍) và Lục (六 · 陸)!',
      'Đặc biệt ở cặp Số 6 chữ Lục (陸 = bộ Phụ/Ấp trái 阝 + 坴), chữ mang hai nghĩa lớn: số sáu và vùng đất liền / mặt đất (như Lục quân 陸軍, Lục địa 陸地). Chính chữ Lục này kết đôi với chữ Thủy (水 nước) làm nên đại lễ từ bi "Thủy Lục Chư Khoa" (水陸諸科 — bộ khoa cúng cứu độ chúng sinh cả dưới nước lẫn trên cạn cho việc Ứng phó đạo tràng 應赴道場). Và xét theo lý Dịch học: Thủy thuộc Âm (陰 = bộ Phụ 阝 + Kim 今 + Vân 云), Lục thuộc Dương (陽 = bộ Phụ 阝 + Nhật 日 + 一 + Vật 勿) — khép lại bài giảng trong sự hòa điệu Âm Dương viên mãn!',
    ],
    chars: [
      {
        id: 'b10-so',
        char: '數',
        hanViet: 'Số · Sổ · Sác',
        pinyin: 'shù / shǔ',
        shortMeaning: 'Số lượng · Vài (sổ nhật 數日 = vài ngày, không xác định)',
        isKey: true,
        streamCol: 0,
        orderIndex: 0,
        strokeRule: 'Trái (婁 / 娄 = Mễ + Nữ) trước, phải (Phốc 攵) sau',
        radicals: [
          { symbol: '婁', name: 'Chữ Lâu (mũ 串 trên 女)', meaning: 'Phồn thể gồm 2 khung có nét sổ xuyên trên bộ Nữ (女); giản thể là 米 + 女' },
          { symbol: '攵', name: 'Bộ Phốc (thứ 66)', meaning: 'Bàn tay cầm que tính đếm số liệu' },
        ],
        variants: [
          {
            glyph: '數',
            label: 'Chính thể Phồn thể (15 nét — Lâu 婁 + Phốc 攵)',
            structure: 'Phía trên chữ Nữ (女) có hai khung xếp chồng xuyên nét (串) + bộ Phốc (攵)',
            note: 'Chuẩn mực trong kinh sách và văn bia cổ Việt Nam.',
          },
          {
            glyph: '数',
            label: 'Giản thể & Tục tự rõ nét (13 nét — Mễ 米 + Nữ 女 + Phốc 攵)',
            structure: 'Bộ Mễ (米) ở trên + bộ Nữ (女) ở dưới bên trái + bộ Phốc (攵) bên phải',
            note: 'Rất dễ nhớ theo 3 bộ quen thuộc: Mễ – Nữ – Phốc!',
          },
        ],
        compounds: [
          { word: '數日 · 數年', hanViet: 'Sổ nhật · Sổ niên', meaning: 'Đọc là Sổ: vài ngày, vài năm (số lượng không xác định cụ thể)' },
          { word: '大寫數字', hanViet: 'Đại tả số tự', meaning: 'Hệ thống chữ số viết nét rậm trang trọng: 壹貳參肆伍陸' },
        ],
        etymologyHook:
          'Tay cầm que tính (攵 Phốc) đếm từng hạt gạo (米 Mễ) của người phụ nữ đảm đang (女 Nữ) → chữ Số (數/数)! Đọc SỔ mang nghĩa ước lượng "vài" (Sổ nhật 數日 = vài ngày)!',
        dharmaNote:
          'Trong 40 lời nguyện hay khoa nghi tụng niệm thường đọc "Số" (tính đếm công đức) và "Sổ" (vài phen, mấy độ) — nắm rõ hai âm đọc tránh dịch sai văn bản.',
        storyTitle: 'Số Không Linh Thiêng (零): Vì Sao 101 Đọc Là "Bách Linh Nhất"?',
        storyBody:
          'Số 0 trong chữ Hán cổ viết là Linh (零 = bộ Vũ 雨 mưa trên + chữ Lệnh 令 dưới): nghĩa gốc là hạt mưa nhỏ li ti còn đọng lại ở khoảng trống. Khi đếm vượt hàng trăm có số 0 chen giữa (như 101 一百零一, 102 一百零二), cổ nhân thêm chữ Linh (零) vào giữa — đồng âm với chữ Linh (靈 — linh thiêng, bộ Vũ 雨 cũng chỉ hiện tượng thiên nhiên mây mưa nhiệm mầu) nên dân gian bảo thêm chữ Linh vào cho vừa chính xác vừa linh thiêng!',
        recallQuestion: 'Cụm từ "Sổ nhật" (數日) và "Sổ niên" (數年) đọc theo nghĩa ước lượng mang ý nghĩa gì?',
        recallOptions: [
          'Vài ngày, vài năm (chỉ số lượng ít chưa xác định cụ thể)',
          'Một nghìn ngày, một vạn năm',
          'Ngày mồng một và ngày rằm',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b10-nhat-dai-ta',
        char: '壹',
        hanViet: 'Nhất',
        pinyin: 'yī',
        shortMeaning: 'Số 1 Đại tả (3 cách viết: 一 · 弌 · 壹)',
        isKey: false,
        streamCol: 0,
        orderIndex: 1,
        strokeRule: 'Trên (Sĩ 士) → Giữa (Mịch 冖) → Dưới (Đậu 豆)',
        radicals: [
          { symbol: '士', name: 'Bộ Sĩ (ngang trên dài)', meaning: 'Bậc kẻ sĩ ở trên cùng' },
          { symbol: '冖', name: 'Bộ Mịch', meaning: 'Nét ngang móc trùm che ở giữa' },
          { symbol: '豆', name: 'Bộ Đậu', meaning: 'Bát chân cao đựng lễ vật ở dưới cùng' },
        ],
        variants: [
          {
            glyph: '一',
            label: '1. Chữ Nhất thường (1 nét ngang)',
            structure: 'Một nét ngang đơn giản',
            note: 'Dùng thông thường hằng ngày.',
          },
          {
            glyph: '弌',
            label: '2. Cổ thể có bộ Dặc / Qua (4 nét — 弋 + 一)',
            structure: 'Nét móc vũ khí bộ Dặc (弋 — nhìn giống bộ Qua 戈) kết hợp với số 一',
            note: 'Cấu trúc đồng dạng với số 2 cổ (弍) và số 3 cổ (弎)!',
          },
          {
            glyph: '壹',
            label: '3. Đại tả trang trọng (12 nét — 士 + 冖 + 豆)',
            structure: 'Bộ Sĩ (士) ở trên + bộ Mịch (冖) ở giữa + bộ Đậu (豆) ở dưới',
            note: 'Chuyên dùng ghi tiền bạc, sắc phong, sớ điệp chống sửa 一 thành 二 hoặc 三!',
          },
        ],
        compounds: [{ word: '壹心 · 第一', hanViet: 'Nhất tâm · Đệ nhất', meaning: 'Một lòng thanh tịnh; bậc đứng đầu' }],
        etymologyHook:
          'Để không ai quẹt thêm nét biến Một (一) thành Hai (二) hay Mười (十), cổ nhân dùng chữ Đại tả Nhất (壹) = Sĩ (士) đội Mịch (冖) trên đài Đậu (豆), hoặc lối cổ 弌 ghép bộ Dặc (弋)!',
        dharmaNote:
          'Trên các lá sớ cầu an, điệp độ tăng và văn bia công đức cổ ở chùa Tùng Lâm, số năm, số tiền bạc cúng dường đều trang trọng viết bằng hệ chữ Đại tả (壹 · 貳 · 參) này.',
        storyTitle: 'Ba Cách Viết Số Một (一 · 弌 · 壹) Trong Văn Bản Cổ',
        storyBody:
          'Từ số 1 một gạch đơn sơ (一), nâng lên lối Triện – Lệ cổ thêm bộ Dặc (弋 — dáng móc chéo gần giống chữ Qua 戈) thành 弌; rồi lên văn thư tài chính hành chính thành chữ 壹 (Sĩ + Mịch + Đậu). Cả 3 chữ cùng đọc là Nhất!',
        recallQuestion: 'Chữ số 1 viết theo lối Đại tả trang trọng (壹) gồm những bộ nào xếp từ trên xuống dưới?',
        recallOptions: [
          'Bộ Sĩ (士) trên + bộ Mịch (冖) giữa + bộ Đậu (豆) dưới',
          'Bộ Nhân (亻) + bộ Ngũ (五)',
          'Bộ Trường (長) + bộ Duật (聿)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b10-nhi-dai-ta',
        char: '貳',
        hanViet: 'Nhị',
        pinyin: 'èr',
        shortMeaning: 'Số 2 Đại tả (4 cách viết: 二 · 弍 · 貳 · 貮)',
        isKey: false,
        streamCol: 0,
        orderIndex: 2,
        strokeRule: 'Viết nhị/bối (二 + 貝) trong khung ôm Dặc (弋)',
        radicals: [
          { symbol: '弋', name: 'Bộ Dặc (gần giống Qua 戈)', meaning: 'Khung móc chéo bao ngoài' },
          { symbol: '二', name: 'Số Nhị', meaning: 'Hai nét ngang chỉ số 2' },
          { symbol: '貝', name: 'Bộ Bối (tiền vỏ sò)', meaning: 'Biểu thị giá trị tiền tài không được tẩy xóa' },
        ],
        variants: [
          {
            glyph: '二',
            label: '1. Chữ Nhị thường (2 nét ngang)',
            structure: 'Hai nét ngang trên ngắn dưới dài',
            note: 'Dùng đếm số thường nhật.',
          },
          {
            glyph: '弍',
            label: '2. Cổ thể có bộ Dặc (5 nét — 弋 + 二)',
            structure: 'Khung bộ Dặc (弋) + hai nét ngang (二)',
            note: 'Cặp bài trùng với 弌 (1) và 弎 (3).',
          },
          {
            glyph: '貳',
            label: '3. Đại tả chuẩn (12 nét — 弋 + 二 + 貝)',
            structure: 'Bộ Dặc (弋) bao trên hai nét (二) ở giữa và bộ Bối (貝 — tiền bạc) ở dưới',
            note: 'Nhìn thoáng hay thấy chữ 弋 bên trên/ngoài và chữ Bối 貝 bên dưới.',
          },
          {
            glyph: '貮',
            label: '4. Dị thể Nhị Đại tả (12 nét — 二 trên 弋 + 貝 dưới)',
            structure: 'Hai nét ngang (二) đặt lên trên khung Dặc (弋) và bộ Bối (貝)',
            note: 'Gặp phổ biến trong sắc phong, gia phả và văn bản in khắc gỗ thời Nguyễn.',
          },
        ],
        compounds: [{ word: '貳心 · 不貳', hanViet: 'Nhị tâm · Bất nhị', meaning: 'Hai lòng; Pháp môn Bất Nhị (Không Hai)' }],
        etymologyHook:
          'Bốn dáng số Hai: 二 (thường) → 弍 (thêm 弋) → 貳 (thêm tiền vỏ sò 貝 dưới, 弋 bao ngoài) → 貮 (2 nét gạch chuyển lên trên chữ 弋 + 貝)!',
        dharmaNote:
          'Bốn cách viết đều quy về một nghĩa Nhị (二). Hiểu hết các dị thể giúp đọc sớ điệp và gia phả cổ không bị lúng túng trước các chữ 弍 hay 貮.',
        storyTitle: 'Điểm Nhấn Bộ Dặc (弋) & Bộ Bối (貝) Trong Số Đếm Cổ',
        storyBody:
          'Cổ nhân cực khéo khi dùng bộ Bối (貝 — vỏ sò dùng làm tiền tệ thượng cổ) ghép vào số Nhị thành chữ 貳 (và dị thể 貮): đã đụng đến sổ sách tiền bạc công đức thì phải viết đủ 12 nét để tuyệt đối minh bạch!',
        recallQuestion: 'Trong các cách viết chữ Nhị Đại tả (貳 / 貮), bộ thủ nào nằm ở phía dưới để biểu trưng cho giá trị tài chính cần minh bạch?',
        recallOptions: ['Bộ Bối (貝 — tiền vỏ sò)', 'Bộ Hiệt (頁 — cái đầu)', 'Bộ Kiến (見 — nhìn thấy)'],
        recallCorrectIdx: 0,
      },
      {
        id: 'b10-tam-dai-ta',
        char: '參',
        hanViet: 'Tam · Tham · Sâm',
        pinyin: 'sān / cān / shēn',
        shortMeaning: 'Số 3 Đại tả (4 cách viết: 三 · 弎 · 參 · 叁)',
        isKey: false,
        streamCol: 0,
        orderIndex: 3,
        strokeRule: 'Trên (3 bộ Tư 厶厶厶) → Giữa (人/大) → Dưới (Sam 彡)',
        radicals: [
          { symbol: '厶', name: 'Ba bộ Tư (厶厶厶 = 厽)', meaning: 'Ba chòm sao Sâm xếp thành hình tam giác' },
          { symbol: '人', name: 'Chữ Nhân / Đại (大)', meaning: 'Con người ngước nhìn sao trời' },
          { symbol: '彡', name: 'Bộ Sam (3 nét phẩy)', meaning: 'Ba tia sáng chiếu rọi xuống dưới' },
        ],
        variants: [
          {
            glyph: '三',
            label: '1. Chữ Tam thường (3 nét ngang)',
            structure: 'Ba gạch ngang Thiên – Nhân – Địa',
            note: 'Thông dụng hằng ngày.',
          },
          {
            glyph: '弎',
            label: '2. Cổ thể có bộ Dặc (6 nét — 弋 + 三)',
            structure: 'Bộ Dặc (弋) + ba nét ngang (三)',
            note: 'Khớp bộ ba cổ tự 弌 – 弍 – 弎.',
          },
          {
            glyph: '參',
            label: '3. Đại tả Phồn thể (11 nét — 厽 + 人 + 彡)',
            structure: 'Ba chữ Tư (厶厶厶) xếp trên đầu + Nhân (人) + 3 nét phẩy Sam (彡)',
            note: 'Còn đọc Tham trong Tham thiền (參禪), Tham vấn; đọc Sâm trong Nhân sâm (人參).',
          },
          {
            glyph: '叁',
            label: '4. Đại tả Giản thể / Tục tự (8 nét — 厶 + 大 + 三)',
            structure: 'Một chữ Tư (厶) ở trên + chữ Đại (大) ở giữa + 3 gạch (三) ở dưới',
            note: 'Dạng rút gọn tự nhiên của 參 mà thầy viết song song trên bảng!',
          },
        ],
        compounds: [{ word: '參禪 · 參考', hanViet: 'Tham thiền · Tham khảo', meaning: 'Đọc là Tham: tham cứu thiền học, đối chiếu tham khảo' }],
        etymologyHook:
          'Nhớ trọn 4 dáng số Ba: 三 (3 gạch) → 弎 (3 gạch + 弋) → 參 (3 chữ Tư 厶 trên đầu + 人 + 彡) → 叁 (1 chữ Tư 厶 + chữ Đại 大 + 3 gạch)!',
        dharmaNote:
          'Chữ Tam đại tả 參 cũng chính là chữ THAM trong "Tham thiền" (參禪), "Tham học" (參學) — ba ngôi sao sáng soi đường cho kẻ sĩ tầm đạo.',
        storyTitle: 'Đa Âm Chữ 參: Tam (Số 3) – Tham (Tham Thiền) – Sâm (Nhân Sâm)',
        storyBody:
          'Cùng một mặt chữ 參 (gồm 3 chữ Tư 厶 ở trên), khi ghi số trang trọng trên văn bản đọc là Tam (số 3); khi ghép với Thiền định đọc là Tham (Tham thiền 參禪, Tham kiến 參見); khi gọi tên vị thuốc quý mọc rễ thành hình người đọc là Nhân sâm (人參)!',
        recallQuestion: 'Biến thể số 3 Đại tả nào có cấu tạo gồm 1 chữ Tư (厶) ở trên, chữ Đại (大) ở giữa và ba nét ngang ở dưới?',
        recallOptions: ['叁 (giản lược từ chữ 參 có 3 chữ Tư 厶 trên đầu)', '弎 (có bộ Dặc 弋)', '肆 (số 4)'],
        recallCorrectIdx: 0,
      },
      {
        id: 'b10-tu-dai-ta',
        char: '肆',
        hanViet: 'Tứ',
        pinyin: 'sì',
        shortMeaning: 'Số 4 Đại tả (Trường 長 dài + Duật 聿 bút) · Phóng tứ (放肆)',
        isKey: false,
        streamCol: 1,
        orderIndex: 4,
        strokeRule: 'Bộ Trường (镸/長) bên trái trước, bộ Duật (聿) bên phải sau',
        radicals: [
          { symbol: '長', name: 'Bộ Trường (thứ 168)', meaning: 'Dài lâu (giản/hẹp thành 镸 khi đứng trái)' },
          { symbol: '聿', name: 'Bộ Duật (cây bút)', meaning: 'Ngọn bút phóng rộng ra không gò bó' },
        ],
        variants: [
          { glyph: '四', label: '1. Chữ Tứ thường (5 nét)', structure: 'Khung 囗 + 儿', note: 'Dùng đếm thông thường.' },
          { glyph: '肆', label: '2. Tứ Đại tả (13 nét — 長 + 聿)', structure: 'Bộ Trường (镸 — dài) + bộ Duật (聿 — bút)', note: 'Nghĩa là số 4 (Đại tả), hoặc phóng túng buông thả (Phóng tứ 放肆).' },
        ],
        compounds: [
          { word: '放肆', hanViet: 'Phóng tứ', meaning: 'Buông thả bừa bãi, không giữ phép tắc (trái với oai nghi)' },
          { word: '肆聖 · 肆諦', hanViet: 'Tứ Thánh Đế (viết trang trọng)', meaning: 'Dùng thay 四 trên sớ điệp trang nghiêm' },
        ],
        etymologyHook:
          'Ghép bộ Trường (長 — dài ra) với bộ Duật (聿 — cây bút phóng rộng) → chữ Tứ (肆): vừa là SỐ BỐN trang trọng, vừa mang nghĩa PHÓNG TỨ (buông thả)!',
        dharmaNote:
          'Kinh Phật răn hàng Sa-di không được "phóng tứ" (放肆 — buông lung sáu căn theo trần cảnh), phải thu nhiếp thân tâm trong giới luật.',
        storyTitle: 'Chữ Ngũ Đại Tả (伍) Ngay Sau Tứ (肆)',
        storyBody:
          'Từ số 4 (四 / 肆) sang số 5: chữ Ngũ thường là 五, còn chữ Ngũ Đại tả thêm bộ Nhân đứng (亻) ở bên trái thành 伍 (gồm 5 người đứng thành hàng một — nên có nghĩa thứ hai là HÀNG NGŨ 行伍, đội ngũ)!',
        recallQuestion: 'Chữ Tứ Đại tả (肆) ghép từ hai bộ nào và ngoài số 4 còn có nghĩa mở rộng gì?',
        recallOptions: [
          'Bộ Trường (長 — dài) + bộ Duật (聿 — bút) → còn nghĩa là "phóng tứ" (buông thả)',
          'Bộ Nhân (亻) + chữ Ngũ (五) → còn nghĩa là hàng ngũ',
          'Bộ Phụ (阝) + chữ Thổ (土) → còn nghĩa là mặt đất',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b10-luc-dai-ta',
        char: '陸',
        hanViet: 'Lục',
        pinyin: 'lù / liù',
        shortMeaning: 'Số 6 Đại tả · Đất liền (Lục quân 陸軍 · Thủy Lục Chư Khoa 水陸諸科)',
        isKey: true,
        streamCol: 1,
        orderIndex: 5,
        strokeRule: 'Bộ Phụ / Ấp trái (阝) trước, phần phải (坴) sau',
        radicals: [
          { symbol: '阝', name: 'Bộ Phụ (阜 — ấp trái)', meaning: 'Gò đất cao (biểu thị đất đai rộng lớn)' },
          { symbol: '坴', name: 'Chữ Lục cổ (土 + 儿 + 土)', meaning: 'Từng gò đất cao ráo bằng phẳng chồng lên nhau' },
        ],
        variants: [
          { glyph: '六', label: '1. Chữ Lục thường (4 nét)', structure: '亠 + 八', note: 'Số đếm sáu thông dụng.' },
          { glyph: '陸', label: '2. Lục Đại tả (11 nét — 阝 + 坴)', structure: 'Bộ Phụ (阝 bên trái) + gò đất (坴)', note: 'Hai nghĩa chính: SỐ SÁU trang trọng và ĐẤT LIỀN (mặt đất).' },
        ],
        compounds: [
          { word: '水陸諸科', hanViet: 'Thủy Lục Chư Khoa', meaning: 'Các khoa cúng Phật giáo cứu độ chúng sinh cả dưới nước (水) lẫn trên cạn (陸)' },
          { word: '陸軍 · 陸地', hanViet: 'Lục quân · Lục địa', meaning: 'Quân đội trên bộ; vùng đất liền (đối với hải dương)' },
        ],
        etymologyHook:
          'Gò đất cao (阝 bên trái) nối liền từng tầng đất bằng phẳng (坴) → chữ Lục (陸): vừa làm số SÁU Đại tả (六/陸), vừa chỉ MẶT ĐẤT (Lục địa, Lục quân, và Pháp hội Thủy Lục)!',
        dharmaNote:
          'Thủy Lục Chư Khoa (水陸諸科) — đại trai đàn bắt đầu từ thời Lương Võ Đế kết hợp Thiền sư Chí Công và các Tổ Việt Nam như Thiền sư Chân Nguyên biên soạn: thỉnh triệu, phát tấu, sái tịnh, thí thực cam lồ cho muôn loài dưới nước (水) lẫn trên cạn (陸) cùng thoát khổ siêu sinh!',
        storyTitle: 'Chữ Khoa (科 = Bộ Hòa 禾 + Bộ Đấu 斗) Trong "Thủy Lục Chư Khoa"',
        storyBody:
          'Nhìn kỹ chữ Khoa (科): bên trái không phải chữ Thổ có 2 chấm mà chính là bộ Hòa (禾 — cây lúa: trên cùng có 1 nét phẩy nhỏ góc trái trên đặt lên chữ Mộc 木!), bên phải là bộ Đấu (斗 — cái đấu để đong thóc lúa: 2 chấm + ngang + sổ thẳng)! Ngày xưa đong lúa thành từng phần rành mạch gọi là Khoa (科 — khoa mục, khoa học, và các bài khoa cúng phân mục trong Thủy Lục Chư Khoa 水陸諸科)!',
        recallQuestion: 'Trong cụm từ nghi lễ Phật giáo "Thủy Lục Chư Khoa" (水陸諸科), chữ Lục dùng chữ 陸 (bộ Phụ 阝) mang ý nghĩa gì?',
        recallOptions: [
          'Mặt đất, đất liền (cứu độ hết thảy chúng sinh cả dưới NƯỚC 水 lẫn trên CẠN 陸)',
          'Số sáu mươi',
          'Màu xanh lục của lá cây',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b10-am',
        char: '陰',
        hanViet: 'Âm',
        pinyin: 'yīn',
        shortMeaning: 'Phần Âm (Thủy là Âm — bộ Phụ 阝 + chữ Kim 今 + chữ Vân 云)',
        isKey: true,
        streamCol: 1,
        orderIndex: 6,
        strokeRule: 'Bộ Phụ (阝) trước, chữ Kim (今) trên chữ Vân (云) sau',
        radicals: [
          { symbol: '阝', name: 'Bộ Phụ (阜 — sườn núi)', meaning: 'Sườn núi hướng Bắc khuất ánh nắng (nơi bóng râm mát)' },
          { symbol: '今', name: 'Chữ Kim (nay)', meaning: 'Tụ hội ngay hiện tại (phần trên chữ 侌)' },
          { symbol: '云', name: 'Chữ Vân (mây)', meaning: 'Đám mây dày che khuất vầng mặt trời' },
        ],
        compounds: [
          { word: '陰陽', hanViet: 'Âm Dương', meaning: 'Hai khí vận hành vũ trụ (Thủy thuộc Âm, Lục địa/Lửa/Mặt trời thuộc Dương)' },
          { word: '光陰', hanViet: 'Quang âm', meaning: 'Ánh sáng và bóng râm → thời gian trôi nhanh như bóng câu qua cửa sổ' },
        ],
        etymologyHook:
          'Sườn núi râm mát (阝) có mây dày (云 Vân) đang tụ lại (今 Kim) che ánh nắng → chữ Âm (陰)! Trong đối ứng Thủy – Lục: Thủy (水 nước) mang tính nhu hòa lắng xuống nên thuộc ÂM!',
        dharmaNote:
          'Trong Mộc Bản Cảnh Sách nhắc "Quang âm (光陰) như điện chớp": ánh sáng (Quang) và bóng tối (Âm) thay phiên nhau từng ngày, nhắc người tu chớ để ngày tháng trôi qua uổng phí.',
        storyTitle: 'Giải Mã Hai Chữ Thầy Ghi Ở Cuối Bảng: Âm (陰) & Dương (陽)',
        storyBody:
          'Nhìn kỹ cấu tạo để nhận ra ngay cặp chữ Âm – Dương dù viết cổ kính:\n• Chữ Âm (陰): bên trái là bộ Phụ (阝 — 2 nét uốn tai bên trái), bên phải trên là chữ Kim (今), dưới là chữ Vân (云 — mây).\n• Chữ Dương (陽): bên trái cũng bộ Phụ (阝), bên phải trên là chữ Nhật (日 — mặt trời), giữa nét ngang (一), dưới là chữ Vật (勿 — tia nắng tỏa chiếu)!\nMặt trời khuất sau mây ở triền bắc là Âm (陰); mặt trời rực rỡ chiếu xuống triền nam là Dương (陽)!',
        recallQuestion: 'Chữ Âm (陰) gồm bộ Phụ (阝) bên trái ghép với hai chữ nào xếp chồng lên nhau ở bên phải?',
        recallOptions: [
          'Chữ Kim (今) ở trên + chữ Vân (云 — mây) ở dưới',
          'Chữ Nhật (日 — mặt trời) ở trên + chữ Vật (勿) ở dưới',
          'Bộ Hòa (禾) + bộ Đấu (斗)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b10-duong',
        char: '陽',
        hanViet: 'Dương',
        pinyin: 'yáng',
        shortMeaning: 'Phần Dương (Lục là Dương — bộ Phụ 阝 + Nhật 日 + 一 + Vật 勿)',
        isKey: true,
        streamCol: 1,
        orderIndex: 7,
        strokeRule: 'Bộ Phụ (阝) trước, chữ Nhật (日) → Nhất (一) → Vật (勿) sau',
        radicals: [
          { symbol: '阝', name: 'Bộ Phụ (阜 — sườn núi)', meaning: 'Sườn núi hướng Nam đón trọn ánh nắng ấm áp' },
          { symbol: '旦', name: 'Nhật (日) + Nhất (一)', meaning: 'Mặt trời nhô cao trên đường chân trời' },
          { symbol: '勿', name: 'Chữ Vật (tia nắng tỏa)', meaning: 'Những tia nắng rực rỡ phóng xuống mặt đất' },
        ],
        compounds: [
          { word: '陰陽調和', hanViet: 'Âm dương điều hòa', meaning: 'Thủy (Âm) – Lục (Dương) giao hòa, âm siêu dương thái' },
          { word: '太陽 · 重陽', hanViet: 'Thái dương · Trùng dương', meaning: 'Mặt trời; tiết Trùng dương (mồng 9 tháng 9)' },
        ],
        etymologyHook:
          'Bên triền núi sáng (阝), mặt trời (日) vươn lên đường chân trời (一) tỏa muôn tia nắng ấm (勿) xuống mặt đất (Lục 陸) → chữ Dương (陽)!',
        dharmaNote:
          'Mỗi đại lễ Thủy Lục Chư Khoa đều hướng tới mục tiêu "Âm siêu Dương thái" (陰超陽泰) — người quá cố nơi u minh được siêu thoát, người hiện tại dương gian được bình an thanh thái.',
        storyTitle: 'Sự Hòa Điệu Âm – Dương Trong Ngôn Ngữ Và Nghi Lễ',
        storyBody:
          'Từ sự đối ứng Thủy (水 — thuộc Âm 陰) và Lục (陸 — mặt đất, thuộc Dương 陽), ta thấy văn tự Hán không phải những nét vẽ vô hồn mà là cả một triết lý Âm Dương thống nhất: cùng chung bộ Phụ (阝 — triền đồi), một bên mây che (今+云 = 陰), một bên mặt trời rạng (日+一+勿 = 陽)!',
        recallQuestion: 'Chữ Dương (陽) gồm bộ Phụ (阝) bên trái ghép với phần bên phải (昜) gồm những thành phần nào?',
        recallOptions: [
          'Chữ Nhật (日 — mặt trời) + nét ngang (一) + chữ Vật (勿 — tia nắng)',
          'Chữ Kim (今) + chữ Vân (云)',
          'Bộ Mễ (米) + bộ Nữ (女)',
        ],
        recallCorrectIdx: 0,
      },
    ],
    conceptCards: [
      {
        title: 'Bảng Tra Đầy Đủ Chữ Số 0–6: Thường – Cổ Thể (弋) – Đại Tả (大寫數字)',
        hanziBadge: '零 · 壹 · 貳 · 參 · 肆 · 伍 · 陸',
        hanViet: 'Hệ thống số tự dùng trên văn bia, sắc phong & sớ điệp chùa Việt',
        summary: 'Đối chiếu trọn vẹn từng biến thể thầy giảng trên lớp (bao gồm cả số 5 chữ Ngũ 五/伍):',
        bullets: [
          'Số đếm / Số lượng: 數 (Phồn: 婁 + Phốc 攵) / 数 (Giản: Mễ 米 + Nữ 女 + Phốc 攵). Đọc Sổ = vài (Sổ nhật 數日 vài ngày).',
          'Số 0 — Linh (零 = Vũ 雨 + Lệnh 令): hiện tượng trời đất (bộ Vũ 雨), cho vào như 101 (一百零一), 102 để rành mạch và linh thiêng.',
          'Số 1 — Nhất (3 dạng): 一 (thường) · 弌 (thêm 弋) · 壹 (Đại tả: 士 + 冖 + 豆).',
          'Số 2 — Nhị (4 dạng): 二 (thường) · 弍 (thêm 弋) · 貳 (弋 + 二 + 貝) · 貮 (二 ở trên 弋 + 貝 ở dưới).',
          'Số 3 — Tam (4 dạng): 三 (thường) · 弎 (thêm 弋) · 參 (3 Tư 厶厶厶 + 人 + 彡) · 叁 (1 Tư 厶 + 大 + 三).',
          'Số 4 — Tứ (2 dạng): 四 (thường) · 肆 (Trường 長 dài + Duật 聿 bút — nghĩa số 4 hoặc phóng tứ 放肆).',
          'Số 5 — Ngũ (2 dạng): 五 (thường) · 伍 (Nhân đứng 亻 + Ngũ 五 — nghĩa số 5 hoặc hàng ngũ 行伍).',
          'Số 6 — Lục (2 dạng): 六 (thường) · 陸 (Phụ 阝 + 坴 — nghĩa số 6 hoặc mặt đất: Lục quân 陸軍, Thủy Lục 水陸).',
        ],
      },
      {
        title: 'Thủy Lục Chư Khoa (水陸諸科) & Cặp Chữ Âm – Dương (陰 · 陽)',
        hanziBadge: '水陸諸科 · 科(禾+斗) · 陰(阝今云) · 陽(阝旦勿)',
        hanViet: 'Giải mã cấu tạo chữ Khoa và đối ứng Thủy (Âm) – Lục (Dương)',
        summary: 'Kết nối giữa chữ số học đường và nghi lễ ứng phó đạo tràng nhà chùa:',
        bullets: [
          'Thủy Lục Chư Khoa (水陸諸科 — Đại pháp hội Thủy Lục khởi từ thời Lương Võ Đế & Thiền sư Chí Công, tại Việt Nam do Thiền sư Chân Nguyên và chư Tổ biên soạn hoàn chỉnh): các khoa cúng thỉnh Phật, phát tấu, triệu linh, giải kết, Mông Sơn thí thực cứu độ muôn loài cả dưới nước (水) lẫn trên đất liền (陸).',
          'Chữ Khoa (科): Bên trái là bộ Hòa (禾 — trên đỉnh có nét phẩy nhỏ đặt trên chữ Mộc 木, chú ý tránh nhầm chữ Thổ!) + bên phải là bộ Đấu (斗 — cái đấu đong thóc lúa).',
          'Thủy thuộc Âm — 陰 (bộ Phụ 阝 + chữ Kim 今 trên chữ Vân 云); Lục thuộc Dương — 陽 (bộ Phụ 阝 + chữ Nhật 日 trên nét Nhất 一 và chữ Vật 勿) → cùng hòa hợp để "Âm siêu Dương thái" (陰超陽泰)!',
        ],
      },
    ],
    quotes: [
      {
        source: 'Pháp Hội Thủy Lục Đại Trai Đàn (水陸大齋壇) — Tôn Chỉ Cứu Độ Cả Thủy & Lục',
        chuHan: '上報四重恩，下濟三塗苦；水陸諸科，冥陽兩利。',
        phienAm: 'Thượng báo tứ trọng ân, hạ tế tam đồ khổ; Thủy Lục chư khoa, minh dương lưỡng lợi.',
        dichNghia:
          'Trên báo đền bốn ân sâu nặng (như đã học ở Bài 05), dưới cứu tế muôn loài khổ đau ba đường ác; mở bày Thủy Lục chư khoa khiến cả cõi U minh (陰) và Dương thế (陽) đều trọn vẹn lợi lạc.',
        teachingPoint:
          'Nối liền mạch kiến thức từ Tứ Trọng Ân (Bài 05) đến chữ Minh (冥 — Bài 09) và Thủy Lục Chư Khoa · Âm Dương (Bài 10)!',
      },
    ],
    practiceTip:
      'Hãy viết đối xứng 2 hàng vào vở: Hàng 1 (số thường) 一 二 三 四 五 六; Hàng 2 (Đại tả) 壹 貳 參 肆 伍 陸 — kèm hai chữ đối ứng 陰 (阝 + 今 + 云) và 陽 (阝 + 日 + 一 + 勿)!',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // BÀI 11: SỐ TỰ 7–8–9–10 · BÁCH THIÊN VẠN ỨC TRIỆU TỶ & 3 DẠNG BỘ THẢO
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'so-7-den-ty-va-bo-thao',
    code: 'Bài 11',
    shortTitle: 'Số 7–Tỷ & Bộ Thảo (艹)',
    title: 'Số Đếm Cổ – Đại Tả Từ 7 Đến Tỷ (柒捌玖拾 · 佰仟萬億兆秭) & 3 Cách Viết Bộ Thảo (艹)',
    subtitle: 'Phân biệt 柒/漆, 捌/鉢, 玖/久 (Ngọc ⺩ vs Vương 王), 拾 (Thu thập) & Quy luật hệ thập tiến 自一至萬，皆以十遞遷',
    headerCalligraphy: '自一至萬 · 皆以十遞遷',
    headerHanViet: 'Tự nhất chí vạn · Giai dĩ thập đệ thiên',
    sealLeft: '拾',
    sealRight: '萬',
    overviewLead:
      'Nối tiếp dãy số 0–6 ở Bài 10, chặng số 7 đến hàng Tỷ hoàn chỉnh bức tranh hệ thập phân chữ Hán, đồng thời mở ra kỹ năng nhận diện 3 hình thái bộ Thảo (艹 / 艸) thường gặp trên chuông đồng và mộc bản kinh Phật.',
    overviewParagraphs: [
      'Từ 7 đến 10 hiện ra những cặp dễ nhầm nhất nếu không soi kỹ bộ thủ: Số 7 đại tả là Thất (柒 = 氵 + 七 + 木), chỉ khác chữ Tất (漆 = sơn) đúng chữ Thất 七 và bộ 桼 ở phần dưới! Số 8 đại tả là Bát (捌 = bộ Tài gảy 扌 + chữ Biệt 別 trong "phân biệt"), tránh lẫn với chữ Bát (鉢 = 金 + 本) chỉ bình bát của nhà sư. Số 9 đại tả là Cửu (玖 = ⺩ + 久 — thứ đá đen giống ngọc), cần chú ý nét dưới của bộ Ngọc bên trái hơi hất lên chứ không kéo ngang phẳng như Vương (王). Số 10 bên cạnh 十 và 什 (Nhân đứng + Thập) là đại tả Thập (拾 = Tài gảy 扌 + Hợp 合) mang nghĩa nhặt lấy trong từ "Thu thập" (收拾).',
      'Lên hàng lớn: Trăm là Bách / Bách kép (百 · 佰), Nghìn là Thiên / Thiên kép (千 · 仟), Mười nghìn là Vạn (萬 · 万 — đội đầu bộ Thảo 艹 có 3 cách viết: nối liền 3 nét, tách đôi 十十 và cổ thể 艸 hai khóm cỏ / sừng chấm), Mười vạn / Trăm triệu là Ức (億 = 亻 + 意), cùng Triệu (兆) và Tỷ (秭 = 禾 + ...). Cổ nhân gói gọn quy luật bước nhảy bậc số trong tám chữ vàng: "自一至萬，皆以十遞遷" (Tự nhất chí vạn, giai dĩ thập đệ thiên).',
    ],
    chars: [
      {
        id: 'b11-that-7',
        char: '柒',
        hanViet: 'Thất',
        pinyin: 'qī',
        shortMeaning: 'Số 7 Đại tả (七 · 柒) — Phân biệt rõ với chữ Tất 漆 (sơn)',
        isKey: true,
        streamCol: 0,
        orderIndex: 0,
        strokeRule: 'Thủy (氵) trái → Thất (七) trên phải → Mộc (木) dưới phải',
        radicals: [
          { symbol: '氵', name: 'Bộ Thủy (3 chấm)', meaning: 'Đặt ở bên trái chữ 柒' },
          { symbol: '七', name: 'Chữ Thất (2 nét)', meaning: 'Nằm ở góc trên phải của chữ 柒' },
          { symbol: '木', name: 'Bộ Mộc (4 nét)', meaning: 'Đế gỗ vững chãi ở dưới bên phải (Thiều Chửu: chữ 7 dùng để cho khó chữa)' },
        ],
        variants: [
          {
            glyph: '七',
            label: '1. Chữ Thất thường (2 nét)',
            structure: 'Một nét ngang hơi chếch lên + nét sổ cong móc qua phải',
            note: 'Số 7 viết gọn hàng ngày.',
          },
          {
            glyph: '柒',
            label: '2. Số 7 Đại tả (9 nét — 氵 + 七 + 木)',
            structure: 'Ba chấm Thủy (氵) bên trái + chữ Thất (七) trên + chữ Mộc (木) dưới',
            note: 'Chuyên dùng trong sớ điệp, văn khế để tránh bị cạo sửa.',
          },
          {
            glyph: '漆',
            label: '3. Phân biệt: Chữ Tất (14 nét — cây sơn / sơn mài)',
            structure: 'Trái là Thủy (氵), trên phải là Mộc (木), giữa có Nhân (人), dưới là Thủy nhỏ (氺)',
            note: 'Tuy giống mặt chữ bên ngoài nhưng đọc là Tất (nhựa sơn), không phải số 7!',
          },
        ],
        compounds: [
          { word: '柒月 · 七寶', hanViet: 'Thất nguyệt · Thất bảo', meaning: 'Tháng Bảy (viết đại tả) · Bảy báu nhà Phật (vàng, bạc, lưu ly...)' },
          { word: '朱漆', hanViet: 'Chu tất', meaning: 'Sơn son (nhấn mạnh dùng chữ Tất 漆 chứ không dùng 柒)' },
        ],
        etymologyHook:
          'Muốn không viết nhầm số 7 Đại tả (柒) thành chữ Sơn (漆), chỉ cần nhìn vào vai phải: số 7 Đại tả có chữ THẤT (七) nằm gọn ngay trên bộ Mộc (木)!',
        dharmaNote:
          'Con số 7 (Thất) trong Phật học gắn liền với Thất Bảo (七寶), Thất Giác Chi (七覺支) và Thất Phật Dược Sư.',
        storyTitle: 'Mẹo Phân Biệt Cặp Song Sinh 柒 (Thất) Và 漆 (Tất)',
        storyBody:
          'Thoạt nhìn 柒 và 漆 cùng có 3 chấm Thủy bên trái và bộ Mộc ở bên phải nên học trò rất dễ nhận nhầm. Thiều Chửu định nghĩa rành mạch: 柒 (bộ Mộc 9 nét) chính là chữ số Bảy viết hoa phức để chống gian lận văn tự; còn 漆 (bộ Thủy 14 nét) lại là cây sơn, sơn thếp tượng Phật.',
        recallQuestion: 'Điểm khác nhau quyết định ở phần bên phải giữa số 7 Đại tả (柒) và chữ Tất / sơn (漆) là gì?',
        recallOptions: [
          'Chữ Thất (柒) mang chữ 七 ở trên và 木 ở dưới; còn chữ Tất (漆) mang chữ 木 trên chữ 人 + 氺 (cụm 桼)',
          'Chữ Thất (柒) không có 3 chấm Thủy (氵) ở bên trái',
          'Chữ Tất (漆) có bộ Ngũ (五) ở dưới cùng',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b11-bat-8',
        char: '捌',
        hanViet: 'Bát',
        pinyin: 'bā',
        shortMeaning: 'Số 8 Đại tả (八 · 捌 = 扌+ 別 "phân biệt") — Khác chữ Bát 鉢 (cái bát)',
        isKey: false,
        streamCol: 0,
        orderIndex: 1,
        strokeRule: 'Tài gảy (扌) trái → Biệt (別 = 口 + 𠂊 + 刂) phải',
        radicals: [
          { symbol: '扌', name: 'Bộ Tài gảy (Thủ 手)', meaning: 'Đặt ở bên trái (dùng nét Hất đòn xóc)' },
          { symbol: '別', name: 'Chữ Biệt (trong Phân biệt 分別)', meaning: 'Nghĩa gốc là tách chia ra làm tám phần' },
        ],
        variants: [
          {
            glyph: '八',
            label: '1. Chữ Bát thường (2 nét — phẩy trái + mác phải mở đỉnh)',
            structure: 'Hai nét phẩy – mác rời đỉnh (khác Nhân 人 khép đỉnh và Nhập 入 trùm đỉnh)',
            note: 'Dùng trong Bát Chánh Đạo (八正道), Bát Bộ Kim Cang.',
          },
          {
            glyph: '捌',
            label: '2. Số 8 Đại tả (10 nét — 扌 + 別)',
            structure: 'Bộ Tài gảy (扌) bên trái + chữ Biệt (別 = 口/力 + đao đứng 刂) bên phải',
            note: 'Thiều Chửu: nghĩa gốc là phá, chia — mượn làm số 8 trang trọng.',
          },
          {
            glyph: '鉢',
            label: '3. Phân biệt đồng âm: Chữ Bát (13 nét — 金 + 本)',
            structure: 'Bộ Kim (金 — kim loại) + chữ Bản (本 — gốc)',
            note: 'Là cái Bình bát (Bát-đa-la) khất thực của chư Tăng, đọc cùng âm Bát!',
          },
        ],
        compounds: [
          { word: '分別 · 捌萬', hanViet: 'Phân biệt · Bát vạn', meaning: 'Phân biệt · Tám vạn (như Bát vạn tứ thiên pháp môn 八萬四千法門)' },
          { word: '衣鉢', hanViet: 'Y bát', meaning: 'Áo cà sa và bình bát truyền thừa Tổ sư (chữ 鉢 bộ Kim)' },
        ],
        etymologyHook:
          'Tay (扌 Tài gảy) tách ra rành rọt (別 Biệt trong phân biệt) thành chữ Bát Đại tả (捌 = số 8)! Cùng âm đọc Bát còn có chiếc Bình Bát (鉢) bằng đồng kim loại (金) đặt vững ở gốc (本).',
        dharmaNote:
          'Số 8 (八) nhắc đến Bát Chánh Đạo và Bát Nhã; còn chữ Y Bát (衣鉢) là tín vật truyền pháp của chư Tổ Thiền tông.',
        storyTitle: 'Ba Cách Nhớ Cặp Âm Bát: 八 · 捌 · 鉢',
        storyBody:
          'Thầy giảng trên lớp hai hướng tiếp cận rất dễ thuộc: một là nét chia đôi 八 của chữ Bát thường và Đại tả 捌 (Tài gảy 扌 + chữ Biệt 別 trong "phân biệt"); hai là mở rộng vốn chữ nhà chùa sang chữ Y Bát (鉢 = Kim 金 + Bản 本) — vật bất ly thân của người xuất gia.',
        recallQuestion: 'Chữ số 8 Đại tả (捌) được ghép từ hai thành phần chính nào?',
        recallOptions: [
          'Bộ Tài gảy (扌) + chữ Biệt (別 trong "phân biệt")',
          'Bộ Kim (金) + chữ Bản (本)',
          'Bộ Ngọc (⺩) + chữ Cửu (久)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b11-cuu-9',
        char: '玖',
        hanViet: 'Cửu',
        pinyin: 'jiǔ',
        shortMeaning: 'Số 9 Đại tả (九 · 玖 = ⺩ Ngọc + 久 Cửu) — Lưu ý nét hất bộ Ngọc!',
        isKey: false,
        streamCol: 0,
        orderIndex: 2,
        strokeRule: 'Bộ Ngọc nghiêng (⺩) trái → Chữ Cửu (久) phải',
        radicals: [
          { symbol: '⺩', name: 'Bộ Ngọc (từ 玉 — thứ 96)', meaning: 'Nét ngang cuối phải HẤT XÉO LÊN — phân biệt với Vương 王 kéo ngang bằng!' },
          { symbol: '久', name: 'Chữ Cửu (3 nét)', meaning: 'Lâu dài (như Cửu viễn 久遠) — kiêm phần biểu âm Cửu' },
        ],
        variants: [
          {
            glyph: '九',
            label: '1. Chữ Cửu thường (2 nét)',
            structure: 'Phẩy (丿) + Ngang gập cong móc (乙)',
            note: 'Số 9 — cửu trùng, cửu phẩm liên hoa.',
          },
          {
            glyph: '玖',
            label: '2. Số 9 Đại tả (7 nét — ⺩ + 久)',
            structure: 'Bộ Ngọc bên trái (⺩ — nét đáy hất lên) + chữ Cửu lâu dài (久) bên phải',
            note: 'Thiều Chửu: thứ đá đen quý giống ngọc, mượn làm số 9 đại tả.',
          },
        ],
        compounds: [
          { word: '玖品 · 久遠', hanViet: 'Cửu phẩm · Cửu viễn', meaning: 'Chín phẩm đài sen Cực Lạc · Lâu xa muôn kiếp' },
        ],
        etymologyHook:
          'Ngọc quý (⺩) trường tồn lâu dài (久) → số 9 Đại tả Cửu (玖)! Nhớ thật kỹ: bộ Ngọc khi đứng ở vai trái (⺩) nét đáy luôn hất chếch lên trên, không kéo ngang như chữ Vương (王).',
        dharmaNote:
          'Trong Tịnh độ tông, Cửu Phẩm Liên Hoa (九品蓮華) chỉ 9 bậc vãng sinh thanh tịnh theo công hạnh tu tập.',
        storyTitle: 'Chú Ý Đầu Bút Bộ Ngọc (⺩) Khi Ghép Với Chữ Cửu (久)',
        storyBody:
          'Trong lớp học, nhiều người viết bộ bên trái của chữ 玖 giống hệt chữ Vương (王) phẳng lì ở đáy. Khi ghép đứng bên trái làm thiên bàng, chữ Ngọc (玉) bỏ chấm và biến nét ngang đáy thành nét hất (提) hướng về phần chữ Cửu (久) bên phải cho liền mạch khí bút.',
        recallQuestion: 'Điểm nhận diện chuẩn nét chữ ở phần bên trái (⺩ Ngọc) của chữ số 9 Đại tả 玖 là gì?',
        recallOptions: [
          'Nét dưới cùng của bộ Ngọc (⺩) hơi hất xéo lên bên phải (tiếp ứng chữ 久)',
          'Thêm một nét chấm ở góc trên bên phải như chữ Chủ (主)',
          'Giống hoàn toàn bộ Mộc (木) có hai nét phẩy mác',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b11-thap-10',
        char: '拾',
        hanViet: 'Thập',
        pinyin: 'shí',
        shortMeaning: 'Số 10 Đại tả (十 · 什 · 拾 = 扌 + 合 — nghĩa gốc Thu thập)',
        isKey: true,
        streamCol: 1,
        orderIndex: 0,
        strokeRule: 'Tài gảy (扌) trái → Hợp (合 = 人 + 一 + 口) phải',
        radicals: [
          { symbol: '扌', name: 'Bộ Tài gảy (Thủ 手)', meaning: 'Bàn tay đưa ra nhặt lấy, thu gom' },
          { symbol: '合', name: 'Chữ Hợp (6 nét)', meaning: 'Gộp lại thành một — tay gộp đủ mười ngón là 拾' },
        ],
        variants: [
          {
            glyph: '十',
            label: '1. Chữ Thập thường (2 nét — Ngang trước, Sổ sau)',
            structure: 'Một nét ngang (一) và một nét sổ thẳng (丨) giao tâm',
            note: 'Biểu tượng đủ đầy mười phương.',
          },
          {
            glyph: '什',
            label: '2. Chữ Thập kép (4 nét — 亻 + 十)',
            structure: 'Bộ Nhân đứng (亻) + chữ Thập (十)',
            note: 'Thiều Chửu: Mười người làm một thập (Thập vật 什物 = đồ dùng).',
          },
          {
            glyph: '拾',
            label: '3. Số 10 Đại tả (9 nét — 扌 + 合)',
            structure: 'Bộ Tài gảy (扌) + chữ Hợp (合)',
            note: 'Mang nghĩa "Thu thập" (收拾 — thu dọn, nhặt nhạnh) và số 10 trên văn tự.',
          },
        ],
        compounds: [
          { word: '收拾 · 拾遺', hanViet: 'Thu thập · Thập di', meaning: 'Thu nhặt, gom góp lại · Nhặt lại những điều người trước bỏ sót' },
          { word: '十方世界', hanViet: 'Thập phương thế giới', meaning: 'Mười phương thế giới chư Phật (đông, tây, nam, bắc, 4 duy, trên, dưới)' },
        ],
        etymologyHook:
          'Đôi tay (扌) thu hợp đủ mười ngón lại (合) → chữ Thập Đại tả (拾)! Vì thế 拾 vừa làm số 10 trang trọng vừa là chữ "Thập" trong từ Thu Thập (收拾).',
        dharmaNote:
          'Từ 10 mở ra hệ thập tiến vô biên trong Hoa Nghiêm: Thập Địa, Thập Hạnh, Thập Nguyện Phổ Hiền và Thập Phương Tam Bảo.',
        storyTitle: 'Vì Sao "Thu Thập" Lại Dùng Chính Chữ Số 10 Đại Tả (拾)?',
        storyBody:
          'Con người có đúng 10 đầu ngón tay. Khi xòe bàn tay (扌) gộp chung (合) lại để nhặt nhạnh, gom góp đồ vật gọi là Thập (拾 — nghĩa gốc "thu thập"). Vì âm đọc trùng với số 10 (十) và nhiều nét khó sửa, cổ nhân chọn ngay chữ 拾 làm số 10 Đại tả!',
        recallQuestion: 'Nghĩa gốc của chữ 拾 (số 10 Đại tả) ghép từ bộ Tài gảy (扌) và chữ Hợp (合) là gì?',
        recallOptions: [
          'Nhặt nhạnh, gom góp (như trong từ "Thu thập" 收拾)',
          'Chặt đứt, phân chia làm đôi',
          'Mưa rơi thấm xuống đất',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b11-bach-thien-van',
        char: '萬',
        hanViet: 'Vạn (và 百 佰 · 千 仟 · 億 · 兆 · 秭)',
        pinyin: 'wàn',
        shortMeaning: 'Hàng Trăm (百/佰) · Nghìn (千/仟) · Vạn (萬/万) · Ức (億) · Triệu (兆) · Tỷ (秭)',
        isKey: true,
        streamCol: 1,
        orderIndex: 1,
        strokeRule: 'Phồn thể 萬: Bộ Thảo (艹) 3 cách viết ở trên → chữ Ngu (禺) ở dưới',
        radicals: [
          { symbol: '艹', name: 'Bộ Thảo (thứ 140 — 3 cách viết)', meaning: 'Liền 3 nét (艹), tách đôi (十十), hoặc cổ thể 艸 / 2 sừng chấm!' },
          { symbol: '禺', name: 'Phần chữ Ngu (bên dưới 萬)', meaning: 'Giống thân con bọ cạp cổ đại tượng hình nhiều vô kể' },
        ],
        variants: [
          {
            glyph: '百 · 佰',
            label: '1. Trăm (100) — Bách & Bách kép (亻+ 百)',
            structure: 'Bạch 白 thêm nét Nhất 一 ở đầu thành 百 (Trăm); thêm 亻 thành 佰',
            note: '10 lần 10 là Bách.',
          },
          {
            glyph: '千 · 仟',
            label: '2. Nghìn (1.000) — Thiên & Thiên kép (亻+ 千)',
            structure: 'Phẩy ngang đặt trên chữ Thập 十; thêm 亻 thành 仟',
            note: '10 lần 100 là Thiên.',
          },
          {
            glyph: '萬 · 万',
            label: '3. Mười nghìn (10.000) — Vạn Phồn & Giản thể',
            structure: 'Phồn thể 萬 đội bộ Thảo (艹) 3 kiểu viết (艹 / 十十 / 艸); giản thể là 万',
            note: 'Hễ thấy đỉnh chữ có Thảo 艹 hoặc cặp sừng đều quy về 1 họ bộ 140!',
          },
          {
            glyph: '億 · 兆 · 秭',
            label: '4. Hàng cực lớn: Ức (億 = 亻+ 意) · Triệu (兆) · Tỷ (秭)',
            structure: 'Ức = Nhân đứng 亻 + chữ Ý 意; Triệu = 兆; Tỷ = bộ Hòa 禾 + thân phải',
            note: 'Theo Thiều Chửu (1942): 10 vạn = 1 Ức (億), 10 ức = 1 Tỷ (秭) trong hệ đếm cổ.',
          },
        ],
        compounds: [
          { word: '百千萬億', hanViet: 'Bách thiên vạn ức', meaning: 'Trăm nghìn muôn ức — hay gặp trong Bài Kệ Khai Kinh (百千萬劫難遭遇)' },
          { word: '花 · 華 · 萬', hanViet: 'Hoa · Hoa/Hóa · Vạn', meaning: 'Ba chữ điển hình quan sát 3 dạng nét của bộ Thảo (艹 · 十十 · 艸)' },
        ],
        etymologyHook:
          'Từ Một đến Muôn thảy tiến theo bội số Mười ("自一至萬，皆以十遞遷"). Riêng chữ Vạn (萬) phồn thể mang đầu bộ Thảo (艹) — nhớ ngay 3 cách viết Thảo (nối liền 艹 · tách đôi 十十 · cổ thể 艸) để đọc trôi mọi bản khắc mộc!',
        dharmaNote:
          'Kệ Khai Kinh tụng hàng ngày mở đầu bằng chữ Trăm – Nghìn – Vạn: "Bá thiên vạn kiếp nan tao ngộ" (百千萬劫難遭遇) — nay nhìn rõ từng chữ Hán gốc!',
        storyTitle: 'Ba Cách Viết Bộ Thảo (艹 / 艸) Trên Đầu Chữ Vạn (萬) & Chữ Hoa (花 · 華)',
        storyBody:
          'Khi đọc kinh bản chữ Khắc gỗ hay bia đá cổ, bộ Thảo (bộ số 140) biến hóa theo 3 dáng chính: (1) Dạng hiện đại kéo 1 nét ngang nối liền 2 sổ ngắn (艹); (2) Dạng tách đôi thành hai chữ Thập song song (十十 — tổng 4 nét); (3) Dạng cổ thể viết 2 khóm cỏ (艸) hoặc 2 nét chấm sừng mềm mại đầu chữ như trên chữ 花, 華, 萬.',
        recallQuestion: 'Chữ Ức (億) chỉ hàng số cực lớn được ghép từ hai bộ phận nào?',
        recallOptions: [
          'Bộ Nhân đứng (亻) bên trái + chữ Ý (意) bên phải',
          'Bộ Thủy (氵) bên trái + chữ Ức bên phải',
          'Bộ Thảo (艹) bên trên + chữ Ngu (禺) bên dưới',
        ],
        recallCorrectIdx: 0,
      },
    ],
    conceptCards: [
      {
        title: 'Bảng Số Đếm Hoàn Chỉnh Từ 7 Đến Tỷ & Cặp Dễ Nhầm',
        hanziBadge: '柒(漆) · 捌(鉢) · 玖(久) · 拾(收拾)',
        hanViet: 'Khóa chặt mặt chữ số Đại tả 7–10 và các hàng 百 千 萬 億 兆 秭',
        summary: 'Tóm tắt trực tiếp bảng đối chiếu số thường – Đại tả – chữ dễ nhầm thầy nhấn mạnh trên lớp:',
        bullets: [
          'Số 7: 七 (thường) · 柒 (Đại tả: 氵 + 七 + 木) — tránh đọc nhầm với chữ 漆 (Tất = sơn).',
          'Số 8: 八 (thường) · 捌 (Đại tả: 扌 + 別 trong "phân biệt") — phân biệt đồng âm với 鉢 (cái bát ăn của Tăng).',
          'Số 9: 九 (thường) · 玖 (Đại tả: bộ Ngọc nghiêng ⺩ nét đáy hất lên + chữ Cửu 久).',
          'Số 10: 十 (thường) · 什 (Nhân đứng + Thập) · 拾 (Đại tả: 扌 + 合 — cũng là chữ "Thập" trong Thu thập 收拾).',
          'Hàng lớn: 百 / 佰 (Trăm) · 千 / 仟 (Nghìn) · 萬 / 万 (Vạn) · 億 (Ức = 亻 + 意) · 兆 (Triệu) · 秭 (Tỷ).',
        ],
      },
      {
        title: 'Bộ Thảo (艹 / 艸) — 3 Hình Thái Thư Pháp & Văn Bia Cổ',
        hanziBadge: '艹 (3 nét) · 十十 (4 nét) · 艸 (6 nét)',
        hanViet: 'Nhận diện đồng nhất một bộ Thảo dù biến hình qua triều đại',
        summary: 'Khi đọc bia chùa hay đại tự có chữ Hoa (花/華), Thảo (草), Vạn (萬), bộ Thảo thường hiện ra 3 dáng:',
        bullets: [
          'Dáng 1 (Chuẩn Khải thư 3 nét): Một nét ngang xuyên suốt hai nét sổ ngắn (艹).',
          'Dáng 2 (Tách nét 4 nét): Tách làm đôi thành cặp "十十" cân xứng hai bên.',
          'Dáng 3 (Cổ thể 艸 / Sừng chấm): Hai nhánh cỏ tách rời kiểu Triện – Lệ (艸) hoặc thu gọn thành 2 nét chấm đầu rậm trên bia cổ.',
        ],
      },
    ],
    quotes: [
      {
        source: 'Ấu Học Hán Tự Tân Thư (幼學漢字新書) — Quy luật đếm hệ Thập tiến',
        chuHan: '自一至萬，皆以十遞遷。',
        phienAm: 'Tự nhất chí vạn, giai dĩ thập đệ thiên.',
        dichNghia: 'Từ số Một đến hàng Muôn (Vạn), thảy đều lấy mười mà tiến bậc nối tiếp nhau (nhất → thập → bách → thiên → vạn).',
        teachingPoint: 'Câu chữ ngắn gọn giúp nhớ trọn mạch số học Hán Nôm từ Một (一) đến Muôn (萬) không bao giờ đứt quãng.',
      },
    ],
    practiceTip:
      'Hãy viết nối tiếp dãy số Đại tả trên một trang giấy: 柒 · 捌 · 玖 · 拾 · 佰 · 仟 · 萬 · 億 · 兆 · 秭 — đặc biệt luyện nét hất đáy bộ Ngọc (⺩) trong chữ 玖 và 3 kiểu viết bộ Thảo (艹 / 十十 / 艸)!',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // BÀI 12: CHIẾT TỰ 良 · 學 (4 DẠNG) · PHÁP DANH · CHUÔNG CẢNH THỊNH · THỜI GIAN
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'chiet-tu-phap-danh-chuong-canh-thinh-va-tu-chi-thoi-gian',
    code: 'Bài 12',
    shortTitle: 'Pháp Danh · Cảnh Thịnh · Thái Tuế',
    title: 'Chiết Tự 良 · 學 (4 Dạng), Pháp Danh Lớp Học, Tích Chuông Cảnh Thịnh & Niên – Tải – Tuế (太歲丙午)',
    subtitle: 'Tán chữ lối Môn (門 · 弗人成佛 · 此/斯), giải mã chữ Cảnh (景) thời Quang Toản & hệ từ chỉ Thời gian trên sớ điệp',
    headerCalligraphy: '此心是佛 · 歲次丙午',
    headerHanViet: 'Thử tâm thị Phật · Tuế thứ Bính Ngọ',
    sealLeft: '佛',
    sealRight: '歲',
    overviewLead:
      'Bài giảng nối kết chữ nghĩa học đường vào đời sống thiền môn và sử liệu Việt: từ 4 hình thái chữ Học (學) và chữ Lương (良), đến pháp danh từng thầy trong lớp, tích chuông Cảnh Thịnh, phép tán chữ lối Môn (門) và các chữ chỉ Năm (年 · 秊 · 載 · 歲) trong văn sớ cổ.',
    overviewParagraphs: [
      'Mở đầu là hai chữ nền tảng của người tu học: Lương (良 — thuần hậu, lương thiện, chỉ thêm 1 nét chấm đầu trên quẻ Cấn 艮) và Học (學) với 4 biến thể hay gặp trên văn bia, sắc phong (từ đầu 𦥑 ôm hai dấu X 爻 chuẩn cổ, dạng hai nét sổ Cổn 丨丨 ở giữa, đến dạng 3 chấm râu ⺍ giản ước 学 và dạng viết thảo). Lớp cùng nhau chiết tự ngay chính pháp danh chư Tăng đang theo học: Niệm (念 = 今 + 心), Tuệ (慧 = 彗 + 心), Quang (光), Trung (中 / 忠), Thông (通), Quảng Hà (廣河), Si (癡) và Di (怡 / 遺 / 維).',
      'Sang phần thực hành điển tích & văn bản chùa Việt: từ minh văn đúc chuông/trống thời Tây Sơn "Cảnh Thịnh niên tạo" (景盛年造), cổ nhân chiết tự chữ Cảnh (景 = 日 + 亠 + 口 + 小) kết thúc bằng chữ Tiểu (小 — ứng với vua Nguyễn Quang Toản lên ngôi lúc nhỏ tuổi). Tiếp theo là phép tán chữ lối chữ Môn (門) qua chiết tự chữ Phật (佛 = 亻 + 弗: Phất nhân thành Phật) cùng cặp đại từ chỉ thị 此 (Thử = này) – 斯 (Tư = ấy) – 彼 (Bỉ = kia) – 是 (Thị = là) – 非 (Phi = chẳng phải). Cuối cùng là nhóm từ chỉ Thời gian: Niên thường (年) và Niên cổ (秊 = 禾 + 千 cực hay gặp trên văn bia!), Tải (載 = vừa chở vừa là năm), và Tuế (歲) trong câu mở ngày tháng sớ cúng "Tuế thứ Bính Ngọ" (歲次丙午) & "Thái Tuế Bính Ngọ" (太歲丙午)!',
    ],
    chars: [
      {
        id: 'b12-luong-hoc',
        char: '學',
        hanViet: 'Học (và 良 Lương)',
        pinyin: 'xué',
        shortMeaning: 'Chữ Học (4 biến thể trên văn bia/kinh sách) & chữ Lương (良 lương thiện)',
        isKey: true,
        streamCol: 0,
        orderIndex: 0,
        strokeRule: 'Trên đầu (𦥑 ôm 爻 / ⺍) → Giữa (Mịch 冖) → Dưới (Tử 子)',
        radicals: [
          { symbol: '爻', name: 'Hai dấu X (trên đỉnh 學)', meaning: 'Biểu tượng thầy và trò giao hòa chỉ dẫn nhau' },
          { symbol: '子', name: 'Bộ Tử (đế dưới 學)', meaning: 'Đứa trẻ ngồi dưới mái nhà (冖) chăm chỉ học' },
          { symbol: '良', name: 'Chữ Lương (bộ Cấn 艮 + 丶)', meaning: 'Lành, thuần hậu (Lương thiện 良善) — chỉ thêm 1 chấm đầu trên 艮!' },
        ],
        variants: [
          {
            glyph: '學',
            label: '1. Chính thể chuẩn (16 nét — 𦥑 ôm hai dấu X 爻 + 冖 + 子)',
            structure: 'Hai tay chữ Cữu (𦥑 — nhìn giống chữ Dữ 與) ôm cặp X (爻) trên mái 冖 và chữ 子',
            note: 'Dạng chuẩn mực nhất trên đại tự, kinh tạng.',
          },
          {
            glyph: '学',
            label: '2. Dạng 3 chấm râu (8 nét — ⺍ + 冖 + 子)',
            structure: 'Lược toàn bộ đỉnh phức tạp thành 3 nét chấm ngắn (⺍) trên 冖 và 子',
            note: 'Rất phổ biến trong bản viết tay, sớ tốc ký và chữ Nhật/Giản thể.',
          },
          {
            glyph: '𭓇',
            label: '3. Dạng khắc bia cổ (có 2 nét sổ Cổn 丨丨 hoặc hai khung Cổ 古)',
            structure: 'Trên mái 冖 có cặp nét sổ thẳng (丨丨) hoặc biến thể kiểu chữ Cổ (古古) ở phần đầu',
            note: 'Gặp trên các bản khắc mộc bản/văn bia xưa — nhớ quy về chữ Học để không lúng túng.',
          },
          {
            glyph: '良',
            label: '4. Chữ Lương (7 nét — Bộ Cấn 艮 thêm nét chấm)',
            structure: 'Nét chấm (丶) ở đỉnh + quẻ Cấn (艮) ở dưới',
            note: 'Nghĩa là lành, tốt đẹp (Lương thiện 良善, Lương y 良醫).',
          },
        ],
        compounds: [
          { word: '良善 · 學佛', hanViet: 'Lương thiện · Học Phật', meaning: 'Hiền lành tốt đẹp · Học theo hạnh giác ngộ của đức Phật' },
        ],
        etymologyHook:
          'Nhớ mẹo thầy dạy 4 mặt chữ Học (學): dù đỉnh đầu hiện thành hai chữ X (爻), ba nét râu (⺍), hai nét sổ Cổn (丨丨) hay nét khắc cổ — chỉ cần thấy mái 冖 ôm lấy đứa trẻ (子) thì đọc ngay chữ HỌC!',
        dharmaNote:
          'Phẩm tính người học Phật bắt đầu từ chữ Lương (良 — tâm thuần thiện bền giữ không đổi) làm gốc cho sự Học (學).',
        storyTitle: 'Vì Sao Chữ Học Có Tới Bốn Cách Viết Khác Nhau Trên Văn Bia?',
        storyBody:
          'Từ nguyên chữ 學 vẽ đôi bàn tay thầy nâng hai quẻ bói / que tính (爻 = hai chữ X) dạy cậu học trò (子) dưới mái nhà (冖). Qua hàng nghìn năm chép kinh, khắc bia, nghệ nhân thư pháp biến hóa phần đỉnh từ 𦥑 + 爻 sang hai nét sổ Cổn, rồi giản lược còn 3 chấm râu (⺍). Nắm cả 4 dáng giúp người học đọc thông bản khắc chùa Việt.',
        recallQuestion: 'Thành phần cố định ở phần dưới cùng trong hầu hết các biến thể chữ Học (學 / 学) là hai bộ nào?',
        recallOptions: [
          'Mái bộ Mịch (冖) trùm lên chữ Tử (子 — đứa trẻ học tập)',
          'Bộ Đấu (斗) đứng bên cạnh bộ Hòa (禾)',
          'Bộ Ngũ (五) đứng cạnh bộ Nhân đứng (亻)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b12-phap-danh',
        char: '慧',
        hanViet: 'Tuệ (và Pháp Danh 念 · 光 · 忠 · 通 · 廣河 · 癡 · 怡)',
        pinyin: 'huì',
        shortMeaning: 'Thực hành chiết tự Pháp danh chư Tăng ngay tại lớp học Tùng Lâm',
        isKey: false,
        streamCol: 0,
        orderIndex: 1,
        strokeRule: 'Chiết tự các pháp danh qua bộ Tâm (心) · Nhật/Hỏa · Thủy (氵) · Sước (辶)',
        radicals: [
          { symbol: '心', name: 'Bộ Tâm (thứ 61)', meaning: 'Gốc tâm thức trong 念 (Niệm), 慧 (Tuệ), 忠 (Trung), 怡 (Di)' },
          { symbol: '廣', name: 'Chữ Quảng (廣 = 广 + 黃)', meaning: 'Rộng lớn mênh mông — ghép với Hà (河 = 氵 + 可) thành Quảng Hà' },
        ],
        variants: [
          {
            glyph: '念 · 慧',
            label: '1. Niệm (今 trên 心) & Tuệ (彗 trên 心)',
            structure: 'Chánh niệm là giữ chữ Kim (今 — hiện tại) đặt ngay trên Tâm (心); Trí tuệ là quét sạch (彗 cái chổi) phiền não trong Tâm (心)!',
            note: 'Chữ Tâm (心) nâng đỡ phía dưới cả Niệm lẫn Tuệ.',
          },
          {
            glyph: '光 · 中 · 忠 · 通',
            label: '2. Quang (光) · Trung (中/忠) · Thông (通)',
            structure: 'Quang (nhân nhi 儿 đội lửa ⺌) = ánh sáng; Trung (中 = giữa; thêm 心 thành 忠 = dốc lòng); Thông (辶 + 甬) = thông suốt.',
            note: 'Pháp danh ngắn gọn, hàm chứa đức hạnh Thiền môn.',
          },
          {
            glyph: '廣河',
            label: '3. Quảng Hà (廣 rộng lớn + 河 dòng sông)',
            structure: 'Mái nhà rộng (广) chứa chữ Hoàng (黃) + dòng nước sông (氵 + 可)',
            note: 'Gợi tâm lượng rộng lớn như sông Hằng chảy khắp muôn phương.',
          },
          {
            glyph: '癡 · 怡/維/遺',
            label: '4. Si (癡 = 疒 + 疑) & Nhóm âm Di/Duy (怡 · 遺 · 維)',
            structure: 'Si (癡) = căn bệnh (疒) sinh ra từ nghi hoặc u mê (疑); Di (怡 = tâm vui; 遺 = di sản/để lại) và Duy (維 = giữ gìn).',
            note: 'Học nhận diện chữ chuẩn để không nhầm lẫn giữa các chữ đồng âm.',
          },
        ],
        compounds: [
          { word: '念慧光通', hanViet: 'Niệm Tuệ Quang Thông', meaning: 'Tâm niệm sáng suốt soi chiếu thông suốt mọi pháp' },
        ],
        etymologyHook:
          'Mỗi pháp danh là một bài kệ nhỏ: Niệm = 今 + 心 (giữ tâm ngay giây phút hiện tại); Tuệ = 彗 + 心 (dùng chổi quét sạch bụi mờ nơi tâm); Si = 疒 + 疑 (bệnh do nghi hoặc mà sinh)!',
        dharmaNote:
          'Việc chiết tự chính pháp danh của bản thân và huynh đệ đồng tu là phương pháp học Hán Nôm sống động nhất trong nhà chùa.',
        storyTitle: 'Chữ Tuệ (慧): Chiếc Chổi Quét Tâm Sinh Trí Sáng',
        storyBody:
          'Phần trên chữ Tuệ (慧) là chữ Tuệ (彗) — hình dáng hai bó cỏ kết làm cây chổi quét bụi, đặt trên chữ Tâm (心). Quét sạch bụi trần tham sân si (癡 = bệnh nghi mờ) nơi tâm thức thì ánh sáng trí tuệ tự nhiên chiếu rọi.',
        recallQuestion: 'Chữ Niệm (念 — chánh niệm) được ghép từ hai bộ phận nào xếp chồng lên nhau?',
        recallOptions: [
          'Chữ Kim (今 — hiện tại) ở trên + chữ Tâm (心 — trái tim) ở dưới',
          'Chữ Cổ (古) ở trên + chữ Khẩu (口) ở dưới',
          'Chữ Nhật (日) ở trên + chữ Tiểu (小) ở dưới',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b12-canh-thinh',
        char: '景',
        hanViet: 'Cảnh (trong Cảnh Thịnh 景盛)',
        pinyin: 'jǐng',
        shortMeaning: 'Tích chuông đồng thời Cảnh Thịnh (景盛年造): Nhật (日) + Kinh (京 = 亠口小)',
        isKey: false,
        streamCol: 0,
        orderIndex: 2,
        strokeRule: 'Trên: Nhật (日) → Giữa: Đầu (亠) & Khẩu (口) → Đáy: Tiểu (小)',
        radicals: [
          { symbol: '日', name: 'Bộ Nhật (trên đỉnh)', meaning: 'Mặt trời sáng — cổ nhân ví như đức Vua cha (Quang Trung)' },
          { symbol: '京', name: 'Chữ Kinh (亠 + 口 + 小)', meaning: 'Kết thúc ở phần đáy cùng là chữ Tiểu (小 — nhỏ bé, trẻ con)' },
        ],
        variants: [
          {
            glyph: '景',
            label: '1. Chữ Cảnh (12 nét — 日 + 京)',
            structure: 'Mặt trời 日 đè lên chữ Kinh 京 (chấm ngang 亠 + 口 + 小)',
            note: 'Chữ đầu trong niên hiệu Cảnh Thịnh (景盛, 1793–1801) của vua Nguyễn Quang Toản.',
          },
          {
            glyph: '盛',
            label: '2. Chữ Thịnh (12 nét — 成 + 皿)',
            structure: 'Chữ Thành (成) đặt trên bộ Mãnh (皿 — đồ đựng đầy)',
            note: 'Cảnh Thịnh (景盛) = cảnh tượng hưng thịnh.',
          },
        ],
        compounds: [
          { word: '景盛年造', hanViet: 'Cảnh Thịnh niên tạo', meaning: 'Đúc tạo vào năm niên hiệu Cảnh Thịnh (khắc trên nhiều chuông, trống đồng Tây Sơn)' },
        ],
        etymologyHook:
          'Soi xuống đáy chữ Cảnh (景 = 日 + 京) thấy ngay chữ TIỂU (小)! Tích xưa kể trên chuông đồng khắc "Cảnh Thịnh niên tạo": đầu Nhật (cha Quang Trung rạng rỡ) mà đít lại mang chữ Tiểu (con Quang Toản lên ngôi khi mới 9–10 tuổi)!',
        dharmaNote:
          'Rất nhiều cổ vật Phật giáo Bắc Hà (chuông Linh Ứng, trống đồng Cảnh Thịnh năm 1800) mang lạc khoản chữ 景盛 — nắm tích này đọc minh văn chùa cổ sáng hẳn ra.',
        storyTitle: 'Điển Tích Chiết Tự Chữ "Cảnh" (景) Trên Minh Văn Chuông Thời Tây Sơn',
        storyBody:
          'Sau khi Hoàng đế Quang Trung băng hà năm 1792, hoàng tử Nguyễn Quang Toản (阮光纘) lên kế vị lúc tuổi mới lên 9–10, lấy niên hiệu Cảnh Thịnh (景盛, 1793–1801). Trên nhiều quả chuông và chiếc trống đồng Cảnh Thịnh nổi tiếng đều khắc lạc khoản "Cảnh Thịnh niên tạo" (景盛年造). Các nhà nho chiết tự chữ Cảnh (景) gồm Nhật (日) ở đầu và chữ Kinh (京 = 亠 + 口 + 小) kết bằng chữ Tiểu (小) ở dưới — ngầm cảm khái vận triều đại đầu cha oanh liệt nhưng chân con nhỏ tuổi sớm suy tàn.',
        recallQuestion: 'Trong bài tích chiết tự niên hiệu "Cảnh Thịnh" (景盛), thành phần nằm ở phần dưới cùng của chữ Cảnh (景) khiến cổ nhân liên tưởng đến vua Quang Toản lên ngôi khi còn nhỏ là chữ nào?',
        recallOptions: [
          'Chữ Tiểu (小 — nằm ở đáy chữ Kinh 京)',
          'Chữ Đại (大 — to lớn)',
          'Chữ Long (龍 — con rồng)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b12-mon-phat-thu-tu',
        char: '佛',
        hanViet: 'Phật (và Môn 門 · Phất 弗 · Thử 此 · Tư 斯)',
        pinyin: 'fó',
        shortMeaning: 'Tán chữ lối Môn (門): 佛 = 亻+ 弗 (Phất nhân thành Phật) & Đại từ 此 · 斯 · 彼',
        isKey: true,
        streamCol: 1,
        orderIndex: 0,
        strokeRule: 'Nhân đứng (亻) trái → Phất (弗 — ngang gập cong + sổ phẩy) phải',
        radicals: [
          { symbol: '亻', name: 'Bộ Nhân đứng (người)', meaning: 'Con người bằng xương bằng thịt' },
          { symbol: '弗', name: 'Chữ Phất (không, chẳng)', meaning: 'Lìa bỏ chấp trước, chẳng còn phiền não mới thành Phật!' },
          { symbol: '門', name: 'Bộ Môn (hai cánh cửa)', meaning: 'Thể thức trình bày tán chữ đối xứng hai bên khung cửa Thiền môn' },
        ],
        variants: [
          {
            glyph: '佛',
            label: '1. Chiết tự chữ Phật (亻 + 弗)',
            structure: 'Người (亻) kết hợp với Không/Chẳng chấp (弗) thành Phật (佛)',
            note: 'Lời tán hay: Phất nhân thành Phật (弗人成佛) / Nhân phất năng thành Phật.',
          },
          {
            glyph: '門',
            label: '2. Lối trình bày chữ Môn (門 — 8 nét)',
            structure: 'Hai khung cửa đối xứng trái – phải, dùng để lồng hoặc đối chữ khi giảng',
            note: 'Thường mở rộng với Tâm thành Muộn (悶), với Khẩu thành Vấn (問), với Nhĩ thành Văn (聞).',
          },
          {
            glyph: '此 · 斯 · 彼',
            label: '3. Đại từ chỉ thị kinh điển: Thử (此) · Tư (斯) · Bỉ (彼)',
            structure: '此 (Thử = này, đây) — đối với 彼 (Bỉ = kia); 斯 (Tư = ấy, vậy) — thường đứng cạnh 是 (Thị = là) và 非 (Phi = chẳng phải).',
            note: 'Ví dụ: 此心是佛 (Thử tâm thị Phật = Tâm này chính là Phật).',
          },
        ],
        compounds: [
          { word: '此心是佛', hanViet: 'Thử tâm thị Phật', meaning: 'Tâm thanh tịnh ngay đây (此 Thử) chính là (是 Thị) Phật' },
          { word: '斯人 · 彼此', hanViet: 'Tư nhân · Bỉ thử', meaning: 'Người ấy (斯) · Kia và này (bất phân bỉ thử 不分彼此)' },
        ],
        etymologyHook:
          'Một chữ Phật (佛) gói trọn đạo lý nhập thế: Nhân (亻) + Phất (弗 — buông bỏ sạch chấp ngã) thì thành Phật! Kết nối ngay với câu Thiền ngữ "此心是佛" — giữ rõ bộ 4 chữ khóa: 此 (Thử = này), 斯 (Tư = ấy), 彼 (Bỉ = kia), 是 (Thị = là), 非 (Phi = không phải).',
        dharmaNote:
          'Từ "Thử tâm thị Phật" (此心是佛) tương thông trực tiếp với phẩm Kinh Kim Cang "Ưng vô sở trụ nhi sinh kỳ tâm" ở Bài 13.',
        storyTitle: 'Thuật Tán Chữ Lối Môn (門) & Cách Dùng 此 (Thử) – 斯 (Tư) Trong Kinh Văn',
        storyBody:
          'Trên bảng lớp, thầy trình bày lối tán chữ theo bố cục chữ Môn (門 — hai cánh cửa đối ứng) để học viên thấy sự biến hóa giữa chữ Phật (佛 = 亻 + 弗) và cách đặt đại từ chỉ định trong văn ngôn: 此 (Thử) chỉ vật gần ngay trước mắt ("đây/này"), 彼 (Bỉ) chỉ phía xa ("kia"), còn 斯 (Tư) chỉ điều vừa nhắc đến ("ấy/thế này"). Nắm ba chữ này đọc kinh văn chữ Hán sẽ phân định rõ chủ – khách, ta – người.',
        recallQuestion: 'Khi chiết tự chữ Phật (佛 = 亻 + 弗), hai thành phần cấu tạo có nghĩa là gì?',
        recallOptions: [
          'Bộ Nhân đứng (亻 — con người) + chữ Phất (弗 — không/chẳng còn chấp trước)',
          'Bộ Môn (門 — cánh cửa) + chữ Tâm (心 — trái tim)',
          'Bộ Nhật (日) + chữ Nguyệt (月)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b12-nien-tai-tue',
        char: '歲',
        hanViet: 'Tuế (và 年 · 秊 Niên · 載 Tải · 歲次丙午)',
        pinyin: 'suì',
        shortMeaning: 'Từ chỉ Năm: 年 / 秊 (Niên cổ = 禾+千) · 載 (Tải) · 歲 (Tuế) & 太歲丙午',
        isKey: true,
        streamCol: 1,
        orderIndex: 1,
        strokeRule: 'Chỉ (止) trên → Qua/Tuất (戊) ôm chữ Tiểu/Thiểu (少) ở dưới',
        radicals: [
          { symbol: '止', name: 'Bộ Chỉ (4 nét — trên đầu 歲)', meaning: 'Bước chân đi tới hết một vòng chuyển dịch' },
          { symbol: '禾', name: 'Bộ Hòa (trong chữ Niên cổ 秊)', meaning: '秊 = 禾 (lúa) + 千 (nghìn) — cây lúa chín 1 năm!' },
          { symbol: '戈', name: 'Bộ Qua (trong 載 và 歲)', meaning: 'Cả 載 (Tải) và 歲 (Tuế) đều mang nét xiên móc Qua 戈!' },
        ],
        variants: [
          {
            glyph: '年 · 秊',
            label: '1. Niên thường (年) & Niên cổ thể (秊 = 禾 + 千)',
            structure: 'Dạng cổ 秊 đặt bộ Hòa (禾) lên trên chữ Thiên (千) — tượng một vụ lúa thu hoạch suốt năm!',
            note: 'Rất thường gặp chữ 秊 trên sắc phong, văn bia, chuông đồng Việt Nam.',
          },
          {
            glyph: '載',
            label: '2. Tải / Tái (13 nét — 𢦏 + 車)',
            structure: 'Bộ Qua (戈) ôm bộ Thổ/Thập trên và chữ Xa (車 = cỗ xe) dưới',
            note: 'Vừa nghĩa chuyên chở (Vận tải 運載 · Ký tải 記載), vừa nghĩa là NĂM (Thiên tải nhất thì 千載一時).',
          },
          {
            glyph: '歲 · 岁',
            label: '3. Tuế (Phồn thể 歲 13 nét · Giản thể 岁)',
            structure: 'Phồn thể: Chỉ (止) trên + nét 戊/戈 và 少 dưới; Giản thể 岁 gồm Sơn (山) + Tịch (夕)',
            note: 'Dùng để ghi niên thứ năm âm lịch và tuổi tác (Vạn tuế 萬歲).',
          },
          {
            glyph: '太歲丙午 · 歲次丙午',
            label: '4. Thái Tuế Bính Ngọ (太歲丙午) & Tuế thứ Bính Ngọ (歲次丙午)',
            structure: 'Câu chuẩn ở cuối mỗi lá sớ cúng: "Tuế thứ Bính Ngọ niên..." (歲次丙午年) & "Thái Tuế Chí Đức Tôn Thần".',
            note: 'Lưu ý: Trong tiếng nói hay nghe lướt thành "Tứ Tuế", mặt chữ Hán chuẩn sớ điệp là 歲次 (Tuế thứ — thứ tự năm) hoặc 嗣歲 (Tự tuế — năm nối tiếp).',
          },
        ],
        compounds: [
          { word: '千載一時', hanViet: 'Thiên tải nhất thì', meaning: 'Nghìn năm có một thời (chữ Tải 載 dùng với nghĩa Năm)' },
          { word: '歲次丙午年', hanViet: 'Tuế thứ Bính Ngọ niên', meaning: 'Công thức chuẩn ghi ngày tháng cuối văn sớ Hán Nôm năm Bính Ngọ' },
        ],
        etymologyHook:
          'Cùng chỉ một chữ NĂM mà cổ thư dùng 3 cấp sắc thái: 年 / 秊 (Niên — gắn với vụ lúa 禾), 載 (Tải — năm tháng chuyên chở lịch sử trên cỗ xe 車), và 歲 (Tuế — bước xoay vần của Thái Tuế)! Nhớ rõ chữ 秊 (禾 + 千) để đọc văn bia không bị đứng hình!',
        dharmaNote:
          'Cuối mỗi khoa sớ Phật giáo đều đề dòng "Tuế thứ [Can Chi] niên..." (歲次丙午年...) và thỉnh "Đương niên Hành khiển Thái Tuế Chí Đức Tôn Thần" (太歲).',
        storyTitle: 'Ba Chữ Chỉ Thời Gian Trên Sớ Điệp & Văn Bia: 年 (秊) · 載 · 歲',
        storyBody:
          'Đời Đường – Tống – Nguyễn thường phân biệt: Hạ gọi năm là Tuế (歲 — theo chu kỳ sao Tuế tinh), Thương gọi là Tự (祀 — theo kỳ tế tự), Chu gọi là Niên (年 / 秊 — theo kỳ gặt lúa chín 禾), Đường – Ngu gọi là Tải (載 — vạn vật khởi sinh và chuyên chở). Trên văn sớ năm Bính Ngọ, dòng niên hiệu chuẩn luôn viết "歲次丙午年" (Tuế thứ Bính Ngọ niên) và vị thần cai quản năm là "太歲丙午" (Thái Tuế Bính Ngọ).',
        recallQuestion: 'Dạng cổ thể rất phổ biến trên văn bia và sắc phong của chữ Niên (年 — năm) là chữ 秊 — ghép từ hai thành phần nào?',
        recallOptions: [
          'Bộ Hòa (禾 — cây lúa) ở trên + chữ Thiên (千 — nghìn) ở dưới',
          'Bộ Sơn (山) ở trên + chữ Tịch (夕) ở dưới',
          'Bộ Qua (戈) ở trên + chữ Xa (車) ở dưới',
        ],
        recallCorrectIdx: 0,
      },
    ],
    conceptCards: [
      {
        title: 'Chiết Tự Pháp Danh Lớp Học & Tích Chuông Cảnh Thịnh',
        hanziBadge: '念慧光忠通廣河 · 景盛年造(景=日+亠口小)',
        hanViet: 'Học chữ Hán ngay qua tên thầy đồng tu và sử liệu Tây Sơn',
        summary: 'Tổng hợp nhanh 2 mạch ứng dụng thực tế:',
        bullets: [
          'Pháp danh lớp học: 念 (Niệm = 今+心) · 慧 (Tuệ = 彗+心) · 光 (Quang) · 中 / 忠 (Trung) · 通 (Thông = 辶+甬) · 廣河 (Quảng Hà) · 癡 (Si = 疒+疑) · Nhóm âm Di/Duy (怡 · 遺 · 維).',
          'Chuông Cảnh Thịnh (景盛年造 — 1793–1801): Chiết tự chữ Cảnh (景) gồm 日 (đầu cha Quang Trung sáng) trên 京 (= 亠 + 口 + 小 — đáy mang chữ 小 nhỏ, ứng với vua Quang Toản lên ngôi khi còn nhỏ).',
        ],
      },
      {
        title: 'Lối Tán Chữ Môn (門) & 3 Chữ Chỉ Thời Gian Trong Sớ Điệp',
        hanziBadge: '門 · 佛(亻弗) · 此斯彼是非 · 年(秊)·載·歲',
        hanViet: 'Mạch ngữ pháp Hán văn cổ & công thức niên hiệu sớ Bính Ngọ',
        summary: 'Những chữ khóa bắt buộc thuộc lòng để đọc kinh và đọc sớ:',
        bullets: [
          'Chiết tự chữ Phật: 佛 = 亻 (người) + 弗 (buông chẳng còn chấp) → 弗人成佛; gắn với lối trình bày chữ Môn (門) và nhóm đại từ: 此 (Thử = này) · 斯 (Tư = ấy) · 彼 (Bỉ = kia) · 是 (Thị = là) · 非 (Phi = chẳng phải).',
          'Nhóm chỉ Năm: 年 / cổ thể 秊 (禾+千) · 載 (Tải — 運載 / 千載一時) · 歲 (Tuế).',
          'Niên thứ trên văn sớ năm Bính Ngọ: 歲次丙午年 (Tuế thứ Bính Ngọ niên — nối tiếp năm trong chu kỳ Can Chi) & 太歲丙午 (Thái Tuế Bính Ngọ).',
        ],
      },
    ],
    quotes: [
      {
        source: 'Thiền Ngữ & Niên Thứ Sớ Điệp Cổ Truyền Việt Nam',
        chuHan: '此心是佛；歲次丙午年，太歲護持。',
        phienAm: 'Thử tâm thị Phật; Tuế thứ Bính Ngọ niên, Thái Tuế hộ trì.',
        dichNghia: 'Tâm thanh tịnh ngay đây chính là Phật; vào năm thứ Bính Ngọ, nguyện nương oai thần chư Phật và Thái Tuế hộ trì bình an.',
        teachingPoint: 'Kết nối trọn vẹn giữa phần Thiền ngữ chiết tự chữ Phật (此 · 心 · 是 · 佛) và phần ứng dụng thực hành viết sớ cúng cổ truyền (歲次丙午 · 太歲).',
      },
    ],
    practiceTip:
      'Hãy viết đối xứng 4 biến thể chữ Học (學 · 学 · 𭓇) cạnh chữ Lương (良), rồi chép 3 chữ chỉ Năm: 年 / 秊 · 載 · 歲 kèm dòng niên hiệu mẫu "歲次丙午年" (Tuế thứ Bính Ngọ niên)!',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // BÀI 13: NGUYỆT (月) · TỨ QUÝ · MẠNH TRỌNG QUÝ · LẠP BÁT (臘八) · TAM TUẦN / TAM HOÁN
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'nguyet-tu-quy-lap-bat-va-tam-tuan',
    code: 'Bài 13',
    shortTitle: 'Nguyệt · Mạnh Trọng Quý · Tam Tuần',
    title: 'Tháng (月), Tứ Quý (春夏秋冬), Mạnh – Trọng – Quý, Lạp Nguyệt (臘八), Thiều Quang, Lễ Hội & Tam Tuần / Tam Hoán (上澣 · 中澣 · 下澣)',
    subtitle: 'Quy tắc biến thể thiên bàng hất nét đáy (耳 · 月), ngày Phật Thành Đạo mùng 8 tháng Chạp (臘月初八日), 韶光 trong Truyện Kiều & phép dùng chữ Sơ (初)',
    headerCalligraphy: '孟仲季 · 臘月初八 · 上澣中澣下澣',
    headerHanViet: 'Mạnh Trọng Quý · Lạp nguyệt sơ bát · Thượng Hoán Trung Hoán Hạ Hoán',
    sealLeft: '月',
    sealRight: '旬',
    overviewLead:
      'Mạch bài học về Tháng – Mùa – Tuần trong Hán Nôm cổ giúp đọc thông mọi lạc khoản trên tranh, chuông, sớ cúng và điển tích văn học nước nhà từ Truyện Kiều đến kinh lễ Thiền môn.',
    overviewParagraphs: [
      'Khi viết chữ có bộ thủ đứng lệch làm vế trái (thiên bàng như Nhĩ 耳 trong 職, Vương 王 trong 玖, hay Nguyệt/Nhục 月 trong thời gian và thân thể), nét ngang dưới cùng thường thu gọn và hất chếch lên trên (nét Hất ㇀) để liền khí bút sang vế phải! Năm nay 2026 đọc theo lối đếm chữ số từng hàng là "Nhị linh nhị lục niên" (二〇二六年 / 二零二六年).',
      'Một năm bốn mùa Tứ Quý (四季: Xuân 春 · Hạ 夏 · Thu 秋 · Đông 冬), mỗi mùa gồm 3 tháng đặt tên theo thứ bậc anh em: Mạnh (孟 — đầu mùa: 1, 4, 7, 10), Trọng (仲 — giữa mùa: 2, 5, 8, 11), Quý (季 — cuối mùa: 3, 6, 9, 12). Riêng tháng Một gọi Chính Nguyệt (正月), tháng Chạp gọi Lạp Nguyệt (臘月 — dùng chung gốc chữ Lạp 臘 bộ Nhục chỉ đồ tế cuối năm và món Lạp xưởng 臘腸!). Ngày mùng 8 tháng Chạp (臘月初八日 — đọc chệch Lạp Bát thành Bá Lạp) chính là ngày kỷ niệm Đức Phật Thành Đạo và tục nấu Cháo Lạp Bát (臘八粥) tưởng nhớ bát cháo sữa nàng Sujata. Mỗi tháng 30 ngày lại chia làm Tam Tuần (上旬 · 中旬 · 下旬) hoặc Tam Hoán (上澣 · 中澣 · 下澣 — lấy điển quan lại đời Đường 10 ngày nghỉ tắm giặt 1 lần, từ chữ 澣 = 氵+ 幹 Cán!), trong đó từ mùng 1 đến mùng 10 bắt buộc đặt chữ Sơ (初) đằng trước như Sơ bát nhật (初八日 = mùng 8)!',
    ],
    chars: [
      {
        id: 'b13-nguyet-thien-bang',
        char: '月',
        hanViet: 'Nguyệt (và Nhĩ 耳 · thiên bàng hất đáy)',
        pinyin: 'yuè',
        shortMeaning: 'Mặt trăng / Tháng & Quy tắc bộ đứng bên trái hất nét đáy lên (耳 · 月 · 王)',
        isKey: true,
        streamCol: 0,
        orderIndex: 0,
        strokeRule: 'Phẩy trái (丿) → Ngang gập móc (𠃌) → 2 nét ngang trong (二). Khi làm thiên bàng trái, nét đáy hất nhẹ lên!',
        radicals: [
          { symbol: '月', name: 'Bộ Nguyệt / Nhục (74 / 130)', meaning: 'Chỉ tháng (正月 Chính Nguyệt) hoặc ghép thành tháng/tạng phủ (臘月 · 明 · 時/勝)' },
          { symbol: '耳', name: 'Bộ Nhĩ (thứ 128 — tai)', meaning: 'Khi đứng bên trái (như 職 · 聽) nét ngang cuối hất xéo lên làm nét Đề/Hất!' },
        ],
        variants: [
          {
            glyph: '月 · ⺼',
            label: '1. Chữ Nguyệt (Mặt trăng / Tháng) & bộ Nhục biến thể (⺼)',
            structure: 'Đứng độc lập kéo ngang cân đối; đứng bên trái chữ 臘 (Lạp), 腸 (Tràng) viết thon gọn thành bộ Nhục (⺼) và nhiều khi hất nhẹ nét dưới.',
            note: 'Năm 2026 đọc chuẩn chữ Hán là Nhị linh nhị lục niên (二〇二六年 / 二零二六年).',
          },
          {
            glyph: '耳',
            label: '2. Bộ Nhĩ (耳 — cái tai) đứng trái hất chân lên',
            structure: 'Bình thường đáy bằng; khi đứng lệch sang vế trái (thiên bàng), nét ngang dưới cùng hất chếch lên trên!',
            note: 'Cùng chung quy luật biến hình thiên bàng như chữ Vương (王 → ⺩ trong 玖) hay Thổ (土 → trong 地).',
          },
        ],
        compounds: [
          { word: '二〇二六年', hanViet: 'Nhị linh nhị lục niên', meaning: 'Cách đọc từng con số ghi năm dương lịch (2026 — âm lịch 歲次丙午年)' },
          { word: '正月 · 明時', hanViet: 'Chính nguyệt · Minh thì', meaning: 'Tháng Giêng (tháng Một) · Thời khắc sáng rõ (明 = 日 + 月)' },
        ],
        etymologyHook:
          'Nắm ngay bí quyết viết hành/khải thư: cứ bộ nào có nét ngang đáy như Nhĩ (耳), Nguyệt/Nhục (月/⺼), Vương (王), Thổ (土) mà đứng lệch sang VẾ TRÁI thì đuôi chân tự động hất chếch lên (nét Đề ㇀) để nhường chỗ và bắt nhịp sang vế phải!',
        dharmaNote:
          'Mỗi chu kỳ trăng tròn khuyết (Nguyệt 月) nhắc người tu kiểm lại Tam vô lậu học, định kỳ Bố-tát tụng giới ngày rằm – mùng một.',
        storyTitle: 'Quy Luật "Nhường Bút Vế Trái" Của Thiên Bàng (耳 · 月 · 王)',
        storyBody:
          'Trong bố cục chữ vuông Hán tự, vế trái và vế phải như hai huynh đệ đứng cạnh nhau: bên trái phải thu hẹp bề ngang và hất nhẹ nét ngang dưới lên (biến Hoành thành Đề ㇀) để không đâm vào nét bên phải. Nhờ quy luật này, chữ viết liền mạch có thần khí.',
        recallQuestion: 'Khi bộ Nhĩ (耳) hay Vương (王) đứng lệch sang bên trái (làm thiên bàng) của chữ ghép, nét ngang đáy biến đổi thế nào?',
        recallOptions: [
          'Rút gọn và hất chếch xéo lên trên về phía bên phải (nét Hất/Đề)',
          'Kéo dài thật thẳng sang bên phải xuyên qua vế kia',
          'Xóa bỏ hoàn toàn hai nét sổ dọc',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b13-manh-trong-quy',
        char: '季',
        hanViet: 'Quý (cùng 孟 Mạnh · 仲 Trọng & Tứ Quý 春夏秋冬)',
        pinyin: 'jì',
        shortMeaning: 'Tứ Quý (春夏秋冬) & Thứ tự tháng theo 3 bậc Mạnh (孟) – Trọng (仲) – Quý (季)',
        isKey: true,
        streamCol: 0,
        orderIndex: 1,
        strokeRule: 'Quý (季) = Hòa (禾) trên + Tử (子) dưới · Mạnh (孟) = Tử (子) trên + Mãnh (皿) dưới',
        radicals: [
          { symbol: '孟', name: 'Mạnh (tháng ĐẦU mỗi mùa)', meaning: 'Tháng 1 (孟春), Tháng 4 (孟夏), Tháng 7 (孟秋), Tháng 10 (孟冬)' },
          { symbol: '仲', name: 'Trọng (tháng GIỮA mỗi mùa)', meaning: 'Tháng 2 (仲春), Tháng 5 (仲夏), Tháng 8 (仲秋), Tháng 11 (仲冬)' },
          { symbol: '季', name: 'Quý (tháng CUỐI mỗi mùa)', meaning: 'Tháng 3 (季春), Tháng 6 (季夏), Tháng 9 (季秋), Tháng 12 (季冬)' },
        ],
        variants: [
          {
            glyph: '春夏秋冬',
            label: '1. Tứ Quý (四季 — Xuân · Hạ · Thu · Đông)',
            structure: 'Mỗi mùa kéo dài 3 tháng âm lịch (~90 ngày): Xuân (1–3) · Hạ (4–6) · Thu (7–9) · Đông (10–12).',
            note: 'Mở đầu là Mạnh Xuân (tháng 1), khép lại năm là Quý Đông (tháng 12).',
          },
          {
            glyph: '孟仲季',
            label: '2. Ba bậc huynh đệ áp vào 12 tháng',
            structure: 'Mạnh = anh cả (đầu mùa); Trọng = anh thứ (giữa mùa — như Trọng Thu / Trung Thu); Quý = em út (cuối mùa — còn nghĩa là Mùa như Tứ Quý 四季).',
            note: 'Nhìn chữ Trọng Thu (仲秋) hay Mạnh Hạ (孟夏) trên bia đá là suy ra ngay tháng mấy!',
          },
        ],
        compounds: [
          { word: '孟春 · 仲春 · 季春', hanViet: 'Mạnh Xuân · Trọng Xuân · Quý Xuân', meaning: 'Tháng Giêng (1) · Tháng Hai (2) · Tháng Ba (3)' },
          { word: '孟夏 · 仲夏 · 季夏', hanViet: 'Mạnh Hạ · Trọng Hạ · Quý Hạ', meaning: 'Tháng Tư (4) · Tháng Năm (5) · Tháng Sáu (6) — tiếp nối tương tự qua Thu (7–9) & Đông (10–12)' },
        ],
        etymologyHook:
          'Cổ nhân lấy thứ tự con cái trong nhà (Mạnh cả 孟 · Trọng giữa 仲 · Quý út 季) đặt tên cho 3 tháng từng mùa! Thuộc bảng này đọc bất kỳ lạc khoản hoành phi hay bia chùa nào ghi "Trọng Đông" là biết ngay Tháng 11!',
        dharmaNote:
          'Bia ký Tùng Lâm Hòa Phúc hay các đạo tràng cổ đều đề mùa theo hệ Mạnh – Trọng – Quý (như 孟夏 Mạnh Hạ = tháng Tư mùa Phật Đản).',
        storyTitle: 'Bảng Đối Chiếu 12 Tháng Âm Lịch Theo Mạnh – Trọng – Quý',
        storyBody:
          'Mùa Xuân (春): Tháng 1 Mạnh Xuân (孟春 — Chính Nguyệt 正月) · Tháng 2 Trọng Xuân (仲春) · Tháng 3 Quý Xuân (季春). Mùa Hạ (夏): Tháng 4 Mạnh Hạ (孟夏) · Tháng 5 Trọng Hạ (仲夏) · Tháng 6 Quý Hạ (季夏). Mùa Thu (秋): Tháng 7 Mạnh Thu (孟秋) · Tháng 8 Trọng Thu (仲秋) · Tháng 9 Quý Thu (季秋). Mùa Đông (冬): Tháng 10 Mạnh Đông (孟冬) · Tháng 11 Trọng Đông (仲冬) · Tháng 12 Quý Đông (季冬 — Lạp Nguyệt 臘月).',
        recallQuestion: 'Nếu một tấm văn bia cổ ghi thời điểm khắc là "Quý Hạ" (季夏), đó là tháng mấy âm lịch?',
        recallOptions: [
          'Tháng Sáu âm lịch (tháng cuối cùng của mùa Hạ)',
          'Tháng Tư âm lịch (tháng đầu mùa Hạ)',
          'Tháng Chín âm lịch (tháng cuối mùa Thu)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b13-lap-nguyet',
        char: '臘',
        hanViet: 'Lạp (trong 臘月 Lạp Nguyệt & 臘腸 Lạp xưởng)',
        pinyin: 'là',
        shortMeaning: 'Tháng 12 / Tháng Chạp (臘月) · Lạp Bát (臘八) Thành Đạo & Giải đáp đồng hình với Lạp xưởng',
        isKey: true,
        streamCol: 0,
        orderIndex: 2,
        strokeRule: 'Bộ Nguyệt / Nhục (⺼) bên trái → phần chữ Liệp (巤) bên phải (Giản thể: 腊)',
        radicals: [
          { symbol: '⺼', name: 'Bộ Nhục (thịt — viết như Nguyệt 月 bên trái)', meaning: 'Gốc từ thịt muông thú săn về làm lễ tế tất niên cuối năm!' },
          { symbol: '巤', name: 'Phần chữ Liệp (bên phải 臘)', meaning: 'Biểu âm và gợi hình tóc râu thú săn' },
        ],
        variants: [
          {
            glyph: '臘 · 腊',
            label: '1. Chính chữ Lạp (臘 Phồn — 19 nét · 腊 Giản — 12 nét)',
            structure: 'Cùng mang bộ Nhục/Nguyệt (⺼) ở vế trái!',
            note: 'Giải đáp thắc mắc đồng âm/đồng hình: "Lạp Nguyệt" (臘月) và "Lạp xưởng" (臘腸) ĐÚNG LÀ CÙNG MỘT CHỮ 臘 này luôn!',
          },
          {
            glyph: '臘月初八日',
            label: '2. Lạp Nguyệt Sơ Bát Nhật (Mùng 8 tháng Chạp — Lễ Lạp Bát 臘八)',
            structure: 'Người Việt quen đọc chệch "Bát" (八) thành "Bá" (cháo Bá Lạp / ngày Lạp Bát).',
            note: 'Ngày Đức Phật Thích-ca Mâu-ni Thành Đạo dưới cội Bồ-đề (lưu ý ngày mùng 8/12 âm lịch, không phải mùng 10).',
          },
        ],
        compounds: [
          { word: '臘月 · 臘八粥', hanViet: 'Lạp nguyệt · Lạp bát chúc', meaning: 'Tháng Chạp (tháng 12) · Cháo Lạp Bát (dân gian hay đọc cháo Bá Lạp)' },
          { word: '臘腸', hanViet: 'Lạp xưởng', meaning: 'Dồi thịt phơi khô — CÙNG MỘT CHỮ LẠP (臘) với tháng Chạp vì gốc đều từ thịt làm lễ tất niên mùa đông!' },
        ],
        etymologyHook:
          'Thật thú vị: câu hỏi trên lớp "Lạp Nguyệt" và "Lạp xưởng" có cùng một chữ không? Câu trả lời CHẮC CHẮN LÀ CÙNG MỘT CHỮ LẠP (臘)! Bởi chữ 臘 vốn viết bằng bộ Nhục/Nguyệt (⺼ = thịt): xưa tháng 12 hay săn thú làm lễ tế Lạp cuối năm và phơi thịt khô để dành mùa đông!',
        dharmaNote:
          'Vào ngày Mùng 8 tháng Chạp (臘月初八 — Lạp Nguyệt sơ bát nhật), chùa chiền nấu nồi cháo Lạp Bát (bá lạp — 臘八粥) dâng cúng kỷ niệm bát cháo sữa nàng Sujata dâng Thái tử Tất-đạt-đa trước giờ Ngài chứng Vô thượng Bồ-đề.',
        storyTitle: 'Sự Tích Ngày Mùng 8 Tháng Chạp (臘八) & Bát Cháo Sữa Nàng Sujata',
        storyBody:
          'Sau 6 năm khổ hạnh thân hình tiều tụy bên sông Ni-liên-thiền, Thái tử Tất-đạt-đa nhận thấy khổ hạnh ép xác không đưa tới giác ngộ. Ngài thọ nhận bát cháo sữa thanh khiết do thiếu nữ Sujata (Tu-già-ta) cúng dường, thân tâm phục hồi khang kiện rồi ngồi thiền dưới cội Bồ-đề đến đêm mùng 8 tháng Chạp (Lạp Nguyệt sơ bát nhật) thì bừng ngộ thành Đẳng Chánh Giác. Chữ Bát (八) đôi khi được đọc chệch âm thành Bá ("cháo Bá Lạp").',
        recallQuestion: 'Chữ Lạp trong "Lạp Nguyệt" (tháng Chạp 臘月) và trong món "Lạp xưởng" (臘腸) có mối liên hệ chữ Hán như thế nào?',
        recallOptions: [
          'Cùng dùng chung một chữ Lạp (臘 — bộ Nhục/Nguyệt ⺼ chỉ thịt dùng tế tất niên và phơi khô cuối năm)',
          'Hoàn toàn khác chữ nhau, chỉ tình cờ phát âm giống',
          'Chữ Lạp Nguyệt dùng bộ Thảo (艹), còn Lạp xưởng dùng bộ Kim (金)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b13-thieu-quang-le-hoi',
        char: '韶',
        hanViet: 'Thiều (trong Thiều quang 韶光 & Lễ hội 禮會)',
        pinyin: 'sháo',
        shortMeaning: 'Thiều quang chín chục (韶光 · Truyện Kiều) & Chiết tự Lễ Hội (禮會)',
        isKey: false,
        streamCol: 1,
        orderIndex: 0,
        strokeRule: 'Thiều (韶): Âm (音) trái + Triệu (召 = 刀 + 口) phải · Lễ (禮): Thị (礻) + 豊 · Hội (會): 人 + 曾 giản',
        radicals: [
          { symbol: '音', name: 'Bộ Âm (trái 韶)', meaning: 'Âm nhạc hòa nhã (khúc nhạc Thiều của vua Thuấn)' },
          { symbol: '礻', name: 'Bộ Thị (trái 禮)', meaning: 'Nghi lễ thờ cúng thần thánh, Phật Tổ' },
        ],
        variants: [
          {
            glyph: '韶光',
            label: '1. Thiều quang (韶光 — ánh sáng xuân tươi đẹp)',
            structure: 'Đúng chính âm là THIỀU quang (không đọc Thiểu quang!): ánh nắng xuân ấm áp 90 ngày (3 tháng xuân).',
            note: 'Trong Truyện Kiều: "Thiều quang chín chục đã ngoài sáu mươi" = đã qua hơn 60/90 ngày xuân, sang tiết Thanh Minh tháng Ba!',
          },
          {
            glyph: '禮會',
            label: '2. Lễ Hội (禮會 — Lễ được phải Hội được)',
            structure: 'Lễ (禮) là phép tắc cung kính trang nghiêm; Hội (會) là quần chúng bốn phương quy tụ sum họp.',
            note: 'Không có người Hội tụ (會) thì chẳng thành Lễ Hội; chỉ tụ đông mà thiếu nghi Lễ (禮) thì thành náo loạn!',
          },
        ],
        compounds: [
          { word: '韶光 · 清明', hanViet: 'Thiều quang · Thanh minh', meaning: 'Ánh sáng mùa xuân tươi đẹp · Tiết Thanh minh tháng Ba' },
          { word: '禮會 · 大會', hanViet: 'Lễ hội · Đại hội', meaning: 'Mọi người quy tụ đồng lòng hành lễ trang nghiêm' },
        ],
        etymologyHook:
          'Hai cặp ngữ hay bị hiểu lướt được gỡ nút tận gốc: (1) THIỀU QUANG (韶光 — khúc nhạc đẹp + ánh sáng) chỉ 90 ngày xuân rạng rỡ chứ không phải "Thiểu" ít ỏi; (2) LỄ HỘI (禮會) = muốn hành Lễ (禮) trang trọng phải có người Hội (會) tụ về cùng một tâm nguyện!',
        dharmaNote:
          'Mỗi đại lễ ở Tùng Lâm (Phật Đản, Vu Lan, Thành Đạo) đều mang trọn tinh thần Lễ Hội: hội tụ Tăng Ni Phật tử trong oai nghi lễ nghi thanh tịnh.',
        storyTitle: 'Nguyễn Du & Câu Kiều "Thiều Quang Chín Chục Đã Ngoài Sáu Mươi"',
        storyBody:
          'Mùa xuân có 3 tháng x 30 ngày = 90 ngày ("Thiều quang chín chục"). Khi Nguyễn Du viết "đã ngoài sáu mươi" nghĩa là hai tháng Giêng – Hai (60 ngày) đã trôi qua, đất trời bước vào đầu tháng Ba — đúng tiết Thanh Minh (清明): "Thanh minh trong tiết tháng ba / Lễ là tảo mộ hội là đạp thanh". Ở đây cặp Lễ – Hội lại hiện lên song hành tuyệt mỹ.',
        recallQuestion: 'Trong câu Kiều "Thiều quang chín chục đã ngoài sáu mươi", từ "Thiều quang" (韶光) có nghĩa chính xác là gì?',
        recallOptions: [
          'Ánh sáng, cảnh sắc tươi đẹp của mùa xuân (tổng cộng 90 ngày xuân)',
          'Ánh sáng ít ỏi của buổi chiều tà cuối đông',
          'Tên một ngôi chùa cổ ở Kinh Bắc',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b13-tam-tuan-tam-hoan',
        char: '旬',
        hanViet: 'Tuần (và Tam Hoán 上澣 · 中澣 · 下澣 · Chữ Sơ 初)',
        pinyin: 'xún',
        shortMeaning: 'Tra cứu đối chiếu: Tam Tuần (旬) · Tam Hoán (上澣 · 中澣 · 下澣) & Quy tắc chữ Sơ (初一 → 初十)',
        isKey: true,
        streamCol: 1,
        orderIndex: 1,
        strokeRule: 'Tuần (旬): Bao (勹) ôm Nhật (日) — 10 vòng mặt trời · Hoán (澣): Thủy (氵) + Cán (幹) · Sơ (初): Y (衤) + Đao (刀)',
        radicals: [
          { symbol: '日', name: 'Bộ Nhật (trong 旬)', meaning: '10 ngày mặt trời mọc lặn làm thành MỘT TUẦN (10 ngày!)' },
          { symbol: '氵', name: 'Bộ Thủy (trong 澣 / 浣)', meaning: 'Hoán (Cán) nghĩa gốc là tắm gội, giặt giũ mỗi kỳ 10 ngày!' },
          { symbol: '衤', name: 'Bộ Y (trong 初 — chữ Sơ)', meaning: 'Lấy dao (刀) cắt nét vải (衤) đầu tiên → khởi đầu mới (Mùng 1–Mùng 10)' },
        ],
        variants: [
          {
            glyph: '上旬 · 中旬 · 下旬',
            label: '1. Tam Tuần (三旬 — mỗi tuần tròn 10 ngày âm lịch)',
            structure: 'Thượng tuần (mùng 1–10) · Trung tuần (11–20) · Hạ tuần (21–hết tháng 29/30).',
            note: 'Lưu ý quan trọng: Trong Hán Nôm cổ, 1 TUẦN = 10 NGÀY (khác 7 ngày theo lịch Tây dương)!',
          },
          {
            glyph: '上澣 · 中澣 · 下澣',
            label: '2. Tam Hoán (cũng viết 浣 — giải mã cụm "Thượng Hoán Cán" thầy ghi!)',
            structure: 'Chữ Hoán (澣 = 氵+ 幹 Cán) & chữ 浣 (氵+ 完 Hoàn) đọc là Hoán hoặc Cán, nghĩa là tắm gội giặt giũ.',
            note: 'Đời Đường quy định 10 ngày quan lại được nghỉ 1 lần về tắm giặt (hưu hoán), nên 3 kỳ 10 ngày gọi là Thượng Hoán · Trung Hoán · Hạ Hoán!',
          },
          {
            glyph: '初一 … 初八 … 初十',
            label: '3. Quy tắc đặt chữ Sơ (初 — Mồng) từ 1 đến 10',
            structure: 'Mùng 1 → Mùng 10 PHẢI ghép Sơ (初): 初一 (Sơ nhất = mùng 1) · 初八 (Sơ bát = mùng 8) · 初十 (Sơ thập = mùng 10)!',
            note: 'Từ ngày 11 trở đi BỎ chữ Sơ (chỉ viết 十一日, 十五日...). (Chú ý: Sơ bát nhật 初八日 là mùng 8, còn mùng 10 là Sơ thập nhật 初十日!).',
          },
        ],
        compounds: [
          { word: '上澣 · 中澣 · 下澣', hanViet: 'Thượng hoán · Trung hoán · Hạ hoán', meaning: 'Tên gọi thanh nhã trên bia đá, lạc khoản tranh chữ tương đương Thượng/Trung/Hạ tuần (mỗi kỳ 10 ngày)' },
          { word: '初一日 · 初八日', hanViet: 'Sơ nhất nhật · Sơ bát nhật', meaning: 'Ngày mồng Một · Ngày mồng Tám (trước mùng 10 đều có chữ Sơ 初)' },
        ],
        etymologyHook:
          'Giải mã trọn vẹn trang vở của thầy về chữ Tuần: (1) Một Tuần Hán Nôm = 10 ngày (旬 = 勹 + 日); (2) Cụm chữ thầy chép "Thượng – Trung – Hạ hoán cán" chính xác là TAM HOÁN (上澣 · 中澣 · 下澣 — với chữ Hoán/Cán 澣 ghép từ Thủy 氵+ Cán 幹)!; (3) Từ 1 đến 10 dùng chữ Sơ (初 = 衤+ 刀).',
        dharmaNote:
          'Nắm Tam Tuần – Tam Hoán và quy tắc chữ Sơ (初) giúp đọc thông ngay phần ngày tháng trên mọi bản sớ điệp, sắc phong và hoành phi liễn đối thời Nguyễn – Lê.',
        storyTitle: 'Kết Quả Tra Cứu Đối Chiếu Cho Lớp: Vì Sao 10 Ngày Lại Gọi Là "Hoán" (澣 / 浣)?',
        storyBody:
          'Từ điển Thiều Chửu (1942) giải rõ: 旬 (Tuần) là mười ngày, một tháng chia Thượng – Trung – Hạ tuần. Còn chữ 澣 (đọc Hoán hoặc Cán, đồng nghĩa chữ 浣) ghép từ bộ Thủy (氵) và chữ Cán (幹) nghĩa là giặt giũ, tắm rửa. Theo quan chế nhà Đường, quan lại làm việc 10 ngày được nghỉ 1 ngày "hưu hoán" về tắm gội giặt áo — từ đó người xưa gọi 10 ngày đầu là Thượng Hoán (上澣), 10 ngày giữa là Trung Hoán (中澣), 10 ngày cuối là Hạ Hoán (下澣). Hoàn toàn chuẩn xác từng chữ với ghi chép trên lớp của thầy!',
        recallQuestion: 'Theo lịch Hán Nôm cổ truyền (Tam Tuần / Tam Hoán), mỗi "Tuần" (旬) hay mỗi "Hoán" (澣 / 浣) dài bao nhiêu ngày?',
        recallOptions: [
          '10 ngày (một tháng âm lịch chia làm 3 tuần / 3 hoán: Thượng – Trung – Hạ)',
          '7 ngày giống lịch Dương',
          '15 ngày (nửa tháng trăng tròn)',
        ],
        recallCorrectIdx: 0,
      },
    ],
    conceptCards: [
      {
        title: 'Bảng Tra 12 Tháng (Mạnh – Trọng – Quý) & Lễ Lạp Bát (臘八)',
        hanziBadge: '四季(春夏秋冬) · 孟仲季 · 正月 · 臘月(臘八粥)',
        hanViet: 'Thuộc lòng lịch pháp bốn mùa, tháng Giêng – Chạp & điển cố Phật Thành Đạo',
        summary: 'Đối chiếu nhanh toàn bộ hệ thống ngày tháng & tiết khí vừa ghi:',
        bullets: [
          'Thiên bàng biến thể hất nét đáy lên: Nhĩ (耳), Nguyệt/Nhục (月/⺼), Vương (王) khi đứng bên trái đều hất nhẹ nét đáy sang phải để tiếp bút.',
          'Xuân (春): Mạnh Xuân 1 (正月) · Trọng Xuân 2 · Quý Xuân 3 | Hạ (夏): Mạnh 4 · Trọng 5 · Quý 6 | Thu (秋): Mạnh 7 · Trọng 8 · Quý 9 | Đông (冬): Mạnh 10 · Trọng 11 · Quý Đông 12 (臘月).',
          'Lạp Nguyệt (臘月) và Lạp xưởng (臘腸) CÙNG DÙNG CHỮ 臘 (bộ Nhục ⺼ = thịt làm lễ tất niên). Ngày Mùng 8 tháng Chạp (臘月初八日 — Lạp Bát / Bá Lạp) kỷ niệm Đức Phật Thành Đạo & bát cháo sữa nàng Sujata (臘八粥).',
          'Năm 2026: 二〇二六年 (Nhị linh nhị lục niên). Thiều quang (韶光 = ánh xuân 90 ngày trong Truyện Kiều); Lễ Hội (禮會 = phải có người Hội tụ mới thành Lễ).',
        ],
      },
      {
        title: 'Kết Quả Tra Cứu Đối Chiếu: Tam Tuần (旬) · Tam Hoán (澣) & Chữ Sơ (初)',
        hanziBadge: '上旬中旬下旬 · 上澣中澣下澣(澣=氵+幹) · 初一至初十',
        hanViet: 'Xác minh 100% ghi chép lớp học về 3 kỳ 10 ngày trong tháng âm lịch',
        summary: 'Tóm tắt đối chiếu theo Hán Việt Tự Điển Thiều Chửu (1942) và văn bia cổ:',
        bullets: [
          'Đúng chuẩn: Cụm chữ thầy chép "thượng hoán cán – trung – hạ" chính là TAM HOÁN: 上澣 (Thượng Hoán/Cán: mùng 1–10) · 中澣 (Trung Hoán: 11–20) · 下澣 (Hạ Hoán: 21–30). Chữ 澣 ghép Thủy 氵+ Cán 幹 (= 浣 Hoán), xuất phát từ kỳ nghỉ 10 ngày tắm giặt đời Đường!',
          'Đúng chuẩn: Từ mùng 1 đến mùng 10 PHẢI thêm chữ Sơ (初 = bộ Y 衤 + Đao 刀) đằng trước: 初一 (mùng 1) ... 初八 (mùng 8) ... 初十 (mùng 10). Từ ngày 11 trở đi không dùng chữ Sơ.',
          'Lưu ý đối chiếu nhẹ: Sơ Bát Nhật (初八日) nghĩa là ngày Mùng 8 (như Lạp nguyệt sơ bát nhật = mùng 8 tháng Chạp); còn ngày Mùng 10 viết là Sơ Thập Nhật (初十日).',
        ],
      },
    ],
    quotes: [
      {
        source: 'Truyện Kiều (Nguyễn Du) & Lạc Khoản Lịch Pháp Cổ Truyền',
        chuHan: '韶光九十已過六十；臘月初八日，上澣初吉。',
        phienAm: 'Thiều quang cửu thập dĩ quá lục thập; Lạp nguyệt sơ bát nhật, Thượng hoán sơ cát.',
        dichNghia: 'Ánh sáng xuân chín chục ngày đã ngoài sáu mươi (sang tháng Ba Thanh minh); ngày mùng Tám tháng Chạp (ngày Lạp Bát), trong kỳ Thượng hoán tốt lành đầu tháng.',
        teachingPoint: 'Tập hợp trọn vẹn các khóa từ đắt giá của Bài 13: Thiều quang (韶光), Lạp nguyệt sơ bát (臘月初八) và Thượng hoán (上澣).',
      },
    ],
    practiceTip:
      'Hãy viết đối xứng 3 cặp khóa thời gian: Hàng 1 (Tứ quý + 3 bậc) 春夏秋冬 · 孟仲季; Hàng 2 (Tuần & Hoán) 上旬中旬下旬 · 上澣中澣下澣; Hàng 3 (Số Sơ & Lạp Bát) 初一至初十 · 臘月初八日!',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // BÀI 14: SÓC VỌNG HỐI · KHIÊM THỤ ÍCH · XUÂN HUYÊN · SẦU · CÂU ĐỐI MÔN · KHẢI MÔNG
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'soc-vong-hoi-xuan-huyen-va-cau-doi-mon',
    code: 'Bài 14',
    shortTitle: 'Sóc Vọng · Xuân Huyên · Câu Đối Môn',
    title: 'Sóc – Vọng – Hối (朔望晦), Khiêm Thụ Ích, Xuân Huyên Tịnh Mậu (椿萱並茂), Tán Chữ Sầu (愁), Luật Câu Đối Môn & Khải Mông Tri Ân',
    subtitle: 'Ngày Cát/Cốc/Phúc Sinh (吉日 · 穀日 · 福生日), Tiền vọng nhất nhật (前望一日 = 14), Bằng Trắc đối liễn lối Môn (門) & Hòa thượng Tâm Viên – Vĩnh Nghiêm',
    headerCalligraphy: '謙受益 · 椿萱並茂 · 感念啟蒙',
    headerHanViet: 'Khiêm thụ ích · Xuân Huyên tịnh mậu · Cảm niệm Khải Mông',
    sealLeft: '望',
    sealRight: '謙',
    overviewLead:
      'Bài giảng mở rộng từ chu kỳ mặt trăng (Sóc – Vọng – Hối) và ngày lành trên văn sớ sang đạo lý tu thân (Khiêm – Mãn), hiếu hạnh chúc song thân (Xuân Huyên Tịnh Mậu), phép tán chữ dễ nhớ qua chữ Sầu (愁), cùng quy chuẩn viết Câu đối lối chữ Môn (門) và tâm niệm Khải Mông Tri Ân.',
    overviewParagraphs: [
      'Trong lịch âm, ba mốc mặt trăng lớn là Sóc (朔 — mùng 1 không trăng), Vọng (望 — ngày Rằm 15 trăng tròn đối mặt trời; động từ nghĩa là trông ngóng như 希望 hi vọng, danh/tính từ nghĩa là to lớn danh giá như Danh gia vọng tộc 名家望族) và Hối (晦 — ngày 30 cuối tháng). Trước ngày Rằm một ngày là Tiền vọng nhất nhật (前望一日 = ngày 14, ví dụ 二〇二六年 一月十四日); trên văn sớ và bia ký hay ghi những ngày lành bằng mỹ từ như Cát nhật (吉日), Cốc nhật (穀日) hoặc Phúc sinh nhật (福生日).',
      'Sang mạch tu thân – hiếu đạo – văn chương: câu Kinh Thư "Khiêm thụ ích, mãn chiêu tổn" (謙受益，滿招損) lấy chữ Khiêm bộ Ngôn (訁) dạy đức nhún nhường; lời chúc song thân thanh nhã nhất là "Xuân Huyên tịnh mậu" (椿萱並茂 — cha như cây đại xuân 椿, mẹ như cỏ huyên 萱, cả hai cùng tươi tốt sum suê!). Chữ Sầu (愁) được tán tuyệt khéo thành "Hòa + Hỏa = Thu (秋), đặt trên Tâm (心)" — lúa mùa thu gặp lửa thiêu trong lòng! Khi viết câu đối lối chữ Môn (門), đọc/xếp từ Phải sang Trái: vế 1 bên phải kết Thanh Trắc (仄: sắc, hỏi, ngã, nặng), vế 2 bên trái kết Thanh Bằng (平: ngang, huyền), hoa văn cân xứng và linh thú chầu vào giữa; khép lại bằng tâm niệm Khải Mông Tri Ân (感念啟蒙知恩) gắn với truyền thừa giới đàn Thiền sư Tâm Viên chốn tổ Vĩnh Nghiêm.',
    ],
    chars: [
      {
        id: 'b14-soc-vong-hoi',
        char: '望',
        hanViet: 'Vọng (cùng 朔 Sóc · 晦 Hối · 吉日 · 穀日 · 福生日)',
        pinyin: 'wàng',
        shortMeaning: 'Sóc (mùng 1) · Vọng (Rằm 15 — ngóng / lớn) · Hối (30) · Ngày lành văn sớ',
        isKey: true,
        streamCol: 0,
        orderIndex: 0,
        strokeRule: 'Vong (亡) + Nguyệt (月) ở trên → Vương/Nhâm (壬) ở dưới',
        radicals: [
          { symbol: '月', name: 'Bộ Nguyệt (trăng)', meaning: 'Trăng tròn đối diện mặt trời vào ngày Rằm (15)' },
          { symbol: '亡', name: 'Chữ Vong (biểu âm)', meaning: 'Đứng trên chữ Vương (壬) chỉ người đứng ngóng trông xa' },
        ],
        variants: [
          {
            glyph: '朔',
            label: '1. Sóc (mùng 1 âm lịch — bộ Nguyệt 月 bên phải)',
            structure: 'Phía trên quay ngược (屰) + Nguyệt (月) = trăng bắt đầu quay lại chu kỳ mới ngày mùng 1!',
            note: 'Sóc – Vọng là hai kỳ Bố-tát tụng giới của Tăng đoàn.',
          },
          {
            glyph: '望',
            label: '2. Vọng (Rằm 15 — Động từ: ngóng; Tính từ: to lớn)',
            structure: 'Vong (亡) + Nguyệt (月) + Nhâm/Vương (壬).',
            note: 'Động từ = trông ngóng (Hy vọng 希望); tính từ/danh từ = lớn lao, danh tiếng (Danh gia vọng tộc 名家望族).',
          },
          {
            glyph: '晦',
            label: '3. Hối (ngày 30 cuối tháng — bộ Nhật 日 + Mỗi 每)',
            structure: 'Bộ Nhật (日) + Mỗi (每) = hết ánh trăng cuối tháng, tối sầm (Tối tăm / Hối nhật).',
            note: 'Ngày 14 (trước Rằm 1 ngày) gọi là Tiền vọng nhất nhật (前望一日).',
          },
          {
            glyph: '吉日 · 穀日 · 福生日',
            label: '4. Mỹ từ chỉ ngày lành trên văn sớ & bia ký',
            structure: 'Cát nhật (吉日 = ngày tốt lành) · Cốc nhật (穀日 = ngày mùng 8 Giêng / lạc khoản ngày lành) · Phúc sinh nhật (福生日 = ngày phúc khí sinh khởi).',
            note: 'Thường gặp ở dòng niên – nguyệt – nhật cuối văn bia hay sớ điệp cổ.',
          },
        ],
        compounds: [
          { word: '朔望 · 名家望族', hanViet: 'Sóc vọng · Danh gia vọng tộc', meaning: 'Mùng 1 và Rằm 15 · Dòng họ lớn có danh vọng (chữ 望 mang nghĩa lớn lao)' },
          { word: '前望一日 · 穀日', hanViet: 'Tiền vọng nhất nhật · Cốc nhật', meaning: 'Ngày 14 (trước Rằm một ngày) · Ngày lành tốt' },
        ],
        etymologyHook:
          'Ba nhịp trăng trong một tháng: Sóc (朔 = mùng 1 trăng khởi), Vọng (望 = Rằm 15 trăng tròn — vừa nghĩa ngóng vừa nghĩa TO LỚN như Danh gia vọng tộc!), Hối (晦 = 30 trăng tắt)! Trước Rằm 1 ngày chính là Tiền vọng nhất nhật (14)!',
        dharmaNote:
          'Chùa chiền Việt Nam giữ nếp Sóc – Vọng (mùng 1 – 15) tụng Kinh sám hối, trai tăng cầu an vào các ngày Cát nhật · Phúc sinh nhật.',
        storyTitle: 'Hai Nghĩa Song Hành Của Chữ Vọng (望): Ngóng Trông & To Lớn Danh Giá',
        storyBody:
          'Thiều Chửu (1942) giải rõ gốc chữ Vọng (望) là đứng từ xa trông ngóng (chiêm vọng, hy vọng), và trăng ngày Rằm đứng đối diện trông thẳng vào mặt trời nên ngày 15 gọi là ngày Vọng. Từ chỗ người người đều ngước trông theo mà sinh ra nghĩa thứ hai là lẫy lừng, to lớn, có uy tín cao (như Danh gia vọng tộc 名家望族).',
        recallQuestion: 'Cụm từ "Tiền vọng nhất nhật" (前望一日) ghi trên văn bản Hán Nôm cổ chỉ ngày nào trong tháng âm lịch?',
        recallOptions: [
          'Ngày 14 âm lịch (trước ngày Vọng / ngày Rằm 15 một ngày)',
          'Ngày mùng 1 (ngày Sóc)',
          'Ngày 30 (ngày Hối)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b14-khiem-xuan-huyen',
        char: '謙',
        hanViet: 'Khiêm (và 椿萱並茂 Xuân Huyên Tịnh Mậu)',
        pinyin: 'qiān',
        shortMeaning: 'Khiêm thụ ích, mãn chiêu tổn (謙受益，滿招損) & Chúc song thân 椿萱並茂',
        isKey: true,
        streamCol: 0,
        orderIndex: 1,
        strokeRule: 'Khiêm (謙): Ngôn (訁) trái + Kiêm (兼) phải · Xuân (椿): 木+春 · Huyên (萱): 艹+宣',
        radicals: [
          { symbol: '訁', name: 'Bộ Ngôn (trong Khiêm 謙)', meaning: 'Lời nói nhún nhường, không tự khoe công đức' },
          { symbol: '木', name: 'Bộ Mộc (trong Xuân 椿)', meaning: 'Cây Đại Xuân sống nghìn năm — tượng trưng cho CHA (椿庭)' },
          { symbol: '艹', name: 'Bộ Thảo (trong Huyên 萱)', meaning: 'Cỏ Huyên thảo (Vong ưu thảo) — tượng trưng cho MẸ (萱堂)' },
        ],
        variants: [
          {
            glyph: '謙 · 滿',
            label: '1. Khiêm thụ ích, Mãn chiêu tổn (謙受益，滿招損)',
            structure: 'Khiêm (謙 = 訁 + 兼) nhún nhường thì thu nhận lợi ích (益); tự Mãn (滿 = đầy tràn) thì chuốc lấy tổn hại (損)!',
            note: 'Lời răn kinh điển trích từ Kinh Thư — Đại Vũ Mô (書經 · 大禹謨).',
          },
          {
            glyph: '椿萱並茂',
            label: '2. Xuân Huyên Tịnh Mậu (không nhầm sang chữ Tích/Mẫu!)',
            structure: 'Xuân (椿 = cây cổ thụ chỉ Cha) · Huyên (萱 = hoa hiên quên sầu chỉ Mẹ) · Tịnh (並 = cùng nhau) · Mậu (茂 = tươi tốt sum suê).',
            note: 'Lời chúc thọ song thân vô cùng tinh tế của người có chữ nghĩa Hán Nôm!',
          },
        ],
        compounds: [
          { word: '謙受益，滿招損', hanViet: 'Khiêm thụ ích, mãn chiêu tổn', meaning: 'Khiêm tốn thì được ích lợi, tự mãn thì chuốc lấy tổn thất' },
          { word: '椿萱並茂', hanViet: 'Xuân Huyên tịnh mậu', meaning: 'Chúc cha (cây Xuân) và mẹ (cỏ Huyên) cùng khỏe mạnh trường thọ' },
        ],
        etymologyHook:
          'Nhớ đúng hai chữ chúc cha mẹ tuyệt đẹp: Cha không viết Xuân mùa (春) mà thêm bộ Mộc thành CÂY XUÂN (椿); Mẹ là CỎ HUYÊN (萱 — bộ Thảo 艹); "Tịnh Mậu" (並茂) nghĩa là CÙNG NHAU TƯƠI TỐT (chú ý đọc đúng Tịnh Mậu, không phải Tích Mẫu)!',
        dharmaNote:
          'Đức hạnh Khiêm hạ (謙下) là nền tảng của Bồ-tát Thường Bất Khinh trong Kinh Pháp Hoa; hiếu kính song thân (椿萱並茂) là bước đầu của Tứ Trọng Ân.',
        storyTitle: 'Vì Sao Cây Xuân (椿) Chỉ Cha Còn Cỏ Huyên (萱) Chỉ Mẹ?',
        storyBody:
          'Theo sách Trang Tử, cây Đại Xuân sống 8.000 năm làm một mùa xuân nên dùng ví tuổi thọ vững chãi của Cha (Xuân đình 椿庭). Còn Kinh Thi chép người xưa trồng cỏ Huyên (vong ưu thảo 忘憂草 — hoa ăn được giúp quên lo) bên nhà Bắc của Mẹ nên lấy cỏ Huyên làm biểu tượng cho Mẹ (Huyên đường 萱堂). Ghép lại thành 4 chữ vàng "Xuân Huyên tịnh mậu" (椿萱並茂)!',
        recallQuestion: 'Trong thành ngữ chúc cha mẹ "Xuân Huyên tịnh mậu" (椿萱並茂), cặp chữ Xuân (椿) và Huyên (萱) tượng trưng cho ai?',
        recallOptions: [
          'Cây Xuân (椿) tượng trưng cho Cha; cỏ Huyên (萱) tượng trưng cho Mẹ; Tịnh Mậu (並茂) là cùng nhau tươi tốt',
          'Mùa Xuân và mùa Hạ trong năm',
          'Người thầy và bạn đồng tu',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b14-sau-tan-chu',
        char: '愁',
        hanViet: 'Sầu (Phép Tán Chữ Dễ Nhớ: 禾 + 火 + 心)',
        pinyin: 'chóu',
        shortMeaning: 'Hòa + Hỏa = Thu (秋), đặt trên Tâm (心) thành Sầu (愁) & Bộ Tán Chữ Gợi Nhớ',
        isKey: true,
        streamCol: 1,
        orderIndex: 0,
        strokeRule: 'Trên: Hòa (禾) trái + Hỏa (火) phải = Thu (秋) → Dưới: Tâm (心)',
        radicals: [
          { symbol: '秋', name: 'Chữ Thu (禾 lúa + 火 lửa)', meaning: 'Mùa thu lá rụng hanh hao, đốt đồng lửa khô' },
          { symbol: '心', name: 'Bộ Tâm (thứ 61)', meaning: 'Cõi lòng con người đặt ở bên dưới' },
        ],
        variants: [
          {
            glyph: '愁 = 秋 + 心',
            label: '1. Chữ Sầu (13 nét — Hòa 禾 + Hỏa 火 + Tâm 心)',
            structure: '"Hòa – Hỏa – Tâm = Sầu": Lúa mùa Thu (秋 = 禾+火) gặp ngọn lửa hanh hao đặt lên Tâm (心) thành nỗi buồn Sầu!',
            note: 'Phương pháp tán chữ (拆字) cực kỳ hiệu quả giúp thuộc mặt chữ Hán chỉ trong một lần nghe!',
          },
          {
            glyph: '明 · 好 · 安 · 休',
            label: '2. Ứng dụng Tán Chữ Dễ Nhớ cho lớp học Hán Nôm',
            structure: '明 (Nhật 日 + Nguyệt 月 = Sáng) · 好 (Nữ 女 + Tử 子 = Tốt) · 安 (Miên 宀 + Nữ 女 = Bình an) · 休 (Nhân 亻 + Mộc 木 = Nghỉ tựa gốc cây)!',
            note: 'Thêm chuỗi Tâm: 想 (Tương + Tâm = Nghĩ) · 忘 (Vong + Tâm = Quên) · 念 (Kim + Tâm = Nhớ hiện tại)!',
          },
        ],
        compounds: [
          { word: '秋心為愁', hanViet: 'Thu tâm vi sầu', meaning: 'Lòng người mang nỗi thu hiu hắt chính là chữ Sầu (愁)' },
          { word: '問聞閃悶', hanViet: 'Vấn · Văn · Thiểm · Muộn', meaning: 'Tán theo khung Môn (門): 口=Hỏi, 耳=Nghe, 人=Lóe qua, 心=Buồn' },
        ],
        etymologyHook:
          'Thầy đọc bài tán chữ nhớ đời: "Hòa (禾) + Hỏa (火) + Tâm (心) → SẦU (愁)"! Ứng dụng ngay lối tán chữ này cho cả loạt chữ quen thuộc: 日+月=明 (Sáng), 宀+女=安 (An), 亻+木=休 (Nghỉ), 今+心=念 (Niệm), 亡+心=忘 (Quên)!',
        dharmaNote:
          'Hiểu nguyên nhân chữ Sầu (愁 = mùa Thu đốt lửa trên Tâm) nhắc hành giả giữ Tâm chánh niệm, không để ngọn lửa phiền não thiêu đốt nội tâm.',
        storyTitle: 'Nghệ Thuật "Tán Chữ" (拆字法): Biến Mỗi Chữ Hán Thành Một Câu Thơ Ngắn',
        storyBody:
          'Người xưa có lối dạy chữ gọi là Chiết tự / Tán chữ: tách các bộ thủ thành một bức tranh ý nghĩa. Với chữ Sầu (愁), trên là mùa Thu (秋 = cây lúa 禾 + ngọn lửa 火), dưới là trái tim (心) — hễ mùa thu hiu quạnh giăng lửa trong lòng là SẦU. Tương tự, thấy bộ Môn (門) đặt Miệng vào là Hỏi (問 Vấn), đặt Tai vào là Nghe (聞 Văn), đặt Tim vào là Buồn bực (悶 Muộn)!',
        recallQuestion: 'Theo phép tán chữ thầy dạy trên lớp, chữ Sầu (愁) được cấu thành từ ba bộ phận nào?',
        recallOptions: [
          'Bộ Hòa (禾) + bộ Hỏa (火) ghép thành chữ Thu (秋) ở trên, đặt lên bộ Tâm (心) ở dưới',
          'Bộ Nhật (日) + bộ Nguyệt (月) + bộ Thủy (氵)',
          'Bộ Môn (門) ôm lấy chữ Vương (王)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b14-cau-doi-khai-mong',
        char: '啟',
        hanViet: 'Khải (cùng 蒙 Mông · 對聯 Câu đối · 仄 Trắc · 平 Bằng)',
        pinyin: 'qǐ',
        shortMeaning: 'Luật Câu Đối Bằng–Trắc lối Môn (門), Hoa văn chầu tâm & Cảm Niệm Khải Mông Tri Ân',
        isKey: false,
        streamCol: 1,
        orderIndex: 1,
        strokeRule: 'Khải (啟): Hộ (戶) + Khẩu (口) bên trái + Phốc (攵 — tay gõ mở cửa) bên phải',
        radicals: [
          { symbol: '戶', name: 'Bộ Hộ (cánh cửa một cánh)', meaning: 'Cánh cửa trí tuệ cần được khai mở' },
          { symbol: '攵', name: 'Bộ Phốc (tay cầm dùi/cành)', meaning: 'Đánh thức, mở cửa ra khỏi màn tối (Khải Mông 啟蒙)' },
        ],
        variants: [
          {
            glyph: '仄 ⇄ 平',
            label: '1. Luật Câu Đối (對聯) & Lối chữ Môn (門)',
            structure: 'Đọc Phải → Trái: Vế 1 (tay phải) kết THANH TRẮC (仄: sắc, hỏi, ngã, nặng); Vế 2 (tay trái) kết THANH BẰNG (平: ngang, huyền). Nếu 4 vế lối Môn (門): 1–2 bên phải, 3–4 bên trái (từ ngoài vào trong).',
            note: 'Hoa văn diềm đối xứng nghịch độ dài (ngoài dài trong ngắn ở vế đối); linh thú hai bên quay mặt chầu vào giữa!',
          },
          {
            glyph: '感念啟蒙知恩',
            label: '2. Cảm Niệm Khải Mông Tri Ân & Tổ Vĩnh Nghiêm Tâm Viên',
            structure: 'Khải (啟 = mở) + Mông (蒙 = màn tối tăm chưa khai trí) → mở ra khỏi màn đêm vô minh nhờ ân đức thầy dạy!',
            note: 'Chú thích lớp học nhắc Giới đàn Hòa thượng Tâm Viên (1819–1889) ở Chùa Vĩnh Nghiêm (Bắc Giang) — bậc thầy thế độ Đệ nhất Pháp chủ Thích Thanh Hanh (thọ giới năm 18 tuổi / 1858) & kho Mộc bản Vĩnh Nghiêm Tùng Thư.',
          },
        ],
        compounds: [
          { word: '啟蒙 · 知恩', hanViet: 'Khải mông · Tri ân', meaning: 'Khai sáng thuở ban đầu · Ghi nhớ ân đức thầy tổ' },
          { word: '永嚴叢書', hanViet: 'Vĩnh Nghiêm Tùng Thư', meaning: 'Tàng thư kinh điển khắc bản & giới đàn truyền thừa chốn tổ Vĩnh Nghiêm' },
        ],
        etymologyHook:
          'Mở cánh cửa (戶 Hộ) dùng miệng hỏi han và tay gõ nhẹ (攵 Phốc) để xua tan màn mù (蒙 Mông) → Khải Mông (啟蒙)! Còn khi treo liễn đối (對聯): nhớ nằm lòng "Phải Trắc – Trái Bằng", hoa văn & linh thú luôn chầu hướng vào tâm!',
        dharmaNote:
          'Mạch truyền thừa Trúc Lâm – Vĩnh Nghiêm từ Tổ Tâm Viên đến Tổ Thanh Hanh gắn chặt với việc khắc in Giới đàn Tăng, Sa-di Luật Nghi và Vĩnh Nghiêm Tùng Thư để khai mông cho hàng sơ tâm xuất gia.',
        storyTitle: 'Tra Cứu Hòa Thượng Tâm Viên & Giới Đàn Chốn Tổ Vĩnh Nghiêm',
        storyBody:
          'Trong lịch sử Phật giáo Bắc Kỳ thế kỷ XIX, Thiền sư Tâm Viên (1819–1889, Sa môn Pháp Huy tự Tâm Viên) trụ trì Tổ đình Vĩnh Nghiêm (chùa Đức La, Bắc Giang) là bậc Cao tăng chấn hưng quy củ Giới đàn và việc san khắc Mộc bản (hơn 3.050 ván khắc gỗ với 34 đầu kinh – luật – luận quý như Luật Sa-di, Tỳ-kheo Giới Kinh, Tam Tổ Thực Lục...). Năm 1858 (khi 18 tuổi), Đại lão Hòa thượng Thích Thanh Hanh — Đệ nhất Pháp chủ Phật giáo Bắc Kỳ sau này — đã về nương Ngài Tâm Viên tu học và thọ Đại giới năm 1860 tại Đại giới đàn Vĩnh Nghiêm. Bộ "Vĩnh Nghiêm Tùng Thư" hiện cũng đang được trân trọng lưu giữ trong Thư viện Tùng Lâm Hòa Phúc.',
        recallQuestion: 'Theo quy tắc trình bày câu đối (對聯) cổ truyền, thứ tự đọc và thanh điệu kết thúc của hai vế Phải – Trái như thế nào?',
        recallOptions: [
          'Đọc từ Phải sang Trái: vế bên Phải (vế 1) kết Thanh Trắc (仄), vế bên Trái (vế 2) kết Thanh Bằng (平)',
          'Đọc từ Trái sang Phải: cả hai vế đều kết Thanh Trắc',
          'Đọc từ dưới lên trên và kết bằng thanh Hỏi',
        ],
        recallCorrectIdx: 0,
      },
    ],
    conceptCards: [
      {
        title: 'Luật Bằng Trắc Câu Đối & Cách Bày Trí Hoa Văn Lối Môn (門)',
        hanziBadge: '右仄左平 · 門(1-2 / 3-4) · 靈獸朝中',
        hanViet: 'Nguyên tắc đọc – treo – khắc liễn đối tại chùa và từ đường',
        summary: 'Tóm tắt trọn vẹn các quy tắc mỹ thuật & âm luật thầy truyền trên lớp:',
        bullets: [
          'Âm nhạc, thơ ca, đối liễn đều dựa trên 2 nhóm thanh: Thanh BẰNG (平 — không dấu & dấu huyền) và Thanh TRẮC (仄 — sắc, hỏi, ngã, nặng).',
          'Thứ tự câu đối: Viết/đọc Phải → Trái. Vế 1 (tay phải) chữ cuối mang THANH TRẮC; vế 2 (tay trái) chữ cuối mang THANH BẰNG.',
          'Câu đối 4 vế lối Môn (門): Vế 1 ngoài cùng phải → Vế 2 bên trong phải → Vế 3 ngoài cùng trái → Vế 4 bên trong trái.',
          'Hoa văn dù / dây triện hai bên vế đối thiết kế ngoài-trong đối ứng hài hòa; còn linh thú chạm khắc ở hai vế luôn quay mặt hướng chầu vào chính tâm!',
        ],
      },
      {
        title: 'Khoa Tán Chữ Gợi Nhớ & Tra Cứu Hòa Thượng Tâm Viên (Vĩnh Nghiêm)',
        hanziBadge: '愁(禾+火+心) · 啟蒙(開昏暗) · 永嚴心圓禪師',
        hanViet: 'Ghi nhớ nhanh mặt chữ Hán qua hình ảnh và mạch Khải Mông Tri Ân',
        summary: 'Mở rộng phép tán chữ & làm sáng tỏ chú thích vở về Tổ Vĩnh Nghiêm:',
        bullets: [
          'Tán chữ Sầu (愁): Hòa (禾 lúa) + Hỏa (火 lửa) = Thu (秋), đè lên Tâm (心) thành Sầu (愁). Có thể nhân rộng cho 明 (Nhật+Nguyệt), 好 (Nữ+Tử), 安 (Miên+Nữ), 休 (Nhân+Mộc), 忘 (Vong+Tâm).',
          'Cảm niệm Khải Mông Tri Ân (感念啟蒙知恩): Cảm ân bậc thầy đã khai mở màn đêm mù tối (Khải = mở; Mông = tăm tối chưa sáng).',
          'Hòa thượng Tâm Viên (1819–1889) & Vĩnh Nghiêm: Bậc tôn túc chủ trì Đại giới đàn chốn tổ Vĩnh Nghiêm, thầy thế độ Tổ Thích Thanh Hanh (thọ học năm 18 tuổi, 1858) và người gìn giữ kho Mộc bản Kinh – Luật (34 đầu sách / Vĩnh Nghiêm Tùng Thư). (Chú thích "18ff 3 quyển" trong vở có thể ứng với mốc năm 1858 / tuổi 18 hoặc 3 tập giới đàn cổ của Vĩnh Nghiêm để đối chiếu thêm).',
        ],
      },
    ],
    quotes: [
      {
        source: 'Kinh Thư — Đại Vũ Mô (書經 · 大禹謨) & Chúc Thọ Văn Chương',
        chuHan: '滿招損，謙受益；椿萱並茂，感念啟蒙。',
        phienAm: 'Mãn chiêu tổn, khiêm thụ ích; Xuân Huyên tịnh mậu, cảm niệm khải mông.',
        dichNghia: 'Tự mãn thì chuốc lấy tổn hại, khiêm nhường thì nhận được lợi ích; kính chúc cha Xuân mẹ Huyên cùng xanh tốt dài lâu, hằng cảm niệm ân đức bậc thầy khai sáng thuở ban đầu.',
        teachingPoint: 'Kết nối liền mạch bốn chữ khóa đạo đức của Bài 14: Khiêm (謙) – Mãn (滿) – Xuân Huyên (椿萱) – Khải Mông (啟蒙).',
      },
    ],
    practiceTip:
      'Hãy viết đối xứng 2 vế vào vở: Vế Phải "滿招損 (Trắc)" — Vế Trái "謙受益 (Bằng / nhập thanh cổ)", kèm cặp chúc song thân 椿萱並茂 và công thức tán chữ 愁 = 禾 + 火 + 心!',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // BÀI 15: NGŨ QUAN · TỔ TIÊN · ĐỐ CHỮ ĐIỀN (田) · HẠNG THÁC · BỘ THỊ (礻) & NGŨ HÀNH
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'ngu-quan-tu-to-cau-do-dien-hang-thac-va-ngu-hanh',
    code: 'Bài 15',
    shortTitle: 'Ngũ Quan · Đố Chữ Điền · Ngũ Hành',
    title: 'Ngũ Quan & Tổ Tiên (耳目口鼻 · 高曾祖考), Đố Chữ Điền (田), Hạng Thác (項橐), Bộ Thị (視/礻) & Ngũ Hành – Tứ Quý',
    subtitle: 'Trạng nguyên Nguyễn Hiền giải câu đố chữ Điền (兩日平頭日…), Hạng Thác 7 tuổi làm thầy Khổng Tử, mẹo "Y thiếu 1 nét" phân biệt 礻 vs 衤 & Bảng tra Hành Kim Mùa Thu',
    headerCalligraphy: '兩日平頭日 · 昔仲尼師項橐',
    headerHanViet: 'Lưỡng nhật bình đầu nhật · Tích Trọng Ni sư Hạng Thác',
    sealLeft: '田',
    sealRight: '行',
    overviewLead:
      'Tổng hợp chủ đề Ngũ quan trên cơ thể người, hệ thống danh xưng Tổ tiên trên sớ điệp, hai giai thoại Thần đồng Á Đông (Nguyễn Hiền giải chữ Điền 田 và Hạng Thác bảy tuổi làm thầy Khổng Tử), mẹo nhận diện bộ Thị (礻) – chữ Lễ (禮) cùng bảng Ngũ Hành ứng Bốn Mùa.',
    overviewParagraphs: [
      'Trên gương mặt và thân thể người học Hán Nôm, bộ Ngũ quan gồm Nhĩ (耳 tai — nghe trong Văn Tư Tu 聞思修), Mục (目 mắt — chữ Nhãn 眼 đặt Mục bên trái hay hất nhẹ nét đáy; chữ Mi 眉 lông mày đặt Mục ở dưới), Khẩu (口 miệng), Tỵ (鼻 mũi — cùng chữ Tự 自 vốn vẽ sống mũi tượng trưng cho bản thân) và động tác chắp tay Củng (拱). Trong gia phả và văn thỉnh gia tiên nối liền các thế hệ từ trên xuống dưới: Cao Tổ (高祖 — kỵ) → Tằng Tổ (曾祖 — cụ) → Tổ (祖 — ông) → Khảo (考 — cha đã mất) và Tỷ (妣 — mẹ/bà đã mất), gộp thành câu quen thuộc "Cao Tằng Tổ Khảo, Cao Cao Tằng Tổ Tỷ".',
      'Hai tích điển kinh điển làm sống động từng nét chữ: (1) Bài thơ đố chữ Điền (田) gồm "Lưỡng nhật bình đầu nhật / Tứ sơn điên đảo sơn / Lưỡng vương tranh nhất quốc / Tứ khẩu tung hoành gian" gắn liền với Trạng Nguyên Nguyễn Hiền (13 tuổi đi đối đáp sứ Bắc); và (2) Thần đồng Hạng Thác (項橐) 7 tuổi đứng chắn đường hỏi vặn Khổng Tử về thành trì, lông mày, con ngỗng, cây trúc được ghi trong Tam Tự Kinh ("昔仲尼，師項橐"). Sang phần tra cứu hệ chữ bộ Thị (礻 — "bộ Y thiếu mất 1 nét") thầy giúp phân biệt rõ 視 (Thị = 礻+ 見), 禮 (Lễ), 福 (Phúc), 祝 (Chúc), 靖/靜 (Tĩnh/Thanh) với chữ Thực/Hưởng (食/饗), đồng thời lập bảng hoàn chỉnh Ngũ Hành – Bốn Mùa – Ngũ Tạng giải thích vì sao Mùa Thu thuộc Hành Kim (tạng Phế 肺 — phổi) dễ nhiễm khí táo khô mà sinh ốm!',
    ],
    chars: [
      {
        id: 'b15-ngu-quan-to-tien',
        char: '目',
        hanViet: 'Mục (và 眼 Nhãn · 眉 Mi · 耳 Nhĩ · 口 · 鼻 · 自 · 高曾祖考妣)',
        pinyin: 'mù',
        shortMeaning: 'Ngũ quan thân thể người & Hệ thống xưng hô Tổ tiên (祖 · 妣 · 高曾祖考)',
        isKey: true,
        streamCol: 0,
        orderIndex: 0,
        strokeRule: 'Mục (目): Sổ trái → Ngang gập móc → 2 nét ngang trong → Ngang đáy đóng lại (đứng trái thường thu gọn/hất nhẹ)',
        radicals: [
          { symbol: '目', name: 'Bộ Mục (con mắt — thứ 109)', meaning: 'Gốc trong Nhãn (眼 = 目+艮) và Mi (眉 — lông mày trên mắt 目)' },
          { symbol: '耳', name: 'Bộ Nhĩ (tai — thứ 128)', meaning: 'Nghe (Văn 聞) trong tam tuệ Văn – Tư – Tu (聞思修)' },
          { symbol: '自', name: 'Bộ Tự / Tỵ (mũi — 132/209)', meaning: 'Tự (自) vốn vẽ cái mũi chỉ chính bản thân; thêm Phủ/Tý thành Tỵ (鼻)' },
        ],
        variants: [
          {
            glyph: '耳 · 目 · 眼 · 眉',
            label: '1. Nhĩ (tai) · Mục (mắt) · Nhãn (眼 mắt) · Mi (眉 lông mày)',
            structure: 'Nhĩ (耳) nghe đạo; Mục (目) nhìn; Nhãn (眼 = 目 + Cấn 艮); Mi (眉) có bộ Mục nằm bên dưới nét vòm lông mày!',
            note: 'Khi đứng làm vế trái (眼), bộ Mục thu hẹp và có thể hất nhẹ đáy.',
          },
          {
            glyph: '口 · 鼻 · 自 · 拱',
            label: '2. Khẩu (口 miệng) · Tỵ (鼻 mũi) · Tự (自) · Củng (拱 chắp tay)',
            structure: 'Khẩu (口 = 3 nét); Tỵ (鼻 = 自 ở trên đầu bộ Tý); Củng (拱 = 扌 + 共 = chắp tay vái chào trang nghiêm).',
            note: 'Chữ Cổ (古 = 十 + 口) gọi là "Thập khẩu tương truyền".',
          },
          {
            glyph: '高曾祖考 · 祖妣',
            label: '3. Gia phả Tổ Tiên: Cao – Tằng – Tổ – Khảo – Tỷ',
            structure: 'Cao Tổ (高祖 = Kỵ đời 4) → Tằng Tổ (曾祖 = Cụ đời 3) → Tổ (祖 = Ông) → Khảo (考 = Cha quá cố) & Tỷ (妣 = Mẹ/Bà quá cố).',
            note: 'Trên bài vị và sớ gia tiên hay đọc dồn: "Cao Tằng Tổ Khảo, Cao Cao Tằng Tổ Tỷ".',
          },
        ],
        compounds: [
          { word: '聞思修 · 拱手', hanViet: 'Văn Tư Tu · Củng thủ', meaning: 'Nghe – Suy ngẫm – Thực hành · Chắp tay cung kính' },
          { word: '高曾祖考妣', hanViet: 'Cao Tằng Tổ Khảo Tỷ', meaning: 'Toàn thể chư vị gia tiên nhiều đời (Kỵ – Cụ – Ông – Cha – Mẹ)' },
        ],
        etymologyHook:
          'Chỉ một vòng quanh khuôn mặt là thuộc ngay 5 bộ thủ lớn (Ngũ quan): Tai (耳 Nhĩ) · Mắt (目 Mục — lên trên chút là Lông mày 眉 Mi!) · Mũi (自 Tự / 鼻 Tỵ) · Miệng (口 Khẩu), chắp tay lại thành Củng (拱) lễ kính Tổ Khảo Tổ Tỷ (祖考 · 祖妣)!',
        dharmaNote:
          'Trong lễ Bái Tạ Gia Tiên và Trai Đàn Chẩn Tế (Mông Sơn / Thủy Lục), xưng đúng thứ bậc Cao – Tằng – Tổ – Khảo – Tỷ thể hiện trọn vẹn lòng hiếu kính và pháp thức chuẩn mực.',
        storyTitle: 'Chữ Tự (自) Và Cái Mũi: Vì Sao Người Xưa Chỉ Mũi Khi Nói "Tôi"?',
        storyBody:
          'Trong Giáp Cốt Văn, chữ Tự (自) chính là hình vẽ sống mũi với hai cánh mũi, về sau dùng chỉ "tự mình" bởi theo thói quen Đông Á, khi tự xưng mình người ta thường chỉ tay vào sống mũi chứ không chỉ vào ngực. Để phân biệt nghĩa gốc cái mũi với nghĩa "tự thân", cổ nhân thêm bộ Tý ở dưới thành chữ Tỵ (鼻).',
        recallQuestion: 'Trong hệ thống xưng hô Tổ tiên trên gia phả và văn sớ Hán Nôm, hai chữ "Khảo" (考) và "Tỷ" (妣) chỉ ai?',
        recallOptions: [
          'Khảo (考) là Cha/Ông đã khuất; Tỷ (妣) là Mẹ/Bà đã khuất (thường ghép với Cao – Tằng – Tổ)',
          'Khảo là kỳ thi; Tỷ là chị em gái còn sống',
          'Khảo là thầy thuốc; Tỷ là con cháu đời sau',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b15-dien-trang-nguyen',
        char: '田',
        hanViet: 'Điền (Câu Đối Đố Chữ — Trạng Nguyên Nguyễn Hiền 阮賢)',
        pinyin: 'tián',
        shortMeaning: '兩日平頭日 · 四山顛倒山 · 兩王爭一國 · 四口縱橫間 — Giai thoại Nguyễn Hiền 13 tuổi',
        isKey: true,
        streamCol: 0,
        orderIndex: 1,
        strokeRule: 'Sổ trái → Ngang gập móc → Ngang giữa → Sổ giữa → Ngang đáy đóng vuông',
        radicals: [
          { symbol: '田', name: 'Bộ Điền (ruộng — thứ 102)', meaning: 'Mặt ruộng chia 4 ô vuông vắn, chứa 4 chữ 口, 2 chữ 日, 2 chữ 王, 4 chữ 山 quay vào nhau!' },
        ],
        variants: [
          {
            glyph: '田 = 日 + 日',
            label: '1. Lưỡng nhật bình đầu nhật (兩日平頭日) — Vẽ theo chiều dọc',
            structure: 'Hai chữ Nhật (日) đặt ghép ngang/chụm bằng đầu nhau tạo nên vóc chữ Điền (田) hình chữ nhật!',
            note: 'Bình (平) = bằng phẳng; Đầu (頭) = đầu; Nhật (日) = ngày/mặt trời.',
          },
          {
            glyph: '田 = 4 × 山 / 2 × 王',
            label: '2. Tứ sơn điên đảo sơn · Lưỡng vương tranh nhất quốc',
            structure: 'Bốn chữ Sơn (山) quay đầu đảo lộn bốn cạnh ghép thành khung vuông chữ Điền; hai chữ Vương (王) đứng dọc–ngang lồng vào giữa một khung Quốc (囗)!',
            note: 'Điên đảo (顛倒) = xoay ngược lộn vào nhau.',
          },
          {
            glyph: '田 = 4 × 口',
            label: '3. Tứ khẩu tung hoành gian (四口縱橫間)',
            structure: 'Bốn chữ Khẩu (口) xếp thẳng hàng dọc ngang (tung hoành 縱橫) nằm gọn bên trong (gian 間)!',
            note: 'Ghép 4 câu thơ lại chỉ có MỘT đáp án tuyệt diệu: Chữ ĐIỀN (田)!',
          },
        ],
        compounds: [
          { word: '田園 · 福田', hanViet: 'Điền viên · Phước điền', meaning: 'Ruộng vườn · Ruộng phước (công đức cúng dường Tam Bảo sinh quả lành)' },
        ],
        etymologyHook:
          'Bốn câu thơ đố thần sầu mà giải xong chỉ là chữ ĐIỀN (田) 5 nét: Hai chữ Nhật bằng đầu (兩日平頭日) · Bốn núi đảo ngược (四山顛倒山) · Hai vua tranh một nước (兩王爭一國) · Bốn miệng nằm dọc ngang ở giữa (四口縱橫間)!',
        dharmaNote:
          'Trong nhà Phật, chữ Điền (田) gắn với hình tượng Y Cà-sa (Ruộng phước — 福田衣) của Tăng đoàn, chia ô bờ ruộng như từng ô chữ Điền.',
        storyTitle: 'Tra Cứu Giai Thoại Trạng Nguyên Nguyễn Hiền (阮賢, 1235–1255) Giải Câu Đố Chữ Điền',
        storyBody:
          'Vào đời Trần Thái Tông (1247), cậu bé Nguyễn Hiền người Nam Định đỗ Trạng nguyên khi mới 12–13 tuổi — trẻ nhất lịch sử khoa cử Việt Nam. Khi sứ giả phương Bắc đưa ra bài thơ đố 4 câu "Lưỡng nhật bình đầu nhật / Tứ sơn điên đảo sơn / Lưỡng vương tranh nhất quốc / Tứ khẩu tung hoành gian" khiến cả triều đình lúng túng, vua cho xe ngựa rước Nguyễn Hiền đang còn thơ ấu vào triều giải nghĩa chỉ bằng một chữ: ĐIỀN (田 = Ruộng)! (Câu chuyện rất phổ biến trong văn hóa dân gian & thư tịch Hán Nôm Việt).',
        recallQuestion: 'Đáp án duy nhất của bài thơ đố 4 câu "Lưỡng nhật bình đầu nhật / Tứ sơn điên đảo sơn / Lưỡng vương tranh nhất quốc / Tứ khẩu tung hoành gian" là chữ Hán nào?',
        recallOptions: [
          'Chữ Điền (田 — Ruộng)',
          'Chữ Quốc (國 — Đất nước)',
          'Chữ Nhật (日 — Mặt trời)',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b15-hang-thac-thi-le',
        char: '視',
        hanViet: 'Thị (cùng 礻 Bộ Thị · 衤 Bộ Y · 禮 · 靖 · 項橐 Hạng Thác)',
        pinyin: 'shì',
        shortMeaning: 'Nhìn kỹ (視 = 礻 + 見) · Mẹo "Y thiếu 1 nét" & Giải đáp nhóm chữ cạnh chữ Lễ (禮)',
        isKey: true,
        streamCol: 1,
        orderIndex: 0,
        strokeRule: 'Thị (礻 — 4 nét: chấm + ngang gập + sổ + 1 chấm phải!) → Kiến (見 — 7 nét)',
        radicals: [
          { symbol: '礻', name: 'Bộ Thị (từ 示 — thứ 113, 4 nét)', meaning: 'Cầu cúng, lễ bái, thần linh — thầy gọi vui là "bộ Y 衤 thiếu 1 nét"!' },
          { symbol: '衤', name: 'Bộ Y (từ 衣 — thứ 145, 5 nét)', meaning: 'Áo mặc — có TỚI 2 NÉT nhỏ (phẩy + chấm) ở vai phải, cẩn thận đừng lẫn với 礻!' },
          { symbol: '見', name: 'Bộ Kiến (thứ 147 — nhìn thấy)', meaning: 'Con mắt (目) đặt trên đôi chân bước (儿) → thấy rõ ràng' },
        ],
        variants: [
          {
            glyph: '視 (礻+見)',
            label: '1. Chữ Thị = Bộ Thị (礻) + Bộ Kiến (見)',
            structure: 'Thần linh soi xét (礻) + đôi mắt nhìn (見) = nhìn kỹ, xem xét (Thị giác 視覺 · Khinh thị 輕視)!',
            note: 'Nhớ mẹo thầy dạy: 礻 chỉ có 1 nét chấm phải ("chữ Y thiếu 1 nét"), còn bộ Y 衤 (áo mặc) có 2 nét!',
          },
          {
            glyph: '項橐 (昔仲尼，師項橐)',
            label: '2. Tích Hạng Thác (項橐) 7 tuổi làm thầy Khổng Tử',
            structure: 'Gặp xe Khổng Tử chắn thành đất, Hạng Thác đối đáp từ chuyện thành trì, ngôi sao, cột nhà, lông mày (眉 Mi), đến chim ngỗng – rùa – cây trúc!',
            note: 'Chép trang trọng trong Tam Tự Kinh (三字經): "昔仲尼，師項橐" — Thánh nhân thấy ai hiểu biết hơn đều tôn làm thầy!',
          },
          {
            glyph: '禮 · 福 · 祝 · 靖 · 靜 · 饗',
            label: '3. Đối chiếu nhóm chữ trong ghi chép của thầy quanh chữ Lễ (禮)',
            structure: '① Mang 礻 & Khẩu 口: 禮 (礻 + 曲 + 豆 trong 豆 có 口), 福 (礻+一+口+田), 祝 (礻+口+儿); ② Mang Thanh 青 / Tịnh 立·爭: 靖 (立+青), 靜 (青+爭), 請 (訁+青 = mời); ③ Mang Thực 食 / 今: 食 (亼+良, đầu rất giống chữ 今!), 饗 (bộ Thực 食 = lễ thết cúng lớn)!',
            note: 'Bản thân chữ 禮 viết bằng 礻 + 曲 + 豆 (không có bộ Thực 食 hay bộ Kim 今), nhưng các chữ cầu cúng/tĩnh lặng kế cận đều có chung những bộ mà thầy ghi chú!',
          },
        ],
        compounds: [
          { word: '視覺 · 禮拜', hanViet: 'Thị giác · Lễ bái', meaning: 'Khả năng nhìn thấy (bộ 礻 + 見) · Lễ bái thần Phật (bộ 礻)' },
          { word: '清淨 · 安靖', hanViet: 'Thanh tịnh · An tĩnh', meaning: 'Trong sạch yên tĩnh (nhóm chữ Thanh 青 + Tịnh 爭/立)' },
        ],
        etymologyHook:
          'Mẹo nhớ không bao giờ viết nhầm suốt đời: Bộ Y (衤 — áo mặc) có ĐÔI TAI 2 nét ở bên phải; bỏ bớt 1 nét chỉ còn 1 chấm phải thì biến thành Bộ THỊ (礻 — lễ bái thần linh)! Lắp thêm chữ Kiến (見) thành chữ THỊ (視 = nhìn kỹ)!',
        dharmaNote:
          'Tâm bình đẳng tôn sư trọng đạo thể hiện qua tích Khổng Tử bái cậu bé Hạng Thác 7 tuổi làm thầy ("Tích Trọng Ni, sư Hạng Thác" 昔仲尼，師項橐) — đúng với tinh thần khiêm hạ nhà Phật.',
        storyTitle: 'Kiểm Tra Giúp Thầy: Nhóm Chữ Quanh Chữ Lễ (禮) Có Bộ Thực (食) · Kim (今) · Khẩu (口) · Thanh (青)',
        storyBody:
          'Đối chiếu trực tiếp từ 9.897 mục Từ điển Thiều Chửu (1942): (1) Chữ Lễ (禮) gồm 礻 (lễ bái) + 曲 + 豆 (cái bát cao, ở giữa chữ Đậu 豆 có chữ Khẩu 口); gần đó cùng họ lễ bái còn có 福 (Phúc: 礻+一+口+田), 祝 (Chúc: 礻+口+儿) đều mang bộ Khẩu 口! (2) Chữ có "Tịnh + Thanh (青)" chính là chữ 靖 (Tĩnh = Lập 立 + Thanh 青) và 靜 (Tĩnh = Thanh 青 + Tranh 爭), cùng 請 (Thỉnh = Ngôn 訁 + Thanh 青). (3) Chữ có đầu giống Kim (今) & Thực (食) chính là bộ Thực 食 (亼 + 良) hay gặp trong chữ 饗 (Hưởng — lễ tế hưởng lớn), không phải nét ghép trực tiếp của chữ Lễ 禮.',
        recallQuestion: 'Làm sao phân biệt chính xác bộ Thị (礻 — lễ bái, như 視 · 禮 · 福) với bộ Y (衤 — áo mặc, như 初 · 補)?',
        recallOptions: [
          'Bộ Thị (礻) chỉ có 1 nét chấm ở bên phải (4 nét — như "chữ Y thiếu 1 nét"); còn bộ Y (衤) có tới 2 nét phẩy & chấm ở bên phải (5 nét)',
          'Bộ Thị (礻) viết bằng bộ Hỏa (灬) ở dưới',
          'Hai bộ giống hệt nhau hoàn toàn về số nét',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'b15-ngu-hanh-mua-thu',
        char: '金',
        hanViet: 'Kim (Bảng Tra Ngũ Hành 五行 · Tứ Quý 四季 · Ngũ Tạng 五臟)',
        pinyin: 'jīn',
        shortMeaning: 'Mùa Thu hành Kim (tạng Phế 肺 dễ ốm) & Hệ thống Ngũ Hành: Mộc · Hỏa · Thổ · Kim · Thủy',
        isKey: true,
        streamCol: 1,
        orderIndex: 1,
        strokeRule: 'Nhân (人) trùm mái → hai nét ngang (一 一) → sổ giữa → hai chấm (丷) → ngang đáy',
        radicals: [
          { symbol: '金', name: 'Bộ Kim (kim loại — thứ 167)', meaning: 'Hành KIM ứng với MÙA THU (秋), Phương Tây (西), Sắc Trắng (白), Tạng Phế (肺 — phổi)' },
          { symbol: '肺', name: 'Chữ Phế (月/⺼ + 市)', meaning: 'Phổi chủ hô hấp — gặp tiết thu hanh khô (Khí Táo 燥) dễ ho cảm, ốm!' },
        ],
        variants: [
          {
            glyph: '春木 → 肝',
            label: '1. Mùa Xuân (春) — Hành Mộc (木) — Phương Đông (東) — Sắc Xanh (青)',
            structure: 'Ứng với tạng Can (肝 — gan), linh thú Thanh Long (青龍), tính sinh phát tươi xanh.',
            note: 'Mộc sinh Hỏa (Xuân chuyển sang Hạ).',
          },
          {
            glyph: '夏火 → 心',
            label: '2. Mùa Hạ (夏) — Hành Hỏa (火) — Phương Nam (南) — Sắc Đỏ (赤)',
            structure: 'Ứng với tạng Tâm (心 — tim), linh thú Chu Tước (朱雀), khí dương rực rỡ.',
            note: 'Hỏa sinh Thổ (Hạ sang Trường Hạ / Giao mùa).',
          },
          {
            glyph: '長夏土 → 脾',
            label: '3. Giao mùa / Trường Hạ (長夏) — Hành Thổ (土) — Trung Ương (中) — Vàng (黃)',
            structure: 'Ứng với tạng Tỳ (脾 — tiêu hóa), chia đều 18 ngày cuối mỗi mùa hoặc cuối Hạ.',
            note: 'Thổ sinh Kim (đất chứa quặng kim loại).',
          },
          {
            glyph: '秋金 → 肺 · 冬水 → 腎',
            label: '4. Mùa Thu (秋) Hành Kim (金) → Phế (肺) & Mùa Đông (冬) Hành Thủy (水) → Thận (腎)',
            structure: 'Thu – Hành Kim (Tây 西 · Bạch Hổ 白虎) ứng tạng Phế (肺 — phổi), khí Táo khô hanh nên MÙA THU DỄ ỐM (疾 tật · 病 bệnh · 殘 tàn); Đông – Hành Thủy (Bắc 北 · Huyền Vũ 玄武) ứng tạng Thận (腎).',
            note: 'Mạch Tương Sinh khép kín: Mộc → Hỏa → Thổ → Kim → Thủy → Mộc!',
          },
        ],
        compounds: [
          { word: '五行生剋', hanViet: 'Ngũ hành sinh khắc', meaning: 'Tương sinh (Mộc→Hỏa→Thổ→Kim→Thủy) & Tương khắc (Mộc→Thổ→Thủy→Hỏa→Kim)' },
          { word: '金秋養肺', hanViet: 'Kim thu dưỡng phế', meaning: 'Mùa thu hành Kim cần dưỡng phổi, giữ ẩm tránh khí táo gây cảm bệnh' },
        ],
        etymologyHook:
          'Thuộc trọn bảng Ngũ Hành – Tứ Quý qua vòng tròn chuyển mùa Việt Nam: Xuân cây đâm chồi (Mộc 木 → Gan) → Hạ nắng rực lửa (Hỏa 火 → Tim) → Giao mùa đất dưỡng (Thổ 土 → Tỳ) → Thu gió hanh khô thu liễm (Kim 金 → Phổi nên dễ ốm bệnh 病!) → Đông giá lạnh tàng trữ (Thủy 水 → Thận)!',
        dharmaNote:
          'Hiểu Ngũ Hành giúp lý giải sự tương hợp âm dương trong y học cổ truyền nhà chùa (Tuệ Tĩnh Nam Dược), phong thủy kiến trúc Tam Bảo và từ vựng y thư Hán Nôm.',
        storyTitle: 'Tra Cứu Hệ Thống Ngũ Hành (五行) – Bốn Mùa (四季) – Ngũ Tạng (五臟)',
        storyBody:
          'Theo lý luận Đông phương: (1) Xuân (春) – Hành Mộc – Đông – Tạng Can (肝); (2) Hạ (夏) – Hành Hỏa – Nam – Tạng Tâm (心); (3) Giao mùa / Trường Hạ (18 ngày cuối mỗi mùa) – Hành Thổ – Trung Ương – Tạng Tỳ (脾); (4) Thu (秋) – Hành Kim – Tây – Tạng Phế (肺); (5) Đông (冬) – Hành Thủy – Bắc – Tạng Thận (腎). Vì mùa Thu chủ khí Táo (khô se lạnh) tương ứng Hành Kim và tạng Phế (phổi chủ hô hấp, ghét khô), nên sang thu người ta rất dễ bị ho khan, viêm họng, cảm mạo — đúng với lời thầy giải thích "Hành Kim là mùa thu dễ ốm"!',
        recallQuestion: 'Theo học thuyết Ngũ Hành và Tứ Quý, mùa Thu (秋) thuộc hành nào và ứng với tạng nào trong cơ thể nên hay dễ ốm?',
        recallOptions: [
          'Hành Kim (金) — ứng với tạng Phế (肺 — phổi, chủ hô hấp, nhạy cảm với khí thu khô hanh)',
          'Hành Hỏa (火) — ứng với tạng Tâm (tim)',
          'Hành Thủy (水) — ứng với tạng Thận (thận)',
        ],
        recallCorrectIdx: 0,
      },
    ],
    conceptCards: [
      {
        title: 'Bảng Tra Ngũ Hành (五行) – Bốn Mùa – Ngũ Tạng – Phương Vị & Màu Sắc',
        hanziBadge: '春木(東青肝) · 夏火(南赤心) · 土(中黃脾) · 秋金(西白肺) · 冬水(北黑腎)',
        hanViet: 'Kết quả tra cứu đầy đủ giúp học và nhận mặt chữ theo 5 hành',
        summary: 'Bảng đối chiếu hoàn chỉnh theo yêu cầu tra cứu của thầy trên lớp:',
        bullets: [
          'Hành Mộc (木): Mùa Xuân (春) · Đông (東) · Xanh (青) · Tạng Can (肝 — gan) · Linh vật Thanh Long.',
          'Hành Hỏa (火): Mùa Hạ (夏) · Nam (南) · Đỏ (赤) · Tạng Tâm (心 — tim) · Linh vật Chu Tước.',
          'Hành Thổ (土): Trường Hạ / Cuối 4 mùa · Trung Ương (中) · Vàng (黃) · Tạng Tỳ (脾 — tiêu hóa).',
          'Hành Kim (金): Mùa Thu (秋) · Tây (西) · Trắng (白) · Tạng Phế (肺 — phổi → thu khí táo khô dễ ốm 病/疾) · Linh vật Bạch Hổ.',
          'Hành Thủy (水): Mùa Đông (冬) · Bắc (北) · Đen (黑) · Tạng Thận (腎 — thận) · Linh vật Huyền Vũ.',
        ],
      },
      {
        title: 'Kiểm Tra Nhóm Chữ Quanh Chữ Lễ (禮) & Ngũ Quan · Gia Phả Tổ Khảo',
        hanziBadge: '禮(礻曲豆) · 視(礻見) · 衤vs礻 · 高曾祖考妣',
        hanViet: 'Chốt rõ từng bộ thủ dễ nhầm khi học chữ cúng lễ & thân thể',
        summary: 'Tóm tắt kết quả tra cứu đối chiếu các ghi chú chưa rõ chữ trên vở:',
        bullets: [
          'Phân biệt bộ Thị (礻 — 4 nét: chấm + ngang gập + sổ + 1 chấm phải, ví dụ 視 · 禮 · 福 · 祝) với bộ Y (衤 — 5 nét: có 2 nét vai phải chỉ áo mặc như 初 · 補).',
          'Chữ Lễ (禮) cấu tạo từ 礻 + 曲 + 豆 (không dùng bộ Thực 食 hay Kim 今). Trong vở của thầy, chữ có Khẩu 口 + Thị 礻 là 福 (Phúc) / 祝 (Chúc); chữ có Thanh 青 + Lập/Tranh là 靖 / 靜 (Tĩnh) hoặc 請 (Thỉnh); còn chữ giống đầu 今 + 良 chính là bộ Thực 食 (trong 饗 hưởng tế).',
          'Hai tích kinh điển: Câu đố chữ Điền 田 (兩日平頭日…) của Trạng nguyên Nguyễn Hiền 13 tuổi; và Hạng Thác (項橐) 7 tuổi làm thầy Khổng Tử trong Tam Tự Kinh (昔仲尼，師項橐).',
        ],
      },
    ],
    quotes: [
      {
        source: 'Câu Đố Chữ Điền (Trạng Nguyên Nguyễn Hiền) & Tam Tự Kinh (三字經)',
        chuHan: '兩日平頭日，四山顛倒山；兩王爭一國，四口縱橫間。（昔仲尼，師項橐）',
        phienAm: 'Lưỡng nhật bình đầu nhật, tứ sơn điên đảo sơn; lưỡng vương tranh nhất quốc, tứ khẩu tung hoành gian. (Tích Trọng Ni, sư Hạng Thác)',
        dichNghia: 'Hai chữ Nhật bằng đầu nhau, bốn chữ Sơn đảo ngược vào nhau; hai chữ Vương tranh một nước, bốn chữ Khẩu dọc ngang bên trong — giải ra chính là chữ Điền (田). Ngày xưa Khổng Tử từng bái cậu bé Hạng Thác bảy tuổi làm thầy.',
        teachingPoint: 'Khép lại Bài 15 bằng hai tích điển tôn vinh trí tuệ mẫn tiệp và tâm khiêm hạ học đạo.',
      },
    ],
    practiceTip:
      'Hãy vẽ một chữ Điền (田) lớn làm ô điền tự rồi tìm thử trong đó 2 chữ Nhật (日), 4 chữ Sơn (山), 2 chữ Vương (王) và 4 chữ Khẩu (口); sau đó viết đối xứng cặp bộ hay nhầm: 礻 (Thị — 4 nét: 視 · 禮 · 福) bên cạnh 衤 (Y — 5 nét: 初 · 補)!',
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // BÀI 16: THIỀN KỆ KINH KIM CANG — ƯNG VÔ SỞ TRỤ NHI SINH KỲ TÂM (BẢO TOÀN 100%)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'kinh-kim-cang-ung-vo-so-tru',
    code: 'Bài 16',
    shortTitle: 'Kinh Kim Cang · Ưng Vô Sở Trụ',
    title: 'Thiền Kệ Kinh Kim Cang: Ưng Vô Sở Trụ · Nhi Sinh Kỳ Tâm',
    subtitle: 'Kinh Kim Cang Bát-nhã · Phẩm thứ 10 (Trang Nghiêm Tịnh Độ) — Câu kinh khai ngộ Lục Tổ Huệ Năng',
    headerCalligraphy: '應無所住 · 而生其心',
    headerHanViet: 'Ưng vô sở trụ · Nhi sinh kỳ tâm',
    sealLeft: '佛',
    sealRight: '禪',
    overviewLead:
      'Tám chữ vàng trong Phẩm thứ 10 của bộ Kinh Kim Cang Bát-nhã Ba-la-mật-đa — lời khai thị tinh yếu bậc nhất của Thiền tông Đông Á.',
    overviewParagraphs: [
      'Đức Phật dạy Tôn giả Tu-bồ-đề rằng: chư Bồ-tát Ma-ha-tát muốn sinh khởi tâm thanh tịnh thì không nên để tâm dính mắc vào sắc, thanh, hương, vị, xúc, pháp; chính khi không còn chỗ bám víu ấy (應無所住 — Ưng vô sở trụ), cái tâm sáng suốt và từ bi rộng mở tự nhiên hiển lộ (而生其心 — Nhi sinh kỳ tâm).',
      'Đây cũng chính là câu kinh đã làm Lục Tổ Huệ Năng (六祖慧能) bừng tỉnh đại ngộ khi còn là chàng tiều phu đốn củi nơi chợ Lĩnh Nam, mở ra dòng chảy Thiền tông trực chỉ nhân tâm suốt hơn một thiên niên kỷ.',
    ],
    chars: [
      {
        id: 'ung',
        char: '應',
        hanViet: 'Ưng',
        pinyin: 'yīng',
        shortMeaning: 'Nên, đáng lẽ, tương ứng',
        isKey: false,
        streamCol: 0,
        orderIndex: 0,
        strokeRule: 'Ngoài trước, trong sau; Tâm dưới cùng',
        radicals: [
          { symbol: '广', name: 'Nghiễm', meaning: 'Mái nhà che chở' },
          { symbol: '心', name: 'Tâm', meaning: 'Tấm lòng bên trong' },
        ],
        etymologyHook: 'Dưới mái nhà (广) giữ tấm lòng (心) ngay thẳng, ứng hợp với lẽ đạo.',
        dharmaNote: 'Nghĩa là "nên", "hãy" — lời khai thị nhẹ nhàng nhưng chắc chắn của Đức Phật gửi đến người hành giả.',
        storyTitle: 'Lời Khai Thị Kinh Kim Cang',
        storyBody:
          'Khi Tôn giả Tu-bồ-đề thưa hỏi cách hàng phục vọng tâm, Đức Phật mở đầu bằng một chữ "Ưng" — hãy ứng dụng ngay giữa đời sống, không phải lý thuyết suông.',
        recallQuestion: 'Chữ 應 (Ưng) gồm bộ Nghiễm (mái nhà) và bộ nào ở dưới?',
        recallOptions: ['Bộ Tâm (心)', 'Bộ Thủy (氵)', 'Bộ Sơn (山)'],
        recallCorrectIdx: 0,
      },
      {
        id: 'vo',
        char: '無',
        hanViet: 'Vô',
        pinyin: 'wú',
        shortMeaning: 'Không nắm giữ, buông xả',
        isKey: true,
        streamCol: 0,
        orderIndex: 1,
        strokeRule: 'Trên trước, 4 chấm Hỏa dưới sau',
        radicals: [
          { symbol: '𠂉', name: 'Nhân nghiêng', meaning: 'Dáng người đang múa' },
          { symbol: '灬', name: 'Hỏa (4 chấm)', meaning: 'Tà áo chuyển động' },
        ],
        etymologyHook:
          'Tượng hình gốc là người múa cầm lông chim — uyển chuyển rồi tan biến vào hư không, nên mang nghĩa "không có, buông nhẹ".',
        dharmaNote:
          '"Vô" trong Phật pháp không phải trống rỗng vô nghĩa, mà là KHÔNG CHẤP TRƯỚC — thấy mọi sự đến đi tự nhiên mà lòng không nắm giữ.',
        storyTitle: 'Tiều Phu Nghe Kinh Bừng Tỉnh',
        storyBody:
          'Xưa Lục Tổ Huệ Năng còn là chàng tiều phu đốn củi ngoài chợ. Vừa nghe có người tụng đến bốn chữ "Ưng vô sở trụ", tâm Ngài lập tức buông sạch mọi vướng bận, bừng sáng tự tánh.',
        recallQuestion: 'Chữ 無 (Vô) trong Phật pháp khuyên ta điều gì?',
        recallOptions: ['Trốn tránh cuộc đời', 'Không nắm giữ, không chấp trước', 'Không cần làm việc thiện'],
        recallCorrectIdx: 1,
      },
      {
        id: 'so',
        char: '所',
        hanViet: 'Sở',
        pinyin: 'suǒ',
        shortMeaning: 'Nơi chốn, đối tượng',
        isKey: false,
        streamCol: 0,
        orderIndex: 2,
        strokeRule: 'Trái trước, phải sau (先左後右)',
        radicals: [
          { symbol: '戶', name: 'Hộ', meaning: 'Cánh cửa' },
          { symbol: '斤', name: 'Cân', meaning: 'Chiếc rìu thợ mộc' },
        ],
        etymologyHook: 'Tiếng rìu (斤) gõ bên cánh cửa (戶) chỉ nơi chốn người thợ đang làm việc → nghĩa là "chỗ, nơi".',
        dharmaNote:
          'Kết hợp thành "sở trụ" (所住) = chỗ để tâm bám víu vào (như danh lợi, lời khen tiếng chê, quá khứ hay tương lai).',
        storyTitle: 'Chỗ Đứng Của Tâm',
        storyBody:
          'Con chim bay ngang bầu trời không để lại dấu vết. Người tu cũng đi qua mọi hoàn cảnh mà tâm không dựng lều cắm trại ở bất kỳ khen chê nào.',
        recallQuestion: 'Cụm từ "Vô sở trụ" (無所住) có nghĩa sát nhất là gì?',
        recallOptions: ['Không có nhà để ở', 'Không mắc kẹt, không bám vào chỗ nào', 'Đi thật nhanh'],
        recallCorrectIdx: 1,
      },
      {
        id: 'tru',
        char: '住',
        hanViet: 'Trụ',
        pinyin: 'zhù',
        shortMeaning: 'Dừng lại, mắc kẹt, bám víu',
        isKey: true,
        streamCol: 0,
        orderIndex: 3,
        strokeRule: 'Trái trước, phải sau (先左後右)',
        radicals: [
          { symbol: '亻', name: 'Nhân đứng', meaning: 'Con người' },
          { symbol: '主', name: 'Chủ', meaning: 'Ngọn đèn / làm chủ một nơi' },
        ],
        etymologyHook:
          'Người (亻) dừng chân bên ngọn đèn làm chủ (主) một chỗ → nghĩa là "ở lại, dừng lại, bám víu".',
        dharmaNote:
          'Khi mắt thấy sắc đẹp mà tâm dính mắc không rời, tai nghe tiếng trái ý mà giận dữ mãi không buông — ấy là tâm đang bị "Trụ".',
        storyTitle: 'Hai Nhà Sư Qua Sông',
        storyBody:
          'Sư anh cõng cô gái qua dòng suối xiết rồi đặt xuống bờ. Đi tiếp mười dặm, sư em vẫn ấm ức hỏi: "Sao huynh lại chạm vào nữ nhân?" Sư anh mỉm cười: "Ta đã đặt cô ấy xuống bên bờ suối từ lâu, sao đệ vẫn còn vác theo tới tận đây?" — Mang theo trong lòng chính là "Trụ".',
        recallQuestion: 'Chữ 住 (Trụ) gồm bộ Nhân (亻) ghép với chữ nào?',
        recallOptions: ['Chữ Chủ (主)', 'Chữ Vương (王)', 'Chữ Thổ (土)'],
        recallCorrectIdx: 0,
      },
      {
        id: 'nhi',
        char: '而',
        hanViet: 'Nhi',
        pinyin: 'ér',
        shortMeaning: 'Mà, thế nhưng, liền đó',
        isKey: false,
        streamCol: 1,
        orderIndex: 4,
        strokeRule: 'Trên trước, khung dưới sau',
        radicals: [{ symbol: '而', name: 'Nhi (tượng hình)', meaning: 'Chòm râu rủ xuống mềm mại' }],
        etymologyHook: 'Chữ tượng hình vẽ nét râu rủ xuống nối liền tự nhiên — dùng làm từ nối "mà, liền ngay đó".',
        dharmaNote:
          'Chữ "Nhi" nối hai vế: buông (Vô sở trụ) MÀ vẫn làm việc thiện, vẫn sống trọn vẹn (Sinh kỳ tâm) — không phải buông xuôi thụ động.',
        storyTitle: 'Nhịp Cầu Trung Đạo',
        storyBody:
          'Nếu chỉ "vô sở trụ" mà thiếu "nhi sinh kỳ tâm", người học dễ rơi vào lạnh lẽo vô cảm. Chữ "Nhi" chính là nhịp cầu chuyển hóa từ tĩnh lặng sang từ bi.',
        recallQuestion: 'Vai trò của chữ 而 (Nhi) trong câu kinh là gì?',
        recallOptions: [
          'Chuyển tiếp: không kẹt MÀ vẫn khởi sinh tâm sáng',
          'Phủ định hoàn toàn vế trước',
          'Chỉ thời gian quá khứ',
        ],
        recallCorrectIdx: 0,
      },
      {
        id: 'sinh',
        char: '生',
        hanViet: 'Sinh',
        pinyin: 'shēng',
        shortMeaning: 'Nảy mầm, khởi phát, sống dậy',
        isKey: true,
        streamCol: 1,
        orderIndex: 5,
        strokeRule: 'Phẩy ngang trước, sổ giữa, chốt đáy sau',
        radicals: [
          { symbol: '屮', name: 'Triệt', meaning: 'Mầm cây non nhú lên' },
          { symbol: '土', name: 'Thổ', meaning: 'Mặt đất nuôi dưỡng' },
        ],
        etymologyHook:
          'Hình ảnh một mầm xanh (屮) vươn mình đâm chồi khỏi mặt đất (土) → "sinh sôi, nảy nở, khởi phát".',
        dharmaNote:
          'Khi tâm không còn bị rác phiền não bít kín, trí tuệ sáng suốt và lòng từ bi tự nhiên "Sinh" khởi mạnh mẽ như mầm non gặp mưa xuân.',
        storyTitle: 'Hạt Sen Ngàn Năm',
        storyBody:
          'Hạt sen nằm vùi trong lớp bùn sâu vẫn giữ nguyên sức sống. Chỉ cần nước trong và ánh nắng chạm tới, mầm sen liền vươn lên khỏi bùn mà không hề nhiễm mùi bùn.',
        recallQuestion: 'Hình tượng gốc của chữ 生 (Sinh) vẽ điều gì?',
        recallOptions: ['Dòng sông chảy ra biển', 'Mầm cây non vươn lên từ mặt đất', 'Ngọn lửa đang cháy'],
        recallCorrectIdx: 1,
      },
      {
        id: 'ky',
        char: '其',
        hanViet: 'Kỳ',
        pinyin: 'qí',
        shortMeaning: 'Cái ấy, tâm ấy (chân tâm)',
        isKey: false,
        streamCol: 1,
        orderIndex: 6,
        strokeRule: 'Trên trước, hai chân Bát (八) dưới sau',
        radicals: [
          { symbol: '甘', name: 'Cơ (cái sàng)', meaning: 'Chiếc nia đan tre' },
          { symbol: '八', name: 'Bát', meaning: 'Chân đế nâng đỡ' },
        ],
        etymologyHook: 'Tượng hình chiếc nia sàng gạo đặt trên đế — sau mượn làm đại từ chỉ định "cái ấy, vị ấy".',
        dharmaNote:
          '"Kỳ tâm" (其心) ở đây chỉ cho TÂM ẤY — tức là tâm thanh tịnh, sáng suốt vốn có nơi mỗi người, không phải tâm tham sân si thường ngày.',
        storyTitle: 'Viên Ngọc Trong Áo',
        storyBody:
          'Kinh Pháp Hoa kể chuyện người bạn say rượu được khâu viên ngọc quý vào vạt áo mà không hay, đi lang thang nghèo khổ. "Kỳ tâm" chính là viên ngọc vốn sẵn nơi mình.',
        recallQuestion: 'Cụm "Kỳ tâm" (其心) ám chỉ điều gì?',
        recallOptions: ['Tâm vọng tưởng, lo âu', 'Cái tâm thanh tịnh, sáng suốt vốn sẵn', 'Tâm của người khác'],
        recallCorrectIdx: 1,
      },
      {
        id: 'tam',
        char: '心',
        hanViet: 'Tâm',
        pinyin: 'xīn',
        shortMeaning: 'Trái tim, tâm thức, cội nguồn',
        isKey: true,
        streamCol: 1,
        orderIndex: 7,
        strokeRule: 'Chấm trái, cong móc giữa, hai chấm trên',
        radicals: [{ symbol: '心', name: 'Tâm (tượng hình)', meaning: 'Quả tim và ba nhịp đập sống động' }],
        etymologyHook:
          'Vẽ trực tiếp hình dáng quả tim với ba nét chấm như những giọt huyết mạch đang đập — vừa là trái tim vật lý, vừa là cội nguồn ý thức.',
        dharmaNote: 'Trong Đạo Phật, Tâm là gốc của muôn pháp ("Nhất thiết duy tâm tạo" 一切唯心造). Giữ tâm an, thế giới quanh ta liền an.',
        storyTitle: 'Đem Tâm Ra Đây Ta An Cho',
        storyBody:
          'Tổ Huệ Khả đứng giữa tuyết lạnh cầu pháp Tổ Đạt Ma: "Tâm con bất an, xin Thầy an tâm cho con." Tổ bảo: "Đem tâm ra đây, ta an cho." Huệ Khả im lặng hồi lâu rồi thưa: "Con tìm tâm mãi không thể được." Tổ Đạt Ma đáp: "Ta đã an tâm cho ngươi rồi!"',
        recallQuestion: 'Khi Tổ Đạt Ma bảo "Đem tâm ra đây ta an cho", Tổ Huệ Khả nhận ra điều gì?',
        recallOptions: [
          'Tìm mãi không thấy một cái tâm cố định nào để nắm',
          'Tâm nằm ở lồng ngực bên trái',
          'Phải tụng kinh suốt đêm mới thấy',
        ],
        recallCorrectIdx: 0,
      },
    ],
    conceptCards: [
      {
        title: 'Hai Nhịp Chuyển Hóa Của Tâm Trong Tám Chữ Vàng',
        hanziBadge: '應無所住 · 而生其心',
        hanViet: 'Buông bỏ chấp trước mà vẫn tròn đầy từ bi nhập thế',
        summary: 'Sự cân bằng tuyệt đối giữa Trí tuệ Bát-nhã (Vế 1) và Từ bi phương tiện (Vế 2):',
        bullets: [
          'Vế 1 — 應無所住 (Ưng vô sở trụ): Không để tâm neo đậu, mắc kẹt vào khen chê, được mất, quá khứ hay vị lai.',
          'Vế 2 — 而生其心 (Nhi sinh kỳ tâm): Ngay nơi không dính mắc ấy, khởi sinh tâm sáng suốt làm mọi thiện sự giúp đời.',
        ],
      },
    ],
    quotes: [
      {
        source: 'Kinh Kim Cang Bát-nhã Ba-la-mật-đa · Phẩm 10 (金剛般若波羅蜜經)',
        chuHan: '不應住色生心，不應住聲香味觸法生心，應無所住而生其心。',
        phienAm:
          'Bất ưng trụ sắc sinh tâm, bất ưng trụ thanh hương vị xúc pháp sinh tâm, ưng vô sở trụ nhi sinh kỳ tâm.',
        dichNghia:
          'Chẳng nên trụ nơi sắc mà sinh tâm, chẳng nên trụ nơi thanh, hương, vị, xúc, pháp mà sinh tâm; nên không có chỗ trụ mà sinh tâm thanh tịnh ấy.',
        teachingPoint:
          'Ứng dụng ngay giữa đời thường: mỗi khi buồn giận, nhớ chữ Trụ (住) để đặt gánh nặng xuống ngay tại bờ suối.',
      },
    ],
    practiceTip:
      'Mỗi khi gặp chuyện trái ý, hãy dừng lại một hơi thở và thầm nhớ hình ảnh chữ 住 (Trụ — người đứng kẹt bên ngọn đèn) để buông nhẹ chuyện cũ ngay trong giây phút hiện tại.',
  },
];

/** Danh mục rút gọn các Bộ Thủ Khang Hi thông dụng nhất để học viên bấm tra nhanh Từ điển Thiều Chửu */
export const POPULAR_KANGXI_RADICALS: { rad: number; symbol: string; hanViet: string; meaning: string }[] = [
  { rad: 1, symbol: '一', hanViet: 'Nhất', meaning: 'Số một' },
  { rad: 9, symbol: '人 (亻)', hanViet: 'Nhân', meaning: 'Con người' },
  { rad: 12, symbol: '八', hanViet: 'Bát', meaning: 'Số tám' },
  { rad: 25, symbol: '卜', hanViet: 'Bốc', meaning: 'Xem bói' },
  { rad: 30, symbol: '口', hanViet: 'Khẩu', meaning: 'Cái miệng' },
  { rad: 32, symbol: '土', hanViet: 'Thổ', meaning: 'Đất đai' },
  { rad: 33, symbol: '士', hanViet: 'Sĩ', meaning: 'Học trò' },
  { rad: 37, symbol: '大', hanViet: 'Đại', meaning: 'To lớn' },
  { rad: 39, symbol: '子', hanViet: 'Tử', meaning: 'Con cái' },
  { rad: 56, symbol: '弋', hanViet: 'Dặc', meaning: 'Cọc trâu (弌 · 弍 · 弎 · 貳)' },
  { rad: 62, symbol: '戈', hanViet: 'Qua', meaning: 'Cây kích (國 · 我 · 戒)' },
  { rad: 68, symbol: '斗', hanViet: 'Đấu', meaning: 'Cái đấu (科)' },
  { rad: 80, symbol: '母', hanViet: 'Mẫu', meaning: 'Người mẹ (母)' },
  { rad: 94, symbol: '犬 (犭)', hanViet: 'Khuyển', meaning: 'Chó / muông thú' },
  { rad: 138, symbol: '艮', hanViet: 'Cấn', meaning: 'Quẻ Cấn (退 · 良)' },
  { rad: 140, symbol: '艹 (艸)', hanViet: 'Thảo', meaning: 'Cỏ cây (3 cách viết: 艹 · 十十 · 艸)' },
  { rad: 145, symbol: '衣 (衤)', hanViet: 'Y', meaning: 'Áo mặc (5 nét — khác bộ Thị 礻 4 nét)' },
  { rad: 167, symbol: '金 (釒)', hanViet: 'Kim', meaning: 'Kim loại / Hành Kim mùa Thu' },
  { rad: 168, symbol: '長', hanViet: 'Trường', meaning: 'Dài lâu (肆 · 長)' },
  { rad: 169, symbol: '門', hanViet: 'Môn', meaning: 'Hai cánh cửa · Lối đối tứ trụ' },
  { rad: 170, symbol: '阝 (阜)', hanViet: 'Phụ', meaning: 'Gò đất / sườn núi (陸 · 陰 · 陽)' },
  { rad: 173, symbol: '雨', hanViet: 'Vũ', meaning: 'Mưa / hiện tượng trời (零 · 靈)' },
  { rad: 184, symbol: '食 (飠)', hanViet: 'Thực', meaning: 'Ăn uống / Tế hưởng (食 · 饗)' },
  { rad: 209, symbol: '鼻', hanViet: 'Tỵ', meaning: 'Cái mũi (ngũ quan thân thể)' },
  { rad: 46, symbol: '山', hanViet: 'Sơn', meaning: 'Ngọn núi' },
  { rad: 47, symbol: '川', hanViet: 'Xuyên', meaning: 'Con sông' },
  { rad: 60, symbol: '彳', hanViet: 'Xích', meaning: 'Bước đi' },
  { rad: 61, symbol: '心 (忄)', hanViet: 'Tâm', meaning: 'Trái tim' },
  { rad: 67, symbol: '文', hanViet: 'Văn', meaning: 'Văn chương' },
  { rad: 72, symbol: '日', hanViet: 'Nhật', meaning: 'Mặt trời' },
  { rad: 74, symbol: '月 (⺼)', hanViet: 'Nguyệt / Nhục', meaning: 'Mặt trăng / tháng · bộ Nhục (臘 · 明)' },
  { rad: 75, symbol: '木', hanViet: 'Mộc', meaning: 'Cây gỗ' },
  { rad: 85, symbol: '水 (氵)', hanViet: 'Thủy', meaning: 'Dòng nước' },
  { rad: 86, symbol: '火 (灬)', hanViet: 'Hỏa', meaning: 'Ngọn lửa' },
  { rad: 96, symbol: '玉 (⺩)', hanViet: 'Ngọc', meaning: 'Đá ngọc' },
  { rad: 102, symbol: '田', hanViet: 'Điền', meaning: 'Ruộng đất (兩日平頭日 · 思 · 界)' },
  { rad: 109, symbol: '目', hanViet: 'Mục', meaning: 'Con mắt' },
  { rad: 113, symbol: '示 (礻)', hanViet: 'Thị', meaning: 'Thần linh / lễ' },
  { rad: 115, symbol: '禾', hanViet: 'Hòa', meaning: 'Cây lúa' },
  { rad: 118, symbol: '竹 (⺮)', hanViet: 'Trúc', meaning: 'Tre trúc' },
  { rad: 120, symbol: '糸 (糹)', hanViet: 'Mịch', meaning: 'Sợi tơ' },
  { rad: 122, symbol: '网 (罒)', hanViet: 'Võng', meaning: 'Tấm lưới' },
  { rad: 128, symbol: '耳', hanViet: 'Nhĩ', meaning: 'Cái tai (đứng trái hất nét đáy lên)' },
  { rad: 129, symbol: '聿', hanViet: 'Duật', meaning: 'Cây bút' },
  { rad: 147, symbol: '見', hanViet: 'Kiến', meaning: 'Nhìn thấy' },
  { rad: 149, symbol: '言', hanViet: 'Ngôn', meaning: 'Lời nói' },
  { rad: 154, symbol: '貝', hanViet: 'Bối', meaning: 'Tiền vỏ sò' },
  { rad: 162, symbol: '辶', hanViet: 'Quai Xước', meaning: 'Bước đi nối dài' },
  { rad: 172, symbol: '隹', hanViet: 'Chuy', meaning: 'Chim đuôi ngắn' },
  { rad: 181, symbol: '頁', hanViet: 'Hiệt', meaning: 'Cái đầu' },
];

export interface VinhTuStrokeStep {
  id: string;
  order: number;
  nameVi: string;
  tenHan: string;
  hanViet: string;
  symbol: string;
  technique: string;
  postureNote: string;
  exampleChars: string;
}

/** 8 nét cơ bản trong Vĩnh Tự Bát Pháp (永字八法) cùng kỹ thuật chấm 2 đầu & nét hất đòn xóc */
export const VINH_TU_BAT_PHAP: VinhTuStrokeStep[] = [
  {
    id: 'trac-cham',
    order: 1,
    nameVi: 'Nét Chấm (Điểm)',
    tenHan: '側',
    hanViet: 'Trắc',
    symbol: '丶',
    technique: 'Nhấp nhẹ ngọn bút nghiêng từ trên xuống phải rồi thu hồi vào lòng nét như giọt sương rơi.',
    postureNote: 'Mắt tinh, tay gọn; mở đầu cho đỉnh chữ Vĩnh (永) hoặc chữ Chủ (主).',
    exampleChars: '永 · 主 · 太 · 氷',
  },
  {
    id: 'lac-ngang',
    order: 2,
    nameVi: 'Nét Ngang (Hoành — Chấm 2 đầu)',
    tenHan: '勒',
    hanViet: 'Lặc',
    symbol: '一',
    technique: 'Tàng phong chấm giữ ở đầu trái (chấm 1) → kéo ngang hơi chếch nhẹ lên 2° → hồi phong nhấn chấm thu bút đầu phải (chấm 2).',
    postureNote: 'Chuẩn "ngang bằng sổ thẳng" như oai nghi; giữ nhịp "Xấu đều hơn tốt lỏi".',
    exampleChars: '一 · 三 · 旦 · 王',
  },
  {
    id: 'no-so',
    order: 3,
    nameVi: 'Nét Sổ thẳng (Thụ)',
    tenHan: '努',
    hanViet: 'Nỗ',
    symbol: '丨',
    technique: 'Nhấn đầu trên như chấm, kéo thẳng đứng vững vàng như cây cột cái ngôi chùa (huyền châm hoặc thùy lộ).',
    postureNote: 'Sổ phải ngay thẳng vững chãi thì khung chữ mới không nghiêng đổ.',
    exampleChars: '十 · 干 · 中 · 王',
  },
  {
    id: 'dich-moc',
    order: 4,
    nameVi: 'Nét Móc (Câu)',
    tenHan: '趯',
    hanViet: 'Địch',
    symbol: '亅',
    technique: 'Cuối nét sổ hơi nhấn lùi sang trái tạo thế đàn hồi rồi hất gọn mũi bút hướng lên trên.',
    postureNote: 'Ví như người co gối trước khi bật nhảy — dứt khoát mà không vụt rách giấy.',
    exampleChars: '丁 · 小 · 水 · 永',
  },
  {
    id: 'sach-hat',
    order: 5,
    nameVi: 'Nét Hất (Đề — Đòn xóc)',
    tenHan: '策',
    hanViet: 'Sách (Đề 提)',
    symbol: '㇀',
    technique: 'Đặt đầu bút chắc ở góc dưới trái, đẩy vút chéo lên trên phải sắc nhọn như mũi cây đòn xóc vót nhọn 2 đầu.',
    postureNote: 'Dùng ở bộ Băng (冫), Thủy (氵), Tài gảy (扌) — nhớ răn tránh tật "Lưỡng thiệt" (đòn xóc 2 đầu).',
    exampleChars: '冰 · 漢 · 打 · 永',
  },
  {
    id: 'luoc-phay-dai',
    order: 6,
    nameVi: 'Nét Phẩy dài (Trường phiệt)',
    tenHan: '掠',
    hanViet: 'Lược',
    symbol: '丿',
    technique: 'Khởi bút đầm ở đỉnh trên, vuốt cong mềm mại sang trái và nhấc dần ngọn bút thanh thoát ở đuôi.',
    postureNote: 'Giống đường lượn nhẹ của chiếc lược chải tóc; tạo độ thoáng uyển chuyển.',
    exampleChars: '人 · 大 · 入 · 永',
  },
  {
    id: 'trac-phay-ngan',
    order: 7,
    nameVi: 'Nét Phẩy ngắn (Đoản phiệt)',
    tenHan: '啄',
    hanViet: 'Trác',
    symbol: 'ノ',
    technique: 'Khởi bút nhanh, dứt khoát thu nhọn như chim gõ kiến mổ thân cây (cánh phải trên của chữ Vĩnh).',
    postureNote: 'Gọn, sắc và tiếp ứng ngay với nét Mác ở dưới.',
    exampleChars: '永 · 反 · 斤 · 彡',
  },
  {
    id: 'kiet-mac',
    order: 8,
    nameVi: 'Nét Mác (Nại)',
    tenHan: '磔',
    hanViet: 'Kiệt',
    symbol: '㇏',
    technique: 'Lướt nhẹ xuống phải, càng xuống càng ấn đầm tạo chân đế vững, dừng một nhịp rồi thu vuốt ngang nhọn về phía phải.',
    postureNote: 'Hoàn thiện thế chân kiềng vững chãi cho chữ Nhân (人), Đại (大), Nhập (入), Vĩnh (永).',
    exampleChars: '人 · 八 · 入 · 永',
  },
];

