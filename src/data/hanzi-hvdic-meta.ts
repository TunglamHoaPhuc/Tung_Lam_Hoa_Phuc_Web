/**
 * Bảng siêu dữ liệu cấu tạo chữ Hán chuẩn học thuật quốc tế:
 *  - Đối chiếu trực tiếp Unicode Unihan Database (kRSUnicode · 214 Bộ Khang Hi & kTotalStrokes)
 *  - Kết hợp chuẩn hình thái cjkvi-ids & MakeMeAHanzi
 * Phân tách rõ:
 *  - Bộ thủ chính (214 bộ Khang Hi — gắn trực tiếp vào Bài ca 214 bộ thủ)
 *  - Tổng số nét, số nét dư & Lục thư (Tượng hình / Hội ý / Hình thanh / Chỉ sự)
 *  - Hình thái cấu tạo (IDS) & đúng tên từng chữ thành phần (vd: 契 = 丯 Phong + 刀 Đao + 大 Đại; 既 = 皀 Tấp + 旡 Vô)
 */

export interface HanziComponentMeta {
  symbol: string;
  hanViet: string;
  meaning: string;
  isRadical: boolean; // true = thuộc 214 bộ thủ Khang Hi (có câu thơ), false = chữ/bộ phận thành phần (như 丯 Phong, 皀 Tấp, 昜 Dương)
}

export interface HanziStructuralMeta {
  mainRadical: string;
  totalStrokes?: number;
  extraStrokes?: number;
  lucThu?: string;
  ids?: string;
  semantic?: string;
  phonetic?: string;
  components: HanziComponentMeta[];
}

import { HANZI_SO_DANG_META } from './hanzi-lexicon-so-dang';

export const HANZI_HVDIC_META: Record<string, HanziStructuralMeta> = {
  ...HANZI_SO_DANG_META,
  "生": {
    "mainRadical": "生",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "ids": "⿻一土",
    "components": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "土",
        "hanViet": "Thổ",
        "meaning": "Đất",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "死": {
    "mainRadical": "歹",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿸歹匕",
    "components": [
      {
        "symbol": "歹",
        "hanViet": "Đãi",
        "meaning": "Xương tàn, sự chết",
        "isRadical": true
      },
      {
        "symbol": "匕",
        "hanViet": "Bỉ",
        "meaning": "Cái thìa, cái môi",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "事": {
    "mainRadical": "亅",
    "totalStrokes": 8,
    "ids": "⿻⿳一口彐亅",
    "components": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      },
      {
        "symbol": "彐",
        "hanViet": "Kệ",
        "meaning": "Đầu con heo",
        "isRadical": true
      },
      {
        "symbol": "亅",
        "hanViet": "Móc",
        "meaning": "Nét sổ móc lên",
        "isRadical": true
      }
    ],
    "extraStrokes": 7
  },
  "大": {
    "mainRadical": "大",
    "totalStrokes": 3,
    "lucThu": "Hội ý",
    "ids": "⿻一人",
    "components": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "人",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "無": {
    "mainRadical": "火",
    "totalStrokes": 12,
    "ids": "⿱⿳𠂉卌一灬",
    "components": [
      {
        "symbol": "𠂉",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "卌",
        "hanViet": "Tấp",
        "meaning": "Số bốn mươi",
        "isRadical": false
      },
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "灬",
        "hanViet": "Hỏa",
        "meaning": "Lửa",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "常": {
    "mainRadical": "巾",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿱尚巾",
    "semantic": "巾",
    "phonetic": "尚",
    "components": [
      {
        "symbol": "尚",
        "hanViet": "Thượng",
        "meaning": "Tôn quý, vẫn còn",
        "isRadical": false
      },
      {
        "symbol": "巾",
        "hanViet": "Cân",
        "meaning": "Khăn vải",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "迅": {
    "mainRadical": "辶",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿺辶卂",
    "components": [
      {
        "symbol": "辶",
        "hanViet": "Sước",
        "meaning": "Đi xa, bước đi",
        "isRadical": true
      },
      {
        "symbol": "卂",
        "hanViet": "Tín",
        "meaning": "Chim bay vút nhanh (bộ Thập 十 + 1 nét)",
        "isRadical": false
      }
    ],
    "extraStrokes": 3
  },
  "速": {
    "mainRadical": "辶",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿺辶束",
    "semantic": "辶",
    "phonetic": "束",
    "components": [
      {
        "symbol": "辶",
        "hanViet": "Sước",
        "meaning": "Đi xa, bước đi",
        "isRadical": true
      },
      {
        "symbol": "束",
        "hanViet": "Thúc",
        "meaning": "Bó buộc gọn",
        "isRadical": false
      }
    ],
    "extraStrokes": 7
  },
  "各": {
    "mainRadical": "口",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿱夂口",
    "components": [
      {
        "symbol": "夂",
        "hanViet": "Trỉ",
        "meaning": "Bàn chân bước tới",
        "isRadical": true
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "宜": {
    "mainRadical": "宀",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿱宀且",
    "components": [
      {
        "symbol": "宀",
        "hanViet": "Miên",
        "meaning": "Mái nhà",
        "isRadical": true
      },
      {
        "symbol": "且",
        "hanViet": "Thả",
        "meaning": "Bệ đá thờ, vả lại",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "醒": {
    "mainRadical": "酉",
    "totalStrokes": 16,
    "lucThu": "Hình thanh",
    "ids": "⿰酉星",
    "semantic": "酉",
    "phonetic": "星",
    "components": [
      {
        "symbol": "酉",
        "hanViet": "Dậu",
        "meaning": "Vò rượu, giờ Dậu",
        "isRadical": true
      },
      {
        "symbol": "星",
        "hanViet": "Tinh",
        "meaning": "Ngôi sao sáng",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "覺": {
    "mainRadical": "見",
    "totalStrokes": 20,
    "ids": "⿱𦥯見",
    "components": [
      {
        "symbol": "𦥯",
        "hanViet": "Học (đầu)",
        "meaning": "Hai tay nâng truyền dạy",
        "isRadical": false
      },
      {
        "symbol": "見",
        "hanViet": "Kiến",
        "meaning": "Nhìn thấy",
        "isRadical": true
      }
    ],
    "extraStrokes": 13
  },
  "慎": {
    "mainRadical": "心",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿰忄真",
    "semantic": "忄",
    "phonetic": "真",
    "components": [
      {
        "symbol": "忄",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      },
      {
        "symbol": "真",
        "hanViet": "Chân",
        "meaning": "Chân thật",
        "isRadical": false
      }
    ],
    "extraStrokes": 10
  },
  "勿": {
    "mainRadical": "勹",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿹勹⿰丿丿",
    "components": [
      {
        "symbol": "勹",
        "hanViet": "Bao",
        "meaning": "Ôm bọc",
        "isRadical": true
      },
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "放": {
    "mainRadical": "攴",
    "totalStrokes": 8,
    "lucThu": "Hình thanh",
    "ids": "⿰方攵",
    "semantic": "攵",
    "phonetic": "方",
    "components": [
      {
        "symbol": "方",
        "hanViet": "Phương",
        "meaning": "Vuông, phương hướng",
        "isRadical": true
      },
      {
        "symbol": "攵",
        "hanViet": "Phốc",
        "meaning": "Tay cầm roi đánh nhẹ, giáo hóa",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "逸": {
    "mainRadical": "辶",
    "totalStrokes": 12,
    "lucThu": "Hội ý",
    "ids": "⿺辶兔",
    "components": [
      {
        "symbol": "辶",
        "hanViet": "Sước",
        "meaning": "Đi xa, bước đi",
        "isRadical": true
      },
      {
        "symbol": "兔",
        "hanViet": "Thố",
        "meaning": "Con thỏ",
        "isRadical": false
      }
    ],
    "extraStrokes": 8
  },
  "朝": {
    "mainRadical": "月",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿰龺月",
    "semantic": "月",
    "phonetic": "龺",
    "components": [
      {
        "symbol": "龺",
        "hanViet": "Trác",
        "meaning": "Mặt trời mọc giữa cỏ",
        "isRadical": false
      },
      {
        "symbol": "月",
        "hanViet": "Nguyệt",
        "meaning": "Mặt trăng (hoặc biến thể bộ Nhục – thịt)",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "時": {
    "mainRadical": "日",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿰日寺",
    "semantic": "日",
    "phonetic": "寺",
    "components": [
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      },
      {
        "symbol": "寺",
        "hanViet": "Tự",
        "meaning": "Ngôi chùa, nơi giữ phép tắc",
        "isRadical": false
      }
    ],
    "extraStrokes": 6
  },
  "木": {
    "mainRadical": "木",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "ids": "⿻十八",
    "components": [
      {
        "symbol": "十",
        "hanViet": "Thập",
        "meaning": "Số mười, tròn đủ",
        "isRadical": true
      },
      {
        "symbol": "八",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "版": {
    "mainRadical": "片",
    "totalStrokes": 8,
    "lucThu": "Hình thanh",
    "ids": "⿰片反",
    "semantic": "片",
    "phonetic": "反",
    "components": [
      {
        "symbol": "片",
        "hanViet": "Phiến",
        "meaning": "Mảnh gỗ, tờ mỏng",
        "isRadical": true
      },
      {
        "symbol": "反",
        "hanViet": "Phản",
        "meaning": "Lật lại, quay ngược",
        "isRadical": false
      }
    ],
    "extraStrokes": 4
  },
  "南": {
    "mainRadical": "十",
    "totalStrokes": 9,
    "lucThu": "Tượng hình",
    "ids": "⿱十⿵冂⿱丷干",
    "components": [
      {
        "symbol": "十",
        "hanViet": "Thập",
        "meaning": "Số mười, tròn đủ",
        "isRadical": true
      },
      {
        "symbol": "冂",
        "hanViet": "Quynh",
        "meaning": "Vây ba phía bên ngoài",
        "isRadical": true
      },
      {
        "symbol": "丷",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      },
      {
        "symbol": "干",
        "hanViet": "Can",
        "meaning": "Lá chắn, can phạm",
        "isRadical": true
      }
    ],
    "extraStrokes": 7
  },
  "阿": {
    "mainRadical": "阜",
    "totalStrokes": 8,
    "lucThu": "Hình thanh",
    "ids": "⿰阝可",
    "semantic": "阝",
    "phonetic": "可",
    "components": [
      {
        "symbol": "阝",
        "hanViet": "Phụ",
        "meaning": "Đồi đất (阝 bên trái)",
        "isRadical": true
      },
      {
        "symbol": "可",
        "hanViet": "Khả",
        "meaning": "Có thể, thuận ý",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "彌": {
    "mainRadical": "弓",
    "totalStrokes": 17,
    "lucThu": "Hình thanh",
    "ids": "⿰弓爾",
    "semantic": "弓",
    "phonetic": "爾",
    "components": [
      {
        "symbol": "弓",
        "hanViet": "Cung",
        "meaning": "Cái cung",
        "isRadical": true
      },
      {
        "symbol": "爾",
        "hanViet": "Nhĩ",
        "meaning": "Như vậy",
        "isRadical": false
      }
    ],
    "extraStrokes": 14
  },
  "陀": {
    "mainRadical": "阜",
    "totalStrokes": 7,
    "lucThu": "Hình thanh",
    "ids": "⿰阝它",
    "semantic": "它",
    "phonetic": "阝",
    "components": [
      {
        "symbol": "阝",
        "hanViet": "Phụ",
        "meaning": "Đồi đất (阝 bên trái)",
        "isRadical": true
      },
      {
        "symbol": "它",
        "hanViet": "Tha",
        "meaning": "Con rắn / cái khác",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "佛": {
    "mainRadical": "人",
    "totalStrokes": 7,
    "lucThu": "Hình thanh",
    "ids": "⿰亻弗",
    "semantic": "亻",
    "phonetic": "弗",
    "components": [
      {
        "symbol": "亻",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "弗",
        "hanViet": "Phất",
        "meaning": "Không, uốn cong",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "三": {
    "mainRadical": "一",
    "totalStrokes": 3,
    "lucThu": "Hội ý",
    "ids": "⿱一二",
    "components": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "二",
        "hanViet": "Nhị",
        "meaning": "Số hai",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "聲": {
    "mainRadical": "耳",
    "totalStrokes": 17,
    "lucThu": "Hình thanh",
    "ids": "⿱殸耳",
    "semantic": "耳",
    "phonetic": "殸",
    "components": [
      {
        "symbol": "殸",
        "hanViet": "Thanh",
        "meaning": "Khánh đá phát tiếng",
        "isRadical": false
      },
      {
        "symbol": "耳",
        "hanViet": "Nhĩ",
        "meaning": "Cái tai",
        "isRadical": true
      }
    ],
    "extraStrokes": 11
  },
  "精": {
    "mainRadical": "米",
    "totalStrokes": 14,
    "lucThu": "Hình thanh",
    "ids": "⿰米青",
    "semantic": "米",
    "phonetic": "青",
    "components": [
      {
        "symbol": "米",
        "hanViet": "Mễ",
        "meaning": "Hạt gạo",
        "isRadical": true
      },
      {
        "symbol": "青",
        "hanViet": "Thanh",
        "meaning": "Màu xanh trong",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "進": {
    "mainRadical": "辶",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿺辶隹",
    "semantic": "辶",
    "phonetic": "隹",
    "components": [
      {
        "symbol": "辶",
        "hanViet": "Sước",
        "meaning": "Đi xa, bước đi",
        "isRadical": true
      },
      {
        "symbol": "隹",
        "hanViet": "Chuy",
        "meaning": "Chim đuôi ngắn",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "菩": {
    "mainRadical": "艹",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿱艹咅",
    "semantic": "艹",
    "phonetic": "咅",
    "components": [
      {
        "symbol": "艹",
        "hanViet": "Thảo",
        "meaning": "Cây cỏ",
        "isRadical": true
      },
      {
        "symbol": "咅",
        "hanViet": "Phủ / Thối",
        "meaning": "Khạc ra, nhổ ra (thành phần chữ Bồ 菩)",
        "isRadical": false
      }
    ],
    "extraStrokes": 8
  },
  "薩": {
    "mainRadical": "艹",
    "totalStrokes": 16,
    "lucThu": "Hình thanh",
    "ids": "⿱艹隡",
    "semantic": "艹",
    "phonetic": "隡",
    "components": [
      {
        "symbol": "艹",
        "hanViet": "Thảo",
        "meaning": "Cây cỏ",
        "isRadical": true
      },
      {
        "symbol": "隡",
        "hanViet": "Tát",
        "meaning": "Phần âm chữ Tát",
        "isRadical": false
      }
    ],
    "extraStrokes": 14
  },
  "摩": {
    "mainRadical": "手",
    "totalStrokes": 15,
    "lucThu": "Hình thanh",
    "ids": "⿸麻手",
    "semantic": "手",
    "phonetic": "麻",
    "components": [
      {
        "symbol": "麻",
        "hanViet": "Ma",
        "meaning": "Cây gai, vừng",
        "isRadical": true
      },
      {
        "symbol": "手",
        "hanViet": "Thủ",
        "meaning": "Bàn tay",
        "isRadical": true
      }
    ],
    "extraStrokes": 11
  },
  "訶": {
    "mainRadical": "言",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿰言可",
    "semantic": "言",
    "phonetic": "可",
    "components": [
      {
        "symbol": "言",
        "hanViet": "Ngôn",
        "meaning": "Lời nói",
        "isRadical": true
      },
      {
        "symbol": "可",
        "hanViet": "Khả",
        "meaning": "Có thể, thuận ý",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "暘": {
    "mainRadical": "日",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿰日昜",
    "semantic": "日",
    "phonetic": "昜",
    "components": [
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      },
      {
        "symbol": "昜",
        "hanViet": "Dương",
        "meaning": "Ánh nắng tỏa rạng trên chân trời",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "谷": {
    "mainRadical": "谷",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿱八⿱人口",
    "components": [
      {
        "symbol": "八",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      },
      {
        "symbol": "人",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "明": {
    "mainRadical": "日",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿰日月",
    "components": [
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      },
      {
        "symbol": "月",
        "hanViet": "Nguyệt",
        "meaning": "Mặt trăng (hoặc biến thể bộ Nhục – thịt)",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "將": {
    "mainRadical": "寸",
    "totalStrokes": 11,
    "lucThu": "Hình thanh & Hội ý",
    "ids": "⿰爿⿱夕寸",
    "components": [
      {
        "symbol": "爿",
        "hanViet": "Tường",
        "meaning": "Mảnh gỗ, cái giường",
        "isRadical": true
      },
      {
        "symbol": "夕",
        "hanViet": "Tịch",
        "meaning": "Chiều tối, khuya",
        "isRadical": true
      },
      {
        "symbol": "寸",
        "hanViet": "Thốn",
        "meaning": "Tấc, gang tay, phép tắc",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "啟": {
    "mainRadical": "攴",
    "totalStrokes": 11,
    "lucThu": "Hội ý",
    "ids": "⿰启攵",
    "components": [
      {
        "symbol": "启",
        "hanViet": "Khải",
        "meaning": "Mở cửa",
        "isRadical": false
      },
      {
        "symbol": "攵",
        "hanViet": "Phốc",
        "meaning": "Tay cầm roi đánh nhẹ, giáo hóa",
        "isRadical": true
      }
    ],
    "extraStrokes": 7
  },
  "漫": {
    "mainRadical": "水",
    "totalStrokes": 14,
    "lucThu": "Hình thanh",
    "ids": "⿰氵曼",
    "semantic": "氵",
    "phonetic": "曼",
    "components": [
      {
        "symbol": "氵",
        "hanViet": "Thủy",
        "meaning": "Nước",
        "isRadical": true
      },
      {
        "symbol": "曼",
        "hanViet": "Mạn",
        "meaning": "Kéo dài, mềm mại",
        "isRadical": false
      }
    ],
    "extraStrokes": 11
  },
  "黑": {
    "mainRadical": "黑",
    "totalStrokes": 12,
    "lucThu": "Tượng hình",
    "components": [
      {
        "symbol": "黑",
        "hanViet": "Hắc",
        "meaning": "Màu đen, tối tăm",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "地": {
    "mainRadical": "土",
    "totalStrokes": 6,
    "lucThu": "Hình thanh",
    "ids": "⿰土也",
    "semantic": "土",
    "phonetic": "也",
    "components": [
      {
        "symbol": "土",
        "hanViet": "Thổ",
        "meaning": "Đất",
        "isRadical": true
      },
      {
        "symbol": "也",
        "hanViet": "Dã",
        "meaning": "Trợ từ khẳng định",
        "isRadical": false
      }
    ],
    "extraStrokes": 3
  },
  "開": {
    "mainRadical": "門",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿵門开",
    "semantic": "門",
    "phonetic": "开",
    "components": [
      {
        "symbol": "門",
        "hanViet": "Môn",
        "meaning": "Cổng hai cánh",
        "isRadical": true
      },
      {
        "symbol": "开",
        "hanViet": "Khai",
        "meaning": "Mở then cửa",
        "isRadical": false
      }
    ],
    "extraStrokes": 4
  },
  "觸": {
    "mainRadical": "角",
    "totalStrokes": 20,
    "lucThu": "Hình thanh",
    "ids": "⿰角蜀",
    "semantic": "角",
    "phonetic": "蜀",
    "components": [
      {
        "symbol": "角",
        "hanViet": "Giác",
        "meaning": "Cái sừng",
        "isRadical": true
      },
      {
        "symbol": "蜀",
        "hanViet": "Thục",
        "meaning": "Con sâu bướm",
        "isRadical": false
      }
    ],
    "extraStrokes": 13
  },
  "心": {
    "mainRadical": "心",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "components": [
      {
        "symbol": "心",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "塵": {
    "mainRadical": "土",
    "totalStrokes": 14,
    "lucThu": "Hội ý",
    "ids": "⿱鹿土",
    "components": [
      {
        "symbol": "鹿",
        "hanViet": "Lộc",
        "meaning": "Con hươu",
        "isRadical": true
      },
      {
        "symbol": "土",
        "hanViet": "Thổ",
        "meaning": "Đất",
        "isRadical": true
      }
    ],
    "extraStrokes": 11
  },
  "競": {
    "mainRadical": "立",
    "totalStrokes": 20,
    "lucThu": "Hội ý",
    "ids": "⿰竞竞",
    "components": [
      {
        "symbol": "竞",
        "hanViet": "Cạnh",
        "meaning": "Tranh đua",
        "isRadical": false
      }
    ],
    "extraStrokes": 15
  },
  "起": {
    "mainRadical": "走",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿺走己",
    "semantic": "走",
    "phonetic": "己",
    "components": [
      {
        "symbol": "走",
        "hanViet": "Tẩu",
        "meaning": "Chạy, bước tới",
        "isRadical": true
      },
      {
        "symbol": "己",
        "hanViet": "Kỷ",
        "meaning": "Dây thừng / tự mình",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "眩": {
    "mainRadical": "目",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿰目玄",
    "semantic": "目",
    "phonetic": "玄",
    "components": [
      {
        "symbol": "目",
        "hanViet": "Mục",
        "meaning": "Con mắt",
        "isRadical": true
      },
      {
        "symbol": "玄",
        "hanViet": "Huyền",
        "meaning": "Màu đen huyền, sâu kín",
        "isRadical": true
      }
    ],
    "extraStrokes": 5
  },
  "目": {
    "mainRadical": "目",
    "totalStrokes": 5,
    "lucThu": "Tượng hình",
    "ids": "⿴口二",
    "components": [
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      },
      {
        "symbol": "二",
        "hanViet": "Nhị",
        "meaning": "Số hai",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "色": {
    "mainRadical": "色",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿱⺈巴",
    "components": [
      {
        "symbol": "⺈",
        "hanViet": "Đao (đầu)",
        "meaning": "Biến thể đầu bộ Đao / dáng người cúi",
        "isRadical": false
      },
      {
        "symbol": "巴",
        "hanViet": "Ba",
        "meaning": "Con trăn / bám víu",
        "isRadical": false
      }
    ],
    "extraStrokes": 0
  },
  "爭": {
    "mainRadical": "爪",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿱爫⿻彐亅",
    "components": [
      {
        "symbol": "爫",
        "hanViet": "Trảo",
        "meaning": "Móng vuốt, bàn tay úp",
        "isRadical": true
      },
      {
        "symbol": "彐",
        "hanViet": "Kệ",
        "meaning": "Đầu con heo",
        "isRadical": true
      },
      {
        "symbol": "亅",
        "hanViet": "Móc",
        "meaning": "Nét sổ móc lên",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "排": {
    "mainRadical": "手",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿰扌非",
    "semantic": "扌",
    "phonetic": "非",
    "components": [
      {
        "symbol": "扌",
        "hanViet": "Thủ",
        "meaning": "Bàn tay",
        "isRadical": true
      },
      {
        "symbol": "非",
        "hanViet": "Phi",
        "meaning": "Chớ, không phải",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "臭": {
    "mainRadical": "自",
    "totalStrokes": 10,
    "lucThu": "Hội ý",
    "ids": "⿱自犬",
    "components": [
      {
        "symbol": "自",
        "hanViet": "Tự",
        "meaning": "Tự mình, cái mũi",
        "isRadical": true
      },
      {
        "symbol": "犬",
        "hanViet": "Khuyển",
        "meaning": "Con chó",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "殼": {
    "mainRadical": "殳",
    "totalStrokes": 12,
    "lucThu": "Hội ý",
    "ids": "⿰壳殳",
    "components": [
      {
        "symbol": "壳",
        "hanViet": "Xác",
        "meaning": "Cái vỏ cứng",
        "isRadical": false
      },
      {
        "symbol": "殳",
        "hanViet": "Thù",
        "meaning": "Tay cầm chày/búa",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "休": {
    "mainRadical": "人",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿰亻木",
    "components": [
      {
        "symbol": "亻",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "貪": {
    "mainRadical": "貝",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿱今貝",
    "semantic": "貝",
    "phonetic": "今",
    "components": [
      {
        "symbol": "今",
        "hanViet": "Kim",
        "meaning": "Nay, hiện tại",
        "isRadical": false
      },
      {
        "symbol": "貝",
        "hanViet": "Bối",
        "meaning": "Tiền vỏ sò, của quý",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "抱": {
    "mainRadical": "手",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿰扌包",
    "components": [
      {
        "symbol": "扌",
        "hanViet": "Thủ",
        "meaning": "Bàn tay",
        "isRadical": true
      },
      {
        "symbol": "包",
        "hanViet": "Bao",
        "meaning": "Ôm bọc",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "埋": {
    "mainRadical": "土",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿰土里",
    "semantic": "土",
    "phonetic": "里",
    "components": [
      {
        "symbol": "土",
        "hanViet": "Thổ",
        "meaning": "Đất",
        "isRadical": true
      },
      {
        "symbol": "里",
        "hanViet": "Lý",
        "meaning": "Làng xóm",
        "isRadical": true
      }
    ],
    "extraStrokes": 7
  },
  "頭": {
    "mainRadical": "頁",
    "totalStrokes": 16,
    "lucThu": "Hình thanh",
    "ids": "⿰豆頁",
    "semantic": "頁",
    "phonetic": "豆",
    "components": [
      {
        "symbol": "豆",
        "hanViet": "Đậu",
        "meaning": "Bát đựng đồ thờ, hạt đậu",
        "isRadical": true
      },
      {
        "symbol": "頁",
        "hanViet": "Hiệt",
        "meaning": "Cái đầu",
        "isRadical": true
      }
    ],
    "extraStrokes": 7
  },
  "早": {
    "mainRadical": "日",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿱日十",
    "components": [
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      },
      {
        "symbol": "十",
        "hanViet": "Thập",
        "meaning": "Số mười, tròn đủ",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "願": {
    "mainRadical": "頁",
    "totalStrokes": 19,
    "lucThu": "Hình thanh",
    "ids": "⿰原頁",
    "semantic": "頁",
    "phonetic": "原",
    "components": [
      {
        "symbol": "原",
        "hanViet": "Nguyên",
        "meaning": "Nguồn suối, căn nguyên",
        "isRadical": false
      },
      {
        "symbol": "頁",
        "hanViet": "Hiệt",
        "meaning": "Cái đầu",
        "isRadical": true
      }
    ],
    "extraStrokes": 10
  },
  "臺": {
    "mainRadical": "至",
    "totalStrokes": 14,
    "lucThu": "Hội ý",
    "ids": "⿳吉冖至",
    "components": [
      {
        "symbol": "吉",
        "hanViet": "Cát",
        "meaning": "Tốt lành",
        "isRadical": false
      },
      {
        "symbol": "冖",
        "hanViet": "Mịch",
        "meaning": "Trùm phủ lên trên",
        "isRadical": true
      },
      {
        "symbol": "至",
        "hanViet": "Chí",
        "meaning": "Đi đến nơi",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "慇": {
    "mainRadical": "心",
    "totalStrokes": 14,
    "lucThu": "Hình thanh",
    "ids": "⿱殷心",
    "semantic": "心",
    "phonetic": "殷",
    "components": [
      {
        "symbol": "殷",
        "hanViet": "Ân",
        "meaning": "Dồi dào, tha thiết",
        "isRadical": false
      },
      {
        "symbol": "心",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      }
    ],
    "extraStrokes": 10
  },
  "懃": {
    "mainRadical": "心",
    "totalStrokes": 17,
    "lucThu": "Hình thanh",
    "ids": "⿱勤心",
    "semantic": "心",
    "phonetic": "勤",
    "components": [
      {
        "symbol": "勤",
        "hanViet": "Cần",
        "meaning": "Siêng năng",
        "isRadical": false
      },
      {
        "symbol": "心",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      }
    ],
    "extraStrokes": 13
  },
  "專": {
    "mainRadical": "寸",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿱叀寸",
    "semantic": "寸",
    "phonetic": "叀",
    "components": [
      {
        "symbol": "叀",
        "hanViet": "Chuyên",
        "meaning": "Con thoi quay",
        "isRadical": false
      },
      {
        "symbol": "寸",
        "hanViet": "Thốn",
        "meaning": "Tấc, gang tay, phép tắc",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "六": {
    "mainRadical": "八",
    "totalStrokes": 4,
    "ids": "⿱亠八",
    "components": [
      {
        "symbol": "亠",
        "hanViet": "Đầu",
        "meaning": "Nét chấm đầu trên cùng",
        "isRadical": true
      },
      {
        "symbol": "八",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "念": {
    "mainRadical": "心",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿱今心",
    "components": [
      {
        "symbol": "今",
        "hanViet": "Kim",
        "meaning": "Nay, hiện tại",
        "isRadical": false
      },
      {
        "symbol": "心",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "次": {
    "mainRadical": "欠",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿰冫欠",
    "components": [
      {
        "symbol": "冫",
        "hanViet": "Băng",
        "meaning": "Băng giá, lạnh (2 nét)",
        "isRadical": true
      },
      {
        "symbol": "欠",
        "hanViet": "Khiếm",
        "meaning": "Thiếu thốn, há miệng",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "得": {
    "mainRadical": "彳",
    "totalStrokes": 11,
    "lucThu": "Hội ý",
    "ids": "⿰彳⿱旦寸",
    "components": [
      {
        "symbol": "彳",
        "hanViet": "Xích",
        "meaning": "Bước chân đi",
        "isRadical": true
      },
      {
        "symbol": "旦",
        "hanViet": "Đán",
        "meaning": "Bình minh, mặt trời mọc trên đường chân trời",
        "isRadical": false
      },
      {
        "symbol": "寸",
        "hanViet": "Thốn",
        "meaning": "Tấc, gang tay, phép tắc",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "契": {
    "mainRadical": "大",
    "totalStrokes": 9,
    "lucThu": "Hình thanh & Hội ý",
    "ids": "⿱⿰丯刀大",
    "components": [
      {
        "symbol": "丯",
        "hanViet": "Phong",
        "meaning": "Cỏ tốt rậm / vạch khía trên thẻ giao ước (bộ Cổn 丨 + 3 nét)",
        "isRadical": false
      },
      {
        "symbol": "刀",
        "hanViet": "Đao",
        "meaning": "Con dao",
        "isRadical": true
      },
      {
        "symbol": "大",
        "hanViet": "Đại",
        "meaning": "To lớn",
        "isRadical": true
      }
    ],
    "extraStrokes": 6
  },
  "方": {
    "mainRadical": "方",
    "totalStrokes": 4,
    "ids": "⿱亠⿰丿𠃌",
    "components": [
      {
        "symbol": "亠",
        "hanViet": "Đầu",
        "meaning": "Nét chấm đầu trên cùng",
        "isRadical": true
      },
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      },
      {
        "symbol": "𠃌",
        "hanViet": "Nét gập",
        "meaning": "Nét ngang gập móc",
        "isRadical": false
      }
    ],
    "extraStrokes": 0
  },
  "來": {
    "mainRadical": "人",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿻木从",
    "components": [
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      },
      {
        "symbol": "从",
        "hanViet": "Tòng",
        "meaning": "Hai người đi theo nhau",
        "isRadical": false
      }
    ],
    "extraStrokes": 6
  },
  "庶": {
    "mainRadical": "广",
    "totalStrokes": 11,
    "lucThu": "Hội ý",
    "ids": "⿸广⿱廿灬",
    "components": [
      {
        "symbol": "广",
        "hanViet": "Nghiễm",
        "meaning": "Mái hiên nhà",
        "isRadical": true
      },
      {
        "symbol": "廿",
        "hanViet": "Nhập",
        "meaning": "Số hai mươi",
        "isRadical": false
      },
      {
        "symbol": "灬",
        "hanViet": "Hỏa",
        "meaning": "Lửa",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "淨": {
    "mainRadical": "水",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿰氵爭",
    "semantic": "氵",
    "phonetic": "爭",
    "components": [
      {
        "symbol": "氵",
        "hanViet": "Thủy",
        "meaning": "Nước",
        "isRadical": true
      },
      {
        "symbol": "爭",
        "hanViet": "Tranh",
        "meaning": "Giành giật",
        "isRadical": false
      }
    ],
    "extraStrokes": 8
  },
  "業": {
    "mainRadical": "木",
    "totalStrokes": 13,
    "lucThu": "Hội ý",
    "ids": "⿱业𦍎",
    "components": [
      {
        "symbol": "业",
        "hanViet": "Nghiệp",
        "meaning": "Giá gỗ / sự nghiệp",
        "isRadical": false
      },
      {
        "symbol": "𦍎",
        "hanViet": "Dương",
        "meaning": "Biến thể đầu bộ Dương",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "堂": {
    "mainRadical": "土",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿱尚土",
    "semantic": "土",
    "phonetic": "尚",
    "components": [
      {
        "symbol": "尚",
        "hanViet": "Thượng",
        "meaning": "Tôn quý, vẫn còn",
        "isRadical": false
      },
      {
        "symbol": "土",
        "hanViet": "Thổ",
        "meaning": "Đất",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "警": {
    "mainRadical": "言",
    "totalStrokes": 19,
    "lucThu": "Hình thanh",
    "ids": "⿱敬言",
    "semantic": "言",
    "phonetic": "敬",
    "components": [
      {
        "symbol": "敬",
        "hanViet": "Kính",
        "meaning": "Cung kính, nghiêm cẩn",
        "isRadical": false
      },
      {
        "symbol": "言",
        "hanViet": "Ngôn",
        "meaning": "Lời nói",
        "isRadical": true
      }
    ],
    "extraStrokes": 13
  },
  "策": {
    "mainRadical": "竹",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿱⺮朿",
    "semantic": "⺮",
    "phonetic": "朿",
    "components": [
      {
        "symbol": "⺮",
        "hanViet": "Trúc",
        "meaning": "Cây tre",
        "isRadical": true
      },
      {
        "symbol": "朿",
        "hanViet": "Thứ",
        "meaning": "Gai nhọn",
        "isRadical": false
      }
    ],
    "extraStrokes": 6
  },
  "古": {
    "mainRadical": "口",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "ids": "⿱十口",
    "components": [
      {
        "symbol": "十",
        "hanViet": "Thập",
        "meaning": "Số mười, tròn đủ",
        "isRadical": true
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "德": {
    "mainRadical": "彳",
    "totalStrokes": 15,
    "lucThu": "Hình thanh",
    "ids": "⿰彳⿱⿱十罒⿱一心",
    "semantic": "心",
    "components": [
      {
        "symbol": "彳",
        "hanViet": "Xích",
        "meaning": "Bước chân đi",
        "isRadical": true
      },
      {
        "symbol": "十",
        "hanViet": "Thập",
        "meaning": "Số mười, tròn đủ",
        "isRadical": true
      },
      {
        "symbol": "罒",
        "hanViet": "Võng",
        "meaning": "Tấm lưới",
        "isRadical": true
      },
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "心",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      }
    ],
    "extraStrokes": 12
  },
  "云": {
    "mainRadical": "二",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "ids": "⿱二厶",
    "components": [
      {
        "symbol": "二",
        "hanViet": "Nhị",
        "meaning": "Số hai",
        "isRadical": true
      },
      {
        "symbol": "厶",
        "hanViet": "Tư",
        "meaning": "Nét cong, riêng tư",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "欲": {
    "mainRadical": "欠",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿰谷欠",
    "semantic": "欠",
    "phonetic": "谷",
    "components": [
      {
        "symbol": "谷",
        "hanViet": "Cốc",
        "meaning": "Thung lũng",
        "isRadical": true
      },
      {
        "symbol": "欠",
        "hanViet": "Khiếm",
        "meaning": "Thiếu thốn, há miệng",
        "isRadical": true
      }
    ],
    "extraStrokes": 7
  },
  "修": {
    "mainRadical": "人",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿱攸彡",
    "semantic": "彡",
    "phonetic": "攸",
    "components": [
      {
        "symbol": "攸",
        "hanViet": "Du",
        "meaning": "Dòng chảy thông suốt",
        "isRadical": false
      },
      {
        "symbol": "彡",
        "hanViet": "Sam",
        "meaning": "Bóng, nét trang trí, lông",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "土": {
    "mainRadical": "土",
    "totalStrokes": 3,
    "lucThu": "Tượng hình",
    "ids": "⿱十一",
    "components": [
      {
        "symbol": "十",
        "hanViet": "Thập",
        "meaning": "Số mười, tròn đủ",
        "isRadical": true
      },
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "須": {
    "mainRadical": "頁",
    "totalStrokes": 12,
    "lucThu": "Hội ý",
    "ids": "⿰彡頁",
    "components": [
      {
        "symbol": "彡",
        "hanViet": "Sam",
        "meaning": "Bóng, nét trang trí, lông",
        "isRadical": true
      },
      {
        "symbol": "頁",
        "hanViet": "Hiệt",
        "meaning": "Cái đầu",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "清": {
    "mainRadical": "水",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿰氵青",
    "semantic": "氵",
    "phonetic": "青",
    "components": [
      {
        "symbol": "氵",
        "hanViet": "Thủy",
        "meaning": "Nước",
        "isRadical": true
      },
      {
        "symbol": "青",
        "hanViet": "Thanh",
        "meaning": "Màu xanh trong",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "既": {
    "mainRadical": "无",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿰皀旡",
    "components": [
      {
        "symbol": "皀",
        "hanViet": "Tấp",
        "meaning": "Mùi thơm của ngũ cốc khi chín (bộ Bạch 白 + 2 nét; tránh nhầm với 皂 Tạo)",
        "isRadical": false
      },
      {
        "symbol": "旡",
        "hanViet": "Vô / Ký",
        "meaning": "Biến thể bộ Vô (无); đứng riêng đọc Ký nghĩa là nghẹn hơi không nuốt thêm được",
        "isRadical": true
      }
    ],
    "extraStrokes": 5
  },
  "潔": {
    "mainRadical": "水",
    "totalStrokes": 15,
    "lucThu": "Hình thanh",
    "ids": "⿰氵絜",
    "semantic": "氵",
    "phonetic": "絜",
    "components": [
      {
        "symbol": "氵",
        "hanViet": "Thủy",
        "meaning": "Nước",
        "isRadical": true
      },
      {
        "symbol": "絜",
        "hanViet": "Khiết",
        "meaning": "Dây đo / sạch sẽ",
        "isRadical": false
      }
    ],
    "extraStrokes": 12
  },
  "可": {
    "mainRadical": "口",
    "totalStrokes": 5,
    "lucThu": "Hình thanh",
    "ids": "⿻丁口",
    "semantic": "丁",
    "phonetic": "口",
    "components": [
      {
        "symbol": "丁",
        "hanViet": "Đinh",
        "meaning": "Cây đinh, chữ Đinh",
        "isRadical": false
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "成": {
    "mainRadical": "戈",
    "totalStrokes": 7,
    "ids": "⿰丁戈",
    "components": [
      {
        "symbol": "丁",
        "hanViet": "Đinh",
        "meaning": "Cây đinh, chữ Đinh",
        "isRadical": false
      },
      {
        "symbol": "戈",
        "hanViet": "Qua",
        "meaning": "Cây đòng, binh khí",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "不": {
    "mainRadical": "一",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "components": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "淳": {
    "mainRadical": "水",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿰氵享",
    "semantic": "氵",
    "phonetic": "享",
    "components": [
      {
        "symbol": "氵",
        "hanViet": "Thủy",
        "meaning": "Nước",
        "isRadical": true
      },
      {
        "symbol": "享",
        "hanViet": "Hưởng",
        "meaning": "Dâng lễ, hưởng thụ",
        "isRadical": false
      }
    ],
    "extraStrokes": 8
  },
  "因": {
    "mainRadical": "囗",
    "totalStrokes": 6,
    "ids": "⿴囗大",
    "components": [
      {
        "symbol": "囗",
        "hanViet": "Vi",
        "meaning": "Vây kín bốn phía",
        "isRadical": true
      },
      {
        "symbol": "大",
        "hanViet": "Đại",
        "meaning": "To lớn",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "故": {
    "mainRadical": "攴",
    "totalStrokes": 9,
    "lucThu": "Hình thanh",
    "ids": "⿰古攵",
    "semantic": "攵",
    "phonetic": "古",
    "components": [
      {
        "symbol": "古",
        "hanViet": "Cổ",
        "meaning": "Xưa cũ",
        "isRadical": false
      },
      {
        "symbol": "攵",
        "hanViet": "Phốc",
        "meaning": "Tay cầm roi đánh nhẹ, giáo hóa",
        "isRadical": true
      }
    ],
    "extraStrokes": 5
  },
  "於": {
    "mainRadical": "方",
    "totalStrokes": 8,
    "ids": "⿰方仒",
    "components": [
      {
        "symbol": "方",
        "hanViet": "Phương",
        "meaning": "Vuông, phương hướng",
        "isRadical": true
      },
      {
        "symbol": "仒",
        "hanViet": "Băng",
        "meaning": "Hai nét lạnh",
        "isRadical": false
      }
    ],
    "extraStrokes": 4
  },
  "二": {
    "mainRadical": "二",
    "totalStrokes": 2,
    "lucThu": "Hội ý",
    "ids": "⿱一一",
    "components": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "中": {
    "mainRadical": "丨",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿻口丨",
    "components": [
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      },
      {
        "symbol": "丨",
        "hanViet": "Sổ",
        "meaning": "Nét sổ thẳng đứng",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "勤": {
    "mainRadical": "力",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿰堇力",
    "semantic": "力",
    "phonetic": "堇",
    "components": [
      {
        "symbol": "堇",
        "hanViet": "Cận",
        "meaning": "Đất sét / rau cận",
        "isRadical": false
      },
      {
        "symbol": "力",
        "hanViet": "Lực",
        "meaning": "Sức khỏe, cố gắng",
        "isRadical": true
      }
    ],
    "extraStrokes": 11
  },
  "身": {
    "mainRadical": "身",
    "totalStrokes": 7,
    "lucThu": "Tượng hình",
    "components": [
      {
        "symbol": "身",
        "hanViet": "Thân",
        "meaning": "Thân mình",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "口": {
    "mainRadical": "口",
    "totalStrokes": 3,
    "lucThu": "Tượng hình",
    "ids": "⿱冂一",
    "components": [
      {
        "symbol": "冂",
        "hanViet": "Quynh",
        "meaning": "Vây ba phía bên ngoài",
        "isRadical": true
      },
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "意": {
    "mainRadical": "心",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿱音心",
    "semantic": "心",
    "phonetic": "音",
    "components": [
      {
        "symbol": "音",
        "hanViet": "Âm",
        "meaning": "Âm thanh, tiếng vang",
        "isRadical": true
      },
      {
        "symbol": "心",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      }
    ],
    "extraStrokes": 9
  },
  "則": {
    "mainRadical": "刀",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿰貝刂",
    "components": [
      {
        "symbol": "貝",
        "hanViet": "Bối",
        "meaning": "Tiền vỏ sò, của quý",
        "isRadical": true
      },
      {
        "symbol": "刂",
        "hanViet": "Đao",
        "meaning": "Con dao",
        "isRadical": true
      }
    ],
    "extraStrokes": 7
  },
  "坐": {
    "mainRadical": "土",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿻从土",
    "components": [
      {
        "symbol": "从",
        "hanViet": "Tòng",
        "meaning": "Hai người đi theo nhau",
        "isRadical": false
      },
      {
        "symbol": "土",
        "hanViet": "Thổ",
        "meaning": "Đất",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "禪": {
    "mainRadical": "示",
    "totalStrokes": 16,
    "lucThu": "Hội ý",
    "ids": "⿰礻單",
    "components": [
      {
        "symbol": "礻",
        "hanViet": "Thị",
        "meaning": "Bàn thờ cúng tổ tiên, lễ nghi",
        "isRadical": true
      },
      {
        "symbol": "單",
        "hanViet": "Đơn",
        "meaning": "Đơn thuần, chiếc khiên",
        "isRadical": false
      }
    ],
    "extraStrokes": 12
  },
  "禮": {
    "mainRadical": "示",
    "totalStrokes": 18,
    "lucThu": "Hình thanh",
    "ids": "⿰礻豊",
    "semantic": "礻",
    "phonetic": "豊",
    "components": [
      {
        "symbol": "礻",
        "hanViet": "Thị",
        "meaning": "Bàn thờ cúng tổ tiên, lễ nghi",
        "isRadical": true
      },
      {
        "symbol": "豊",
        "hanViet": "Lễ",
        "meaning": "Bát đựng lễ vật tế tự",
        "isRadical": false
      }
    ],
    "extraStrokes": 13
  },
  "拜": {
    "mainRadical": "手",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿰手手",
    "components": [
      {
        "symbol": "手",
        "hanViet": "Thủ",
        "meaning": "Bàn tay",
        "isRadical": true
      }
    ],
    "extraStrokes": 5
  },
  "諷": {
    "mainRadical": "言",
    "totalStrokes": 16,
    "lucThu": "Hình thanh",
    "ids": "⿰言風",
    "semantic": "言",
    "phonetic": "風",
    "components": [
      {
        "symbol": "言",
        "hanViet": "Ngôn",
        "meaning": "Lời nói",
        "isRadical": true
      },
      {
        "symbol": "風",
        "hanViet": "Phong",
        "meaning": "Gió",
        "isRadical": true
      }
    ],
    "extraStrokes": 9
  },
  "誦": {
    "mainRadical": "言",
    "totalStrokes": 14,
    "lucThu": "Hình thanh",
    "ids": "⿰言甬",
    "semantic": "言",
    "phonetic": "甬",
    "components": [
      {
        "symbol": "言",
        "hanViet": "Ngôn",
        "meaning": "Lời nói",
        "isRadical": true
      },
      {
        "symbol": "甬",
        "hanViet": "Dũng",
        "meaning": "Ống thông suốt, nụ hoa",
        "isRadical": false
      }
    ],
    "extraStrokes": 7
  },
  "默": {
    "mainRadical": "黑",
    "totalStrokes": 16,
    "lucThu": "Tượng hình",
    "ids": "⿰黑犬",
    "components": [
      {
        "symbol": "黑",
        "hanViet": "Hắc",
        "meaning": "Màu đen, tối tăm",
        "isRadical": true
      },
      {
        "symbol": "犬",
        "hanViet": "Khuyển",
        "meaning": "Con chó",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "言": {
    "mainRadical": "言",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿱亠⿱二口",
    "components": [
      {
        "symbol": "亠",
        "hanViet": "Đầu",
        "meaning": "Nét chấm đầu trên cùng",
        "isRadical": true
      },
      {
        "symbol": "二",
        "hanViet": "Nhị",
        "meaning": "Số hai",
        "isRadical": true
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "相": {
    "mainRadical": "目",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿰木目",
    "components": [
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      },
      {
        "symbol": "目",
        "hanViet": "Mục",
        "meaning": "Con mắt",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "繼": {
    "mainRadical": "糸",
    "totalStrokes": 20,
    "lucThu": "Hình thanh",
    "ids": "⿰糹㡭",
    "semantic": "糹",
    "phonetic": "㡭",
    "components": [
      {
        "symbol": "糹",
        "hanViet": "Mịch",
        "meaning": "Sợi tơ, nối liền",
        "isRadical": true
      },
      {
        "symbol": "㡭",
        "hanViet": "Kế",
        "meaning": "Nối sợi tơ",
        "isRadical": false
      }
    ],
    "extraStrokes": 14
  },
  "如": {
    "mainRadical": "女",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿰女口",
    "components": [
      {
        "symbol": "女",
        "hanViet": "Nữ",
        "meaning": "Người phụ nữ",
        "isRadical": true
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "是": {
    "mainRadical": "日",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿱日疋",
    "components": [
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      },
      {
        "symbol": "疋",
        "hanViet": "Sơ",
        "meaning": "Tấm vải, bàn chân",
        "isRadical": true
      }
    ],
    "extraStrokes": 5
  },
  "晝": {
    "mainRadical": "日",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿱聿旦",
    "semantic": "旦",
    "phonetic": "聿",
    "components": [
      {
        "symbol": "聿",
        "hanViet": "Duật",
        "meaning": "Cây bút viết",
        "isRadical": true
      },
      {
        "symbol": "旦",
        "hanViet": "Đán",
        "meaning": "Bình minh, mặt trời mọc trên đường chân trời",
        "isRadical": false
      }
    ],
    "extraStrokes": 7
  },
  "夜": {
    "mainRadical": "夕",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿱亠⿰亻夕",
    "components": [
      {
        "symbol": "亠",
        "hanViet": "Đầu",
        "meaning": "Nét chấm đầu trên cùng",
        "isRadical": true
      },
      {
        "symbol": "亻",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "夕",
        "hanViet": "Tịch",
        "meaning": "Chiều tối, khuya",
        "isRadical": true
      }
    ],
    "extraStrokes": 5
  },
  "做": {
    "mainRadical": "人",
    "totalStrokes": 11,
    "lucThu": "Hội ý",
    "ids": "⿰亻故",
    "components": [
      {
        "symbol": "亻",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "故",
        "hanViet": "Cố",
        "meaning": "Nguyên cớ, xưa",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "去": {
    "mainRadical": "厶",
    "totalStrokes": 5,
    "ids": "⿱土厶",
    "components": [
      {
        "symbol": "土",
        "hanViet": "Thổ",
        "meaning": "Đất",
        "isRadical": true
      },
      {
        "symbol": "厶",
        "hanViet": "Tư",
        "meaning": "Nét cong, riêng tư",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "即": {
    "mainRadical": "卩",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿰皀卩",
    "components": [
      {
        "symbol": "皀",
        "hanViet": "Tấp",
        "meaning": "Mùi thơm của ngũ cốc khi chín (bộ Bạch 白 + 2 nét; tránh nhầm với 皂 Tạo)",
        "isRadical": false
      },
      {
        "symbol": "卩",
        "hanViet": "Tiết",
        "meaning": "Đốt tre, ấn tín (2 nét)",
        "isRadical": true
      }
    ],
    "extraStrokes": 5
  },
  "現": {
    "mainRadical": "玉",
    "totalStrokes": 11,
    "lucThu": "Hội ý",
    "ids": "⿰王見",
    "components": [
      {
        "symbol": "王",
        "hanViet": "Ngọc",
        "meaning": "Đá quý",
        "isRadical": true
      },
      {
        "symbol": "見",
        "hanViet": "Kiến",
        "meaning": "Nhìn thấy",
        "isRadical": true
      }
    ],
    "extraStrokes": 7
  },
  "前": {
    "mainRadical": "刀",
    "totalStrokes": 9,
    "ids": "⿱⿱丷一刖",
    "components": [
      {
        "symbol": "丷",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      },
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "刖",
        "hanViet": "Ngoạt",
        "meaning": "Chặt chân (hình phạt cổ)",
        "isRadical": false
      }
    ],
    "extraStrokes": 7
  },
  "昧": {
    "mainRadical": "日",
    "totalStrokes": 9,
    "lucThu": "Hình thanh",
    "ids": "⿰日未",
    "semantic": "日",
    "phonetic": "未",
    "components": [
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      },
      {
        "symbol": "未",
        "hanViet": "Vị",
        "meaning": "Chưa",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "辦": {
    "mainRadical": "辛",
    "totalStrokes": 16,
    "lucThu": "Hình thanh",
    "ids": "⿲辛力辛",
    "semantic": "力",
    "phonetic": "辛",
    "components": [
      {
        "symbol": "辛",
        "hanViet": "Tân",
        "meaning": "Dao hành hình, cay đắng",
        "isRadical": true
      },
      {
        "symbol": "力",
        "hanViet": "Lực",
        "meaning": "Sức khỏe, cố gắng",
        "isRadical": true
      }
    ],
    "extraStrokes": 9
  },
  "矣": {
    "mainRadical": "矢",
    "totalStrokes": 7,
    "ids": "⿱厶矢",
    "components": [
      {
        "symbol": "厶",
        "hanViet": "Tư",
        "meaning": "Nét cong, riêng tư",
        "isRadical": true
      },
      {
        "symbol": "矢",
        "hanViet": "Thỉ",
        "meaning": "Mũi tên",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "之": {
    "mainRadical": "丿",
    "totalStrokes": 4,
    "lucThu": "Chỉ sự",
    "components": [
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "外": {
    "mainRadical": "夕",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "ids": "⿰夕卜",
    "components": [
      {
        "symbol": "夕",
        "hanViet": "Tịch",
        "meaning": "Chiều tối, khuya",
        "isRadical": true
      },
      {
        "symbol": "卜",
        "hanViet": "Bốc",
        "meaning": "Xem bói",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "談": {
    "mainRadical": "言",
    "totalStrokes": 15,
    "lucThu": "Hình thanh",
    "ids": "⿰言炎",
    "semantic": "言",
    "phonetic": "炎",
    "components": [
      {
        "symbol": "言",
        "hanViet": "Ngôn",
        "meaning": "Lời nói",
        "isRadical": true
      },
      {
        "symbol": "炎",
        "hanViet": "Viêm",
        "meaning": "Hai ngọn lửa bốc nóng",
        "isRadical": false
      }
    ],
    "extraStrokes": 8
  },
  "接": {
    "mainRadical": "手",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿰扌妾",
    "semantic": "扌",
    "phonetic": "妾",
    "components": [
      {
        "symbol": "扌",
        "hanViet": "Thủ",
        "meaning": "Bàn tay",
        "isRadical": true
      },
      {
        "symbol": "妾",
        "hanViet": "Thiếp",
        "meaning": "Người đứng hầu",
        "isRadical": false
      }
    ],
    "extraStrokes": 8
  },
  "對": {
    "mainRadical": "寸",
    "totalStrokes": 14,
    "lucThu": "Hội ý",
    "ids": "⿰⿱业羊寸",
    "components": [
      {
        "symbol": "业",
        "hanViet": "Nghiệp",
        "meaning": "Giá gỗ / sự nghiệp",
        "isRadical": false
      },
      {
        "symbol": "羊",
        "hanViet": "Dương",
        "meaning": "Con dê, cừu",
        "isRadical": true
      },
      {
        "symbol": "寸",
        "hanViet": "Thốn",
        "meaning": "Tấc, gang tay, phép tắc",
        "isRadical": true
      }
    ],
    "extraStrokes": 11
  },
  "往": {
    "mainRadical": "彳",
    "totalStrokes": 8,
    "lucThu": "Hình thanh",
    "ids": "⿰彳主",
    "semantic": "彳",
    "phonetic": "王",
    "components": [
      {
        "symbol": "彳",
        "hanViet": "Xích",
        "meaning": "Bước chân đi",
        "isRadical": true
      },
      {
        "symbol": "主",
        "hanViet": "Chủ",
        "meaning": "Ngọn đèn, người làm chủ",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "看": {
    "mainRadical": "目",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿱手目",
    "components": [
      {
        "symbol": "手",
        "hanViet": "Thủ",
        "meaning": "Bàn tay",
        "isRadical": true
      },
      {
        "symbol": "目",
        "hanViet": "Mục",
        "meaning": "Con mắt",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "以": {
    "mainRadical": "人",
    "totalStrokes": 5,
    "components": [
      {
        "symbol": "人",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "廢": {
    "mainRadical": "广",
    "totalStrokes": 15,
    "lucThu": "Hình thanh",
    "ids": "⿸广發",
    "phonetic": "發",
    "components": [
      {
        "symbol": "广",
        "hanViet": "Nghiễm",
        "meaning": "Mái hiên nhà",
        "isRadical": true
      },
      {
        "symbol": "發",
        "hanViet": "Phát",
        "meaning": "Phóng ra, khởi phát",
        "isRadical": false
      }
    ],
    "extraStrokes": 12
  },
  "功": {
    "mainRadical": "力",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "ids": "⿰工力",
    "components": [
      {
        "symbol": "工",
        "hanViet": "Công",
        "meaning": "Thợ thuyền, công phu",
        "isRadical": true
      },
      {
        "symbol": "力",
        "hanViet": "Lực",
        "meaning": "Sức khỏe, cố gắng",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "夫": {
    "mainRadical": "大",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿻一大",
    "components": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "大",
        "hanViet": "Đại",
        "meaning": "To lớn",
        "isRadical": true
      }
    ],
    "extraStrokes": 1
  },
  "有": {
    "mainRadical": "月",
    "totalStrokes": 6,
    "lucThu": "Hình thanh",
    "ids": "⿸𠂇月",
    "phonetic": "月",
    "components": [
      {
        "symbol": "𠂇",
        "hanViet": "Tả",
        "meaning": "Bàn tay trái",
        "isRadical": false
      },
      {
        "symbol": "月",
        "hanViet": "Nguyệt",
        "meaning": "Mặt trăng (hoặc biến thể bộ Nhục – thịt)",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "違": {
    "mainRadical": "辶",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿺辶韋",
    "semantic": "辶",
    "phonetic": "韋",
    "components": [
      {
        "symbol": "辶",
        "hanViet": "Sước",
        "meaning": "Đi xa, bước đi",
        "isRadical": true
      },
      {
        "symbol": "韋",
        "hanViet": "Vi",
        "meaning": "Da mềm, vây quanh",
        "isRadical": true
      }
    ],
    "extraStrokes": 9
  },
  "此": {
    "mainRadical": "止",
    "totalStrokes": 6,
    "lucThu": "Hình thanh",
    "ids": "⿰止匕",
    "semantic": "匕",
    "phonetic": "止",
    "components": [
      {
        "symbol": "止",
        "hanViet": "Chỉ",
        "meaning": "Bàn chân tạm dừng",
        "isRadical": true
      },
      {
        "symbol": "匕",
        "hanViet": "Bỉ",
        "meaning": "Cái thìa, cái môi",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "規": {
    "mainRadical": "見",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿰夫見",
    "semantic": "見",
    "phonetic": "夫",
    "components": [
      {
        "symbol": "夫",
        "hanViet": "Phu",
        "meaning": "Bậc trượng phu",
        "isRadical": false
      },
      {
        "symbol": "見",
        "hanViet": "Kiến",
        "meaning": "Nhìn thấy",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "約": {
    "mainRadical": "糸",
    "totalStrokes": 9,
    "lucThu": "Hình thanh",
    "ids": "⿰糹勺",
    "semantic": "糹",
    "components": [
      {
        "symbol": "糹",
        "hanViet": "Mịch",
        "meaning": "Sợi tơ, nối liền",
        "isRadical": true
      },
      {
        "symbol": "勺",
        "hanViet": "Thược",
        "meaning": "Cái muôi múc",
        "isRadical": false
      }
    ],
    "extraStrokes": 3
  },
  "者": {
    "mainRadical": "老",
    "totalStrokes": 9,
    "ids": "⿸耂日",
    "components": [
      {
        "symbol": "耂",
        "hanViet": "Lão",
        "meaning": "Người già",
        "isRadical": true
      },
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "主": {
    "mainRadical": "丶",
    "totalStrokes": 5,
    "lucThu": "Tượng hình",
    "ids": "⿱丶王",
    "components": [
      {
        "symbol": "丶",
        "hanViet": "Chủ",
        "meaning": "Nét chấm đơn",
        "isRadical": true
      },
      {
        "symbol": "王",
        "hanViet": "Ngọc",
        "meaning": "Đá quý",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "舉": {
    "mainRadical": "臼",
    "totalStrokes": 16,
    "lucThu": "Hình thanh",
    "ids": "⿱與扌",
    "semantic": "扌",
    "phonetic": "舉",
    "components": [
      {
        "symbol": "與",
        "hanViet": "Dữ",
        "meaning": "Cùng trao nhau",
        "isRadical": false
      },
      {
        "symbol": "扌",
        "hanViet": "Thủ",
        "meaning": "Bàn tay",
        "isRadical": true
      }
    ],
    "extraStrokes": 10
  },
  "罰": {
    "mainRadical": "网",
    "totalStrokes": 14,
    "lucThu": "Hội ý",
    "ids": "⿱罒⿰言刂",
    "components": [
      {
        "symbol": "罒",
        "hanViet": "Võng",
        "meaning": "Tấm lưới",
        "isRadical": true
      },
      {
        "symbol": "言",
        "hanViet": "Ngôn",
        "meaning": "Lời nói",
        "isRadical": true
      },
      {
        "symbol": "刂",
        "hanViet": "Đao",
        "meaning": "Con dao",
        "isRadical": true
      }
    ],
    "extraStrokes": 9
  },
  "諫": {
    "mainRadical": "言",
    "totalStrokes": 16,
    "lucThu": "Hình thanh",
    "ids": "⿰言柬",
    "semantic": "言",
    "phonetic": "柬",
    "components": [
      {
        "symbol": "言",
        "hanViet": "Ngôn",
        "meaning": "Lời nói",
        "isRadical": true
      },
      {
        "symbol": "柬",
        "hanViet": "Giản",
        "meaning": "Chọn lọc, thẻ tre",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "從": {
    "mainRadical": "彳",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿰彳⿱从足",
    "semantic": "彳",
    "phonetic": "从",
    "components": [
      {
        "symbol": "彳",
        "hanViet": "Xích",
        "meaning": "Bước chân đi",
        "isRadical": true
      },
      {
        "symbol": "从",
        "hanViet": "Tòng",
        "meaning": "Hai người đi theo nhau",
        "isRadical": false
      },
      {
        "symbol": "足",
        "hanViet": "Túc",
        "meaning": "Bàn chân",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "饒": {
    "mainRadical": "食",
    "totalStrokes": 20,
    "lucThu": "Hình thanh",
    "ids": "⿰飠堯",
    "semantic": "飠",
    "phonetic": "堯",
    "components": [
      {
        "symbol": "飠",
        "hanViet": "Thực",
        "meaning": "Đồ ăn, nuôi dưỡng",
        "isRadical": true
      },
      {
        "symbol": "堯",
        "hanViet": "Nghiêu",
        "meaning": "Cao lớn, dồi dào",
        "isRadical": false
      }
    ],
    "extraStrokes": 12
  },
  "他": {
    "mainRadical": "人",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "ids": "⿰亻也",
    "components": [
      {
        "symbol": "亻",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "也",
        "hanViet": "Dã",
        "meaning": "Trợ từ khẳng định",
        "isRadical": false
      }
    ],
    "extraStrokes": 3
  },
  "出": {
    "mainRadical": "凵",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "ids": "⿱屮凵",
    "components": [
      {
        "symbol": "屮",
        "hanViet": "Triệt",
        "meaning": "Mầm cỏ non, rêu",
        "isRadical": true
      },
      {
        "symbol": "凵",
        "hanViet": "Khảm",
        "meaning": "Hố sâu, cái hộp mở",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "東": {
    "mainRadical": "木",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿻木日",
    "components": [
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      },
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "西": {
    "mainRadical": "襾",
    "totalStrokes": 6,
    "lucThu": "Tượng hình",
    "ids": "⿻兀囗",
    "components": [
      {
        "symbol": "兀",
        "hanViet": "Ngột",
        "meaning": "Cao vút, bệ đứng",
        "isRadical": false
      },
      {
        "symbol": "囗",
        "hanViet": "Vi",
        "meaning": "Vây kín bốn phía",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "老": {
    "mainRadical": "老",
    "totalStrokes": 6,
    "lucThu": "Tượng hình",
    "ids": "⿱耂匕",
    "components": [
      {
        "symbol": "耂",
        "hanViet": "Lão",
        "meaning": "Người già",
        "isRadical": true
      },
      {
        "symbol": "匕",
        "hanViet": "Bỉ",
        "meaning": "Cái thìa, cái môi",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "人": {
    "mainRadical": "人",
    "totalStrokes": 2,
    "lucThu": "Tượng hình",
    "components": [
      {
        "symbol": "人",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "命": {
    "mainRadical": "口",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿹令口",
    "components": [
      {
        "symbol": "令",
        "hanViet": "Lệnh",
        "meaning": "Mệnh lệnh, khiến cho",
        "isRadical": false
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      }
    ],
    "extraStrokes": 5
  },
  "促": {
    "mainRadical": "人",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿰亻足",
    "components": [
      {
        "symbol": "亻",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "足",
        "hanViet": "Túc",
        "meaning": "Bàn chân",
        "isRadical": true
      }
    ],
    "extraStrokes": 7
  },
  "呼": {
    "mainRadical": "口",
    "totalStrokes": 8,
    "lucThu": "Hình thanh",
    "ids": "⿰口乎",
    "semantic": "口",
    "phonetic": "乎",
    "components": [
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      },
      {
        "symbol": "乎",
        "hanViet": "Hồ",
        "meaning": "Trợ từ cảm thán",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "吸": {
    "mainRadical": "口",
    "totalStrokes": 6,
    "lucThu": "Hình thanh",
    "ids": "⿰口及",
    "semantic": "口",
    "phonetic": "及",
    "components": [
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      },
      {
        "symbol": "及",
        "hanViet": "Cập",
        "meaning": "Đuổi kịp, kéo vào",
        "isRadical": false
      }
    ],
    "extraStrokes": 4
  },
  "少": {
    "mainRadical": "小",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "ids": "⿱小丿",
    "components": [
      {
        "symbol": "小",
        "hanViet": "Tiểu",
        "meaning": "Nhỏ bé",
        "isRadical": true
      },
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      }
    ],
    "extraStrokes": 1
  },
  "年": {
    "mainRadical": "干",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "components": [
      {
        "symbol": "干",
        "hanViet": "Can",
        "meaning": "Lá chắn, can phạm",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "亦": {
    "mainRadical": "亠",
    "totalStrokes": 6,
    "lucThu": "Chỉ sự",
    "components": [
      {
        "symbol": "亠",
        "hanViet": "Đầu",
        "meaning": "Nét chấm đầu trên cùng",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "爾": {
    "mainRadical": "爻",
    "totalStrokes": 14,
    "ids": "⿱一⿱八⿻巾㸚",
    "components": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "八",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      },
      {
        "symbol": "巾",
        "hanViet": "Cân",
        "meaning": "Khăn vải",
        "isRadical": true
      },
      {
        "symbol": "㸚",
        "hanViet": "Lệ",
        "meaning": "Đan xen sáng rõ",
        "isRadical": false
      }
    ],
    "extraStrokes": 10
  },
  "何": {
    "mainRadical": "人",
    "totalStrokes": 7,
    "ids": "⿰亻可",
    "components": [
      {
        "symbol": "亻",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "可",
        "hanViet": "Khả",
        "meaning": "Có thể, thuận ý",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "況": {
    "mainRadical": "水",
    "totalStrokes": 8,
    "ids": "⿰氵兄",
    "components": [
      {
        "symbol": "氵",
        "hanViet": "Thủy",
        "meaning": "Nước",
        "isRadical": true
      },
      {
        "symbol": "兄",
        "hanViet": "Huynh",
        "meaning": "Người anh",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "乎": {
    "mainRadical": "丿",
    "totalStrokes": 5,
    "components": [
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "我": {
    "mainRadical": "戈",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿰扌戈",
    "components": [
      {
        "symbol": "扌",
        "hanViet": "Thủ",
        "meaning": "Bàn tay",
        "isRadical": true
      },
      {
        "symbol": "戈",
        "hanViet": "Qua",
        "meaning": "Cây đòng, binh khí",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "今": {
    "mainRadical": "人",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿱亽㇇",
    "components": [
      {
        "symbol": "亽",
        "hanViet": "Tập",
        "meaning": "Tụ hợp (phần đầu)",
        "isRadical": false
      },
      {
        "symbol": "㇇",
        "hanViet": "Nét phết",
        "meaning": "Nét ngang phết",
        "isRadical": false
      }
    ],
    "extraStrokes": 2
  },
  "唯": {
    "mainRadical": "口",
    "totalStrokes": 11,
    "ids": "⿰口隹",
    "components": [
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      },
      {
        "symbol": "隹",
        "hanViet": "Chuy",
        "meaning": "Chim đuôi ngắn",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "微": {
    "mainRadical": "彳",
    "totalStrokes": 13,
    "ids": "⿲彳⿱山兀攵",
    "components": [
      {
        "symbol": "彳",
        "hanViet": "Xích",
        "meaning": "Bước chân đi",
        "isRadical": true
      },
      {
        "symbol": "山",
        "hanViet": "Sơn",
        "meaning": "Núi",
        "isRadical": true
      },
      {
        "symbol": "兀",
        "hanViet": "Ngột",
        "meaning": "Cao vút, bệ đứng",
        "isRadical": false
      },
      {
        "symbol": "攵",
        "hanViet": "Phốc",
        "meaning": "Tay cầm roi đánh nhẹ, giáo hóa",
        "isRadical": true
      }
    ],
    "extraStrokes": 10
  },
  "而": {
    "mainRadical": "而",
    "totalStrokes": 6,
    "ids": "⿱一𦓐",
    "components": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "𦓐",
        "hanViet": "Nhi",
        "meaning": "Biến thể nét cổ",
        "isRadical": false
      }
    ],
    "extraStrokes": 0
  },
  "輕": {
    "mainRadical": "車",
    "totalStrokes": 14,
    "lucThu": "Hình thanh",
    "ids": "⿰車巠",
    "semantic": "車",
    "phonetic": "巠",
    "components": [
      {
        "symbol": "車",
        "hanViet": "Xa",
        "meaning": "Chiếc xe",
        "isRadical": true
      },
      {
        "symbol": "巠",
        "hanViet": "Kinh",
        "meaning": "Mạch nước thẳng",
        "isRadical": false
      }
    ],
    "extraStrokes": 7
  },
  "其": {
    "mainRadical": "八",
    "totalStrokes": 8,
    "ids": "⿱甘⿱一八",
    "components": [
      {
        "symbol": "甘",
        "hanViet": "Cam",
        "meaning": "Ngọt ngào",
        "isRadical": true
      },
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "八",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      }
    ],
    "extraStrokes": 6
  },
  "語": {
    "mainRadical": "言",
    "totalStrokes": 14,
    "lucThu": "Hình thanh",
    "ids": "⿰言吾",
    "semantic": "言",
    "phonetic": "吾",
    "components": [
      {
        "symbol": "言",
        "hanViet": "Ngôn",
        "meaning": "Lời nói",
        "isRadical": true
      },
      {
        "symbol": "吾",
        "hanViet": "Ngô",
        "meaning": "Ta, chúng ta",
        "isRadical": false
      }
    ],
    "extraStrokes": 7
  },
  "當": {
    "mainRadical": "田",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿱尚田",
    "semantic": "田",
    "phonetic": "尚",
    "components": [
      {
        "symbol": "尚",
        "hanViet": "Thượng",
        "meaning": "Tôn quý, vẫn còn",
        "isRadical": false
      },
      {
        "symbol": "田",
        "hanViet": "Điền",
        "meaning": "Ruộng",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "觀": {
    "mainRadical": "見",
    "totalStrokes": 25,
    "lucThu": "Hình thanh",
    "ids": "⿰雚見",
    "semantic": "見",
    "phonetic": "雚",
    "components": [
      {
        "symbol": "雚",
        "hanViet": "Quán",
        "meaning": "Chim hạc mắt tinh",
        "isRadical": false
      },
      {
        "symbol": "見",
        "hanViet": "Kiến",
        "meaning": "Nhìn thấy",
        "isRadical": true
      }
    ],
    "extraStrokes": 18
  },
  "暗": {
    "mainRadical": "日",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿰日音",
    "semantic": "日",
    "phonetic": "音",
    "components": [
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      },
      {
        "symbol": "音",
        "hanViet": "Âm",
        "meaning": "Âm thanh, tiếng vang",
        "isRadical": true
      }
    ],
    "extraStrokes": 9
  },
  "耳": {
    "mainRadical": "耳",
    "totalStrokes": 6,
    "lucThu": "Tượng hình",
    "components": [
      {
        "symbol": "耳",
        "hanViet": "Nhĩ",
        "meaning": "Cái tai",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "聾": {
    "mainRadical": "耳",
    "totalStrokes": 22,
    "lucThu": "Hình thanh",
    "ids": "⿱龍耳",
    "semantic": "耳",
    "phonetic": "龍",
    "components": [
      {
        "symbol": "龍",
        "hanViet": "Long",
        "meaning": "Con rồng",
        "isRadical": true
      },
      {
        "symbol": "耳",
        "hanViet": "Nhĩ",
        "meaning": "Cái tai",
        "isRadical": true
      }
    ],
    "extraStrokes": 16
  },
  "髮": {
    "mainRadical": "髟",
    "totalStrokes": 15,
    "lucThu": "Hình thanh",
    "ids": "⿱髟犮",
    "semantic": "髟",
    "phonetic": "犮",
    "components": [
      {
        "symbol": "髟",
        "hanViet": "Tiêu",
        "meaning": "Mái tóc dài",
        "isRadical": true
      },
      {
        "symbol": "犮",
        "hanViet": "Bạt",
        "meaning": "Con chó chạy nhanh",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "白": {
    "mainRadical": "白",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "components": [
      {
        "symbol": "白",
        "hanViet": "Bạch",
        "meaning": "Màu trắng, trong sáng",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "面": {
    "mainRadical": "面",
    "totalStrokes": 9,
    "lucThu": "Tượng hình",
    "ids": "⿱丆囬",
    "components": [
      {
        "symbol": "丆",
        "hanViet": "Hán (nét)",
        "meaning": "Nét ngang phết trên",
        "isRadical": false
      },
      {
        "symbol": "囬",
        "hanViet": "Hồi",
        "meaning": "Quay vòng",
        "isRadical": false
      }
    ],
    "extraStrokes": 0
  },
  "皺": {
    "mainRadical": "皮",
    "totalStrokes": 15,
    "lucThu": "Hình thanh",
    "ids": "⿰芻皮",
    "semantic": "皮",
    "phonetic": "芻",
    "components": [
      {
        "symbol": "芻",
        "hanViet": "Sô",
        "meaning": "Bó cỏ khô",
        "isRadical": false
      },
      {
        "symbol": "皮",
        "hanViet": "Bì",
        "meaning": "Da",
        "isRadical": true
      }
    ],
    "extraStrokes": 10
  },
  "背": {
    "mainRadical": "肉",
    "totalStrokes": 9,
    "lucThu": "Hình thanh",
    "ids": "⿱北⺼",
    "semantic": "⺼",
    "phonetic": "北",
    "components": [
      {
        "symbol": "北",
        "hanViet": "Bắc",
        "meaning": "Hai người quay lưng",
        "isRadical": false
      },
      {
        "symbol": "⺼",
        "hanViet": "Nhục",
        "meaning": "Thịt, cơ thể",
        "isRadical": true
      }
    ],
    "extraStrokes": 5
  },
  "傴": {
    "mainRadical": "人",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿰亻區",
    "semantic": "亻",
    "phonetic": "區",
    "components": [
      {
        "symbol": "亻",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "區",
        "hanViet": "Khu",
        "meaning": "Khung cong, khu vực",
        "isRadical": false
      }
    ],
    "extraStrokes": 11
  },
  "要": {
    "mainRadical": "襾",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿱覀女",
    "components": [
      {
        "symbol": "覀",
        "hanViet": "Á",
        "meaning": "Che đậy lên trên",
        "isRadical": true
      },
      {
        "symbol": "女",
        "hanViet": "Nữ",
        "meaning": "Người phụ nữ",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "曲": {
    "mainRadical": "曰",
    "totalStrokes": 6,
    "lucThu": "Tượng hình",
    "ids": "⿻曰⿰丨丨",
    "components": [
      {
        "symbol": "曰",
        "hanViet": "Viết",
        "meaning": "Nói rằng",
        "isRadical": true
      },
      {
        "symbol": "丨",
        "hanViet": "Sổ",
        "meaning": "Nét sổ thẳng đứng",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "骨": {
    "mainRadical": "骨",
    "totalStrokes": 10,
    "lucThu": "Hội ý",
    "ids": "⿵冎⺼",
    "components": [
      {
        "symbol": "冎",
        "hanViet": "Quả",
        "meaning": "Khớp xương",
        "isRadical": false
      },
      {
        "symbol": "⺼",
        "hanViet": "Nhục",
        "meaning": "Thịt, cơ thể",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "痛": {
    "mainRadical": "疒",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿸疒甬",
    "semantic": "疒",
    "phonetic": "甬",
    "components": [
      {
        "symbol": "疒",
        "hanViet": "Nạch",
        "meaning": "Ốm đau, bệnh tật",
        "isRadical": true
      },
      {
        "symbol": "甬",
        "hanViet": "Dũng",
        "meaning": "Ống thông suốt, nụ hoa",
        "isRadical": false
      }
    ],
    "extraStrokes": 7
  },
  "筋": {
    "mainRadical": "竹",
    "totalStrokes": 12,
    "lucThu": "Hội ý",
    "ids": "⿱⺮肋",
    "components": [
      {
        "symbol": "⺮",
        "hanViet": "Trúc",
        "meaning": "Cây tre",
        "isRadical": true
      },
      {
        "symbol": "肋",
        "hanViet": "Lặc",
        "meaning": "Xương sườn",
        "isRadical": false
      }
    ],
    "extraStrokes": 6
  },
  "攣": {
    "mainRadical": "手",
    "totalStrokes": 23,
    "lucThu": "Hình thanh",
    "ids": "⿱䜌手",
    "semantic": "手",
    "phonetic": "䜌",
    "components": [
      {
        "symbol": "䜌",
        "hanViet": "Luyên",
        "meaning": "Rối rít, quấn buộc",
        "isRadical": false
      },
      {
        "symbol": "手",
        "hanViet": "Thủ",
        "meaning": "Bàn tay",
        "isRadical": true
      }
    ],
    "extraStrokes": 19
  },
  "步": {
    "mainRadical": "止",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿱止𣥂",
    "components": [
      {
        "symbol": "止",
        "hanViet": "Chỉ",
        "meaning": "Bàn chân tạm dừng",
        "isRadical": true
      },
      {
        "symbol": "𣥂",
        "hanViet": "Học/phục",
        "meaning": "Dáng bước chân",
        "isRadical": false
      }
    ],
    "extraStrokes": 3
  },
  "履": {
    "mainRadical": "尸",
    "totalStrokes": 15,
    "lucThu": "Hội ý",
    "ids": "⿸尸復",
    "components": [
      {
        "symbol": "尸",
        "hanViet": "Thi",
        "meaning": "Xác thân, dáng nằm",
        "isRadical": true
      },
      {
        "symbol": "復",
        "hanViet": "Phục",
        "meaning": "Quay lại, lặp lại",
        "isRadical": false
      }
    ],
    "extraStrokes": 12
  },
  "龍": {
    "mainRadical": "龍",
    "totalStrokes": 16,
    "lucThu": "Tượng hình",
    "ids": "⿰⿱立月",
    "components": [
      {
        "symbol": "立",
        "hanViet": "Lập",
        "meaning": "Đứng vững",
        "isRadical": true
      },
      {
        "symbol": "月",
        "hanViet": "Nguyệt",
        "meaning": "Mặt trăng (hoặc biến thể bộ Nhục – thịt)",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "鍾": {
    "mainRadical": "金",
    "totalStrokes": 17,
    "lucThu": "Hình thanh",
    "ids": "⿰釒重",
    "semantic": "釒",
    "phonetic": "重",
    "components": [
      {
        "symbol": "釒",
        "hanViet": "Kim",
        "meaning": "Vàng, kim loại",
        "isRadical": true
      },
      {
        "symbol": "重",
        "hanViet": "Trọng",
        "meaning": "Nặng nề, chồng chất",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "神": {
    "mainRadical": "示",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿰礻申",
    "semantic": "礻",
    "phonetic": "申",
    "components": [
      {
        "symbol": "礻",
        "hanViet": "Thị",
        "meaning": "Bàn thờ cúng tổ tiên, lễ nghi",
        "isRadical": true
      },
      {
        "symbol": "申",
        "hanViet": "Thân",
        "meaning": "Tia chớp, duỗi thẳng",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "昏": {
    "mainRadical": "日",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿱氏日",
    "components": [
      {
        "symbol": "氏",
        "hanViet": "Thị",
        "meaning": "Họ của con người",
        "isRadical": true
      },
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "塞": {
    "mainRadical": "土",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿱𡨄土",
    "semantic": "土",
    "components": [
      {
        "symbol": "𡨄",
        "hanViet": "Tắc (trên)",
        "meaning": "Chất kín dưới mái nhà",
        "isRadical": false
      },
      {
        "symbol": "土",
        "hanViet": "Thổ",
        "meaning": "Đất",
        "isRadical": true
      }
    ],
    "extraStrokes": 10
  },
  "譬": {
    "mainRadical": "言",
    "totalStrokes": 20,
    "lucThu": "Hình thanh",
    "ids": "⿱辟言",
    "semantic": "言",
    "phonetic": "辟",
    "components": [
      {
        "symbol": "辟",
        "hanViet": "Tịch / Bích",
        "meaning": "Pháp luật, mở mang, bậc vua",
        "isRadical": false
      },
      {
        "symbol": "言",
        "hanViet": "Ngôn",
        "meaning": "Lời nói",
        "isRadical": true
      }
    ],
    "extraStrokes": 13
  },
  "諸": {
    "mainRadical": "言",
    "totalStrokes": 16,
    "lucThu": "Hình thanh",
    "ids": "⿰言者",
    "semantic": "言",
    "phonetic": "者",
    "components": [
      {
        "symbol": "言",
        "hanViet": "Ngôn",
        "meaning": "Lời nói",
        "isRadical": true
      },
      {
        "symbol": "者",
        "hanViet": "Giả",
        "meaning": "Người mà, kẻ mà",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "夕": {
    "mainRadical": "夕",
    "totalStrokes": 3,
    "lucThu": "Tượng hình",
    "ids": "⿻勹丶",
    "components": [
      {
        "symbol": "勹",
        "hanViet": "Bao",
        "meaning": "Ôm bọc",
        "isRadical": true
      },
      {
        "symbol": "丶",
        "hanViet": "Chủ",
        "meaning": "Nét chấm đơn",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "陽": {
    "mainRadical": "阜",
    "totalStrokes": 12,
    "lucThu": "Hội ý",
    "ids": "⿰阝昜",
    "components": [
      {
        "symbol": "阝",
        "hanViet": "Phụ",
        "meaning": "Đồi đất (阝 bên trái)",
        "isRadical": true
      },
      {
        "symbol": "昜",
        "hanViet": "Dương",
        "meaning": "Ánh nắng tỏa rạng trên chân trời",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "照": {
    "mainRadical": "火",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿱昭灬",
    "semantic": "灬",
    "phonetic": "昭",
    "components": [
      {
        "symbol": "昭",
        "hanViet": "Chiêu",
        "meaning": "Sáng tỏ rõ ràng",
        "isRadical": false
      },
      {
        "symbol": "灬",
        "hanViet": "Hỏa",
        "meaning": "Lửa",
        "isRadical": true
      }
    ],
    "extraStrokes": 9
  },
  "光": {
    "mainRadical": "儿",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿱⺌兀",
    "components": [
      {
        "symbol": "⺌",
        "hanViet": "Tiểu",
        "meaning": "Nhỏ bé",
        "isRadical": true
      },
      {
        "symbol": "兀",
        "hanViet": "Ngột",
        "meaning": "Cao vút, bệ đứng",
        "isRadical": false
      }
    ],
    "extraStrokes": 4
  },
  "景": {
    "mainRadical": "日",
    "totalStrokes": 12,
    "lucThu": "Hội ý",
    "ids": "⿱日京",
    "components": [
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      },
      {
        "symbol": "京",
        "hanViet": "Kinh",
        "meaning": "Kinh đô, lầu cao",
        "isRadical": false
      }
    ],
    "extraStrokes": 8
  },
  "多": {
    "mainRadical": "夕",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿱夕夕",
    "components": [
      {
        "symbol": "夕",
        "hanViet": "Tịch",
        "meaning": "Chiều tối, khuya",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "衰": {
    "mainRadical": "衣",
    "totalStrokes": 10,
    "lucThu": "Hội ý",
    "ids": "⿻衣⿻口一",
    "components": [
      {
        "symbol": "衣",
        "hanViet": "Y",
        "meaning": "Áo quần",
        "isRadical": true
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      },
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "草": {
    "mainRadical": "艹",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿱艹早",
    "semantic": "艹",
    "phonetic": "早",
    "components": [
      {
        "symbol": "艹",
        "hanViet": "Thảo",
        "meaning": "Cây cỏ",
        "isRadical": true
      },
      {
        "symbol": "早",
        "hanViet": "Tảo",
        "meaning": "Sớm mai",
        "isRadical": false
      }
    ],
    "extraStrokes": 6
  },
  "迎": {
    "mainRadical": "辶",
    "totalStrokes": 8,
    "lucThu": "Hình thanh",
    "ids": "⿺辶卬",
    "semantic": "辶",
    "phonetic": "卬",
    "components": [
      {
        "symbol": "辶",
        "hanViet": "Sước",
        "meaning": "Đi xa, bước đi",
        "isRadical": true
      },
      {
        "symbol": "卬",
        "hanViet": "Ngang",
        "meaning": "Ngẩng lên đón",
        "isRadical": false
      }
    ],
    "extraStrokes": 4
  },
  "秋": {
    "mainRadical": "禾",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿰禾火",
    "components": [
      {
        "symbol": "禾",
        "hanViet": "Hòa",
        "meaning": "Cây lúa",
        "isRadical": true
      },
      {
        "symbol": "火",
        "hanViet": "Hỏa",
        "meaning": "Lửa",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "凋": {
    "mainRadical": "冫",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿰冫周",
    "semantic": "冫",
    "phonetic": "周",
    "components": [
      {
        "symbol": "冫",
        "hanViet": "Băng",
        "meaning": "Băng giá, lạnh (2 nét)",
        "isRadical": true
      },
      {
        "symbol": "周",
        "hanViet": "Chu",
        "meaning": "Khắp quanh, chu toàn",
        "isRadical": false
      }
    ],
    "extraStrokes": 8
  },
  "零": {
    "mainRadical": "雨",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿱雨令",
    "semantic": "雨",
    "phonetic": "令",
    "components": [
      {
        "symbol": "雨",
        "hanViet": "Vũ",
        "meaning": "Mưa",
        "isRadical": true
      },
      {
        "symbol": "令",
        "hanViet": "Lệnh",
        "meaning": "Mệnh lệnh, khiến cho",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "頃": {
    "mainRadical": "頁",
    "totalStrokes": 11,
    "ids": "⿰匕頁",
    "components": [
      {
        "symbol": "匕",
        "hanViet": "Bỉ",
        "meaning": "Cái thìa, cái môi",
        "isRadical": true
      },
      {
        "symbol": "頁",
        "hanViet": "Hiệt",
        "meaning": "Cái đầu",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "刻": {
    "mainRadical": "刀",
    "totalStrokes": 8,
    "lucThu": "Hình thanh",
    "ids": "⿰亥刂",
    "semantic": "刂",
    "phonetic": "亥",
    "components": [
      {
        "symbol": "亥",
        "hanViet": "Hợi",
        "meaning": "Chi Hợi, hạt mầm",
        "isRadical": false
      },
      {
        "symbol": "刂",
        "hanViet": "Đao",
        "meaning": "Con dao",
        "isRadical": true
      }
    ],
    "extraStrokes": 6
  },
  "知": {
    "mainRadical": "矢",
    "totalStrokes": 8,
    "lucThu": "Hình thanh",
    "ids": "⿰矢口",
    "semantic": "口",
    "phonetic": "矢",
    "components": [
      {
        "symbol": "矢",
        "hanViet": "Thỉ",
        "meaning": "Mũi tên",
        "isRadical": true
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "久": {
    "mainRadical": "丿",
    "totalStrokes": 3,
    "components": [
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "必": {
    "mainRadical": "心",
    "totalStrokes": 5,
    "ids": "⿻心丿",
    "components": [
      {
        "symbol": "心",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      },
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      }
    ],
    "extraStrokes": 1
  },
  "赴": {
    "mainRadical": "走",
    "totalStrokes": 9,
    "lucThu": "Hình thanh",
    "ids": "⿺走卜",
    "semantic": "走",
    "phonetic": "卜",
    "components": [
      {
        "symbol": "走",
        "hanViet": "Tẩu",
        "meaning": "Chạy, bước tới",
        "isRadical": true
      },
      {
        "symbol": "卜",
        "hanViet": "Bốc",
        "meaning": "Xem bói",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "門": {
    "mainRadical": "門",
    "totalStrokes": 8,
    "lucThu": "Tượng hình",
    "ids": "⿰𠁣𠃛",
    "components": [
      {
        "symbol": "𠁣",
        "hanViet": "Nét cong",
        "meaning": "Phần khung cổ",
        "isRadical": false
      },
      {
        "symbol": "𠃛",
        "hanViet": "Nét gập",
        "meaning": "Phần khung cổ",
        "isRadical": false
      }
    ],
    "extraStrokes": 0
  },
  "路": {
    "mainRadical": "足",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿰足各",
    "semantic": "足",
    "phonetic": "各",
    "components": [
      {
        "symbol": "足",
        "hanViet": "Túc",
        "meaning": "Bàn chân",
        "isRadical": true
      },
      {
        "symbol": "各",
        "hanViet": "Các",
        "meaning": "Mỗi người",
        "isRadical": false
      }
    ],
    "extraStrokes": 6
  },
  "茫": {
    "mainRadical": "艹",
    "totalStrokes": 9,
    "lucThu": "Hình thanh",
    "ids": "⿱艹汒",
    "semantic": "艹",
    "phonetic": "汒",
    "components": [
      {
        "symbol": "艹",
        "hanViet": "Thảo",
        "meaning": "Cây cỏ",
        "isRadical": true
      },
      {
        "symbol": "汒",
        "hanViet": "Mang",
        "meaning": "Nước tràn mất dấu",
        "isRadical": false
      }
    ],
    "extraStrokes": 6
  },
  "畢": {
    "mainRadical": "田",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿻⿱田卄十",
    "semantic": "十",
    "phonetic": "卄",
    "components": [
      {
        "symbol": "田",
        "hanViet": "Điền",
        "meaning": "Ruộng",
        "isRadical": true
      },
      {
        "symbol": "卄",
        "hanViet": "Nhập",
        "meaning": "Số hai mươi / đầu thảo",
        "isRadical": false
      },
      {
        "symbol": "十",
        "hanViet": "Thập",
        "meaning": "Số mười, tròn đủ",
        "isRadical": true
      }
    ],
    "extraStrokes": 6
  },
  "竟": {
    "mainRadical": "音",
    "totalStrokes": 11,
    "lucThu": "Hội ý",
    "ids": "⿱音儿",
    "components": [
      {
        "symbol": "音",
        "hanViet": "Âm",
        "meaning": "Âm thanh, tiếng vang",
        "isRadical": true
      },
      {
        "symbol": "儿",
        "hanViet": "Nhân",
        "meaning": "Đôi chân người",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "誠": {
    "mainRadical": "言",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿰言成",
    "semantic": "言",
    "phonetic": "成",
    "components": [
      {
        "symbol": "言",
        "hanViet": "Ngôn",
        "meaning": "Lời nói",
        "isRadical": true
      },
      {
        "symbol": "成",
        "hanViet": "Thành",
        "meaning": "Hoàn thành",
        "isRadical": false
      }
    ],
    "extraStrokes": 6
  },
  "己": {
    "mainRadical": "己",
    "totalStrokes": 3,
    "lucThu": "Tượng hình",
    "components": [
      {
        "symbol": "己",
        "hanViet": "Kỷ",
        "meaning": "Dây thừng / tự mình",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "已": {
    "mainRadical": "己",
    "totalStrokes": 3,
    "components": [
      {
        "symbol": "己",
        "hanViet": "Kỷ",
        "meaning": "Dây thừng / tự mình",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "非": {
    "mainRadical": "非",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "components": [
      {
        "symbol": "非",
        "hanViet": "Phi",
        "meaning": "Chớ, không phải",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "愚": {
    "mainRadical": "心",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿱禺心",
    "semantic": "心",
    "phonetic": "禺",
    "components": [
      {
        "symbol": "禺",
        "hanViet": "Ngu",
        "meaning": "Con khỉ, vượn",
        "isRadical": false
      },
      {
        "symbol": "心",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      }
    ],
    "extraStrokes": 9
  },
  "所": {
    "mainRadical": "戶",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿰户斤",
    "components": [
      {
        "symbol": "户",
        "hanViet": "Hộ",
        "meaning": "Cánh cửa",
        "isRadical": true
      },
      {
        "symbol": "斤",
        "hanViet": "Cân",
        "meaning": "Chiếc rìu",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "或": {
    "mainRadical": "戈",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿹戈⿱口一",
    "components": [
      {
        "symbol": "戈",
        "hanViet": "Qua",
        "meaning": "Cây đòng, binh khí",
        "isRadical": true
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      },
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "未": {
    "mainRadical": "木",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "ids": "⿻一木",
    "components": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      }
    ],
    "extraStrokes": 1
  },
  "然": {
    "mainRadical": "火",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿱肰灬",
    "semantic": "灬",
    "phonetic": "肰",
    "components": [
      {
        "symbol": "肰",
        "hanViet": "Nhiên",
        "meaning": "Thịt nướng",
        "isRadical": false
      },
      {
        "symbol": "灬",
        "hanViet": "Hỏa",
        "meaning": "Lửa",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "猛": {
    "mainRadical": "犬",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿰犭孟",
    "semantic": "犭",
    "phonetic": "孟",
    "components": [
      {
        "symbol": "犭",
        "hanViet": "Khuyển",
        "meaning": "Con chó",
        "isRadical": true
      },
      {
        "symbol": "孟",
        "hanViet": "Mạnh",
        "meaning": "Trưởng, mạnh mẽ",
        "isRadical": false
      }
    ],
    "extraStrokes": 8
  },
  "省": {
    "mainRadical": "目",
    "totalStrokes": 9,
    "lucThu": "Hình thanh",
    "ids": "⿱少目",
    "semantic": "目",
    "phonetic": "少",
    "components": [
      {
        "symbol": "少",
        "hanViet": "Thiểu",
        "meaning": "Ít ỏi, nhỏ bé",
        "isRadical": false
      },
      {
        "symbol": "目",
        "hanViet": "Mục",
        "meaning": "Con mắt",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "戰": {
    "mainRadical": "戈",
    "totalStrokes": 16,
    "lucThu": "Hình thanh",
    "ids": "⿰單戈",
    "semantic": "戈",
    "phonetic": "單",
    "components": [
      {
        "symbol": "單",
        "hanViet": "Đơn",
        "meaning": "Đơn thuần, chiếc khiên",
        "isRadical": false
      },
      {
        "symbol": "戈",
        "hanViet": "Qua",
        "meaning": "Cây đòng, binh khí",
        "isRadical": true
      }
    ],
    "extraStrokes": 12
  },
  "兢": {
    "mainRadical": "儿",
    "totalStrokes": 14,
    "ids": "⿰克克",
    "components": [
      {
        "symbol": "克",
        "hanViet": "Khắc",
        "meaning": "Chế ngự, gánh vác",
        "isRadical": false
      }
    ],
    "extraStrokes": 12
  },
  "惕": {
    "mainRadical": "心",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿰忄易",
    "semantic": "忄",
    "phonetic": "易",
    "components": [
      {
        "symbol": "忄",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      },
      {
        "symbol": "易",
        "hanViet": "Dịch",
        "meaning": "Biến đổi, dễ dàng",
        "isRadical": false
      }
    ],
    "extraStrokes": 8
  },
  "勵": {
    "mainRadical": "力",
    "totalStrokes": 17,
    "lucThu": "Hình thanh",
    "ids": "⿰厲力",
    "semantic": "力",
    "phonetic": "厲",
    "components": [
      {
        "symbol": "厲",
        "hanViet": "Lệ",
        "meaning": "Đá mài sắc",
        "isRadical": false
      },
      {
        "symbol": "力",
        "hanViet": "Lực",
        "meaning": "Sức khỏe, cố gắng",
        "isRadical": true
      }
    ],
    "extraStrokes": 15
  },
  "諦": {
    "mainRadical": "言",
    "totalStrokes": 16,
    "lucThu": "Hình thanh",
    "ids": "⿰言帝",
    "semantic": "言",
    "phonetic": "帝",
    "components": [
      {
        "symbol": "言",
        "hanViet": "Ngôn",
        "meaning": "Lời nói",
        "isRadical": true
      },
      {
        "symbol": "帝",
        "hanViet": "Đế",
        "meaning": "Bậc vua tối tôn",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "思": {
    "mainRadical": "心",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿱田心",
    "components": [
      {
        "symbol": "田",
        "hanViet": "Điền",
        "meaning": "Ruộng",
        "isRadical": true
      },
      {
        "symbol": "心",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      }
    ],
    "extraStrokes": 5
  },
  "決": {
    "mainRadical": "水",
    "totalStrokes": 7,
    "lucThu": "Hình thanh",
    "ids": "⿰氵夬",
    "semantic": "夬",
    "phonetic": "氵",
    "components": [
      {
        "symbol": "氵",
        "hanViet": "Thủy",
        "meaning": "Nước",
        "isRadical": true
      },
      {
        "symbol": "夬",
        "hanViet": "Quái",
        "meaning": "Quyết đoán, mở toang",
        "isRadical": false
      }
    ],
    "extraStrokes": 4
  },
  "志": {
    "mainRadical": "心",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿱士心",
    "components": [
      {
        "symbol": "士",
        "hanViet": "Sỹ",
        "meaning": "Người có học, quan",
        "isRadical": true
      },
      {
        "symbol": "心",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "下": {
    "mainRadical": "一",
    "totalStrokes": 3,
    "lucThu": "Hội ý",
    "ids": "⿱一卜",
    "components": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "卜",
        "hanViet": "Bốc",
        "meaning": "Xem bói",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "萬": {
    "mainRadical": "禸",
    "totalStrokes": 13,
    "ids": "⿱艹禺",
    "components": [
      {
        "symbol": "艹",
        "hanViet": "Thảo",
        "meaning": "Cây cỏ",
        "isRadical": true
      },
      {
        "symbol": "禺",
        "hanViet": "Ngu",
        "meaning": "Con khỉ, vượn",
        "isRadical": false
      }
    ],
    "extraStrokes": 8
  },
  "緣": {
    "mainRadical": "糸",
    "totalStrokes": 15,
    "lucThu": "Hình thanh",
    "ids": "⿰糹彖",
    "semantic": "糹",
    "phonetic": "彖",
    "components": [
      {
        "symbol": "糹",
        "hanViet": "Mịch",
        "meaning": "Sợi tơ, nối liền",
        "isRadical": true
      },
      {
        "symbol": "彖",
        "hanViet": "Thoán",
        "meaning": "Lời đoán / con heo chạy",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "一": {
    "mainRadical": "一",
    "totalStrokes": 1,
    "lucThu": "Hội ý",
    "components": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "眾": {
    "mainRadical": "目",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿱罒众",
    "semantic": "众",
    "phonetic": "罒",
    "components": [
      {
        "symbol": "罒",
        "hanViet": "Võng",
        "meaning": "Tấm lưới",
        "isRadical": true
      },
      {
        "symbol": "众",
        "hanViet": "Chúng",
        "meaning": "Ba người tụ hội",
        "isRadical": false
      }
    ],
    "extraStrokes": 6
  },
  "職": {
    "mainRadical": "耳",
    "totalStrokes": 18,
    "lucThu": "Hình thanh",
    "ids": "⿰耳戠",
    "semantic": "耳",
    "phonetic": "戠",
    "components": [
      {
        "symbol": "耳",
        "hanViet": "Nhĩ",
        "meaning": "Cái tai",
        "isRadical": true
      },
      {
        "symbol": "戠",
        "hanViet": "Chức",
        "meaning": "Ghi dấu",
        "isRadical": false
      }
    ],
    "extraStrokes": 12
  },
  "為": {
    "mainRadical": "火",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "components": [
      {
        "symbol": "灬",
        "hanViet": "Hỏa",
        "meaning": "Lửa",
        "isRadical": true
      }
    ],
    "extraStrokes": 5
  },
  "本": {
    "mainRadical": "木",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "ids": "⿻木一",
    "components": [
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      },
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      }
    ],
    "extraStrokes": 1
  },
  "輔": {
    "mainRadical": "車",
    "totalStrokes": 14,
    "lucThu": "Hình thanh",
    "ids": "⿰車甫",
    "semantic": "車",
    "phonetic": "甫",
    "components": [
      {
        "symbol": "車",
        "hanViet": "Xa",
        "meaning": "Chiếc xe",
        "isRadical": true
      },
      {
        "symbol": "甫",
        "hanViet": "Phủ",
        "meaning": "Rộng lớn, mới bắt đầu",
        "isRadical": false
      }
    ],
    "extraStrokes": 7
  },
  "翼": {
    "mainRadical": "羽",
    "totalStrokes": 17,
    "lucThu": "Hình thanh",
    "ids": "⿱羽異",
    "semantic": "羽",
    "phonetic": "異",
    "components": [
      {
        "symbol": "羽",
        "hanViet": "Vũ",
        "meaning": "Đôi cánh, lông chim",
        "isRadical": true
      },
      {
        "symbol": "異",
        "hanViet": "Dị",
        "meaning": "Khác biệt",
        "isRadical": false
      }
    ],
    "extraStrokes": 11
  },
  "叢": {
    "mainRadical": "又",
    "totalStrokes": 18,
    "lucThu": "Hình thanh",
    "ids": "⿱丵⿸耳又",
    "semantic": "丵",
    "components": [
      {
        "symbol": "丵",
        "hanViet": "Trác",
        "meaning": "Khóm cỏ cây mọc chen chúc dày đặc (bộ Cổn 丨 + 9 nét)",
        "isRadical": false
      },
      {
        "symbol": "耳",
        "hanViet": "Nhĩ",
        "meaning": "Cái tai",
        "isRadical": true
      },
      {
        "symbol": "又",
        "hanViet": "Hựu",
        "meaning": "Bàn tay phải",
        "isRadical": true
      }
    ],
    "extraStrokes": 16
  },
  "林": {
    "mainRadical": "木",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿰木木",
    "components": [
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "供": {
    "mainRadical": "人",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿰亻共",
    "components": [
      {
        "symbol": "亻",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "共",
        "hanViet": "Cộng",
        "meaning": "Cùng chung",
        "isRadical": false
      }
    ],
    "extraStrokes": 6
  },
  "養": {
    "mainRadical": "食",
    "totalStrokes": 15,
    "lucThu": "Hình thanh",
    "ids": "⿱羊食",
    "semantic": "食",
    "phonetic": "羊",
    "components": [
      {
        "symbol": "羊",
        "hanViet": "Dương",
        "meaning": "Con dê, cừu",
        "isRadical": true
      },
      {
        "symbol": "食",
        "hanViet": "Thực",
        "meaning": "Đồ ăn, nuôi dưỡng",
        "isRadical": true
      }
    ],
    "extraStrokes": 6
  },
  "法": {
    "mainRadical": "水",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿰氵去",
    "components": [
      {
        "symbol": "氵",
        "hanViet": "Thủy",
        "meaning": "Nước",
        "isRadical": true
      },
      {
        "symbol": "去",
        "hanViet": "Khứ",
        "meaning": "Đi qua, rời bỏ",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "僧": {
    "mainRadical": "人",
    "totalStrokes": 14,
    "lucThu": "Hình thanh",
    "ids": "⿰亻曾",
    "semantic": "亻",
    "phonetic": "曾",
    "components": [
      {
        "symbol": "亻",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "曾",
        "hanViet": "Tằng",
        "meaning": "Từng trải, thêm tầng",
        "isRadical": false
      }
    ],
    "extraStrokes": 12
  },
  "寶": {
    "mainRadical": "宀",
    "totalStrokes": 20,
    "lucThu": "Hội ý",
    "ids": "⿳宀珤貝",
    "components": [
      {
        "symbol": "宀",
        "hanViet": "Miên",
        "meaning": "Mái nhà",
        "isRadical": true
      },
      {
        "symbol": "珤",
        "hanViet": "Bảo",
        "meaning": "Ngọc quý và bình sành",
        "isRadical": false
      },
      {
        "symbol": "貝",
        "hanViet": "Bối",
        "meaning": "Tiền vỏ sò, của quý",
        "isRadical": true
      }
    ],
    "extraStrokes": 17
  },
  "自": {
    "mainRadical": "自",
    "totalStrokes": 6,
    "lucThu": "Tượng hình",
    "components": [
      {
        "symbol": "自",
        "hanViet": "Tự",
        "meaning": "Tự mình, cái mũi",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "利": {
    "mainRadical": "刀",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿰禾刂",
    "components": [
      {
        "symbol": "禾",
        "hanViet": "Hòa",
        "meaning": "Cây lúa",
        "isRadical": true
      },
      {
        "symbol": "刂",
        "hanViet": "Đao",
        "meaning": "Con dao",
        "isRadical": true
      }
    ],
    "extraStrokes": 5
  },
  "務": {
    "mainRadical": "力",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿰矛务",
    "semantic": "矛",
    "phonetic": "务",
    "components": [
      {
        "symbol": "矛",
        "hanViet": "Mâu",
        "meaning": "Cây giáo, mâu",
        "isRadical": true
      },
      {
        "symbol": "务",
        "hanViet": "Vụ",
        "meaning": "Chuyên lo",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "盡": {
    "mainRadical": "皿",
    "totalStrokes": 14,
    "lucThu": "Hội ý",
    "ids": "⿱⿱聿灬皿",
    "components": [
      {
        "symbol": "聿",
        "hanViet": "Duật",
        "meaning": "Cây bút viết",
        "isRadical": true
      },
      {
        "symbol": "灬",
        "hanViet": "Hỏa",
        "meaning": "Lửa",
        "isRadical": true
      },
      {
        "symbol": "皿",
        "hanViet": "Mãnh",
        "meaning": "Cái bát, bồn đựng",
        "isRadical": true
      }
    ],
    "extraStrokes": 9
  },
  "竭": {
    "mainRadical": "立",
    "totalStrokes": 14,
    "lucThu": "Hình thanh",
    "ids": "⿰立曷",
    "semantic": "立",
    "phonetic": "曷",
    "components": [
      {
        "symbol": "立",
        "hanViet": "Lập",
        "meaning": "Đứng vững",
        "isRadical": true
      },
      {
        "symbol": "曷",
        "hanViet": "Hạt",
        "meaning": "Sao chẳng, hỏi vặn",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "力": {
    "mainRadical": "力",
    "totalStrokes": 2,
    "lucThu": "Hội ý",
    "ids": "⿻丿𠃌",
    "components": [
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      },
      {
        "symbol": "𠃌",
        "hanViet": "Nét gập",
        "meaning": "Nét ngang gập móc",
        "isRadical": false
      }
    ],
    "extraStrokes": 0
  },
  "猶": {
    "mainRadical": "犬",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿰犭酋",
    "semantic": "犭",
    "phonetic": "酋",
    "components": [
      {
        "symbol": "犭",
        "hanViet": "Khuyển",
        "meaning": "Con chó",
        "isRadical": true
      },
      {
        "symbol": "酋",
        "hanViet": "Tù",
        "meaning": "Rượu ủ lâu, thủ lĩnh",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "恐": {
    "mainRadical": "心",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿱巩心",
    "semantic": "心",
    "phonetic": "巩",
    "components": [
      {
        "symbol": "巩",
        "hanViet": "Củng",
        "meaning": "Ôm giữ, đập nhịp",
        "isRadical": false
      },
      {
        "symbol": "心",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      }
    ],
    "extraStrokes": 6
  },
  "厭": {
    "mainRadical": "厂",
    "totalStrokes": 14,
    "lucThu": "Hình thanh",
    "ids": "⿸厂猒",
    "semantic": "厂",
    "phonetic": "猒",
    "components": [
      {
        "symbol": "厂",
        "hanViet": "Hán",
        "meaning": "Sườn non, vách đá",
        "isRadical": true
      },
      {
        "symbol": "猒",
        "hanViet": "Yếm",
        "meaning": "No chán",
        "isRadical": false
      }
    ],
    "extraStrokes": 12
  },
  "煩": {
    "mainRadical": "火",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿰火頁",
    "semantic": "火",
    "phonetic": "頁",
    "components": [
      {
        "symbol": "火",
        "hanViet": "Hỏa",
        "meaning": "Lửa",
        "isRadical": true
      },
      {
        "symbol": "頁",
        "hanViet": "Hiệt",
        "meaning": "Cái đầu",
        "isRadical": true
      }
    ],
    "extraStrokes": 9
  },
  "託": {
    "mainRadical": "言",
    "totalStrokes": 10,
    "lucThu": "Hội ý",
    "ids": "⿰言乇",
    "components": [
      {
        "symbol": "言",
        "hanViet": "Ngôn",
        "meaning": "Lời nói",
        "isRadical": true
      },
      {
        "symbol": "乇",
        "hanViet": "Thác",
        "meaning": "Rễ cỏ gửi thân",
        "isRadical": false
      }
    ],
    "extraStrokes": 3
  },
  "偷": {
    "mainRadical": "人",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿰亻俞",
    "semantic": "亻",
    "phonetic": "俞",
    "components": [
      {
        "symbol": "亻",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "俞",
        "hanViet": "Du",
        "meaning": "Thuyền gỗ, ưng thuận",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "安": {
    "mainRadical": "宀",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿱宀女",
    "components": [
      {
        "symbol": "宀",
        "hanViet": "Miên",
        "meaning": "Mái nhà",
        "isRadical": true
      },
      {
        "symbol": "女",
        "hanViet": "Nữ",
        "meaning": "Người phụ nữ",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "至": {
    "mainRadical": "至",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿱⿱一厶土",
    "components": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "厶",
        "hanViet": "Tư",
        "meaning": "Nét cong, riêng tư",
        "isRadical": true
      },
      {
        "symbol": "土",
        "hanViet": "Thổ",
        "meaning": "Đất",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "失": {
    "mainRadical": "大",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "ids": "⿻丿夫",
    "components": [
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      },
      {
        "symbol": "夫",
        "hanViet": "Phu",
        "meaning": "Bậc trượng phu",
        "isRadical": false
      }
    ],
    "extraStrokes": 2
  },
  "彼": {
    "mainRadical": "彳",
    "totalStrokes": 8,
    "lucThu": "Hình thanh",
    "ids": "⿰彳皮",
    "semantic": "彳",
    "phonetic": "皮",
    "components": [
      {
        "symbol": "彳",
        "hanViet": "Xích",
        "meaning": "Bước chân đi",
        "isRadical": true
      },
      {
        "symbol": "皮",
        "hanViet": "Bì",
        "meaning": "Da",
        "isRadical": true
      }
    ],
    "extraStrokes": 5
  },
  "備": {
    "mainRadical": "人",
    "totalStrokes": 12,
    "ids": "⿰亻𤰇",
    "components": [
      {
        "symbol": "亻",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "𤰇",
        "hanViet": "Điền",
        "meaning": "Thửa ruộng",
        "isRadical": false
      }
    ],
    "extraStrokes": 10
  },
  "搬": {
    "mainRadical": "手",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿰扌般",
    "semantic": "扌",
    "phonetic": "般",
    "components": [
      {
        "symbol": "扌",
        "hanViet": "Thủ",
        "meaning": "Bàn tay",
        "isRadical": true
      },
      {
        "symbol": "般",
        "hanViet": "Ban",
        "meaning": "Xoay thuyền, hạng loại",
        "isRadical": false
      }
    ],
    "extraStrokes": 10
  },
  "柴": {
    "mainRadical": "木",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿱此木",
    "semantic": "木",
    "phonetic": "此",
    "components": [
      {
        "symbol": "此",
        "hanViet": "Thử",
        "meaning": "Này, tại đây",
        "isRadical": false
      },
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      }
    ],
    "extraStrokes": 5
  },
  "運": {
    "mainRadical": "辶",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿺辶軍",
    "semantic": "辶",
    "phonetic": "軍",
    "components": [
      {
        "symbol": "辶",
        "hanViet": "Sước",
        "meaning": "Đi xa, bước đi",
        "isRadical": true
      },
      {
        "symbol": "軍",
        "hanViet": "Quân",
        "meaning": "Đoàn xe quân đội",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "水": {
    "mainRadical": "水",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "ids": "⿲㇇亅⿺乀丿",
    "components": [
      {
        "symbol": "㇇",
        "hanViet": "Nét phết",
        "meaning": "Nét ngang phết",
        "isRadical": false
      },
      {
        "symbol": "亅",
        "hanViet": "Móc",
        "meaning": "Nét sổ móc lên",
        "isRadical": true
      },
      {
        "symbol": "乀",
        "hanViet": "Nét mác",
        "meaning": "Nét mác kéo phải",
        "isRadical": false
      },
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "道": {
    "mainRadical": "辶",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿺辶首",
    "semantic": "辶",
    "phonetic": "首",
    "components": [
      {
        "symbol": "辶",
        "hanViet": "Sước",
        "meaning": "Đi xa, bước đi",
        "isRadical": true
      },
      {
        "symbol": "首",
        "hanViet": "Thủ",
        "meaning": "Cái đầu",
        "isRadical": true
      }
    ],
    "extraStrokes": 9
  },
  "作": {
    "mainRadical": "人",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿰亻乍",
    "components": [
      {
        "symbol": "亻",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "乍",
        "hanViet": "Sạ",
        "meaning": "Vừa mới khởi lên",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "用": {
    "mainRadical": "用",
    "totalStrokes": 5,
    "ids": "⿵冂⿻二丨",
    "components": [
      {
        "symbol": "冂",
        "hanViet": "Quynh",
        "meaning": "Vây ba phía bên ngoài",
        "isRadical": true
      },
      {
        "symbol": "二",
        "hanViet": "Nhị",
        "meaning": "Số hai",
        "isRadical": true
      },
      {
        "symbol": "丨",
        "hanViet": "Sổ",
        "meaning": "Nét sổ thẳng đứng",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "在": {
    "mainRadical": "土",
    "totalStrokes": 6,
    "lucThu": "Hình thanh",
    "ids": "⿸才土",
    "semantic": "土",
    "phonetic": "才",
    "components": [
      {
        "symbol": "才",
        "hanViet": "Tài",
        "meaning": "Mầm cây, tài năng",
        "isRadical": false
      },
      {
        "symbol": "土",
        "hanViet": "Thổ",
        "meaning": "Đất",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "豈": {
    "mainRadical": "豆",
    "totalStrokes": 10,
    "ids": "⿱山豆",
    "components": [
      {
        "symbol": "山",
        "hanViet": "Sơn",
        "meaning": "Núi",
        "isRadical": true
      },
      {
        "symbol": "豆",
        "hanViet": "Đậu",
        "meaning": "Bát đựng đồ thờ, hạt đậu",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "欣": {
    "mainRadical": "欠",
    "totalStrokes": 8,
    "lucThu": "Hình thanh",
    "ids": "⿰斤欠",
    "semantic": "欠",
    "phonetic": "斤",
    "components": [
      {
        "symbol": "斤",
        "hanViet": "Cân",
        "meaning": "Chiếc rìu",
        "isRadical": true
      },
      {
        "symbol": "欠",
        "hanViet": "Khiếm",
        "meaning": "Thiếu thốn, há miệng",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "憚": {
    "mainRadical": "心",
    "totalStrokes": 15,
    "lucThu": "Hình thanh",
    "ids": "⿰忄單",
    "semantic": "忄",
    "phonetic": "單",
    "components": [
      {
        "symbol": "忄",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      },
      {
        "symbol": "單",
        "hanViet": "Đơn",
        "meaning": "Đơn thuần, chiếc khiên",
        "isRadical": false
      }
    ],
    "extraStrokes": 12
  },
  "勞": {
    "mainRadical": "力",
    "totalStrokes": 12,
    "lucThu": "Hội ý",
    "ids": "⿳炏冖力",
    "components": [
      {
        "symbol": "炏",
        "hanViet": "Viêm",
        "meaning": "Hai ngọn lửa đèn",
        "isRadical": false
      },
      {
        "symbol": "冖",
        "hanViet": "Mịch",
        "meaning": "Trùm phủ lên trên",
        "isRadical": true
      },
      {
        "symbol": "力",
        "hanViet": "Lực",
        "meaning": "Sức khỏe, cố gắng",
        "isRadical": true
      }
    ],
    "extraStrokes": 10
  },
  "胡": {
    "mainRadical": "肉",
    "totalStrokes": 9,
    "lucThu": "Hình thanh",
    "ids": "⿰古⺼",
    "semantic": "⺼",
    "phonetic": "古",
    "components": [
      {
        "symbol": "古",
        "hanViet": "Cổ",
        "meaning": "Xưa cũ",
        "isRadical": false
      },
      {
        "symbol": "⺼",
        "hanViet": "Nhục",
        "meaning": "Thịt, cơ thể",
        "isRadical": true
      }
    ],
    "extraStrokes": 5
  },
  "見": {
    "mainRadical": "見",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿱目儿",
    "components": [
      {
        "symbol": "目",
        "hanViet": "Mục",
        "meaning": "Con mắt",
        "isRadical": true
      },
      {
        "symbol": "儿",
        "hanViet": "Nhân",
        "meaning": "Đôi chân người",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "曹": {
    "mainRadical": "曰",
    "totalStrokes": 11,
    "lucThu": "Hội ý",
    "ids": "⿱曲曰",
    "components": [
      {
        "symbol": "曲",
        "hanViet": "Khúc",
        "meaning": "Cong uốn, giỏ tre",
        "isRadical": false
      },
      {
        "symbol": "曰",
        "hanViet": "Viết",
        "meaning": "Nói rằng",
        "isRadical": true
      }
    ],
    "extraStrokes": 7
  },
  "溪": {
    "mainRadical": "水",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿰氵奚",
    "semantic": "氵",
    "phonetic": "奚",
    "components": [
      {
        "symbol": "氵",
        "hanViet": "Thủy",
        "meaning": "Nước",
        "isRadical": true
      },
      {
        "symbol": "奚",
        "hanViet": "Hề",
        "meaning": "Sao lại",
        "isRadical": false
      }
    ],
    "extraStrokes": 10
  },
  "負": {
    "mainRadical": "貝",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿱⺈貝",
    "components": [
      {
        "symbol": "⺈",
        "hanViet": "Đao (đầu)",
        "meaning": "Biến thể đầu bộ Đao / dáng người cúi",
        "isRadical": false
      },
      {
        "symbol": "貝",
        "hanViet": "Bối",
        "meaning": "Tiền vỏ sò, của quý",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "舂": {
    "mainRadical": "臼",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿱𡗗臼",
    "semantic": "臼",
    "components": [
      {
        "symbol": "𡗗",
        "hanViet": "Thung (trên)",
        "meaning": "Hai tay cầm chày giã",
        "isRadical": false
      },
      {
        "symbol": "臼",
        "hanViet": "Cữu",
        "meaning": "Cái cối giã gạo",
        "isRadical": true
      }
    ],
    "extraStrokes": 5
  },
  "雪": {
    "mainRadical": "雨",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿱雨彐",
    "semantic": "雨",
    "phonetic": "彐",
    "components": [
      {
        "symbol": "雨",
        "hanViet": "Vũ",
        "meaning": "Mưa",
        "isRadical": true
      },
      {
        "symbol": "彐",
        "hanViet": "Kệ",
        "meaning": "Đầu con heo",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "峰": {
    "mainRadical": "山",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿰山夆",
    "semantic": "山",
    "phonetic": "夆",
    "components": [
      {
        "symbol": "山",
        "hanViet": "Sơn",
        "meaning": "Núi",
        "isRadical": true
      },
      {
        "symbol": "夆",
        "hanViet": "Phùng",
        "meaning": "Gặp gỡ, vươn nhọn lên (thành phần chữ Phong 峰)",
        "isRadical": false
      }
    ],
    "extraStrokes": 7
  },
  "司": {
    "mainRadical": "口",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "ids": "⿹𠃌𠮛",
    "components": [
      {
        "symbol": "𠃌",
        "hanViet": "Nét gập",
        "meaning": "Nét ngang gập móc",
        "isRadical": false
      },
      {
        "symbol": "𠮛",
        "hanViet": "Khẩu",
        "meaning": "Miệng",
        "isRadical": false
      }
    ],
    "extraStrokes": 2
  },
  "飯": {
    "mainRadical": "食",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿰飠反",
    "semantic": "飠",
    "phonetic": "反",
    "components": [
      {
        "symbol": "飠",
        "hanViet": "Thực",
        "meaning": "Đồ ăn, nuôi dưỡng",
        "isRadical": true
      },
      {
        "symbol": "反",
        "hanViet": "Phản",
        "meaning": "Lật lại, quay ngược",
        "isRadical": false
      }
    ],
    "extraStrokes": 4
  },
  "溈": {
    "mainRadical": "水",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿰氵為",
    "semantic": "氵",
    "phonetic": "為",
    "components": [
      {
        "symbol": "氵",
        "hanViet": "Thủy",
        "meaning": "Nước",
        "isRadical": true
      },
      {
        "symbol": "為",
        "hanViet": "Vi",
        "meaning": "Làm, vì",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "山": {
    "mainRadical": "山",
    "totalStrokes": 3,
    "lucThu": "Tượng hình",
    "ids": "⿶凵丨",
    "components": [
      {
        "symbol": "凵",
        "hanViet": "Khảm",
        "meaning": "Hố sâu, cái hộp mở",
        "isRadical": true
      },
      {
        "symbol": "丨",
        "hanViet": "Sổ",
        "meaning": "Nét sổ thẳng đứng",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "典": {
    "mainRadical": "八",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿱曲八",
    "components": [
      {
        "symbol": "曲",
        "hanViet": "Khúc",
        "meaning": "Cong uốn, giỏ tre",
        "isRadical": false
      },
      {
        "symbol": "八",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      }
    ],
    "extraStrokes": 6
  },
  "食": {
    "mainRadical": "食",
    "totalStrokes": 9,
    "lucThu": "Tượng hình",
    "ids": "⿱人良",
    "components": [
      {
        "symbol": "人",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "良",
        "hanViet": "Lương",
        "meaning": "Tốt lành",
        "isRadical": false
      }
    ],
    "extraStrokes": 0
  },
  "徑": {
    "mainRadical": "彳",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿰彳巠",
    "semantic": "彳",
    "phonetic": "巠",
    "components": [
      {
        "symbol": "彳",
        "hanViet": "Xích",
        "meaning": "Bước chân đi",
        "isRadical": true
      },
      {
        "symbol": "巠",
        "hanViet": "Kinh",
        "meaning": "Mạch nước thẳng",
        "isRadical": false
      }
    ],
    "extraStrokes": 7
  },
  "洗": {
    "mainRadical": "水",
    "totalStrokes": 9,
    "lucThu": "Hình thanh",
    "ids": "⿰氵先",
    "semantic": "氵",
    "phonetic": "先",
    "components": [
      {
        "symbol": "氵",
        "hanViet": "Thủy",
        "meaning": "Nước",
        "isRadical": true
      },
      {
        "symbol": "先",
        "hanViet": "Tiên",
        "meaning": "Đi trước",
        "isRadical": false
      }
    ],
    "extraStrokes": 6
  },
  "籌": {
    "mainRadical": "竹",
    "totalStrokes": 20,
    "lucThu": "Hình thanh",
    "ids": "⿱⺮壽",
    "semantic": "⺮",
    "phonetic": "壽",
    "components": [
      {
        "symbol": "⺮",
        "hanViet": "Trúc",
        "meaning": "Cây tre",
        "isRadical": true
      },
      {
        "symbol": "壽",
        "hanViet": "Thọ",
        "meaning": "Trường thọ",
        "isRadical": false
      }
    ],
    "extraStrokes": 14
  },
  "百": {
    "mainRadical": "白",
    "totalStrokes": 6,
    "lucThu": "Hình thanh",
    "ids": "⿱一白",
    "semantic": "一",
    "phonetic": "白",
    "components": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "白",
        "hanViet": "Bạch",
        "meaning": "Màu trắng, trong sáng",
        "isRadical": true
      }
    ],
    "extraStrokes": 1
  },
  "丈": {
    "mainRadical": "一",
    "totalStrokes": 3,
    "ids": "⿻一又",
    "components": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "又",
        "hanViet": "Hựu",
        "meaning": "Bàn tay phải",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "壽": {
    "mainRadical": "士",
    "totalStrokes": 14,
    "lucThu": "Hội ý",
    "ids": "⿳⿳士乛工一吋",
    "components": [
      {
        "symbol": "士",
        "hanViet": "Sỹ",
        "meaning": "Người có học, quan",
        "isRadical": true
      },
      {
        "symbol": "乛",
        "hanViet": "Nét móc",
        "meaning": "Nét ngang móc",
        "isRadical": false
      },
      {
        "symbol": "工",
        "hanViet": "Công",
        "meaning": "Thợ thuyền, công phu",
        "isRadical": true
      },
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "吋",
        "hanViet": "Thốn",
        "meaning": "Tấc (tổ hợp 口+寸)",
        "isRadical": false
      }
    ],
    "extraStrokes": 11
  },
  "昌": {
    "mainRadical": "日",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿱日曰",
    "components": [
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      },
      {
        "symbol": "曰",
        "hanViet": "Viết",
        "meaning": "Nói rằng",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "終": {
    "mainRadical": "糸",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿰糹冬",
    "semantic": "糹",
    "phonetic": "冬",
    "components": [
      {
        "symbol": "糹",
        "hanViet": "Mịch",
        "meaning": "Sợi tơ, nối liền",
        "isRadical": true
      },
      {
        "symbol": "冬",
        "hanViet": "Đông",
        "meaning": "Mùa đông cuối năm",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "耕": {
    "mainRadical": "耒",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿰耒井",
    "semantic": "耒",
    "phonetic": "井",
    "components": [
      {
        "symbol": "耒",
        "hanViet": "Lỗi",
        "meaning": "Cái cày ruộng",
        "isRadical": true
      },
      {
        "symbol": "井",
        "hanViet": "Tỉnh",
        "meaning": "Cái giếng, ô đất vuông",
        "isRadical": false
      }
    ],
    "extraStrokes": 4
  },
  "俱": {
    "mainRadical": "人",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿰亻具",
    "semantic": "亻",
    "phonetic": "具",
    "components": [
      {
        "symbol": "亻",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "具",
        "hanViet": "Cụ",
        "meaning": "Đầy đủ",
        "isRadical": false
      }
    ],
    "extraStrokes": 8
  },
  "榜": {
    "mainRadical": "木",
    "totalStrokes": 14,
    "lucThu": "Hội ý",
    "ids": "⿰木旁",
    "components": [
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      },
      {
        "symbol": "旁",
        "hanViet": "Bàng",
        "meaning": "Bên cạnh",
        "isRadical": false
      }
    ],
    "extraStrokes": 10
  },
  "樣": {
    "mainRadical": "木",
    "totalStrokes": 15,
    "lucThu": "Hình thanh",
    "ids": "⿰木羕",
    "semantic": "木",
    "phonetic": "羕",
    "components": [
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      },
      {
        "symbol": "羕",
        "hanViet": "Dạng",
        "meaning": "Dòng nước dài / kiểu mẫu",
        "isRadical": false
      }
    ],
    "extraStrokes": 11
  },
  "悉": {
    "mainRadical": "心",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿱釆心",
    "semantic": "心",
    "phonetic": "釆",
    "components": [
      {
        "symbol": "釆",
        "hanViet": "Thái / Biện",
        "meaning": "Tay hái rau / phân biệt (bộ 165)",
        "isRadical": true
      },
      {
        "symbol": "心",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      }
    ],
    "extraStrokes": 7
  },
  "傳": {
    "mainRadical": "人",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿰亻專",
    "semantic": "亻",
    "phonetic": "專",
    "components": [
      {
        "symbol": "亻",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "專",
        "hanViet": "Chuyên",
        "meaning": "Chuyên nhất",
        "isRadical": false
      }
    ],
    "extraStrokes": 11
  },
  "燈": {
    "mainRadical": "火",
    "totalStrokes": 16,
    "lucThu": "Hình thanh",
    "ids": "⿰火登",
    "semantic": "火",
    "phonetic": "登",
    "components": [
      {
        "symbol": "火",
        "hanViet": "Hỏa",
        "meaning": "Lửa",
        "isRadical": true
      },
      {
        "symbol": "登",
        "hanViet": "Đăng",
        "meaning": "Bước lên cao",
        "isRadical": false
      }
    ],
    "extraStrokes": 12
  },
  "祖": {
    "mainRadical": "示",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿰礻且",
    "semantic": "礻",
    "phonetic": "且",
    "components": [
      {
        "symbol": "礻",
        "hanViet": "Thị",
        "meaning": "Bàn thờ cúng tổ tiên, lễ nghi",
        "isRadical": true
      },
      {
        "symbol": "且",
        "hanViet": "Thả",
        "meaning": "Bệ đá thờ, vả lại",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "由": {
    "mainRadical": "田",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "ids": "田",
    "components": [
      {
        "symbol": "田",
        "hanViet": "Điền",
        "meaning": "Ruộng",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "斯": {
    "mainRadical": "斤",
    "totalStrokes": 12,
    "ids": "⿰其斤",
    "components": [
      {
        "symbol": "其",
        "hanViet": "Kỳ",
        "meaning": "Cái thúng, ấy",
        "isRadical": false
      },
      {
        "symbol": "斤",
        "hanViet": "Cân",
        "meaning": "Chiếc rìu",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "執": {
    "mainRadical": "土",
    "totalStrokes": 11,
    "lucThu": "Hội ý",
    "ids": "⿰幸丸",
    "components": [
      {
        "symbol": "幸",
        "hanViet": "Hạnh",
        "meaning": "May mắn, cởi trói",
        "isRadical": false
      },
      {
        "symbol": "丸",
        "hanViet": "Hoàn",
        "meaning": "Viên tròn",
        "isRadical": false
      }
    ],
    "extraStrokes": 8
  },
  "服": {
    "mainRadical": "月",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿰月⿸卩又",
    "components": [
      {
        "symbol": "月",
        "hanViet": "Nguyệt",
        "meaning": "Mặt trăng (hoặc biến thể bộ Nhục – thịt)",
        "isRadical": true
      },
      {
        "symbol": "卩",
        "hanViet": "Tiết",
        "meaning": "Đốt tre, ấn tín (2 nét)",
        "isRadical": true
      },
      {
        "symbol": "又",
        "hanViet": "Hựu",
        "meaning": "Bàn tay phải",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "役": {
    "mainRadical": "彳",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿰彳殳",
    "components": [
      {
        "symbol": "彳",
        "hanViet": "Xích",
        "meaning": "Bước chân đi",
        "isRadical": true
      },
      {
        "symbol": "殳",
        "hanViet": "Thù",
        "meaning": "Tay cầm chày/búa",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "殊": {
    "mainRadical": "歹",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿰歹朱",
    "semantic": "歹",
    "phonetic": "朱",
    "components": [
      {
        "symbol": "歹",
        "hanViet": "Đãi",
        "meaning": "Xương tàn, sự chết",
        "isRadical": true
      },
      {
        "symbol": "朱",
        "hanViet": "Chu",
        "meaning": "Lõi gỗ đỏ",
        "isRadical": false
      }
    ],
    "extraStrokes": 6
  },
  "分": {
    "mainRadical": "刀",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿱八刀",
    "components": [
      {
        "symbol": "八",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      },
      {
        "symbol": "刀",
        "hanViet": "Đao",
        "meaning": "Con dao",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "也": {
    "mainRadical": "乙",
    "totalStrokes": 3,
    "components": [
      {
        "symbol": "乚",
        "hanViet": "Ất",
        "meaning": "Chim én, nét móc cong",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "共": {
    "mainRadical": "八",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿳廾一八",
    "components": [
      {
        "symbol": "廾",
        "hanViet": "Củng",
        "meaning": "Chắp hai tay",
        "isRadical": true
      },
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "八",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "住": {
    "mainRadical": "人",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿰亻主",
    "components": [
      {
        "symbol": "亻",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "主",
        "hanViet": "Chủ",
        "meaning": "Ngọn đèn, người làm chủ",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "每": {
    "mainRadical": "毋",
    "totalStrokes": 7,
    "lucThu": "Hình thanh",
    "ids": "⿱𠂉母",
    "phonetic": "母",
    "components": [
      {
        "symbol": "𠂉",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "母",
        "hanViet": "Vô",
        "meaning": "Đừng, chớ",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "缺": {
    "mainRadical": "缶",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿰缶夬",
    "semantic": "缶",
    "phonetic": "夬",
    "components": [
      {
        "symbol": "缶",
        "hanViet": "Phẫu",
        "meaning": "Đồ sành nung",
        "isRadical": true
      },
      {
        "symbol": "夬",
        "hanViet": "Quái",
        "meaning": "Quyết đoán, mở toang",
        "isRadical": false
      }
    ],
    "extraStrokes": 4
  },
  "挺": {
    "mainRadical": "手",
    "totalStrokes": 9,
    "lucThu": "Hình thanh",
    "ids": "⿰扌廷",
    "semantic": "扌",
    "phonetic": "廷",
    "components": [
      {
        "symbol": "扌",
        "hanViet": "Thủ",
        "meaning": "Bàn tay",
        "isRadical": true
      },
      {
        "symbol": "廷",
        "hanViet": "Đình",
        "meaning": "Sân triều đình thẳng",
        "isRadical": false
      }
    ],
    "extraStrokes": 7
  },
  "向": {
    "mainRadical": "口",
    "totalStrokes": 6,
    "ids": "⿵⿱丿冂口",
    "components": [
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      },
      {
        "symbol": "冂",
        "hanViet": "Quynh",
        "meaning": "Vây ba phía bên ngoài",
        "isRadical": true
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "奚": {
    "mainRadical": "大",
    "totalStrokes": 10,
    "ids": "⿱爫⿱幺大",
    "components": [
      {
        "symbol": "爫",
        "hanViet": "Trảo",
        "meaning": "Móng vuốt, bàn tay úp",
        "isRadical": true
      },
      {
        "symbol": "幺",
        "hanViet": "Yêu",
        "meaning": "Nhỏ bé, sợi tơ nhỏ",
        "isRadical": true
      },
      {
        "symbol": "大",
        "hanViet": "Đại",
        "meaning": "To lớn",
        "isRadical": true
      }
    ],
    "extraStrokes": 7
  },
  "退": {
    "mainRadical": "辶",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿺辶艮",
    "semantic": "辶",
    "phonetic": "艮",
    "components": [
      {
        "symbol": "辶",
        "hanViet": "Sước",
        "meaning": "Đi xa, bước đi",
        "isRadical": true
      },
      {
        "symbol": "艮",
        "hanViet": "Cấn",
        "meaning": "Quẻ Cấn, dừng vững",
        "isRadical": true
      }
    ],
    "extraStrokes": 6
  },
  "縮": {
    "mainRadical": "糸",
    "totalStrokes": 17,
    "lucThu": "Hình thanh",
    "ids": "⿰糹宿",
    "semantic": "糹",
    "phonetic": "宿",
    "components": [
      {
        "symbol": "糹",
        "hanViet": "Mịch",
        "meaning": "Sợi tơ, nối liền",
        "isRadical": true
      },
      {
        "symbol": "宿",
        "hanViet": "Túc",
        "meaning": "Nghỉ đêm, từ xưa",
        "isRadical": false
      }
    ],
    "extraStrokes": 11
  },
  "私": {
    "mainRadical": "禾",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿰禾厶",
    "components": [
      {
        "symbol": "禾",
        "hanViet": "Hòa",
        "meaning": "Cây lúa",
        "isRadical": true
      },
      {
        "symbol": "厶",
        "hanViet": "Tư",
        "meaning": "Nét cong, riêng tư",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "除": {
    "mainRadical": "阜",
    "totalStrokes": 10,
    "lucThu": "Hội ý",
    "ids": "⿰阝余",
    "components": [
      {
        "symbol": "阝",
        "hanViet": "Phụ",
        "meaning": "Đồi đất (阝 bên trái)",
        "isRadical": true
      },
      {
        "symbol": "余",
        "hanViet": "Dư",
        "meaning": "Ta, dư dả",
        "isRadical": false
      }
    ],
    "extraStrokes": 7
  },
  "樂": {
    "mainRadical": "木",
    "totalStrokes": 15,
    "lucThu": "Hội ý",
    "ids": "⿱⿲幺白幺木",
    "components": [
      {
        "symbol": "幺",
        "hanViet": "Yêu",
        "meaning": "Nhỏ bé, sợi tơ nhỏ",
        "isRadical": true
      },
      {
        "symbol": "白",
        "hanViet": "Bạch",
        "meaning": "Màu trắng, trong sáng",
        "isRadical": true
      },
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      }
    ],
    "extraStrokes": 11
  },
  "吾": {
    "mainRadical": "口",
    "totalStrokes": 7,
    "lucThu": "Hình thanh",
    "ids": "⿱五口",
    "semantic": "口",
    "phonetic": "五",
    "components": [
      {
        "symbol": "五",
        "hanViet": "Ngũ",
        "meaning": "Số năm",
        "isRadical": false
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "末": {
    "mainRadical": "木",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "ids": "⿻木一",
    "components": [
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      },
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      }
    ],
    "extraStrokes": 1
  },
  "暮": {
    "mainRadical": "日",
    "totalStrokes": 15,
    "lucThu": "Hình thanh",
    "ids": "⿱莫日",
    "semantic": "日",
    "phonetic": "莫",
    "components": [
      {
        "symbol": "莫",
        "hanViet": "Mạc",
        "meaning": "Chớ, chiều muộn",
        "isRadical": false
      },
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      }
    ],
    "extraStrokes": 11
  },
  "師": {
    "mainRadical": "巾",
    "totalStrokes": 10,
    "lucThu": "Hội ý",
    "ids": "⿰⿱丿㠯帀",
    "components": [
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      },
      {
        "symbol": "㠯",
        "hanViet": "Dĩ",
        "meaning": "Lấy, dùng (dạng cổ của 以)",
        "isRadical": false
      },
      {
        "symbol": "帀",
        "hanViet": "Táp",
        "meaning": "Đi vòng quanh",
        "isRadical": false
      }
    ],
    "extraStrokes": 7
  },
  "釋": {
    "mainRadical": "采",
    "totalStrokes": 20,
    "lucThu": "Hình thanh",
    "ids": "⿰釆睪",
    "semantic": "釆",
    "phonetic": "睪",
    "components": [
      {
        "symbol": "釆",
        "hanViet": "Thái / Biện",
        "meaning": "Tay hái rau / phân biệt (bộ 165)",
        "isRadical": true
      },
      {
        "symbol": "睪",
        "hanViet": "Dịch",
        "meaning": "Quan sát, tháo gỡ",
        "isRadical": false
      }
    ],
    "extraStrokes": 13
  },
  "迦": {
    "mainRadical": "辶",
    "totalStrokes": 8,
    "lucThu": "Hình thanh",
    "ids": "⿺辶加",
    "semantic": "辶",
    "phonetic": "加",
    "components": [
      {
        "symbol": "辶",
        "hanViet": "Sước",
        "meaning": "Đi xa, bước đi",
        "isRadical": true
      },
      {
        "symbol": "加",
        "hanViet": "Gia",
        "meaning": "Thêm vào",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "牟": {
    "mainRadical": "牛",
    "totalStrokes": 6,
    "lucThu": "Hình thanh",
    "ids": "⿱厶牛",
    "semantic": "牛",
    "components": [
      {
        "symbol": "厶",
        "hanViet": "Tư",
        "meaning": "Nét cong, riêng tư",
        "isRadical": true
      },
      {
        "symbol": "牛",
        "hanViet": "Ngưu",
        "meaning": "Con trâu, bò",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "尼": {
    "mainRadical": "尸",
    "totalStrokes": 5,
    "ids": "⿸尸匕",
    "components": [
      {
        "symbol": "尸",
        "hanViet": "Thi",
        "meaning": "Xác thân, dáng nằm",
        "isRadical": true
      },
      {
        "symbol": "匕",
        "hanViet": "Bỉ",
        "meaning": "Cái thìa, cái môi",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "送": {
    "mainRadical": "辶",
    "totalStrokes": 10,
    "lucThu": "Hội ý",
    "ids": "⿺辶关",
    "components": [
      {
        "symbol": "辶",
        "hanViet": "Sước",
        "meaning": "Đi xa, bước đi",
        "isRadical": true
      },
      {
        "symbol": "关",
        "hanViet": "Quan",
        "meaning": "Đóng mở / hai tay cầm",
        "isRadical": false
      }
    ],
    "extraStrokes": 6
  },
  "桑": {
    "mainRadical": "木",
    "totalStrokes": 10,
    "lucThu": "Hội ý",
    "ids": "⿱叒木",
    "components": [
      {
        "symbol": "叒",
        "hanViet": "Nhược",
        "meaning": "Ba bàn tay thuận hòa",
        "isRadical": false
      },
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      }
    ],
    "extraStrokes": 6
  },
  "榆": {
    "mainRadical": "木",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿰木俞",
    "semantic": "木",
    "phonetic": "俞",
    "components": [
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      },
      {
        "symbol": "俞",
        "hanViet": "Du",
        "meaning": "Thuyền gỗ, ưng thuận",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "日": {
    "mainRadical": "日",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "ids": "⿴口一",
    "components": [
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      },
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "沈": {
    "mainRadical": "水",
    "totalStrokes": 7,
    "lucThu": "Hình thanh",
    "ids": "⿰氵冘",
    "semantic": "氵",
    "phonetic": "冘",
    "components": [
      {
        "symbol": "氵",
        "hanViet": "Thủy",
        "meaning": "Nước",
        "isRadical": true
      },
      {
        "symbol": "冘",
        "hanViet": "Dâm / Do",
        "meaning": "Chìm xuống, do dự bước đi",
        "isRadical": false
      }
    ],
    "extraStrokes": 4
  },
  "音": {
    "mainRadical": "音",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿱立日",
    "components": [
      {
        "symbol": "立",
        "hanViet": "Lập",
        "meaning": "Đứng vững",
        "isRadical": true
      },
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "難": {
    "mainRadical": "隹",
    "totalStrokes": 19,
    "lucThu": "Hình thanh",
    "ids": "⿰堇隹",
    "semantic": "隹",
    "phonetic": "堇",
    "components": [
      {
        "symbol": "堇",
        "hanViet": "Cận",
        "meaning": "Đất sét / rau cận",
        "isRadical": false
      },
      {
        "symbol": "隹",
        "hanViet": "Chuy",
        "meaning": "Chim đuôi ngắn",
        "isRadical": true
      }
    ],
    "extraStrokes": 11
  },
  "駐": {
    "mainRadical": "馬",
    "totalStrokes": 15,
    "lucThu": "Hình thanh",
    "ids": "⿰馬主",
    "semantic": "馬",
    "phonetic": "主",
    "components": [
      {
        "symbol": "馬",
        "hanViet": "Mã",
        "meaning": "Con ngựa",
        "isRadical": true
      },
      {
        "symbol": "主",
        "hanViet": "Chủ",
        "meaning": "Ngọn đèn, người làm chủ",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "病": {
    "mainRadical": "疒",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿸疒丙",
    "semantic": "疒",
    "phonetic": "丙",
    "components": [
      {
        "symbol": "疒",
        "hanViet": "Nạch",
        "meaning": "Ốm đau, bệnh tật",
        "isRadical": true
      },
      {
        "symbol": "丙",
        "hanViet": "Bính",
        "meaning": "Lửa sáng nóng bên trong",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "易": {
    "mainRadical": "日",
    "totalStrokes": 8,
    "ids": "⿱日勿",
    "components": [
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      },
      {
        "symbol": "勿",
        "hanViet": "Vật",
        "meaning": "Chớ, đừng",
        "isRadical": false
      }
    ],
    "extraStrokes": 4
  },
  "侵": {
    "mainRadical": "人",
    "totalStrokes": 9,
    "ids": "⿰亻⿳彐冖又",
    "components": [
      {
        "symbol": "亻",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "彐",
        "hanViet": "Kệ",
        "meaning": "Đầu con heo",
        "isRadical": true
      },
      {
        "symbol": "冖",
        "hanViet": "Mịch",
        "meaning": "Trùm phủ lên trên",
        "isRadical": true
      },
      {
        "symbol": "又",
        "hanViet": "Hựu",
        "meaning": "Bàn tay phải",
        "isRadical": true
      }
    ],
    "extraStrokes": 7
  },
  "誰": {
    "mainRadical": "言",
    "totalStrokes": 15,
    "lucThu": "Hình thanh",
    "ids": "⿰言隹",
    "semantic": "言",
    "phonetic": "隹",
    "components": [
      {
        "symbol": "言",
        "hanViet": "Ngôn",
        "meaning": "Lời nói",
        "isRadical": true
      },
      {
        "symbol": "隹",
        "hanViet": "Chuy",
        "meaning": "Chim đuôi ngắn",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "能": {
    "mainRadical": "肉",
    "totalStrokes": 10,
    "lucThu": "Tượng hình",
    "ids": "⿰⿱厶⺼⿱匕匕",
    "components": [
      {
        "symbol": "厶",
        "hanViet": "Tư",
        "meaning": "Nét cong, riêng tư",
        "isRadical": true
      },
      {
        "symbol": "⺼",
        "hanViet": "Nhục",
        "meaning": "Thịt, cơ thể",
        "isRadical": true
      },
      {
        "symbol": "匕",
        "hanViet": "Bỉ",
        "meaning": "Cái thìa, cái môi",
        "isRadical": true
      }
    ],
    "extraStrokes": 6
  },
  "戀": {
    "mainRadical": "心",
    "totalStrokes": 23,
    "lucThu": "Hình thanh",
    "ids": "⿱䜌心",
    "semantic": "心",
    "phonetic": "䜌",
    "components": [
      {
        "symbol": "䜌",
        "hanViet": "Luyên",
        "meaning": "Rối rít, quấn buộc",
        "isRadical": false
      },
      {
        "symbol": "心",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      }
    ],
    "extraStrokes": 19
  },
  "期": {
    "mainRadical": "月",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿰其月",
    "semantic": "月",
    "phonetic": "其",
    "components": [
      {
        "symbol": "其",
        "hanViet": "Kỳ",
        "meaning": "Cái thúng, ấy",
        "isRadical": false
      },
      {
        "symbol": "月",
        "hanViet": "Nguyệt",
        "meaning": "Mặt trăng (hoặc biến thể bộ Nhục – thịt)",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "孰": {
    "mainRadical": "子",
    "totalStrokes": 11,
    "ids": "⿰享丸",
    "components": [
      {
        "symbol": "享",
        "hanViet": "Hưởng",
        "meaning": "Dâng lễ, hưởng thụ",
        "isRadical": false
      },
      {
        "symbol": "丸",
        "hanViet": "Hoàn",
        "meaning": "Viên tròn",
        "isRadical": false
      }
    ],
    "extraStrokes": 8
  },
  "禁": {
    "mainRadical": "示",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿱林示",
    "semantic": "示",
    "phonetic": "林",
    "components": [
      {
        "symbol": "林",
        "hanViet": "Lâm",
        "meaning": "Rừng hai cây",
        "isRadical": false
      },
      {
        "symbol": "示",
        "hanViet": "Thị",
        "meaning": "Bàn thờ cúng tổ tiên, lễ nghi",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "著": {
    "mainRadical": "艹",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿱艹者",
    "semantic": "艹",
    "phonetic": "者",
    "components": [
      {
        "symbol": "艹",
        "hanViet": "Thảo",
        "meaning": "Cây cỏ",
        "isRadical": true
      },
      {
        "symbol": "者",
        "hanViet": "Giả",
        "meaning": "Người mà, kẻ mà",
        "isRadical": false
      }
    ],
    "extraStrokes": 8
  },
  "眼": {
    "mainRadical": "目",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿰目艮",
    "semantic": "目",
    "phonetic": "艮",
    "components": [
      {
        "symbol": "目",
        "hanViet": "Mục",
        "meaning": "Con mắt",
        "isRadical": true
      },
      {
        "symbol": "艮",
        "hanViet": "Cấn",
        "meaning": "Quẻ Cấn, dừng vững",
        "isRadical": true
      }
    ],
    "extraStrokes": 6
  },
  "散": {
    "mainRadical": "攴",
    "totalStrokes": 12,
    "lucThu": "Hội ý",
    "ids": "⿰⿱龷⺼攵",
    "components": [
      {
        "symbol": "龷",
        "hanViet": "Cộng (đầu)",
        "meaning": "Phần đầu chữ Cộng/Tích",
        "isRadical": false
      },
      {
        "symbol": "⺼",
        "hanViet": "Nhục",
        "meaning": "Thịt, cơ thể",
        "isRadical": true
      },
      {
        "symbol": "攵",
        "hanViet": "Phốc",
        "meaning": "Tay cầm roi đánh nhẹ, giáo hóa",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "陰": {
    "mainRadical": "阜",
    "totalStrokes": 11,
    "lucThu": "Hội ý",
    "ids": "⿰阝侌",
    "components": [
      {
        "symbol": "阝",
        "hanViet": "Phụ",
        "meaning": "Đồi đất (阝 bên trái)",
        "isRadical": true
      },
      {
        "symbol": "侌",
        "hanViet": "Âm",
        "meaning": "Mây che bóng râm",
        "isRadical": false
      }
    ],
    "extraStrokes": 8
  },
  "和": {
    "mainRadical": "口",
    "totalStrokes": 8,
    "lucThu": "Hình thanh",
    "ids": "⿰禾口",
    "semantic": "口",
    "phonetic": "禾",
    "components": [
      {
        "symbol": "禾",
        "hanViet": "Hòa",
        "meaning": "Cây lúa",
        "isRadical": true
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      }
    ],
    "extraStrokes": 5
  },
  "尚": {
    "mainRadical": "小",
    "totalStrokes": 8,
    "ids": "⿵⿱⺌冂口",
    "components": [
      {
        "symbol": "⺌",
        "hanViet": "Tiểu",
        "meaning": "Nhỏ bé",
        "isRadical": true
      },
      {
        "symbol": "冂",
        "hanViet": "Quynh",
        "meaning": "Vây ba phía bên ngoài",
        "isRadical": true
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      }
    ],
    "extraStrokes": 5
  },
  "緇": {
    "mainRadical": "糸",
    "totalStrokes": 14,
    "lucThu": "Hình thanh",
    "ids": "⿰糹甾",
    "semantic": "糹",
    "phonetic": "甾",
    "components": [
      {
        "symbol": "糹",
        "hanViet": "Mịch",
        "meaning": "Sợi tơ, nối liền",
        "isRadical": true
      },
      {
        "symbol": "甾",
        "hanViet": "Tai / Truy",
        "meaning": "Đất mới khai khẩn (thành phần chữ Tri 緇)",
        "isRadical": false
      }
    ],
    "extraStrokes": 8
  },
  "素": {
    "mainRadical": "糸",
    "totalStrokes": 10,
    "lucThu": "Hội ý",
    "ids": "⿱龶糸",
    "components": [
      {
        "symbol": "龶",
        "hanViet": "Thanh (đầu)",
        "meaning": "Mầm cây vươn trên",
        "isRadical": false
      },
      {
        "symbol": "糸",
        "hanViet": "Mịch",
        "meaning": "Sợi tơ, nối liền",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "世": {
    "mainRadical": "一",
    "totalStrokes": 5,
    "lucThu": "Tượng hình",
    "components": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "界": {
    "mainRadical": "田",
    "totalStrokes": 9,
    "lucThu": "Hình thanh",
    "ids": "⿱田介",
    "semantic": "田",
    "phonetic": "介",
    "components": [
      {
        "symbol": "田",
        "hanViet": "Điền",
        "meaning": "Ruộng",
        "isRadical": true
      },
      {
        "symbol": "介",
        "hanViet": "Giới",
        "meaning": "Ngăn ranh, ở giữa",
        "isRadical": false
      }
    ],
    "extraStrokes": 4
  },
  "空": {
    "mainRadical": "穴",
    "totalStrokes": 8,
    "lucThu": "Hình thanh",
    "ids": "⿱穴工",
    "semantic": "穴",
    "phonetic": "工",
    "components": [
      {
        "symbol": "穴",
        "hanViet": "Huyệt",
        "meaning": "Cái hang",
        "isRadical": true
      },
      {
        "symbol": "工",
        "hanViet": "Công",
        "meaning": "Thợ thuyền, công phu",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "花": {
    "mainRadical": "艹",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿱艹化",
    "components": [
      {
        "symbol": "艹",
        "hanViet": "Thảo",
        "meaning": "Cây cỏ",
        "isRadical": true
      },
      {
        "symbol": "化",
        "hanViet": "Hóa",
        "meaning": "Biến hóa",
        "isRadical": false
      }
    ],
    "extraStrokes": 4
  },
  "夢": {
    "mainRadical": "夕",
    "totalStrokes": 14,
    "lucThu": "Hội ý",
    "ids": "⿱艹⿱罒⿱冖夕",
    "components": [
      {
        "symbol": "艹",
        "hanViet": "Thảo",
        "meaning": "Cây cỏ",
        "isRadical": true
      },
      {
        "symbol": "罒",
        "hanViet": "Võng",
        "meaning": "Tấm lưới",
        "isRadical": true
      },
      {
        "symbol": "冖",
        "hanViet": "Mịch",
        "meaning": "Trùm phủ lên trên",
        "isRadical": true
      },
      {
        "symbol": "夕",
        "hanViet": "Tịch",
        "meaning": "Chiều tối, khuya",
        "isRadical": true
      }
    ],
    "extraStrokes": 11
  },
  "幻": {
    "mainRadical": "幺",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿰幺𠃌",
    "components": [
      {
        "symbol": "幺",
        "hanViet": "Yêu",
        "meaning": "Nhỏ bé, sợi tơ nhỏ",
        "isRadical": true
      },
      {
        "symbol": "𠃌",
        "hanViet": "Nét gập",
        "meaning": "Nét ngang gập móc",
        "isRadical": false
      }
    ],
    "extraStrokes": 1
  },
  "切": {
    "mainRadical": "刀",
    "totalStrokes": 4,
    "lucThu": "Hình thanh",
    "ids": "⿰七刀",
    "semantic": "刀",
    "phonetic": "七",
    "components": [
      {
        "symbol": "七",
        "hanViet": "Thất",
        "meaning": "Số bảy",
        "isRadical": false
      },
      {
        "symbol": "刀",
        "hanViet": "Đao",
        "meaning": "Con dao",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "屬": {
    "mainRadical": "尸",
    "totalStrokes": 21,
    "lucThu": "Hình thanh",
    "ids": "⿸尸⿱氺蜀",
    "semantic": "尸",
    "phonetic": "禹",
    "components": [
      {
        "symbol": "尸",
        "hanViet": "Thi",
        "meaning": "Xác thân, dáng nằm",
        "isRadical": true
      },
      {
        "symbol": "氺",
        "hanViet": "Thủy",
        "meaning": "Nước",
        "isRadical": true
      },
      {
        "symbol": "蜀",
        "hanViet": "Thục",
        "meaning": "Con sâu bướm",
        "isRadical": false
      }
    ],
    "extraStrokes": 18
  },
  "恃": {
    "mainRadical": "心",
    "totalStrokes": 9,
    "lucThu": "Hình thanh",
    "ids": "⿰忄寺",
    "semantic": "忄",
    "phonetic": "寺",
    "components": [
      {
        "symbol": "忄",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      },
      {
        "symbol": "寺",
        "hanViet": "Tự",
        "meaning": "Ngôi chùa, nơi giữ phép tắc",
        "isRadical": false
      }
    ],
    "extraStrokes": 6
  },
  "怙": {
    "mainRadical": "心",
    "totalStrokes": 8,
    "lucThu": "Hình thanh",
    "ids": "⿰忄古",
    "semantic": "忄",
    "phonetic": "古",
    "components": [
      {
        "symbol": "忄",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      },
      {
        "symbol": "古",
        "hanViet": "Cổ",
        "meaning": "Xưa cũ",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "若": {
    "mainRadical": "艹",
    "totalStrokes": 9,
    "ids": "⿱艹右",
    "components": [
      {
        "symbol": "艹",
        "hanViet": "Thảo",
        "meaning": "Cây cỏ",
        "isRadical": true
      },
      {
        "symbol": "右",
        "hanViet": "Hữu",
        "meaning": "Bên phải",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "行": {
    "mainRadical": "行",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿰彳亍",
    "components": [
      {
        "symbol": "彳",
        "hanViet": "Xích",
        "meaning": "Bước chân đi",
        "isRadical": true
      },
      {
        "symbol": "亍",
        "hanViet": "Xúc",
        "meaning": "Bước chân phải ngắn",
        "isRadical": false
      }
    ],
    "extraStrokes": 0
  },
  "隨": {
    "mainRadical": "阜",
    "totalStrokes": 14,
    "lucThu": "Hội ý",
    "ids": "⿰阝遀",
    "components": [
      {
        "symbol": "阝",
        "hanViet": "Phụ",
        "meaning": "Đồi đất (阝 bên trái)",
        "isRadical": true
      },
      {
        "symbol": "遀",
        "hanViet": "Tùy",
        "meaning": "Theo sau",
        "isRadical": false
      }
    ],
    "extraStrokes": 13
  },
  "境": {
    "mainRadical": "土",
    "totalStrokes": 14,
    "lucThu": "Hình thanh",
    "ids": "⿰土竟",
    "semantic": "土",
    "phonetic": "竟",
    "components": [
      {
        "symbol": "土",
        "hanViet": "Thổ",
        "meaning": "Đất",
        "isRadical": true
      },
      {
        "symbol": "竟",
        "hanViet": "Cánh",
        "meaning": "Cuối cùng, rốt cuộc",
        "isRadical": false
      }
    ],
    "extraStrokes": 11
  },
  "飄": {
    "mainRadical": "風",
    "totalStrokes": 20,
    "lucThu": "Hình thanh",
    "ids": "⿰票風",
    "semantic": "風",
    "phonetic": "票",
    "components": [
      {
        "symbol": "票",
        "hanViet": "Phiếu",
        "meaning": "Lửa nhẹ bay bổng",
        "isRadical": false
      },
      {
        "symbol": "風",
        "hanViet": "Phong",
        "meaning": "Gió",
        "isRadical": true
      }
    ],
    "extraStrokes": 11
  },
  "流": {
    "mainRadical": "水",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿰氵㐬",
    "semantic": "氵",
    "phonetic": "㐬",
    "components": [
      {
        "symbol": "氵",
        "hanViet": "Thủy",
        "meaning": "Nước",
        "isRadical": true
      },
      {
        "symbol": "㐬",
        "hanViet": "Lưu",
        "meaning": "Dòng chảy xuôi",
        "isRadical": false
      }
    ],
    "extraStrokes": 6
  },
  "長": {
    "mainRadical": "長",
    "totalStrokes": 8,
    "lucThu": "Tượng hình",
    "components": [
      {
        "symbol": "長",
        "hanViet": "Trường",
        "meaning": "Dài lâu",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "劫": {
    "mainRadical": "力",
    "totalStrokes": 7,
    "lucThu": "Hình thanh",
    "ids": "⿰去力",
    "semantic": "力",
    "phonetic": "去",
    "components": [
      {
        "symbol": "去",
        "hanViet": "Khứ",
        "meaning": "Đi qua, rời bỏ",
        "isRadical": false
      },
      {
        "symbol": "力",
        "hanViet": "Lực",
        "meaning": "Sức khỏe, cố gắng",
        "isRadical": true
      }
    ],
    "extraStrokes": 5
  },
  "返": {
    "mainRadical": "辶",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿺辶反",
    "components": [
      {
        "symbol": "辶",
        "hanViet": "Sước",
        "meaning": "Đi xa, bước đi",
        "isRadical": true
      },
      {
        "symbol": "反",
        "hanViet": "Phản",
        "meaning": "Lật lại, quay ngược",
        "isRadical": false
      }
    ],
    "extraStrokes": 4
  },
  "愍": {
    "mainRadical": "心",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿱敃心",
    "semantic": "心",
    "phonetic": "敃",
    "components": [
      {
        "symbol": "敃",
        "hanViet": "Mẫn",
        "meaning": "Cố gắng, thương xót",
        "isRadical": false
      },
      {
        "symbol": "心",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      }
    ],
    "extraStrokes": 9
  },
  "教": {
    "mainRadical": "攴",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿰孝攵",
    "semantic": "攵",
    "phonetic": "孝",
    "components": [
      {
        "symbol": "孝",
        "hanViet": "Hiếu",
        "meaning": "Lòng hiếu thảo",
        "isRadical": false
      },
      {
        "symbol": "攵",
        "hanViet": "Phốc",
        "meaning": "Tay cầm roi đánh nhẹ, giáo hóa",
        "isRadical": true
      }
    ],
    "extraStrokes": 7
  },
  "令": {
    "mainRadical": "人",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "ids": "⿱亽龴",
    "components": [
      {
        "symbol": "亽",
        "hanViet": "Tập",
        "meaning": "Tụ hợp (phần đầu)",
        "isRadical": false
      },
      {
        "symbol": "龴",
        "hanViet": "Nét gập",
        "meaning": "Đầu nét chữ Mâu/Dũng",
        "isRadical": false
      }
    ],
    "extraStrokes": 3
  },
  "息": {
    "mainRadical": "心",
    "totalStrokes": 10,
    "lucThu": "Hội ý",
    "ids": "⿱自心",
    "components": [
      {
        "symbol": "自",
        "hanViet": "Tự",
        "meaning": "Tự mình, cái mũi",
        "isRadical": true
      },
      {
        "symbol": "心",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      }
    ],
    "extraStrokes": 6
  },
  "惱": {
    "mainRadical": "心",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿰忄⿱巛囟",
    "semantic": "忄",
    "components": [
      {
        "symbol": "忄",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      },
      {
        "symbol": "巛",
        "hanViet": "Xuyên",
        "meaning": "Sông",
        "isRadical": true
      },
      {
        "symbol": "囟",
        "hanViet": "Tín",
        "meaning": "Thóp đầu, bộ não",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "火": {
    "mainRadical": "火",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "ids": "⿻丷人",
    "components": [
      {
        "symbol": "丷",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      },
      {
        "symbol": "人",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "愛": {
    "mainRadical": "心",
    "totalStrokes": 13,
    "lucThu": "Hội ý",
    "ids": "⿱⿱爫⿱冖心夂",
    "components": [
      {
        "symbol": "爫",
        "hanViet": "Trảo",
        "meaning": "Móng vuốt, bàn tay úp",
        "isRadical": true
      },
      {
        "symbol": "冖",
        "hanViet": "Mịch",
        "meaning": "Trùm phủ lên trên",
        "isRadical": true
      },
      {
        "symbol": "心",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      },
      {
        "symbol": "夂",
        "hanViet": "Trỉ",
        "meaning": "Bàn chân bước tới",
        "isRadical": true
      }
    ],
    "extraStrokes": 9
  },
  "處": {
    "mainRadical": "虍",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿸虍処",
    "semantic": "処",
    "phonetic": "虍",
    "components": [
      {
        "symbol": "虍",
        "hanViet": "Hổ",
        "meaning": "Vằn hổ, con hùm",
        "isRadical": true
      },
      {
        "symbol": "処",
        "hanViet": "Xứ",
        "meaning": "Dừng nghỉ",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "涅": {
    "mainRadical": "水",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿰氵圼",
    "semantic": "氵",
    "phonetic": "圼",
    "components": [
      {
        "symbol": "氵",
        "hanViet": "Thủy",
        "meaning": "Nước",
        "isRadical": true
      },
      {
        "symbol": "圼",
        "hanViet": "Niết",
        "meaning": "Đất lắng trong nước",
        "isRadical": false
      }
    ],
    "extraStrokes": 7
  },
  "槃": {
    "mainRadical": "木",
    "totalStrokes": 14,
    "lucThu": "Hình thanh",
    "ids": "⿱般木",
    "semantic": "木",
    "phonetic": "般",
    "components": [
      {
        "symbol": "般",
        "hanViet": "Ban",
        "meaning": "Xoay thuyền, hạng loại",
        "isRadical": false
      },
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      }
    ],
    "extraStrokes": 10
  },
  "城": {
    "mainRadical": "土",
    "totalStrokes": 9,
    "lucThu": "Hình thanh",
    "ids": "⿰土成",
    "semantic": "土",
    "phonetic": "成",
    "components": [
      {
        "symbol": "土",
        "hanViet": "Thổ",
        "meaning": "Đất",
        "isRadical": true
      },
      {
        "symbol": "成",
        "hanViet": "Thành",
        "meaning": "Hoàn thành",
        "isRadical": false
      }
    ],
    "extraStrokes": 6
  },
  "脫": {
    "mainRadical": "肉",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿰⺼兌",
    "semantic": "⺼",
    "phonetic": "兌",
    "components": [
      {
        "symbol": "⺼",
        "hanViet": "Nhục",
        "meaning": "Thịt, cơ thể",
        "isRadical": true
      },
      {
        "symbol": "兌",
        "hanViet": "Đoái",
        "meaning": "Vui vẻ, trao đổi",
        "isRadical": false
      }
    ],
    "extraStrokes": 7
  },
  "曰": {
    "mainRadical": "曰",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿴口一",
    "components": [
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      },
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "參": {
    "mainRadical": "厶",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿳厽人彡",
    "phonetic": "彡",
    "components": [
      {
        "symbol": "厽",
        "hanViet": "Lũy",
        "meaning": "Đắp cao nhiều tầng",
        "isRadical": false
      },
      {
        "symbol": "人",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "彡",
        "hanViet": "Sam",
        "meaning": "Bóng, nét trang trí, lông",
        "isRadical": true
      }
    ],
    "extraStrokes": 9
  },
  "宿": {
    "mainRadical": "宀",
    "totalStrokes": 11,
    "lucThu": "Hội ý",
    "ids": "⿱宀佰",
    "components": [
      {
        "symbol": "宀",
        "hanViet": "Miên",
        "meaning": "Mái nhà",
        "isRadical": true
      },
      {
        "symbol": "佰",
        "hanViet": "Bách",
        "meaning": "Trăm người / chiếu nằm",
        "isRadical": false
      }
    ],
    "extraStrokes": 8
  },
  "具": {
    "mainRadical": "八",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿱目⿱一八",
    "components": [
      {
        "symbol": "目",
        "hanViet": "Mục",
        "meaning": "Con mắt",
        "isRadical": true
      },
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "八",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      }
    ],
    "extraStrokes": 6
  },
  "靈": {
    "mainRadical": "雨",
    "totalStrokes": 24,
    "ids": "⿳雨⿲口口口巫",
    "components": [
      {
        "symbol": "雨",
        "hanViet": "Vũ",
        "meaning": "Mưa",
        "isRadical": true
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      },
      {
        "symbol": "巫",
        "hanViet": "Vu",
        "meaning": "Người thông linh cầu đạo",
        "isRadical": false
      }
    ],
    "extraStrokes": 16
  },
  "根": {
    "mainRadical": "木",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿰木艮",
    "semantic": "木",
    "phonetic": "艮",
    "components": [
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      },
      {
        "symbol": "艮",
        "hanViet": "Cấn",
        "meaning": "Quẻ Cấn, dừng vững",
        "isRadical": true
      }
    ],
    "extraStrokes": 6
  },
  "墮": {
    "mainRadical": "土",
    "totalStrokes": 15,
    "lucThu": "Hình thanh",
    "ids": "⿱隋土",
    "semantic": "土",
    "phonetic": "隋",
    "components": [
      {
        "symbol": "隋",
        "hanViet": "Tùy",
        "meaning": "Sụp đổ / nhà Tùy",
        "isRadical": false
      },
      {
        "symbol": "土",
        "hanViet": "Thổ",
        "meaning": "Đất",
        "isRadical": true
      }
    ],
    "extraStrokes": 12
  },
  "歧": {
    "mainRadical": "止",
    "totalStrokes": 8,
    "lucThu": "Hình thanh",
    "ids": "⿰止支",
    "semantic": "止",
    "phonetic": "支",
    "components": [
      {
        "symbol": "止",
        "hanViet": "Chỉ",
        "meaning": "Bàn chân tạm dừng",
        "isRadical": true
      },
      {
        "symbol": "支",
        "hanViet": "Chi",
        "meaning": "Tay cầm que, cành nhánh",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "塗": {
    "mainRadical": "土",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿱涂土",
    "semantic": "氵",
    "phonetic": "余",
    "components": [
      {
        "symbol": "涂",
        "hanViet": "Đồ",
        "meaning": "Bùn nước",
        "isRadical": false
      },
      {
        "symbol": "土",
        "hanViet": "Thổ",
        "meaning": "Đất",
        "isRadical": true
      }
    ],
    "extraStrokes": 10
  },
  "庸": {
    "mainRadical": "广",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿸广⿱彐用",
    "phonetic": "用",
    "components": [
      {
        "symbol": "广",
        "hanViet": "Nghiễm",
        "meaning": "Mái hiên nhà",
        "isRadical": true
      },
      {
        "symbol": "彐",
        "hanViet": "Kệ",
        "meaning": "Đầu con heo",
        "isRadical": true
      },
      {
        "symbol": "用",
        "hanViet": "Dụng",
        "meaning": "Dùng, công dụng",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "悟": {
    "mainRadical": "心",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿰忄吾",
    "semantic": "忄",
    "phonetic": "吾",
    "components": [
      {
        "symbol": "忄",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      },
      {
        "symbol": "吾",
        "hanViet": "Ngô",
        "meaning": "Ta, chúng ta",
        "isRadical": false
      }
    ],
    "extraStrokes": 7
  },
  "入": {
    "mainRadical": "入",
    "totalStrokes": 2,
    "lucThu": "Hội ý",
    "components": [
      {
        "symbol": "入",
        "hanViet": "Nhập",
        "meaning": "Đi vào",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "細": {
    "mainRadical": "糸",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿰糹田",
    "semantic": "糹",
    "phonetic": "田",
    "components": [
      {
        "symbol": "糹",
        "hanViet": "Mịch",
        "meaning": "Sợi tơ, nối liền",
        "isRadical": true
      },
      {
        "symbol": "田",
        "hanViet": "Điền",
        "meaning": "Ruộng",
        "isRadical": true
      }
    ],
    "extraStrokes": 5
  },
  "般": {
    "mainRadical": "舟",
    "totalStrokes": 10,
    "lucThu": "Hội ý",
    "ids": "⿰舟殳",
    "components": [
      {
        "symbol": "舟",
        "hanViet": "Châu",
        "meaning": "Thuyền bè",
        "isRadical": true
      },
      {
        "symbol": "殳",
        "hanViet": "Thù",
        "meaning": "Tay cầm chày/búa",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "慧": {
    "mainRadical": "心",
    "totalStrokes": 15,
    "lucThu": "Hình thanh",
    "ids": "⿱彗心",
    "semantic": "心",
    "phonetic": "彗",
    "components": [
      {
        "symbol": "彗",
        "hanViet": "Tuệ",
        "meaning": "Cây chổi quét sạch",
        "isRadical": false
      },
      {
        "symbol": "心",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      }
    ],
    "extraStrokes": 11
  },
  "罕": {
    "mainRadical": "网",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿱⺳干",
    "components": [
      {
        "symbol": "⺳",
        "hanViet": "Võng",
        "meaning": "Tấm lưới",
        "isRadical": true
      },
      {
        "symbol": "干",
        "hanViet": "Can",
        "meaning": "Lá chắn, can phạm",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "階": {
    "mainRadical": "阜",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿰阝皆",
    "semantic": "阝",
    "phonetic": "皆",
    "components": [
      {
        "symbol": "阝",
        "hanViet": "Phụ",
        "meaning": "Đồi đất (阝 bên trái)",
        "isRadical": true
      },
      {
        "symbol": "皆",
        "hanViet": "Giai",
        "meaning": "Đều cả, tất thảy",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "證": {
    "mainRadical": "言",
    "totalStrokes": 19,
    "lucThu": "Hình thanh",
    "ids": "⿰言登",
    "semantic": "言",
    "phonetic": "登",
    "components": [
      {
        "symbol": "言",
        "hanViet": "Ngôn",
        "meaning": "Lời nói",
        "isRadical": true
      },
      {
        "symbol": "登",
        "hanViet": "Đăng",
        "meaning": "Bước lên cao",
        "isRadical": false
      }
    ],
    "extraStrokes": 12
  },
  "最": {
    "mainRadical": "冂",
    "totalStrokes": 12,
    "lucThu": "Hội ý",
    "ids": "⿱日取",
    "components": [
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      },
      {
        "symbol": "取",
        "hanViet": "Thủ",
        "meaning": "Cầm lấy, thâu nhận",
        "isRadical": false
      }
    ],
    "extraStrokes": 10
  },
  "捷": {
    "mainRadical": "手",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿰扌疌",
    "semantic": "扌",
    "phonetic": "疌",
    "components": [
      {
        "symbol": "扌",
        "hanViet": "Thủ",
        "meaning": "Bàn tay",
        "isRadical": true
      },
      {
        "symbol": "疌",
        "hanViet": "Tiệp",
        "meaning": "Nhanh nhạy",
        "isRadical": false
      }
    ],
    "extraStrokes": 8
  },
  "智": {
    "mainRadical": "日",
    "totalStrokes": 12,
    "lucThu": "Hội ý",
    "ids": "⿱知日",
    "components": [
      {
        "symbol": "知",
        "hanViet": "Tri",
        "meaning": "Biết rõ",
        "isRadical": false
      },
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "同": {
    "mainRadical": "口",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿵凡口",
    "components": [
      {
        "symbol": "凡",
        "hanViet": "Phàm",
        "meaning": "Phàm tục, nói chung",
        "isRadical": false
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "男": {
    "mainRadical": "田",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿱田力",
    "components": [
      {
        "symbol": "田",
        "hanViet": "Điền",
        "meaning": "Ruộng",
        "isRadical": true
      },
      {
        "symbol": "力",
        "hanViet": "Lực",
        "meaning": "Sức khỏe, cố gắng",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "女": {
    "mainRadical": "女",
    "totalStrokes": 3,
    "lucThu": "Tượng hình",
    "components": [
      {
        "symbol": "女",
        "hanViet": "Nữ",
        "meaning": "Người phụ nữ",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "趣": {
    "mainRadical": "走",
    "totalStrokes": 15,
    "lucThu": "Hình thanh",
    "ids": "⿺走取",
    "semantic": "走",
    "phonetic": "取",
    "components": [
      {
        "symbol": "走",
        "hanViet": "Tẩu",
        "meaning": "Chạy, bước tới",
        "isRadical": true
      },
      {
        "symbol": "取",
        "hanViet": "Thủ",
        "meaning": "Cầm lấy, thâu nhận",
        "isRadical": false
      }
    ],
    "extraStrokes": 8
  },
  "四": {
    "mainRadical": "囗",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "ids": "⿴囗儿",
    "components": [
      {
        "symbol": "囗",
        "hanViet": "Vi",
        "meaning": "Vây kín bốn phía",
        "isRadical": true
      },
      {
        "symbol": "儿",
        "hanViet": "Nhân",
        "meaning": "Đôi chân người",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "料": {
    "mainRadical": "斗",
    "totalStrokes": 10,
    "lucThu": "Hội ý",
    "ids": "⿰米斗",
    "components": [
      {
        "symbol": "米",
        "hanViet": "Mễ",
        "meaning": "Hạt gạo",
        "isRadical": true
      },
      {
        "symbol": "斗",
        "hanViet": "Đấu",
        "meaning": "Cái đấu để đong",
        "isRadical": true
      }
    ],
    "extraStrokes": 6
  },
  "揀": {
    "mainRadical": "手",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿰扌柬",
    "semantic": "扌",
    "phonetic": "柬",
    "components": [
      {
        "symbol": "扌",
        "hanViet": "Thủ",
        "meaning": "Bàn tay",
        "isRadical": true
      },
      {
        "symbol": "柬",
        "hanViet": "Giản",
        "meaning": "Chọn lọc, thẻ tre",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "祇": {
    "mainRadical": "示",
    "totalStrokes": 8,
    "lucThu": "Hình thanh",
    "ids": "⿰礻氏",
    "semantic": "礻",
    "phonetic": "氏",
    "components": [
      {
        "symbol": "礻",
        "hanViet": "Thị",
        "meaning": "Bàn thờ cúng tổ tiên, lễ nghi",
        "isRadical": true
      },
      {
        "symbol": "氏",
        "hanViet": "Thị",
        "meaning": "Họ của con người",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "肯": {
    "mainRadical": "肉",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿱止⺼",
    "components": [
      {
        "symbol": "止",
        "hanViet": "Chỉ",
        "meaning": "Bàn chân tạm dừng",
        "isRadical": true
      },
      {
        "symbol": "⺼",
        "hanViet": "Nhục",
        "meaning": "Thịt, cơ thể",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "疑": {
    "mainRadical": "疋",
    "totalStrokes": 14,
    "lucThu": "Hội ý",
    "ids": "⿰𠤕⿱龴疋",
    "components": [
      {
        "symbol": "𠤕",
        "hanViet": "Thất",
        "meaning": "Biến thể cổ",
        "isRadical": false
      },
      {
        "symbol": "龴",
        "hanViet": "Nét gập",
        "meaning": "Đầu nét chữ Mâu/Dũng",
        "isRadical": false
      },
      {
        "symbol": "疋",
        "hanViet": "Sơ",
        "meaning": "Tấm vải, bàn chân",
        "isRadical": true
      }
    ],
    "extraStrokes": 9
  },
  "但": {
    "mainRadical": "人",
    "totalStrokes": 7,
    "lucThu": "Hình thanh",
    "ids": "⿰亻旦",
    "phonetic": "旦",
    "components": [
      {
        "symbol": "亻",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "旦",
        "hanViet": "Đán",
        "meaning": "Bình minh, mặt trời mọc trên đường chân trời",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "忘": {
    "mainRadical": "心",
    "totalStrokes": 7,
    "lucThu": "Hình thanh",
    "ids": "⿱亡心",
    "semantic": "心",
    "phonetic": "亡",
    "components": [
      {
        "symbol": "亡",
        "hanViet": "Vong",
        "meaning": "Mất đi, khuất bóng",
        "isRadical": false
      },
      {
        "symbol": "心",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "字": {
    "mainRadical": "子",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿱宀子",
    "components": [
      {
        "symbol": "宀",
        "hanViet": "Miên",
        "meaning": "Mái nhà",
        "isRadical": true
      },
      {
        "symbol": "子",
        "hanViet": "Tử",
        "meaning": "Con",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "洪": {
    "mainRadical": "水",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿰氵共",
    "components": [
      {
        "symbol": "氵",
        "hanViet": "Thủy",
        "meaning": "Nước",
        "isRadical": true
      },
      {
        "symbol": "共",
        "hanViet": "Cộng",
        "meaning": "Cùng chung",
        "isRadical": false
      }
    ],
    "extraStrokes": 6
  },
  "名": {
    "mainRadical": "口",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿸夕口",
    "components": [
      {
        "symbol": "夕",
        "hanViet": "Tịch",
        "meaning": "Chiều tối, khuya",
        "isRadical": true
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "聽": {
    "mainRadical": "耳",
    "totalStrokes": 22,
    "lucThu": "Hội ý",
    "ids": "⿰⿹耳王⿱⿱十罒⿱一心",
    "components": [
      {
        "symbol": "耳",
        "hanViet": "Nhĩ",
        "meaning": "Cái tai",
        "isRadical": true
      },
      {
        "symbol": "王",
        "hanViet": "Ngọc",
        "meaning": "Đá quý",
        "isRadical": true
      },
      {
        "symbol": "十",
        "hanViet": "Thập",
        "meaning": "Số mười, tròn đủ",
        "isRadical": true
      },
      {
        "symbol": "罒",
        "hanViet": "Võng",
        "meaning": "Tấm lưới",
        "isRadical": true
      },
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "心",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      }
    ],
    "extraStrokes": 16
  },
  "歷": {
    "mainRadical": "止",
    "totalStrokes": 16,
    "lucThu": "Hình thanh",
    "ids": "⿸厤止",
    "semantic": "厤",
    "phonetic": "止",
    "components": [
      {
        "symbol": "厤",
        "hanViet": "Lịch",
        "meaning": "Hàng lúa ngay ngắn",
        "isRadical": false
      },
      {
        "symbol": "止",
        "hanViet": "Chỉ",
        "meaning": "Bàn chân tạm dừng",
        "isRadical": true
      }
    ],
    "extraStrokes": 12
  },
  "稍": {
    "mainRadical": "禾",
    "totalStrokes": 12,
    "lucThu": "Hội ý",
    "ids": "⿰禾肖",
    "components": [
      {
        "symbol": "禾",
        "hanViet": "Hòa",
        "meaning": "Cây lúa",
        "isRadical": true
      },
      {
        "symbol": "肖",
        "hanViet": "Tiếu",
        "meaning": "Nhỏ bé, giống nhau",
        "isRadical": false
      }
    ],
    "extraStrokes": 7
  },
  "亂": {
    "mainRadical": "乙",
    "totalStrokes": 13,
    "lucThu": "Hội ý",
    "ids": "⿰𤔔乚",
    "components": [
      {
        "symbol": "𤔔",
        "hanViet": "Loạn (trái)",
        "meaning": "Hai tay gỡ cuộn tơ rối",
        "isRadical": false
      },
      {
        "symbol": "乚",
        "hanViet": "Ất",
        "meaning": "Chim én, nét móc cong",
        "isRadical": true
      }
    ],
    "extraStrokes": 12
  },
  "發": {
    "mainRadical": "癶",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿱癶⿰弓殳",
    "semantic": "弓",
    "phonetic": "癶",
    "components": [
      {
        "symbol": "癶",
        "hanViet": "Bát",
        "meaning": "Dang hai chân bước",
        "isRadical": true
      },
      {
        "symbol": "弓",
        "hanViet": "Cung",
        "meaning": "Cái cung",
        "isRadical": true
      },
      {
        "symbol": "殳",
        "hanViet": "Thù",
        "meaning": "Tay cầm chày/búa",
        "isRadical": true
      }
    ],
    "extraStrokes": 7
  },
  "續": {
    "mainRadical": "糸",
    "totalStrokes": 21,
    "lucThu": "Hình thanh",
    "ids": "⿰糹賣",
    "semantic": "糹",
    "phonetic": "賣",
    "components": [
      {
        "symbol": "糹",
        "hanViet": "Mịch",
        "meaning": "Sợi tơ, nối liền",
        "isRadical": true
      },
      {
        "symbol": "賣",
        "hanViet": "Mại",
        "meaning": "Bán, trao đổi (khác với 買 Mãi — mua)",
        "isRadical": false
      }
    ],
    "extraStrokes": 15
  },
  "棄": {
    "mainRadical": "木",
    "totalStrokes": 12,
    "ids": "⿳⿱亠厶廾木",
    "components": [
      {
        "symbol": "亠",
        "hanViet": "Đầu",
        "meaning": "Nét chấm đầu trên cùng",
        "isRadical": true
      },
      {
        "symbol": "厶",
        "hanViet": "Tư",
        "meaning": "Nét cong, riêng tư",
        "isRadical": true
      },
      {
        "symbol": "廾",
        "hanViet": "Củng",
        "meaning": "Chắp hai tay",
        "isRadical": true
      },
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "繫": {
    "mainRadical": "糸",
    "totalStrokes": 19,
    "lucThu": "Hình thanh",
    "ids": "⿱毄糸",
    "semantic": "糸",
    "phonetic": "毄",
    "components": [
      {
        "symbol": "毄",
        "hanViet": "Kích",
        "meaning": "Xe va chạm",
        "isRadical": false
      },
      {
        "symbol": "糸",
        "hanViet": "Mịch",
        "meaning": "Sợi tơ, nối liền",
        "isRadical": true
      }
    ],
    "extraStrokes": 13
  },
  "縱": {
    "mainRadical": "糸",
    "totalStrokes": 17,
    "lucThu": "Hình thanh",
    "ids": "⿰糹從",
    "semantic": "糹",
    "phonetic": "從",
    "components": [
      {
        "symbol": "糹",
        "hanViet": "Mịch",
        "meaning": "Sợi tơ, nối liền",
        "isRadical": true
      },
      {
        "symbol": "從",
        "hanViet": "Tòng",
        "meaning": "Đi theo",
        "isRadical": false
      }
    ],
    "extraStrokes": 11
  },
  "寸": {
    "mainRadical": "寸",
    "totalStrokes": 3,
    "lucThu": "Hội ý",
    "components": [
      {
        "symbol": "寸",
        "hanViet": "Thốn",
        "meaning": "Tấc, gang tay, phép tắc",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "移": {
    "mainRadical": "禾",
    "totalStrokes": 11,
    "ids": "⿰禾多",
    "components": [
      {
        "symbol": "禾",
        "hanViet": "Hòa",
        "meaning": "Cây lúa",
        "isRadical": true
      },
      {
        "symbol": "多",
        "hanViet": "Đa",
        "meaning": "Nhiều",
        "isRadical": false
      }
    ],
    "extraStrokes": 6
  },
  "極": {
    "mainRadical": "木",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿰木亟",
    "semantic": "木",
    "phonetic": "亟",
    "components": [
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      },
      {
        "symbol": "亟",
        "hanViet": "Cức",
        "meaning": "Cấp bách, tột đỉnh",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "又": {
    "mainRadical": "又",
    "totalStrokes": 2,
    "lucThu": "Tượng hình",
    "components": [
      {
        "symbol": "又",
        "hanViet": "Hựu",
        "meaning": "Bàn tay phải",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "待": {
    "mainRadical": "彳",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿰彳寺",
    "components": [
      {
        "symbol": "彳",
        "hanViet": "Xích",
        "meaning": "Bước chân đi",
        "isRadical": true
      },
      {
        "symbol": "寺",
        "hanViet": "Tự",
        "meaning": "Ngôi chùa, nơi giữ phép tắc",
        "isRadical": false
      }
    ],
    "extraStrokes": 6
  },
  "後": {
    "mainRadical": "彳",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿰彳⿱幺夂",
    "components": [
      {
        "symbol": "彳",
        "hanViet": "Xích",
        "meaning": "Bước chân đi",
        "isRadical": true
      },
      {
        "symbol": "幺",
        "hanViet": "Yêu",
        "meaning": "Nhỏ bé, sợi tơ nhỏ",
        "isRadical": true
      },
      {
        "symbol": "夂",
        "hanViet": "Trỉ",
        "meaning": "Bàn chân bước tới",
        "isRadical": true
      }
    ],
    "extraStrokes": 6
  },
  "歸": {
    "mainRadical": "止",
    "totalStrokes": 18,
    "lucThu": "Hình thanh",
    "ids": "⿰⿱⿱丿㠯止帚",
    "semantic": "止",
    "phonetic": "㠯",
    "components": [
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      },
      {
        "symbol": "㠯",
        "hanViet": "Dĩ",
        "meaning": "Lấy, dùng (dạng cổ của 以)",
        "isRadical": false
      },
      {
        "symbol": "止",
        "hanViet": "Chỉ",
        "meaning": "Bàn chân tạm dừng",
        "isRadical": true
      },
      {
        "symbol": "帚",
        "hanViet": "Trửu",
        "meaning": "Cây chổi quét nhà",
        "isRadical": false
      }
    ],
    "extraStrokes": 14
  },
  "勝": {
    "mainRadical": "力",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿰月劵",
    "semantic": "月",
    "phonetic": "劵",
    "components": [
      {
        "symbol": "月",
        "hanViet": "Nguyệt",
        "meaning": "Mặt trăng (hoặc biến thể bộ Nhục – thịt)",
        "isRadical": true
      },
      {
        "symbol": "劵",
        "hanViet": "Quyển",
        "meaning": "Mỏi mệt (có bộ Lực 力; khác với 券 Khoán có bộ Đao 刀)",
        "isRadical": false
      }
    ],
    "extraStrokes": 10
  },
  "努": {
    "mainRadical": "力",
    "totalStrokes": 7,
    "lucThu": "Hình thanh",
    "ids": "⿱奴力",
    "semantic": "力",
    "phonetic": "奴",
    "components": [
      {
        "symbol": "奴",
        "hanViet": "Nô",
        "meaning": "Người làm việc",
        "isRadical": false
      },
      {
        "symbol": "力",
        "hanViet": "Lực",
        "meaning": "Sức khỏe, cố gắng",
        "isRadical": true
      }
    ],
    "extraStrokes": 5
  },
  "數": {
    "mainRadical": "攴",
    "totalStrokes": 15,
    "lucThu": "Hình thanh",
    "ids": "⿰婁攵",
    "semantic": "攵",
    "phonetic": "婁",
    "components": [
      {
        "symbol": "婁",
        "hanViet": "Lâu",
        "meaning": "Trống rỗng, nhiều tầng",
        "isRadical": false
      },
      {
        "symbol": "攵",
        "hanViet": "Phốc",
        "meaning": "Tay cầm roi đánh nhẹ, giáo hóa",
        "isRadical": true
      }
    ],
    "extraStrokes": 11
  },
  "十": {
    "mainRadical": "十",
    "totalStrokes": 2,
    "ids": "⿻一丨",
    "components": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "丨",
        "hanViet": "Sổ",
        "meaning": "Nét sổ thẳng đứng",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "質": {
    "mainRadical": "貝",
    "totalStrokes": 15,
    "lucThu": "Hình thanh",
    "ids": "⿱斦貝",
    "semantic": "貝",
    "phonetic": "斦",
    "components": [
      {
        "symbol": "斦",
        "hanViet": "Ngân",
        "meaning": "Hai cái rìu cân xứng",
        "isRadical": false
      },
      {
        "symbol": "貝",
        "hanViet": "Bối",
        "meaning": "Tiền vỏ sò, của quý",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "換": {
    "mainRadical": "手",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿰扌奐",
    "semantic": "扌",
    "phonetic": "奐",
    "components": [
      {
        "symbol": "扌",
        "hanViet": "Thủ",
        "meaning": "Bàn tay",
        "isRadical": true
      },
      {
        "symbol": "奐",
        "hanViet": "Hoán",
        "meaning": "Rộng sáng, trao đổi",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "量": {
    "mainRadical": "里",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿱旦里",
    "semantic": "里",
    "phonetic": "旦",
    "components": [
      {
        "symbol": "旦",
        "hanViet": "Đán",
        "meaning": "Bình minh, mặt trời mọc trên đường chân trời",
        "isRadical": false
      },
      {
        "symbol": "里",
        "hanViet": "Lý",
        "meaning": "Làng xóm",
        "isRadical": true
      }
    ],
    "extraStrokes": 5
  },
  "寧": {
    "mainRadical": "宀",
    "totalStrokes": 14,
    "lucThu": "Hình thanh",
    "ids": "⿱宀⿱心⿱皿丁",
    "semantic": "心",
    "phonetic": "丁",
    "components": [
      {
        "symbol": "宀",
        "hanViet": "Miên",
        "meaning": "Mái nhà",
        "isRadical": true
      },
      {
        "symbol": "心",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      },
      {
        "symbol": "皿",
        "hanViet": "Mãnh",
        "meaning": "Cái bát, bồn đựng",
        "isRadical": true
      },
      {
        "symbol": "丁",
        "hanViet": "Đinh",
        "meaning": "Cây đinh, chữ Đinh",
        "isRadical": false
      }
    ],
    "extraStrokes": 11
  },
  "快": {
    "mainRadical": "心",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿰忄夬",
    "components": [
      {
        "symbol": "忄",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      },
      {
        "symbol": "夬",
        "hanViet": "Quái",
        "meaning": "Quyết đoán, mở toang",
        "isRadical": false
      }
    ],
    "extraStrokes": 4
  },
  "哉": {
    "mainRadical": "口",
    "totalStrokes": 9,
    "lucThu": "Hình thanh",
    "ids": "⿹𢦏口",
    "semantic": "口",
    "components": [
      {
        "symbol": "𢦏",
        "hanViet": "Tai",
        "meaning": "Cây đòng và mầm",
        "isRadical": false
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      }
    ],
    "extraStrokes": 6
  },
  "頌": {
    "mainRadical": "頁",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿰公頁",
    "semantic": "頁",
    "phonetic": "公",
    "components": [
      {
        "symbol": "公",
        "hanViet": "Công",
        "meaning": "Chung, công bằng",
        "isRadical": false
      },
      {
        "symbol": "頁",
        "hanViet": "Hiệt",
        "meaning": "Cái đầu",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "宅": {
    "mainRadical": "宀",
    "totalStrokes": 6,
    "lucThu": "Hình thanh",
    "ids": "⿱宀乇",
    "semantic": "宀",
    "phonetic": "乇",
    "components": [
      {
        "symbol": "宀",
        "hanViet": "Miên",
        "meaning": "Mái nhà",
        "isRadical": true
      },
      {
        "symbol": "乇",
        "hanViet": "Thác",
        "meaning": "Rễ cỏ gửi thân",
        "isRadical": false
      }
    ],
    "extraStrokes": 3
  },
  "八": {
    "mainRadical": "八",
    "totalStrokes": 2,
    "lucThu": "Hội ý",
    "components": [
      {
        "symbol": "八",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "涼": {
    "mainRadical": "水",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿰氵京",
    "semantic": "氵",
    "phonetic": "京",
    "components": [
      {
        "symbol": "氵",
        "hanViet": "Thủy",
        "meaning": "Nước",
        "isRadical": true
      },
      {
        "symbol": "京",
        "hanViet": "Kinh",
        "meaning": "Kinh đô, lầu cao",
        "isRadical": false
      }
    ],
    "extraStrokes": 8
  },
  "離": {
    "mainRadical": "隹",
    "totalStrokes": 18,
    "lucThu": "Hình thanh",
    "ids": "⿰离隹",
    "semantic": "隹",
    "phonetic": "离",
    "components": [
      {
        "symbol": "离",
        "hanViet": "Ly",
        "meaning": "Rời xa, thú rừng",
        "isRadical": false
      },
      {
        "symbol": "隹",
        "hanViet": "Chuy",
        "meaning": "Chim đuôi ngắn",
        "isRadical": true
      }
    ],
    "extraStrokes": 11
  },
  "堪": {
    "mainRadical": "土",
    "totalStrokes": 12,
    "lucThu": "Hội ý",
    "ids": "⿰土甚",
    "components": [
      {
        "symbol": "土",
        "hanViet": "Thổ",
        "meaning": "Đất",
        "isRadical": true
      },
      {
        "symbol": "甚",
        "hanViet": "Thậm",
        "meaning": "Rất mực, sâu nặng",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "忍": {
    "mainRadical": "心",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿱刃心",
    "components": [
      {
        "symbol": "刃",
        "hanViet": "Nhận / Nhẫn",
        "meaning": "Lưỡi dao sắc bén",
        "isRadical": false
      },
      {
        "symbol": "心",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      }
    ],
    "extraStrokes": 3
  },
  "棲": {
    "mainRadical": "木",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿰木妻",
    "semantic": "木",
    "phonetic": "妻",
    "components": [
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      },
      {
        "symbol": "妻",
        "hanViet": "Thê",
        "meaning": "Người vợ / ngang bằng",
        "isRadical": false
      }
    ],
    "extraStrokes": 8
  },
  "鄉": {
    "mainRadical": "邑",
    "totalStrokes": 13,
    "lucThu": "Hội ý",
    "ids": "⿰乡郎",
    "components": [
      {
        "symbol": "乡",
        "hanViet": "Hương",
        "meaning": "Dạng giản của quê hương",
        "isRadical": false
      },
      {
        "symbol": "郎",
        "hanViet": "Lang",
        "meaning": "Chàng trai, hành lang",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "輪": {
    "mainRadical": "車",
    "totalStrokes": 15,
    "lucThu": "Hình thanh",
    "ids": "⿰車侖",
    "semantic": "車",
    "phonetic": "侖",
    "components": [
      {
        "symbol": "車",
        "hanViet": "Xa",
        "meaning": "Chiếc xe",
        "isRadical": true
      },
      {
        "symbol": "侖",
        "hanViet": "Luân",
        "meaning": "Xếp đặt ngay ngắn",
        "isRadical": false
      }
    ],
    "extraStrokes": 8
  },
  "轉": {
    "mainRadical": "車",
    "totalStrokes": 18,
    "lucThu": "Hình thanh",
    "ids": "⿰車專",
    "semantic": "車",
    "phonetic": "專",
    "components": [
      {
        "symbol": "車",
        "hanViet": "Xa",
        "meaning": "Chiếc xe",
        "isRadical": true
      },
      {
        "symbol": "專",
        "hanViet": "Chuyên",
        "meaning": "Chuyên nhất",
        "isRadical": false
      }
    ],
    "extraStrokes": 11
  },
  "別": {
    "mainRadical": "刀",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿰另刂",
    "components": [
      {
        "symbol": "另",
        "hanViet": "Lánh",
        "meaning": "Tách riêng",
        "isRadical": false
      },
      {
        "symbol": "刂",
        "hanViet": "Đao",
        "meaning": "Con dao",
        "isRadical": true
      }
    ],
    "extraStrokes": 5
  },
  "強": {
    "mainRadical": "弓",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿰弓⿱厶虫",
    "semantic": "弓",
    "phonetic": "虫",
    "components": [
      {
        "symbol": "弓",
        "hanViet": "Cung",
        "meaning": "Cái cung",
        "isRadical": true
      },
      {
        "symbol": "厶",
        "hanViet": "Tư",
        "meaning": "Nét cong, riêng tư",
        "isRadical": true
      },
      {
        "symbol": "虫",
        "hanViet": "Trùng",
        "meaning": "Côn trùng, sâu bọ",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "千": {
    "mainRadical": "十",
    "totalStrokes": 3,
    "ids": "⿱丿十",
    "components": [
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      },
      {
        "symbol": "十",
        "hanViet": "Thập",
        "meaning": "Số mười, tròn đủ",
        "isRadical": true
      }
    ],
    "extraStrokes": 1
  },
  "王": {
    "mainRadical": "玉",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿱一土",
    "components": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "土",
        "hanViet": "Thổ",
        "meaning": "Đất",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "再": {
    "mainRadical": "冂",
    "totalStrokes": 6,
    "lucThu": "Tượng hình",
    "ids": "⿱一冉",
    "components": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "冉",
        "hanViet": "Nhiễm",
        "meaning": "Mềm mại, dần dần",
        "isRadical": false
      }
    ],
    "extraStrokes": 4
  },
  "按": {
    "mainRadical": "手",
    "totalStrokes": 9,
    "lucThu": "Hình thanh",
    "ids": "⿰扌安",
    "semantic": "扌",
    "phonetic": "安",
    "components": [
      {
        "symbol": "扌",
        "hanViet": "Thủ",
        "meaning": "Bàn tay",
        "isRadical": true
      },
      {
        "symbol": "安",
        "hanViet": "An",
        "meaning": "Yên ổn",
        "isRadical": false
      }
    ],
    "extraStrokes": 6
  },
  "指": {
    "mainRadical": "手",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿰扌旨",
    "components": [
      {
        "symbol": "扌",
        "hanViet": "Thủ",
        "meaning": "Bàn tay",
        "isRadical": true
      },
      {
        "symbol": "旨",
        "hanViet": "Chỉ",
        "meaning": "Ý chính, ngon ngọt",
        "isRadical": false
      }
    ],
    "extraStrokes": 6
  },
  "邦": {
    "mainRadical": "邑",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿰丰阝",
    "components": [
      {
        "symbol": "丰",
        "hanViet": "Phong",
        "meaning": "Cỏ cây tươi tốt sum suê / vạch khắc (bộ Cổn 丨 + 3 nét)",
        "isRadical": false
      },
      {
        "symbol": "邑",
        "hanViet": "Ấp",
        "meaning": "Thôn ấp (阝 bên phải)",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "平": {
    "mainRadical": "干",
    "totalStrokes": 5,
    "lucThu": "Tượng hình",
    "ids": "⿻干丷",
    "components": [
      {
        "symbol": "干",
        "hanViet": "Can",
        "meaning": "Lá chắn, can phạm",
        "isRadical": true
      },
      {
        "symbol": "丷",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "調": {
    "mainRadical": "言",
    "totalStrokes": 15,
    "lucThu": "Hình thanh",
    "ids": "⿰言周",
    "semantic": "言",
    "phonetic": "周",
    "components": [
      {
        "symbol": "言",
        "hanViet": "Ngôn",
        "meaning": "Lời nói",
        "isRadical": true
      },
      {
        "symbol": "周",
        "hanViet": "Chu",
        "meaning": "Khắp quanh, chu toàn",
        "isRadical": false
      }
    ],
    "extraStrokes": 8
  },
  "骸": {
    "mainRadical": "骨",
    "totalStrokes": 15,
    "lucThu": "Hình thanh",
    "ids": "⿰骨亥",
    "semantic": "骨",
    "phonetic": "亥",
    "components": [
      {
        "symbol": "骨",
        "hanViet": "Cốt",
        "meaning": "Xương",
        "isRadical": true
      },
      {
        "symbol": "亥",
        "hanViet": "Hợi",
        "meaning": "Chi Hợi, hạt mầm",
        "isRadical": false
      }
    ],
    "extraStrokes": 6
  },
  "飲": {
    "mainRadical": "食",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿰飠欠",
    "semantic": "飠",
    "phonetic": "欠",
    "components": [
      {
        "symbol": "飠",
        "hanViet": "Thực",
        "meaning": "Đồ ăn, nuôi dưỡng",
        "isRadical": true
      },
      {
        "symbol": "欠",
        "hanViet": "Khiếm",
        "meaning": "Thiếu thốn, há miệng",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "漸": {
    "mainRadical": "水",
    "totalStrokes": 14,
    "lucThu": "Hình thanh",
    "ids": "⿰氵斬",
    "semantic": "氵",
    "phonetic": "斬",
    "components": [
      {
        "symbol": "氵",
        "hanViet": "Thủy",
        "meaning": "Nước",
        "isRadical": true
      },
      {
        "symbol": "斬",
        "hanViet": "Trảm",
        "meaning": "Chặt đứt",
        "isRadical": false
      }
    ],
    "extraStrokes": 11
  },
  "減": {
    "mainRadical": "水",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿰氵咸",
    "semantic": "氵",
    "phonetic": "咸",
    "components": [
      {
        "symbol": "氵",
        "hanViet": "Thủy",
        "meaning": "Nước",
        "isRadical": true
      },
      {
        "symbol": "咸",
        "hanViet": "Hàm",
        "meaning": "Đều khắp, gom chung",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "醫": {
    "mainRadical": "酉",
    "totalStrokes": 18,
    "lucThu": "Hình thanh",
    "ids": "⿱殹酉",
    "semantic": "酉",
    "phonetic": "殹",
    "components": [
      {
        "symbol": "殹",
        "hanViet": "Ý",
        "meaning": "Tiếng đánh, rút mũi tên chữa thương (phần trên chữ Y 醫)",
        "isRadical": false
      },
      {
        "symbol": "酉",
        "hanViet": "Dậu",
        "meaning": "Vò rượu, giờ Dậu",
        "isRadical": true
      }
    ],
    "extraStrokes": 11
  },
  "藥": {
    "mainRadical": "艹",
    "totalStrokes": 19,
    "lucThu": "Hình thanh",
    "ids": "⿱艹樂",
    "semantic": "艹",
    "phonetic": "樂",
    "components": [
      {
        "symbol": "艹",
        "hanViet": "Thảo",
        "meaning": "Cây cỏ",
        "isRadical": true
      },
      {
        "symbol": "樂",
        "hanViet": "Lạc",
        "meaning": "Âm nhạc, an vui",
        "isRadical": false
      }
    ],
    "extraStrokes": 15
  },
  "便": {
    "mainRadical": "人",
    "totalStrokes": 9,
    "ids": "⿰亻更",
    "components": [
      {
        "symbol": "亻",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "更",
        "hanViet": "Canh",
        "meaning": "Thay đổi, chỉnh lại",
        "isRadical": false
      }
    ],
    "extraStrokes": 7
  },
  "床": {
    "mainRadical": "广",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿸广木",
    "components": [
      {
        "symbol": "广",
        "hanViet": "Nghiễm",
        "meaning": "Mái hiên nhà",
        "isRadical": true
      },
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "敷": {
    "mainRadical": "攴",
    "totalStrokes": 15,
    "lucThu": "Hình thanh",
    "ids": "⿰旉攵",
    "semantic": "攵",
    "phonetic": "旉",
    "components": [
      {
        "symbol": "旉",
        "hanViet": "Phu",
        "meaning": "Trải rộng ra",
        "isRadical": false
      },
      {
        "symbol": "攵",
        "hanViet": "Phốc",
        "meaning": "Tay cầm roi đánh nhẹ, giáo hóa",
        "isRadical": true
      }
    ],
    "extraStrokes": 11
  },
  "呻": {
    "mainRadical": "口",
    "totalStrokes": 8,
    "lucThu": "Hình thanh",
    "ids": "⿰口申",
    "semantic": "口",
    "phonetic": "申",
    "components": [
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      },
      {
        "symbol": "申",
        "hanViet": "Thân",
        "meaning": "Tia chớp, duỗi thẳng",
        "isRadical": false
      }
    ],
    "extraStrokes": 5
  },
  "吟": {
    "mainRadical": "口",
    "totalStrokes": 7,
    "lucThu": "Hình thanh",
    "ids": "⿰口今",
    "semantic": "口",
    "phonetic": "今",
    "components": [
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      },
      {
        "symbol": "今",
        "hanViet": "Kim",
        "meaning": "Nay, hiện tại",
        "isRadical": false
      }
    ],
    "extraStrokes": 4
  },
  "枕": {
    "mainRadical": "木",
    "totalStrokes": 8,
    "lucThu": "Hình thanh",
    "ids": "⿰木冘",
    "semantic": "木",
    "phonetic": "冘",
    "components": [
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      },
      {
        "symbol": "冘",
        "hanViet": "Dâm / Do",
        "meaning": "Chìm xuống, do dự bước đi",
        "isRadical": false
      }
    ],
    "extraStrokes": 4
  },
  "席": {
    "mainRadical": "巾",
    "totalStrokes": 10,
    "lucThu": "Hội ý",
    "ids": "⿸广⿱廿巾",
    "components": [
      {
        "symbol": "广",
        "hanViet": "Nghiễm",
        "meaning": "Mái hiên nhà",
        "isRadical": true
      },
      {
        "symbol": "廿",
        "hanViet": "Nhập",
        "meaning": "Số hai mươi",
        "isRadical": false
      },
      {
        "symbol": "巾",
        "hanViet": "Cân",
        "meaning": "Khăn vải",
        "isRadical": true
      }
    ],
    "extraStrokes": 7
  },
  "魚": {
    "mainRadical": "魚",
    "totalStrokes": 11,
    "lucThu": "Tượng hình",
    "ids": "⿱⿱⺈田灬",
    "components": [
      {
        "symbol": "⺈",
        "hanViet": "Đao (đầu)",
        "meaning": "Biến thể đầu bộ Đao / dáng người cúi",
        "isRadical": false
      },
      {
        "symbol": "田",
        "hanViet": "Điền",
        "meaning": "Ruộng",
        "isRadical": true
      },
      {
        "symbol": "灬",
        "hanViet": "Hỏa",
        "meaning": "Lửa",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "遊": {
    "mainRadical": "辶",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿺辶斿",
    "semantic": "辶",
    "phonetic": "斿",
    "components": [
      {
        "symbol": "辶",
        "hanViet": "Sước",
        "meaning": "Đi xa, bước đi",
        "isRadical": true
      },
      {
        "symbol": "斿",
        "hanViet": "Du",
        "meaning": "Cờ bay thong dong",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "釜": {
    "mainRadical": "金",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿻父金",
    "semantic": "金",
    "phonetic": "父",
    "components": [
      {
        "symbol": "父",
        "hanViet": "Phụ",
        "meaning": "Cha, bố",
        "isRadical": true
      },
      {
        "symbol": "金",
        "hanViet": "Kim",
        "meaning": "Vàng, kim loại",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "內": {
    "mainRadical": "入",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿻冂入",
    "components": [
      {
        "symbol": "冂",
        "hanViet": "Quynh",
        "meaning": "Vây ba phía bên ngoài",
        "isRadical": true
      },
      {
        "symbol": "入",
        "hanViet": "Nhập",
        "meaning": "Đi vào",
        "isRadical": true
      }
    ],
    "extraStrokes": 2
  },
  "倏": {
    "mainRadical": "人",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿸攸犬",
    "semantic": "犬",
    "phonetic": "攸",
    "components": [
      {
        "symbol": "攸",
        "hanViet": "Du",
        "meaning": "Dòng chảy thông suốt",
        "isRadical": false
      },
      {
        "symbol": "犬",
        "hanViet": "Khuyển",
        "meaning": "Con chó",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "忽": {
    "mainRadical": "心",
    "totalStrokes": 8,
    "lucThu": "Hình thanh",
    "ids": "⿱勿心",
    "semantic": "心",
    "phonetic": "勿",
    "components": [
      {
        "symbol": "勿",
        "hanViet": "Vật",
        "meaning": "Chớ, đừng",
        "isRadical": false
      },
      {
        "symbol": "心",
        "hanViet": "Tâm",
        "meaning": "Trái tim, tấm lòng",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "焦": {
    "mainRadical": "火",
    "totalStrokes": 12,
    "lucThu": "Hội ý",
    "ids": "⿱隹灬",
    "components": [
      {
        "symbol": "隹",
        "hanViet": "Chuy",
        "meaning": "Chim đuôi ngắn",
        "isRadical": true
      },
      {
        "symbol": "灬",
        "hanViet": "Hỏa",
        "meaning": "Lửa",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "糜": {
    "mainRadical": "米",
    "totalStrokes": 17,
    "lucThu": "Hình thanh",
    "ids": "⿸麻米",
    "semantic": "米",
    "phonetic": "麻",
    "components": [
      {
        "symbol": "麻",
        "hanViet": "Ma",
        "meaning": "Cây gai, vừng",
        "isRadical": true
      },
      {
        "symbol": "米",
        "hanViet": "Mễ",
        "meaning": "Hạt gạo",
        "isRadical": true
      }
    ],
    "extraStrokes": 11
  },
  "風": {
    "mainRadical": "風",
    "totalStrokes": 9,
    "ids": "⿵几虫",
    "components": [
      {
        "symbol": "几",
        "hanViet": "Kỷ",
        "meaning": "Cái bàn nhỏ, ghế tựa",
        "isRadical": true
      },
      {
        "symbol": "虫",
        "hanViet": "Trùng",
        "meaning": "Côn trùng, sâu bọ",
        "isRadical": true
      }
    ],
    "extraStrokes": 0
  },
  "剎": {
    "mainRadical": "刀",
    "totalStrokes": 9,
    "lucThu": "Hình thanh",
    "ids": "⿰杀刂",
    "semantic": "刂",
    "phonetic": "杀",
    "components": [
      {
        "symbol": "杀",
        "hanViet": "Sát",
        "meaning": "Cắt chặt (phần chữ Sát 剎)",
        "isRadical": false
      },
      {
        "symbol": "刂",
        "hanViet": "Đao",
        "meaning": "Con dao",
        "isRadical": true
      }
    ],
    "extraStrokes": 7
  },
  "那": {
    "mainRadical": "邑",
    "totalStrokes": 7,
    "ids": "⿰⿻刀二阝",
    "components": [
      {
        "symbol": "刀",
        "hanViet": "Đao",
        "meaning": "Con dao",
        "isRadical": true
      },
      {
        "symbol": "二",
        "hanViet": "Nhị",
        "meaning": "Số hai",
        "isRadical": true
      },
      {
        "symbol": "邑",
        "hanViet": "Ấp",
        "meaning": "Thôn ấp (阝 bên phải)",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "熄": {
    "mainRadical": "火",
    "totalStrokes": 14,
    "lucThu": "Hội ý",
    "ids": "⿰火息",
    "components": [
      {
        "symbol": "火",
        "hanViet": "Hỏa",
        "meaning": "Lửa",
        "isRadical": true
      },
      {
        "symbol": "息",
        "hanViet": "Tức",
        "meaning": "Hơi thở, lắng nghỉ",
        "isRadical": false
      }
    ],
    "extraStrokes": 10
  },
  "滅": {
    "mainRadical": "水",
    "totalStrokes": 13,
    "lucThu": "Hội ý",
    "ids": "⿰氵烕",
    "components": [
      {
        "symbol": "氵",
        "hanViet": "Thủy",
        "meaning": "Nước",
        "isRadical": true
      },
      {
        "symbol": "烕",
        "hanViet": "Diệt",
        "meaning": "Dập tắt lửa",
        "isRadical": false
      }
    ],
    "extraStrokes": 10
  },
  "銘": {
    "mainRadical": "金",
    "totalStrokes": 14,
    "lucThu": "Hội ý",
    "ids": "⿰釒名",
    "components": [
      {
        "symbol": "釒",
        "hanViet": "Kim",
        "meaning": "Vàng, kim loại",
        "isRadical": true
      },
      {
        "symbol": "名",
        "hanViet": "Danh",
        "meaning": "Tên gọi",
        "isRadical": false
      }
    ],
    "extraStrokes": 6
  },
  "文": {
    "mainRadical": "文",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "ids": "⿱亠乂",
    "components": [
      {
        "symbol": "亠",
        "hanViet": "Đầu",
        "meaning": "Nét chấm đầu trên cùng",
        "isRadical": true
      },
      {
        "symbol": "乂",
        "hanViet": "Nghệ",
        "meaning": "Cắt cỏ, trị an",
        "isRadical": false
      }
    ],
    "extraStrokes": 0
  },
  "犍": {
    "mainRadical": "牛",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿰牛建",
    "semantic": "牛",
    "phonetic": "建",
    "components": [
      {
        "symbol": "牛",
        "hanViet": "Ngưu",
        "meaning": "Con trâu, bò",
        "isRadical": true
      },
      {
        "symbol": "建",
        "hanViet": "Kiến",
        "meaning": "Xây dựng vững chắc",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "椎": {
    "mainRadical": "木",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿰木隹",
    "semantic": "木",
    "phonetic": "隹",
    "components": [
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      },
      {
        "symbol": "隹",
        "hanViet": "Chuy",
        "meaning": "Chim đuôi ngắn",
        "isRadical": true
      }
    ],
    "extraStrokes": 8
  },
  "偈": {
    "mainRadical": "人",
    "totalStrokes": 11,
    "ids": "⿰亻曷",
    "components": [
      {
        "symbol": "亻",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "曷",
        "hanViet": "Hạt",
        "meaning": "Sao chẳng, hỏi vặn",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "七": {
    "mainRadical": "一",
    "totalStrokes": 2,
    "ids": "⿻一乚",
    "components": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "乚",
        "hanViet": "Ất",
        "meaning": "Chim én, nét móc cong",
        "isRadical": true
      }
    ],
    "extraStrokes": 1
  },
  "舒": {
    "mainRadical": "舌",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿰舍予",
    "semantic": "舍",
    "phonetic": "予",
    "components": [
      {
        "symbol": "舍",
        "hanViet": "Xá",
        "meaning": "Ngôi nhà, buông xả",
        "isRadical": false
      },
      {
        "symbol": "予",
        "hanViet": "Dư",
        "meaning": "Trao tặng",
        "isRadical": false
      }
    ],
    "extraStrokes": 6
  },
  "徐": {
    "mainRadical": "彳",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿰彳余",
    "semantic": "彳",
    "phonetic": "余",
    "components": [
      {
        "symbol": "彳",
        "hanViet": "Xích",
        "meaning": "Bước chân đi",
        "isRadical": true
      },
      {
        "symbol": "余",
        "hanViet": "Dư",
        "meaning": "Ta, dư dả",
        "isRadical": false
      }
    ],
    "extraStrokes": 7
  },
  "落": {
    "mainRadical": "艹",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿱艹洛",
    "semantic": "艹",
    "phonetic": "洛",
    "components": [
      {
        "symbol": "艹",
        "hanViet": "Thảo",
        "meaning": "Cây cỏ",
        "isRadical": true
      },
      {
        "symbol": "洛",
        "hanViet": "Lạc",
        "meaning": "Sông Lạc",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  },
  "間": {
    "mainRadical": "門",
    "totalStrokes": 12,
    "lucThu": "Hội ý",
    "ids": "⿵門日",
    "components": [
      {
        "symbol": "門",
        "hanViet": "Môn",
        "meaning": "Cổng hai cánh",
        "isRadical": true
      },
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      }
    ],
    "extraStrokes": 4
  },
  "纔": {
    "mainRadical": "糸",
    "totalStrokes": 23,
    "lucThu": "Hình thanh",
    "ids": "⿰糹毚",
    "semantic": "糹",
    "phonetic": "毚",
    "components": [
      {
        "symbol": "糹",
        "hanViet": "Mịch",
        "meaning": "Sợi tơ, nối liền",
        "isRadical": true
      },
      {
        "symbol": "毚",
        "hanViet": "Sàm",
        "meaning": "Con thỏ chạy nhanh",
        "isRadical": false
      }
    ],
    "extraStrokes": 17
  },
  "打": {
    "mainRadical": "手",
    "totalStrokes": 5,
    "lucThu": "Hình thanh",
    "ids": "⿰扌丁",
    "semantic": "扌",
    "phonetic": "丁",
    "components": [
      {
        "symbol": "扌",
        "hanViet": "Thủ",
        "meaning": "Bàn tay",
        "isRadical": true
      },
      {
        "symbol": "丁",
        "hanViet": "Đinh",
        "meaning": "Cây đinh, chữ Đinh",
        "isRadical": false
      }
    ],
    "extraStrokes": 2
  },
  "通": {
    "mainRadical": "辶",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿺辶甬",
    "semantic": "辶",
    "phonetic": "甬",
    "components": [
      {
        "symbol": "辶",
        "hanViet": "Sước",
        "meaning": "Đi xa, bước đi",
        "isRadical": true
      },
      {
        "symbol": "甬",
        "hanViet": "Dũng",
        "meaning": "Ống thông suốt, nụ hoa",
        "isRadical": false
      }
    ],
    "extraStrokes": 7
  },
  "天": {
    "mainRadical": "大",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿱一大",
    "components": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "大",
        "hanViet": "Đại",
        "meaning": "To lớn",
        "isRadical": true
      }
    ],
    "extraStrokes": 1
  },
  "側": {
    "mainRadical": "人",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿰亻則",
    "semantic": "亻",
    "phonetic": "則",
    "components": [
      {
        "symbol": "亻",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "則",
        "hanViet": "Tắc",
        "meaning": "Phép tắc",
        "isRadical": false
      }
    ],
    "extraStrokes": 9
  }
};
