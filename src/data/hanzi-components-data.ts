/**
 * Kho dữ liệu nội bộ toàn bộ Thành Phần & Bộ Thủ cấu tạo của 524 chữ Hán trong bộ Mộc Bản – Cảnh Sách.
 * Chuẩn hóa theo chuẩn quốc tế Unicode Unihan (kRSUnicode, kTotalStrokes, kMandarin) + Từ điển Hán-Việt Thiều Chửu + cjkvi-ids + Bài ca 214 bộ thủ.
 */

export interface HanziComponentDetail {
  symbol: string;
  hanViet: string;
  pinyin?: string;
  meaning: string;
  isRadical: boolean;
  mainRadical?: string;
  totalStrokes?: number;
  lucThu?: string;
  ids?: string;
  subComponents?: { symbol: string; hanViet: string; meaning: string; isRadical: boolean }[];
  memoryHint: string;
  usedInChars: string[];
}

export const HANZI_COMPONENT_DICT: Record<string, HanziComponentDetail> = {
  "一": {
    "symbol": "一",
    "hanViet": "Nhất",
    "pinyin": "yī",
    "meaning": "Số một, duy nhất",
    "isRadical": true,
    "mainRadical": "一",
    "totalStrokes": 1,
    "lucThu": "Hội ý",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Nhất — Số một, duy nhất), xuất hiện trong 37 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "生",
      "事",
      "大",
      "無",
      "三",
      "德",
      "土",
      "不",
      "二",
      "口",
      "前",
      "夫",
      "爾",
      "而",
      "其",
      "衰",
      "或",
      "未",
      "下",
      "一",
      "本",
      "至",
      "百",
      "丈",
      "壽",
      "共",
      "末",
      "日",
      "世",
      "曰",
      "具",
      "聽",
      "十",
      "王",
      "再",
      "七",
      "天"
    ]
  },
  "土": {
    "symbol": "土",
    "hanViet": "Thổ",
    "pinyin": "tǔ",
    "meaning": "Đất",
    "isRadical": true,
    "mainRadical": "土",
    "totalStrokes": 3,
    "lucThu": "Tượng hình",
    "ids": "⿱十一",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Thổ — Đất), xuất hiện trong 18 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "生",
      "地",
      "塵",
      "埋",
      "堂",
      "土",
      "坐",
      "去",
      "塞",
      "至",
      "在",
      "執",
      "境",
      "城",
      "墮",
      "塗",
      "堪",
      "王"
    ]
  },
  "歹": {
    "symbol": "歹",
    "hanViet": "Đãi",
    "pinyin": "dǎi",
    "meaning": "Xương tàn, sự chết",
    "isRadical": true,
    "mainRadical": "歹",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "ids": "⿱一夕",
    "subComponents": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "夕",
        "hanViet": "Tịch",
        "meaning": "Chiều tối, khuya",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Đãi — Xương tàn, sự chết), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "死",
      "殊"
    ]
  },
  "匕": {
    "symbol": "匕",
    "hanViet": "Bỉ",
    "pinyin": "bǐ",
    "meaning": "Cái thìa, cái môi",
    "isRadical": true,
    "mainRadical": "匕",
    "totalStrokes": 2,
    "lucThu": "Tượng hình",
    "ids": "⿺乚丿",
    "subComponents": [
      {
        "symbol": "乚",
        "hanViet": "Ất",
        "meaning": "Chim én, nét móc cong",
        "isRadical": true
      },
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Bỉ — Cái thìa, cái môi), xuất hiện trong 6 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "死",
      "此",
      "老",
      "頃",
      "尼",
      "能"
    ]
  },
  "口": {
    "symbol": "口",
    "hanViet": "Khẩu",
    "pinyin": "kǒu",
    "meaning": "Cái miệng",
    "isRadical": true,
    "mainRadical": "口",
    "totalStrokes": 3,
    "lucThu": "Tượng hình",
    "ids": "⿱冂一",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Khẩu — Cái miệng), xuất hiện trong 31 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "事",
      "各",
      "谷",
      "啟",
      "目",
      "古",
      "可",
      "中",
      "口",
      "言",
      "如",
      "命",
      "呼",
      "吸",
      "唯",
      "衰",
      "知",
      "或",
      "司",
      "向",
      "吾",
      "日",
      "和",
      "尚",
      "曰",
      "靈",
      "同",
      "名",
      "哉",
      "呻",
      "吟"
    ]
  },
  "彐": {
    "symbol": "彐",
    "hanViet": "Kệ",
    "pinyin": "jì",
    "meaning": "Đầu con heo",
    "isRadical": true,
    "mainRadical": "彑",
    "totalStrokes": 3,
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Kệ — Đầu con heo), xuất hiện trong 5 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "事",
      "爭",
      "雪",
      "侵",
      "庸"
    ]
  },
  "亅": {
    "symbol": "亅",
    "hanViet": "Móc",
    "pinyin": "jué",
    "meaning": "Nét sổ móc lên",
    "isRadical": true,
    "mainRadical": "亅",
    "totalStrokes": 1,
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Móc — Nét sổ móc lên), xuất hiện trong 3 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "事",
      "爭",
      "水"
    ]
  },
  "人": {
    "symbol": "人",
    "hanViet": "Nhân",
    "pinyin": "rén",
    "meaning": "Người",
    "isRadical": true,
    "mainRadical": "人",
    "totalStrokes": 2,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Nhân — Người), xuất hiện trong 10 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "大",
      "谷",
      "來",
      "以",
      "人",
      "今",
      "食",
      "令",
      "火",
      "參"
    ]
  },
  "𠂉": {
    "symbol": "𠂉",
    "hanViet": "Nhân",
    "meaning": "Người",
    "isRadical": true,
    "mainRadical": "丿",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Nhân — Người), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "無",
      "每"
    ],
    "totalStrokes": 2
  },
  "卌": {
    "symbol": "卌",
    "hanViet": "Tấp",
    "pinyin": "xì",
    "meaning": "Số bốn mươi",
    "isRadical": false,
    "mainRadical": "十",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "memoryHint": "Chữ thành phần \"Tấp\" (Số bốn mươi), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "無"
    ]
  },
  "灬": {
    "symbol": "灬",
    "hanViet": "Hỏa",
    "pinyin": "huǒ",
    "meaning": "Lửa",
    "isRadical": true,
    "mainRadical": "火",
    "totalStrokes": 4,
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Hỏa — Lửa), xuất hiện trong 8 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "無",
      "庶",
      "照",
      "然",
      "為",
      "盡",
      "魚",
      "焦"
    ]
  },
  "尚": {
    "symbol": "尚",
    "hanViet": "Thượng",
    "pinyin": "shàng",
    "meaning": "Tôn quý, vẫn còn",
    "isRadical": false,
    "mainRadical": "小",
    "totalStrokes": 8,
    "ids": "⿵⿱⺌冂口",
    "subComponents": [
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
    "memoryHint": "Thành phần cấu tạo \"Thượng\" (Tôn quý, vẫn còn), xuất hiện trong 3 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "常",
      "堂",
      "當"
    ]
  },
  "巾": {
    "symbol": "巾",
    "hanViet": "Cân",
    "pinyin": "jīn",
    "meaning": "Khăn vải",
    "isRadical": true,
    "mainRadical": "巾",
    "totalStrokes": 3,
    "lucThu": "Tượng hình",
    "ids": "⿻冂丨",
    "subComponents": [
      {
        "symbol": "冂",
        "hanViet": "Quynh",
        "meaning": "Vây ba phía bên ngoài",
        "isRadical": true
      },
      {
        "symbol": "丨",
        "hanViet": "Sổ",
        "meaning": "Nét sổ thẳng đứng",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Cân — Khăn vải), xuất hiện trong 4 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "常",
      "爾",
      "師",
      "席"
    ]
  },
  "辶": {
    "symbol": "辶",
    "hanViet": "Sước",
    "pinyin": "chuò",
    "meaning": "Đi xa, bước đi",
    "isRadical": true,
    "mainRadical": "辶",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Sước — Đi xa, bước đi), xuất hiện trong 14 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "迅",
      "速",
      "逸",
      "進",
      "違",
      "迎",
      "運",
      "道",
      "退",
      "迦",
      "送",
      "返",
      "遊",
      "通"
    ]
  },
  "卂": {
    "symbol": "卂",
    "hanViet": "Tín",
    "pinyin": "xùn",
    "meaning": "Chim bay vút nhanh (bộ Thập 十 + 1 nét)",
    "isRadical": false,
    "mainRadical": "十",
    "totalStrokes": 3,
    "ids": "⿹乙十",
    "subComponents": [
      {
        "symbol": "乙",
        "hanViet": "Ất",
        "meaning": "Chim én, nét móc cong",
        "isRadical": true
      },
      {
        "symbol": "十",
        "hanViet": "Thập",
        "meaning": "Số mười, tròn đủ",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Tấn\" (Chim bay vút nhanh), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "迅"
    ]
  },
  "束": {
    "symbol": "束",
    "hanViet": "Thúc",
    "pinyin": "shù",
    "meaning": "Bó buộc gọn",
    "isRadical": false,
    "mainRadical": "木",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿻木口",
    "subComponents": [
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Thúc\" (Bó buộc gọn), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "速"
    ]
  },
  "夂": {
    "symbol": "夂",
    "hanViet": "Trỉ",
    "pinyin": "zhǐ",
    "meaning": "Bàn chân bước tới",
    "isRadical": true,
    "mainRadical": "夂",
    "totalStrokes": 3,
    "ids": "⿻丿又",
    "subComponents": [
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      },
      {
        "symbol": "又",
        "hanViet": "Hựu",
        "meaning": "Bàn tay phải",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Trỉ — Bàn chân bước tới), xuất hiện trong 3 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "各",
      "愛",
      "後"
    ]
  },
  "宀": {
    "symbol": "宀",
    "hanViet": "Miên",
    "pinyin": "gài",
    "meaning": "Mái nhà",
    "isRadical": true,
    "mainRadical": "宀",
    "totalStrokes": 3,
    "ids": "⿱丶冖",
    "subComponents": [
      {
        "symbol": "丶",
        "hanViet": "Chủ",
        "meaning": "Nét chấm đơn",
        "isRadical": true
      },
      {
        "symbol": "冖",
        "hanViet": "Mịch",
        "meaning": "Trùm phủ lên trên",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Miên — Mái nhà), xuất hiện trong 7 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "宜",
      "寶",
      "安",
      "宿",
      "字",
      "寧",
      "宅"
    ]
  },
  "且": {
    "symbol": "且",
    "hanViet": "Thả",
    "pinyin": "qiě",
    "meaning": "Bệ đá thờ, vả lại",
    "isRadical": false,
    "mainRadical": "一",
    "totalStrokes": 5,
    "lucThu": "Tượng hình",
    "ids": "⿱月一",
    "subComponents": [
      {
        "symbol": "月",
        "hanViet": "Nguyệt",
        "meaning": "Mặt trăng (hoặc biến thể bộ Nhục – thịt)",
        "isRadical": true
      },
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Thả\" (Bệ đá thờ, vả lại), đóng vai trò gợi ý hoặc gợi âm trong 2 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "宜",
      "祖"
    ]
  },
  "酉": {
    "symbol": "酉",
    "hanViet": "Dậu",
    "pinyin": "yǒu",
    "meaning": "Vò rượu, giờ Dậu",
    "isRadical": true,
    "mainRadical": "酉",
    "totalStrokes": 7,
    "lucThu": "Tượng hình",
    "ids": "⿻兀日",
    "subComponents": [
      {
        "symbol": "兀",
        "hanViet": "Ngột",
        "meaning": "Cao vút, bệ đứng",
        "isRadical": false
      },
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Dậu — Vò rượu, giờ Dậu), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "醒",
      "醫"
    ]
  },
  "星": {
    "symbol": "星",
    "hanViet": "Tinh",
    "pinyin": "xīng",
    "meaning": "Ngôi sao sáng",
    "isRadical": false,
    "mainRadical": "日",
    "totalStrokes": 9,
    "lucThu": "Hình thanh",
    "ids": "⿱日生",
    "subComponents": [
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      },
      {
        "symbol": "生",
        "hanViet": "Sinh",
        "meaning": "Sống, nảy sinh",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Tinh\" (Ngôi sao sáng), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "醒"
    ]
  },
  "𦥯": {
    "symbol": "𦥯",
    "hanViet": "Học (đầu)",
    "meaning": "Hai tay nâng truyền dạy",
    "isRadical": false,
    "ids": "⿶⿱𦥑冖爻",
    "subComponents": [
      {
        "symbol": "冖",
        "hanViet": "Mịch",
        "meaning": "Trùm phủ lên trên",
        "isRadical": true
      },
      {
        "symbol": "爻",
        "hanViet": "Hào",
        "meaning": "Vạch hào Kinh Dịch, giao nhau",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Học (đầu)\" (Hai tay nâng truyền dạy), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "覺"
    ],
    "mainRadical": "臼",
    "totalStrokes": 13,
    "pinyin": "xué"
  },
  "見": {
    "symbol": "見",
    "hanViet": "Kiến",
    "pinyin": "jiàn",
    "meaning": "Nhìn thấy",
    "isRadical": true,
    "mainRadical": "見",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿱目儿",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Kiến — Nhìn thấy), xuất hiện trong 5 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "覺",
      "現",
      "規",
      "觀",
      "見"
    ]
  },
  "忄": {
    "symbol": "忄",
    "hanViet": "Tâm",
    "pinyin": "xīn",
    "meaning": "Trái tim, tấm lòng",
    "isRadical": true,
    "mainRadical": "心",
    "totalStrokes": 3,
    "ids": "⿻八丨",
    "subComponents": [
      {
        "symbol": "八",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      },
      {
        "symbol": "丨",
        "hanViet": "Sổ",
        "meaning": "Nét sổ thẳng đứng",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Tâm — Trái tim, tấm lòng), xuất hiện trong 8 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "慎",
      "惕",
      "憚",
      "恃",
      "怙",
      "惱",
      "悟",
      "快"
    ]
  },
  "真": {
    "symbol": "真",
    "hanViet": "Chân",
    "pinyin": "zhēn",
    "meaning": "Chân thật",
    "isRadical": false,
    "mainRadical": "目",
    "totalStrokes": 10,
    "lucThu": "Hội ý",
    "ids": "⿱直几",
    "subComponents": [
      {
        "symbol": "几",
        "hanViet": "Kỷ",
        "meaning": "Cái bàn nhỏ, ghế tựa",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Chân\" (Chân thật), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "慎"
    ]
  },
  "勹": {
    "symbol": "勹",
    "hanViet": "Bao",
    "pinyin": "bāo",
    "meaning": "Ôm bọc",
    "isRadical": true,
    "mainRadical": "勹",
    "totalStrokes": 2,
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Bao — Ôm bọc), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "勿",
      "夕"
    ]
  },
  "丿": {
    "symbol": "丿",
    "hanViet": "Phết",
    "pinyin": "piě",
    "meaning": "Nét phết chéo trái",
    "isRadical": true,
    "mainRadical": "丿",
    "totalStrokes": 1,
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Phết — Nét phết chéo trái), xuất hiện trong 14 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "勿",
      "方",
      "之",
      "少",
      "乎",
      "久",
      "必",
      "力",
      "失",
      "水",
      "向",
      "師",
      "歸",
      "千"
    ]
  },
  "方": {
    "symbol": "方",
    "hanViet": "Phương",
    "pinyin": "fāng",
    "meaning": "Vuông, phương hướng",
    "isRadical": true,
    "mainRadical": "方",
    "totalStrokes": 4,
    "ids": "⿱亠⿰丿𠃌",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Phương — Vuông, phương hướng), xuất hiện trong 3 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "放",
      "方",
      "於"
    ]
  },
  "攵": {
    "symbol": "攵",
    "hanViet": "Phốc",
    "pinyin": "pū",
    "meaning": "Tay cầm roi đánh nhẹ, giáo hóa",
    "isRadical": true,
    "mainRadical": "攴",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Phốc — Tay cầm roi đánh nhẹ, giáo hóa), xuất hiện trong 8 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "放",
      "啟",
      "故",
      "微",
      "散",
      "教",
      "數",
      "敷"
    ]
  },
  "兔": {
    "symbol": "兔",
    "hanViet": "Thố",
    "pinyin": "tù",
    "meaning": "Con thỏ",
    "isRadical": false,
    "mainRadical": "儿",
    "totalStrokes": 8,
    "lucThu": "Tượng hình",
    "ids": "⿸免丶",
    "subComponents": [
      {
        "symbol": "丶",
        "hanViet": "Chủ",
        "meaning": "Nét chấm đơn",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Thố\" (Con thỏ), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "逸"
    ]
  },
  "龺": {
    "symbol": "龺",
    "hanViet": "Trác",
    "pinyin": "gān",
    "meaning": "Mặt trời mọc giữa cỏ",
    "isRadical": false,
    "mainRadical": "十",
    "totalStrokes": 8,
    "ids": "⿳十日十",
    "subComponents": [
      {
        "symbol": "十",
        "hanViet": "Thập",
        "meaning": "Số mười, tròn đủ",
        "isRadical": true
      },
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Trác\" (Mặt trời mọc giữa cỏ), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "朝"
    ]
  },
  "月": {
    "symbol": "月",
    "hanViet": "Nguyệt",
    "pinyin": "yuè",
    "meaning": "Mặt trăng (hoặc biến thể bộ Nhục – thịt)",
    "isRadical": true,
    "mainRadical": "月",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "ids": "⿵冂二",
    "subComponents": [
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
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Nguyệt — Mặt trăng (hoặc biến thể bộ Nhục – thịt)), xuất hiện trong 7 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "朝",
      "明",
      "有",
      "龍",
      "服",
      "期",
      "勝"
    ]
  },
  "日": {
    "symbol": "日",
    "hanViet": "Nhật",
    "pinyin": "rì",
    "meaning": "Mặt trời, ban ngày",
    "isRadical": true,
    "mainRadical": "日",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "ids": "⿴口一",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Nhật — Mặt trời, ban ngày), xuất hiện trong 20 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "時",
      "暘",
      "明",
      "早",
      "是",
      "晝",
      "昧",
      "者",
      "東",
      "暗",
      "昏",
      "景",
      "昌",
      "暮",
      "日",
      "音",
      "易",
      "最",
      "智",
      "間"
    ]
  },
  "寺": {
    "symbol": "寺",
    "hanViet": "Tự",
    "pinyin": "sì",
    "meaning": "Ngôi chùa, nơi giữ phép tắc",
    "isRadical": false,
    "mainRadical": "寸",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿱土寸",
    "subComponents": [
      {
        "symbol": "土",
        "hanViet": "Thổ",
        "meaning": "Đất",
        "isRadical": true
      },
      {
        "symbol": "寸",
        "hanViet": "Thốn",
        "meaning": "Tấc, gang tay, phép tắc",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Tự\" (Ngôi chùa, nơi giữ phép tắc), đóng vai trò gợi ý hoặc gợi âm trong 3 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "時",
      "恃",
      "待"
    ]
  },
  "十": {
    "symbol": "十",
    "hanViet": "Thập",
    "pinyin": "shí",
    "meaning": "Số mười, tròn đủ",
    "isRadical": true,
    "mainRadical": "十",
    "totalStrokes": 2,
    "ids": "⿻一丨",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Thập — Số mười, tròn đủ), xuất hiện trong 10 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "木",
      "南",
      "早",
      "古",
      "德",
      "土",
      "畢",
      "聽",
      "十",
      "千"
    ]
  },
  "八": {
    "symbol": "八",
    "hanViet": "Bát",
    "pinyin": "bā",
    "meaning": "Số tám, chia tách",
    "isRadical": true,
    "mainRadical": "八",
    "totalStrokes": 2,
    "lucThu": "Hội ý",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Bát — Số tám, chia tách), xuất hiện trong 10 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "木",
      "谷",
      "六",
      "爾",
      "其",
      "典",
      "分",
      "共",
      "具",
      "八"
    ]
  },
  "片": {
    "symbol": "片",
    "hanViet": "Phiến",
    "pinyin": "piàn",
    "meaning": "Mảnh gỗ, tờ mỏng",
    "isRadical": true,
    "mainRadical": "片",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Phiến — Mảnh gỗ, tờ mỏng), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "版"
    ]
  },
  "反": {
    "symbol": "反",
    "hanViet": "Phản",
    "pinyin": "fǎn",
    "meaning": "Lật lại, quay ngược",
    "isRadical": false,
    "mainRadical": "又",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿸厂又",
    "subComponents": [
      {
        "symbol": "厂",
        "hanViet": "Hán",
        "meaning": "Sườn non, vách đá",
        "isRadical": true
      },
      {
        "symbol": "又",
        "hanViet": "Hựu",
        "meaning": "Bàn tay phải",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Phản\" (Lật lại, quay ngược), đóng vai trò gợi ý hoặc gợi âm trong 3 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "版",
      "飯",
      "返"
    ]
  },
  "冂": {
    "symbol": "冂",
    "hanViet": "Quynh",
    "pinyin": "jiōng",
    "meaning": "Vây ba phía bên ngoài",
    "isRadical": true,
    "mainRadical": "冂",
    "totalStrokes": 2,
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Quynh — Vây ba phía bên ngoài), xuất hiện trong 7 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "南",
      "口",
      "用",
      "向",
      "尚",
      "再",
      "內"
    ]
  },
  "丷": {
    "symbol": "丷",
    "hanViet": "Bát",
    "pinyin": "ha",
    "meaning": "Số tám, chia tách",
    "isRadical": true,
    "mainRadical": "丶",
    "totalStrokes": 2,
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Bát — Số tám, chia tách), xuất hiện trong 4 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "南",
      "前",
      "火",
      "平"
    ]
  },
  "干": {
    "symbol": "干",
    "hanViet": "Can",
    "pinyin": "gàn",
    "meaning": "Lá chắn, can phạm",
    "isRadical": true,
    "mainRadical": "干",
    "totalStrokes": 3,
    "lucThu": "Tượng hình",
    "ids": "⿱一十",
    "subComponents": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "十",
        "hanViet": "Thập",
        "meaning": "Số mười, tròn đủ",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Can — Lá chắn, can phạm), xuất hiện trong 4 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "南",
      "年",
      "罕",
      "平"
    ]
  },
  "阝": {
    "symbol": "阝",
    "hanViet": "Phụ",
    "pinyin": "yì",
    "meaning": "Đồi đất (阝 bên trái)",
    "isRadical": true,
    "mainRadical": "阜",
    "totalStrokes": 3,
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Phụ — Đồi đất (阝 bên trái)), xuất hiện trong 10 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "阿",
      "陀",
      "陽",
      "除",
      "陰",
      "隨",
      "階",
      "鄉",
      "邦",
      "那"
    ]
  },
  "可": {
    "symbol": "可",
    "hanViet": "Khả",
    "pinyin": "kě",
    "meaning": "Có thể, thuận ý",
    "isRadical": false,
    "mainRadical": "口",
    "totalStrokes": 5,
    "lucThu": "Hình thanh",
    "ids": "⿻丁口",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Khả\" (Có thể, thuận ý), đóng vai trò gợi ý hoặc gợi âm trong 3 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "阿",
      "訶",
      "何"
    ]
  },
  "弓": {
    "symbol": "弓",
    "hanViet": "Cung",
    "pinyin": "gōng",
    "meaning": "Cái cung",
    "isRadical": true,
    "mainRadical": "弓",
    "totalStrokes": 3,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Cung — Cái cung), xuất hiện trong 3 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "彌",
      "發",
      "強"
    ]
  },
  "爾": {
    "symbol": "爾",
    "hanViet": "Nhĩ",
    "pinyin": "ěr",
    "meaning": "Như vậy",
    "isRadical": false,
    "mainRadical": "爻",
    "totalStrokes": 14,
    "ids": "⿱一⿱八⿻巾㸚",
    "subComponents": [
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
    "memoryHint": "Thành phần cấu tạo \"Nhĩ\" (Như vậy), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "彌"
    ]
  },
  "它": {
    "symbol": "它",
    "hanViet": "Tha",
    "pinyin": "tā",
    "meaning": "Con rắn / cái khác",
    "isRadical": false,
    "mainRadical": "宀",
    "totalStrokes": 5,
    "ids": "⿱宀匕",
    "subComponents": [
      {
        "symbol": "宀",
        "hanViet": "Miên",
        "meaning": "Mái nhà",
        "isRadical": true
      },
      {
        "symbol": "匕",
        "hanViet": "Bỉ",
        "meaning": "Cái thìa, cái môi",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Tha\" (Con rắn / cái khác), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "陀"
    ]
  },
  "亻": {
    "symbol": "亻",
    "hanViet": "Nhân",
    "pinyin": "rén",
    "meaning": "Người",
    "isRadical": true,
    "mainRadical": "人",
    "totalStrokes": 2,
    "lucThu": "Hội ý",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Nhân — Người), xuất hiện trong 23 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "佛",
      "休",
      "修",
      "夜",
      "做",
      "他",
      "促",
      "何",
      "傴",
      "供",
      "僧",
      "偷",
      "備",
      "作",
      "俱",
      "傳",
      "住",
      "侵",
      "但",
      "便",
      "倏",
      "偈",
      "側"
    ]
  },
  "弗": {
    "symbol": "弗",
    "hanViet": "Phất",
    "pinyin": "fú",
    "meaning": "Không, uốn cong",
    "isRadical": false,
    "mainRadical": "弓",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "ids": "⿻弓⿰丨丨",
    "subComponents": [
      {
        "symbol": "弓",
        "hanViet": "Cung",
        "meaning": "Cái cung",
        "isRadical": true
      },
      {
        "symbol": "丨",
        "hanViet": "Sổ",
        "meaning": "Nét sổ thẳng đứng",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Phất\" (Không, uốn cong), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "佛"
    ]
  },
  "二": {
    "symbol": "二",
    "hanViet": "Nhị",
    "pinyin": "èr",
    "meaning": "Số hai",
    "isRadical": true,
    "mainRadical": "二",
    "totalStrokes": 2,
    "lucThu": "Hội ý",
    "ids": "⿱一一",
    "subComponents": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Nhị — Số hai), xuất hiện trong 7 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "三",
      "目",
      "云",
      "二",
      "言",
      "用",
      "那"
    ]
  },
  "殸": {
    "symbol": "殸",
    "hanViet": "Thanh",
    "pinyin": "qìng",
    "meaning": "Khánh đá phát tiếng",
    "isRadical": false,
    "mainRadical": "殳",
    "totalStrokes": 11,
    "lucThu": "Hội ý",
    "ids": "⿰声殳",
    "subComponents": [
      {
        "symbol": "殳",
        "hanViet": "Thù",
        "meaning": "Tay cầm chày/búa",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Thanh\" (Khánh đá phát tiếng), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "聲"
    ]
  },
  "耳": {
    "symbol": "耳",
    "hanViet": "Nhĩ",
    "pinyin": "ěr",
    "meaning": "Cái tai",
    "isRadical": true,
    "mainRadical": "耳",
    "totalStrokes": 6,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Nhĩ — Cái tai), xuất hiện trong 6 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "聲",
      "耳",
      "聾",
      "職",
      "叢",
      "聽"
    ]
  },
  "米": {
    "symbol": "米",
    "hanViet": "Mễ",
    "pinyin": "mǐ",
    "meaning": "Hạt gạo",
    "isRadical": true,
    "mainRadical": "米",
    "totalStrokes": 6,
    "lucThu": "Tượng hình",
    "ids": "⿻丷木",
    "subComponents": [
      {
        "symbol": "丷",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      },
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Mễ — Hạt gạo), xuất hiện trong 3 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "精",
      "料",
      "糜"
    ]
  },
  "青": {
    "symbol": "青",
    "hanViet": "Thanh",
    "pinyin": "qīng",
    "meaning": "Màu xanh trong",
    "isRadical": true,
    "mainRadical": "青",
    "totalStrokes": 8,
    "ids": "⿱龶月",
    "subComponents": [
      {
        "symbol": "龶",
        "hanViet": "Thanh (đầu)",
        "meaning": "Mầm cây vươn trên",
        "isRadical": false
      },
      {
        "symbol": "月",
        "hanViet": "Nguyệt",
        "meaning": "Mặt trăng (hoặc biến thể bộ Nhục – thịt)",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Thanh — Màu xanh trong), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "精",
      "清"
    ]
  },
  "隹": {
    "symbol": "隹",
    "hanViet": "Chuy",
    "pinyin": "zhuī",
    "meaning": "Chim đuôi ngắn",
    "isRadical": true,
    "mainRadical": "隹",
    "totalStrokes": 8,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Chuy — Chim đuôi ngắn), xuất hiện trong 7 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "進",
      "唯",
      "難",
      "誰",
      "離",
      "焦",
      "椎"
    ]
  },
  "艹": {
    "symbol": "艹",
    "hanViet": "Thảo",
    "pinyin": "cǎo",
    "meaning": "Cây cỏ",
    "isRadical": true,
    "mainRadical": "艹",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "ids": "⿻十丨",
    "subComponents": [
      {
        "symbol": "十",
        "hanViet": "Thập",
        "meaning": "Số mười, tròn đủ",
        "isRadical": true
      },
      {
        "symbol": "丨",
        "hanViet": "Sổ",
        "meaning": "Nét sổ thẳng đứng",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Thảo — Cây cỏ), xuất hiện trong 11 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "菩",
      "薩",
      "草",
      "茫",
      "萬",
      "著",
      "花",
      "夢",
      "若",
      "藥",
      "落"
    ]
  },
  "咅": {
    "symbol": "咅",
    "hanViet": "Phủ / Thối",
    "pinyin": "pǒu / tòu",
    "meaning": "Khạc ra, nhổ ra (thành phần chữ Bồ 菩)",
    "isRadical": false,
    "mainRadical": "口",
    "totalStrokes": 8,
    "ids": "⿱立口",
    "subComponents": [
      {
        "symbol": "立",
        "hanViet": "Lập",
        "meaning": "Đứng vững",
        "isRadical": true
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Phẫu\" (Khạc ra / phần chữ Bồ), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "菩"
    ]
  },
  "隡": {
    "symbol": "隡",
    "hanViet": "Tát",
    "pinyin": "sa",
    "meaning": "Phần âm chữ Tát",
    "isRadical": false,
    "mainRadical": "阜",
    "totalStrokes": 13,
    "ids": "⿰阝産",
    "subComponents": [
      {
        "symbol": "阝",
        "hanViet": "Phụ",
        "meaning": "Đồi đất (阝 bên trái)",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Tát\" (Phần âm chữ Tát), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "薩"
    ]
  },
  "麻": {
    "symbol": "麻",
    "hanViet": "Ma",
    "pinyin": "má",
    "meaning": "Cây gai, vừng",
    "isRadical": true,
    "mainRadical": "麻",
    "totalStrokes": 11,
    "lucThu": "Hội ý",
    "ids": "⿸广林",
    "subComponents": [
      {
        "symbol": "广",
        "hanViet": "Nghiễm",
        "meaning": "Mái hiên nhà",
        "isRadical": true
      },
      {
        "symbol": "林",
        "hanViet": "Lâm",
        "meaning": "Rừng hai cây",
        "isRadical": false
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Ma — Cây gai, vừng), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "摩",
      "糜"
    ]
  },
  "手": {
    "symbol": "手",
    "hanViet": "Thủ",
    "pinyin": "shǒu",
    "meaning": "Bàn tay",
    "isRadical": true,
    "mainRadical": "手",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Thủ — Bàn tay), xuất hiện trong 4 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "摩",
      "拜",
      "看",
      "攣"
    ]
  },
  "言": {
    "symbol": "言",
    "hanViet": "Ngôn",
    "pinyin": "yán",
    "meaning": "Lời nói",
    "isRadical": true,
    "mainRadical": "言",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿱亠⿱二口",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Ngôn — Lời nói), xuất hiện trong 17 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "訶",
      "警",
      "諷",
      "誦",
      "言",
      "談",
      "罰",
      "諫",
      "語",
      "譬",
      "諸",
      "誠",
      "諦",
      "託",
      "誰",
      "證",
      "調"
    ]
  },
  "昜": {
    "symbol": "昜",
    "hanViet": "Dương",
    "pinyin": "yáng",
    "meaning": "Ánh mặt trời vươn lên trên đường chân trời tỏa tia sáng",
    "isRadical": false,
    "mainRadical": "日",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿱旦勿",
    "subComponents": [
      {
        "symbol": "旦",
        "hanViet": "Đán",
        "meaning": "Bình minh, mặt trời mọc trên đường chân trời",
        "isRadical": false
      },
      {
        "symbol": "勿",
        "hanViet": "Vật",
        "meaning": "Chớ, đừng",
        "isRadical": false
      }
    ],
    "memoryHint": "Trên là bình minh Đán (旦 = mặt trời 日 trên đường chân trời 一), dưới là tia nắng tỏa xuống (勿) → ánh sáng rực rỡ (gặp trong 暘 Dương cốc, 陽 Tịch dương).",
    "usedInChars": [
      "暘",
      "陽"
    ]
  },
  "爿": {
    "symbol": "爿",
    "hanViet": "Tường",
    "pinyin": "qiáng",
    "meaning": "Mảnh gỗ, cái giường",
    "isRadical": true,
    "mainRadical": "爿",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "ids": "⿹丩厂",
    "subComponents": [
      {
        "symbol": "厂",
        "hanViet": "Hán",
        "meaning": "Sườn non, vách đá",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Tường — Mảnh gỗ, cái giường), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "將"
    ]
  },
  "夕": {
    "symbol": "夕",
    "hanViet": "Tịch",
    "pinyin": "xī",
    "meaning": "Chiều tối, khuya",
    "isRadical": true,
    "mainRadical": "夕",
    "totalStrokes": 3,
    "lucThu": "Tượng hình",
    "ids": "⿻勹丶",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Tịch — Chiều tối, khuya), xuất hiện trong 7 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "將",
      "夜",
      "外",
      "夕",
      "多",
      "夢",
      "名"
    ]
  },
  "寸": {
    "symbol": "寸",
    "hanViet": "Thốn",
    "pinyin": "cùn",
    "meaning": "Tấc, gang tay, phép tắc",
    "isRadical": true,
    "mainRadical": "寸",
    "totalStrokes": 3,
    "lucThu": "Hội ý",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Thốn — Tấc, gang tay, phép tắc), xuất hiện trong 5 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "將",
      "專",
      "得",
      "對",
      "寸"
    ]
  },
  "启": {
    "symbol": "启",
    "hanViet": "Khải",
    "pinyin": "qǐ",
    "meaning": "Mở cửa",
    "isRadical": false,
    "mainRadical": "口",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿸户口",
    "subComponents": [
      {
        "symbol": "户",
        "hanViet": "Hộ",
        "meaning": "Cánh cửa",
        "isRadical": true
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Khải\" (Mở cửa), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "啟"
    ]
  },
  "氵": {
    "symbol": "氵",
    "hanViet": "Thủy",
    "pinyin": "shuǐ",
    "meaning": "Nước",
    "isRadical": true,
    "mainRadical": "水",
    "totalStrokes": 3,
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Thủy — Nước), xuất hiện trong 19 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "漫",
      "淨",
      "清",
      "潔",
      "淳",
      "況",
      "決",
      "法",
      "溪",
      "溈",
      "洗",
      "沈",
      "流",
      "涅",
      "洪",
      "涼",
      "漸",
      "減",
      "滅"
    ]
  },
  "曼": {
    "symbol": "曼",
    "hanViet": "Mạn",
    "pinyin": "màn",
    "meaning": "Kéo dài, mềm mại",
    "isRadical": false,
    "mainRadical": "曰",
    "totalStrokes": 11,
    "lucThu": "Hội ý",
    "ids": "⿱日⿱罒又",
    "subComponents": [
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      },
      {
        "symbol": "罒",
        "hanViet": "Võng",
        "meaning": "Tấm lưới",
        "isRadical": true
      },
      {
        "symbol": "又",
        "hanViet": "Hựu",
        "meaning": "Bàn tay phải",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Mạn\" (Kéo dài, mềm mại), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "漫"
    ]
  },
  "黑": {
    "symbol": "黑",
    "hanViet": "Hắc",
    "pinyin": "hēi",
    "meaning": "Màu đen, tối tăm",
    "isRadical": true,
    "mainRadical": "黑",
    "totalStrokes": 12,
    "lucThu": "Hội ý",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Hắc — Màu đen, tối tăm), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "黑",
      "默"
    ]
  },
  "也": {
    "symbol": "也",
    "hanViet": "Dã",
    "pinyin": "yě",
    "meaning": "Trợ từ khẳng định",
    "isRadical": false,
    "mainRadical": "乙",
    "totalStrokes": 3,
    "memoryHint": "Thành phần cấu tạo \"Dã\" (Trợ từ khẳng định), xuất hiện trong 2 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "地",
      "他"
    ]
  },
  "門": {
    "symbol": "門",
    "hanViet": "Môn",
    "pinyin": "mén",
    "meaning": "Cổng hai cánh",
    "isRadical": true,
    "mainRadical": "門",
    "totalStrokes": 8,
    "lucThu": "Tượng hình",
    "ids": "⿰𠁣𠃛",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Môn — Cổng hai cánh), xuất hiện trong 3 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "開",
      "門",
      "間"
    ]
  },
  "开": {
    "symbol": "开",
    "hanViet": "Khai",
    "pinyin": "kāi",
    "meaning": "Mở then cửa",
    "isRadical": false,
    "mainRadical": "廾",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿱一廾",
    "subComponents": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "廾",
        "hanViet": "Củng",
        "meaning": "Chắp hai tay",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Khai\" (Mở then cửa), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "開"
    ]
  },
  "角": {
    "symbol": "角",
    "hanViet": "Giác",
    "pinyin": "jiǎo",
    "meaning": "Cái sừng",
    "isRadical": true,
    "mainRadical": "角",
    "totalStrokes": 7,
    "lucThu": "Tượng hình",
    "ids": "⿱⺈用",
    "subComponents": [
      {
        "symbol": "⺈",
        "hanViet": "Đao (đầu)",
        "meaning": "Biến thể đầu bộ Đao / dáng người cúi",
        "isRadical": false
      },
      {
        "symbol": "用",
        "hanViet": "Dụng",
        "meaning": "Dùng, công dụng",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Giác — Cái sừng), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "觸"
    ]
  },
  "蜀": {
    "symbol": "蜀",
    "hanViet": "Thục",
    "pinyin": "shǔ",
    "meaning": "Con sâu bướm",
    "isRadical": false,
    "mainRadical": "虫",
    "totalStrokes": 13,
    "ids": "⿱罒⿹勹虫",
    "subComponents": [
      {
        "symbol": "罒",
        "hanViet": "Võng",
        "meaning": "Tấm lưới",
        "isRadical": true
      },
      {
        "symbol": "勹",
        "hanViet": "Bao",
        "meaning": "Ôm bọc",
        "isRadical": true
      },
      {
        "symbol": "虫",
        "hanViet": "Trùng",
        "meaning": "Côn trùng, sâu bọ",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Thục\" (Con sâu bướm), xuất hiện trong 2 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "觸",
      "屬"
    ]
  },
  "心": {
    "symbol": "心",
    "hanViet": "Tâm",
    "pinyin": "xīn",
    "meaning": "Trái tim, tấm lòng",
    "isRadical": true,
    "mainRadical": "心",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Tâm — Trái tim, tấm lòng), xuất hiện trong 22 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "心",
      "慇",
      "懃",
      "念",
      "德",
      "意",
      "必",
      "愚",
      "思",
      "志",
      "恐",
      "悉",
      "戀",
      "愍",
      "息",
      "愛",
      "慧",
      "忘",
      "聽",
      "寧",
      "忍",
      "忽"
    ]
  },
  "鹿": {
    "symbol": "鹿",
    "hanViet": "Lộc",
    "pinyin": "lù",
    "meaning": "Con hươu",
    "isRadical": true,
    "mainRadical": "鹿",
    "totalStrokes": 11,
    "lucThu": "Tượng hình",
    "ids": "⿸⿸广⿻コ⿰丨丨比",
    "subComponents": [
      {
        "symbol": "广",
        "hanViet": "Nghiễm",
        "meaning": "Mái hiên nhà",
        "isRadical": true
      },
      {
        "symbol": "丨",
        "hanViet": "Sổ",
        "meaning": "Nét sổ thẳng đứng",
        "isRadical": true
      },
      {
        "symbol": "比",
        "hanViet": "Tỷ",
        "meaning": "So sánh",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Lộc — Con hươu), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "塵"
    ]
  },
  "竞": {
    "symbol": "竞",
    "hanViet": "Cạnh",
    "pinyin": "jìng",
    "meaning": "Tranh đua",
    "isRadical": false,
    "mainRadical": "立",
    "totalStrokes": 10,
    "lucThu": "Hội ý",
    "ids": "⿱立兄",
    "subComponents": [
      {
        "symbol": "立",
        "hanViet": "Lập",
        "meaning": "Đứng vững",
        "isRadical": true
      },
      {
        "symbol": "兄",
        "hanViet": "Huynh",
        "meaning": "Người anh",
        "isRadical": false
      }
    ],
    "memoryHint": "Chữ thành phần \"Cạnh\" (Tranh đua), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "競"
    ]
  },
  "走": {
    "symbol": "走",
    "hanViet": "Tẩu",
    "pinyin": "zǒu",
    "meaning": "Chạy, bước tới",
    "isRadical": true,
    "mainRadical": "走",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿱土止",
    "subComponents": [
      {
        "symbol": "土",
        "hanViet": "Thổ",
        "meaning": "Đất",
        "isRadical": true
      },
      {
        "symbol": "止",
        "hanViet": "Chỉ",
        "meaning": "Bàn chân tạm dừng",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Tẩu — Chạy, bước tới), xuất hiện trong 3 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "起",
      "赴",
      "趣"
    ]
  },
  "己": {
    "symbol": "己",
    "hanViet": "Kỷ",
    "pinyin": "jǐ",
    "meaning": "Dây thừng / tự mình",
    "isRadical": true,
    "mainRadical": "己",
    "totalStrokes": 3,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Kỷ — Dây thừng / tự mình), xuất hiện trong 3 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "起",
      "己",
      "已"
    ]
  },
  "目": {
    "symbol": "目",
    "hanViet": "Mục",
    "pinyin": "mù",
    "meaning": "Con mắt",
    "isRadical": true,
    "mainRadical": "目",
    "totalStrokes": 5,
    "lucThu": "Tượng hình",
    "ids": "⿴口二",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Mục — Con mắt), xuất hiện trong 9 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "眩",
      "目",
      "相",
      "看",
      "省",
      "眾",
      "見",
      "眼",
      "具"
    ]
  },
  "玄": {
    "symbol": "玄",
    "hanViet": "Huyền",
    "pinyin": "xuán",
    "meaning": "Màu đen huyền, sâu kín",
    "isRadical": true,
    "mainRadical": "玄",
    "totalStrokes": 5,
    "ids": "⿱亠幺",
    "subComponents": [
      {
        "symbol": "亠",
        "hanViet": "Đầu",
        "meaning": "Nét chấm đầu trên cùng",
        "isRadical": true
      },
      {
        "symbol": "幺",
        "hanViet": "Yêu",
        "meaning": "Nhỏ bé, sợi tơ nhỏ",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Huyền — Màu đen huyền, sâu kín), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "眩"
    ]
  },
  "⺈": {
    "symbol": "⺈",
    "hanViet": "Đao (đầu)",
    "meaning": "Biến thể đầu bộ Đao / dáng người cúi",
    "isRadical": false,
    "mainRadical": "⺈",
    "totalStrokes": 2,
    "memoryHint": "Thành phần cấu tạo \"Đao (đầu)\" (Biến thể đầu bộ Đao / dáng người cúi), xuất hiện trong 3 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "色",
      "負",
      "魚"
    ]
  },
  "巴": {
    "symbol": "巴",
    "hanViet": "Ba",
    "pinyin": "bā",
    "meaning": "Con trăn / bám víu",
    "isRadical": false,
    "mainRadical": "己",
    "totalStrokes": 4,
    "memoryHint": "Thành phần cấu tạo \"Ba\" (Con trăn / bám víu), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "色"
    ]
  },
  "爫": {
    "symbol": "爫",
    "hanViet": "Trảo",
    "pinyin": "zhǎo",
    "meaning": "Móng vuốt, bàn tay úp",
    "isRadical": true,
    "mainRadical": "爪",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "ids": "⿱丿𭕄",
    "subComponents": [
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Trảo — Móng vuốt, bàn tay úp), xuất hiện trong 3 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "爭",
      "奚",
      "愛"
    ]
  },
  "扌": {
    "symbol": "扌",
    "hanViet": "Thủ",
    "pinyin": "shǒu",
    "meaning": "Bàn tay",
    "isRadical": true,
    "mainRadical": "手",
    "totalStrokes": 3,
    "lucThu": "Tượng hình",
    "ids": "⿻二亅",
    "subComponents": [
      {
        "symbol": "二",
        "hanViet": "Nhị",
        "meaning": "Số hai",
        "isRadical": true
      },
      {
        "symbol": "亅",
        "hanViet": "Móc",
        "meaning": "Nét sổ móc lên",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Thủ — Bàn tay), xuất hiện trong 13 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "排",
      "抱",
      "接",
      "舉",
      "我",
      "搬",
      "挺",
      "捷",
      "揀",
      "換",
      "按",
      "指",
      "打"
    ]
  },
  "非": {
    "symbol": "非",
    "hanViet": "Phi",
    "pinyin": "fēi",
    "meaning": "Chớ, không phải",
    "isRadical": true,
    "mainRadical": "非",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Phi — Chớ, không phải), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "排",
      "非"
    ]
  },
  "自": {
    "symbol": "自",
    "hanViet": "Tự",
    "pinyin": "zì",
    "meaning": "Tự mình, cái mũi",
    "isRadical": true,
    "mainRadical": "自",
    "totalStrokes": 6,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Tự — Tự mình, cái mũi), xuất hiện trong 3 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "臭",
      "自",
      "息"
    ]
  },
  "犬": {
    "symbol": "犬",
    "hanViet": "Khuyển",
    "pinyin": "quǎn",
    "meaning": "Con chó",
    "isRadical": true,
    "mainRadical": "犬",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "ids": "⿻大丶",
    "subComponents": [
      {
        "symbol": "大",
        "hanViet": "Đại",
        "meaning": "To lớn",
        "isRadical": true
      },
      {
        "symbol": "丶",
        "hanViet": "Chủ",
        "meaning": "Nét chấm đơn",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Khuyển — Con chó), xuất hiện trong 3 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "臭",
      "默",
      "倏"
    ]
  },
  "壳": {
    "symbol": "壳",
    "hanViet": "Xác",
    "pinyin": "ké",
    "meaning": "Cái vỏ cứng",
    "isRadical": false,
    "mainRadical": "士",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿱士冗",
    "subComponents": [
      {
        "symbol": "士",
        "hanViet": "Sỹ",
        "meaning": "Người có học, quan",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Xác\" (Cái vỏ cứng), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "殼"
    ]
  },
  "殳": {
    "symbol": "殳",
    "hanViet": "Thù",
    "pinyin": "shū",
    "meaning": "Tay cầm chày/búa",
    "isRadical": true,
    "mainRadical": "殳",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿱几又",
    "subComponents": [
      {
        "symbol": "几",
        "hanViet": "Kỷ",
        "meaning": "Cái bàn nhỏ, ghế tựa",
        "isRadical": true
      },
      {
        "symbol": "又",
        "hanViet": "Hựu",
        "meaning": "Bàn tay phải",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Thù — Tay cầm chày/búa), xuất hiện trong 4 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "殼",
      "役",
      "般",
      "發"
    ]
  },
  "木": {
    "symbol": "木",
    "hanViet": "Mộc",
    "pinyin": "mù",
    "meaning": "Cây, gỗ",
    "isRadical": true,
    "mainRadical": "木",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "ids": "⿻十八",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Mộc — Cây, gỗ), xuất hiện trong 24 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "木",
      "休",
      "來",
      "業",
      "相",
      "東",
      "未",
      "本",
      "林",
      "柴",
      "榜",
      "樣",
      "樂",
      "末",
      "桑",
      "榆",
      "槃",
      "根",
      "棄",
      "極",
      "棲",
      "床",
      "枕",
      "椎"
    ]
  },
  "今": {
    "symbol": "今",
    "hanViet": "Kim",
    "pinyin": "jīn",
    "meaning": "Nay, hiện tại",
    "isRadical": false,
    "mainRadical": "人",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿱亽㇇",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Kim\" (Nay, hiện tại), đóng vai trò gợi ý hoặc gợi âm trong 3 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "貪",
      "念",
      "吟"
    ]
  },
  "貝": {
    "symbol": "貝",
    "hanViet": "Bối",
    "pinyin": "bèi",
    "meaning": "Tiền vỏ sò, của quý",
    "isRadical": true,
    "mainRadical": "貝",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿱目八",
    "subComponents": [
      {
        "symbol": "目",
        "hanViet": "Mục",
        "meaning": "Con mắt",
        "isRadical": true
      },
      {
        "symbol": "八",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Bối — Tiền vỏ sò, của quý), xuất hiện trong 5 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "貪",
      "則",
      "寶",
      "負",
      "質"
    ]
  },
  "包": {
    "symbol": "包",
    "hanViet": "Bao",
    "pinyin": "bāo",
    "meaning": "Ôm bọc",
    "isRadical": false,
    "mainRadical": "勹",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "ids": "⿹勹巳",
    "subComponents": [
      {
        "symbol": "勹",
        "hanViet": "Bao",
        "meaning": "Ôm bọc",
        "isRadical": true
      },
      {
        "symbol": "巳",
        "hanViet": "Kỷ",
        "meaning": "Dây thừng / tự mình",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Bao\" (Ôm bọc), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "抱"
    ]
  },
  "里": {
    "symbol": "里",
    "hanViet": "Lý",
    "pinyin": "lǐ",
    "meaning": "Làng xóm",
    "isRadical": true,
    "mainRadical": "里",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿱田土",
    "subComponents": [
      {
        "symbol": "田",
        "hanViet": "Điền",
        "meaning": "Ruộng",
        "isRadical": true
      },
      {
        "symbol": "土",
        "hanViet": "Thổ",
        "meaning": "Đất",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Lý — Làng xóm), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "埋",
      "量"
    ]
  },
  "豆": {
    "symbol": "豆",
    "hanViet": "Đậu",
    "pinyin": "dòu",
    "meaning": "Bát đựng đồ thờ, hạt đậu",
    "isRadical": true,
    "mainRadical": "豆",
    "totalStrokes": 7,
    "lucThu": "Tượng hình",
    "ids": "⿳一口⿱丷一",
    "subComponents": [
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
        "symbol": "丷",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Đậu — Bát đựng đồ thờ, hạt đậu), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "頭",
      "豈"
    ]
  },
  "頁": {
    "symbol": "頁",
    "hanViet": "Hiệt",
    "pinyin": "yè",
    "meaning": "Cái đầu",
    "isRadical": true,
    "mainRadical": "頁",
    "totalStrokes": 9,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Hiệt — Cái đầu), xuất hiện trong 6 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "頭",
      "願",
      "須",
      "頃",
      "煩",
      "頌"
    ]
  },
  "原": {
    "symbol": "原",
    "hanViet": "Nguyên",
    "pinyin": "yuán",
    "meaning": "Nguồn suối, căn nguyên",
    "isRadical": false,
    "mainRadical": "厂",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿸厂泉",
    "subComponents": [
      {
        "symbol": "厂",
        "hanViet": "Hán",
        "meaning": "Sườn non, vách đá",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Nguyên\" (Nguồn suối, căn nguyên), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "願"
    ]
  },
  "吉": {
    "symbol": "吉",
    "hanViet": "Cát",
    "pinyin": "jí",
    "meaning": "Tốt lành",
    "isRadical": false,
    "mainRadical": "口",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿱士口",
    "subComponents": [
      {
        "symbol": "士",
        "hanViet": "Sỹ",
        "meaning": "Người có học, quan",
        "isRadical": true
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Cát\" (Tốt lành), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "臺"
    ]
  },
  "冖": {
    "symbol": "冖",
    "hanViet": "Mịch",
    "pinyin": "mì",
    "meaning": "Trùm phủ lên trên",
    "isRadical": true,
    "mainRadical": "冖",
    "totalStrokes": 2,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Mịch — Trùm phủ lên trên), xuất hiện trong 5 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "臺",
      "勞",
      "侵",
      "夢",
      "愛"
    ]
  },
  "至": {
    "symbol": "至",
    "hanViet": "Chí",
    "pinyin": "zhì",
    "meaning": "Đi đến nơi",
    "isRadical": true,
    "mainRadical": "至",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿱⿱一厶土",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Chí — Đi đến nơi), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "臺",
      "至"
    ]
  },
  "殷": {
    "symbol": "殷",
    "hanViet": "Ân",
    "pinyin": "yīn",
    "meaning": "Dồi dào, tha thiết",
    "isRadical": false,
    "mainRadical": "殳",
    "totalStrokes": 10,
    "lucThu": "Hội ý",
    "ids": "⿰㐆殳",
    "subComponents": [
      {
        "symbol": "殳",
        "hanViet": "Thù",
        "meaning": "Tay cầm chày/búa",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Ân\" (Dồi dào, tha thiết), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "慇"
    ]
  },
  "勤": {
    "symbol": "勤",
    "hanViet": "Cần",
    "pinyin": "qín",
    "meaning": "Siêng năng",
    "isRadical": false,
    "mainRadical": "力",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿰堇力",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Cần\" (Siêng năng), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "懃"
    ]
  },
  "叀": {
    "symbol": "叀",
    "hanViet": "Chuyên",
    "pinyin": "zhuān",
    "meaning": "Con thoi quay",
    "isRadical": false,
    "mainRadical": "厶",
    "totalStrokes": 8,
    "ids": "⿱𤰔厶",
    "subComponents": [
      {
        "symbol": "厶",
        "hanViet": "Tư",
        "meaning": "Nét cong, riêng tư",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Chuyên\" (Con thoi quay), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "專"
    ]
  },
  "亠": {
    "symbol": "亠",
    "hanViet": "Đầu",
    "pinyin": "tóu",
    "meaning": "Nét chấm đầu trên cùng",
    "isRadical": true,
    "mainRadical": "亠",
    "totalStrokes": 2,
    "ids": "⿱丶一",
    "subComponents": [
      {
        "symbol": "丶",
        "hanViet": "Chủ",
        "meaning": "Nét chấm đơn",
        "isRadical": true
      },
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Đầu — Nét chấm đầu trên cùng), xuất hiện trong 7 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "六",
      "方",
      "言",
      "夜",
      "亦",
      "棄",
      "文"
    ]
  },
  "冫": {
    "symbol": "冫",
    "hanViet": "Băng",
    "pinyin": "bīng",
    "meaning": "Băng giá, lạnh (2 nét)",
    "isRadical": true,
    "mainRadical": "冫",
    "totalStrokes": 2,
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Băng — Băng giá, lạnh (2 nét)), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "次",
      "凋"
    ]
  },
  "欠": {
    "symbol": "欠",
    "hanViet": "Khiếm",
    "pinyin": "qiàn",
    "meaning": "Thiếu thốn, há miệng",
    "isRadical": true,
    "mainRadical": "欠",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿱⺈人",
    "subComponents": [
      {
        "symbol": "⺈",
        "hanViet": "Đao (đầu)",
        "meaning": "Biến thể đầu bộ Đao / dáng người cúi",
        "isRadical": false
      },
      {
        "symbol": "人",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Khiếm — Thiếu thốn, há miệng), xuất hiện trong 4 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "次",
      "欲",
      "欣",
      "飲"
    ]
  },
  "彳": {
    "symbol": "彳",
    "hanViet": "Xích",
    "pinyin": "chì",
    "meaning": "Bước chân đi",
    "isRadical": true,
    "mainRadical": "彳",
    "totalStrokes": 3,
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Xích — Bước chân đi), xuất hiện trong 12 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "得",
      "德",
      "往",
      "從",
      "微",
      "彼",
      "徑",
      "役",
      "行",
      "待",
      "後",
      "徐"
    ]
  },
  "旦": {
    "symbol": "旦",
    "hanViet": "Đán",
    "pinyin": "dàn",
    "meaning": "Bình minh, mặt trời mọc trên đường chân trời",
    "isRadical": false,
    "mainRadical": "日",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "ids": "⿱日一",
    "subComponents": [
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      },
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Đán\" (Bình minh, mặt trời mọc trên đường chân trời), đóng vai trò gợi ý hoặc gợi âm trong 4 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "得",
      "晝",
      "但",
      "量"
    ]
  },
  "丯": {
    "symbol": "丯",
    "hanViet": "Phong",
    "pinyin": "jiè / fēng",
    "meaning": "Cỏ tốt rậm / vạch khía trên thẻ giao ước (bộ Cổn 丨 + 3 nét)",
    "isRadical": false,
    "mainRadical": "丨",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "ids": "⿻彡丨",
    "subComponents": [
      {
        "symbol": "彡",
        "hanViet": "Sam",
        "meaning": "Bóng, nét trang trí, lông",
        "isRadical": true
      },
      {
        "symbol": "丨",
        "hanViet": "Sổ",
        "meaning": "Nét sổ thẳng đứng",
        "isRadical": true
      }
    ],
    "memoryHint": "Ba nét ngang/phết cắt qua một nét sổ thẳng (丨) như ba vạch khía ghi dấu trên thẻ tre — ghép với Đao (刀) và Đại (大) thành chữ Khế (契).",
    "usedInChars": [
      "契"
    ]
  },
  "刀": {
    "symbol": "刀",
    "hanViet": "Đao",
    "pinyin": "dāo",
    "meaning": "Con dao",
    "isRadical": true,
    "mainRadical": "刀",
    "totalStrokes": 2,
    "ids": "⿹𠃌丿",
    "subComponents": [
      {
        "symbol": "𠃌",
        "hanViet": "Nét gập",
        "meaning": "Nét ngang gập móc",
        "isRadical": false
      },
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Đao — Con dao), xuất hiện trong 4 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "契",
      "分",
      "切",
      "那"
    ]
  },
  "大": {
    "symbol": "大",
    "hanViet": "Đại",
    "pinyin": "dà",
    "meaning": "To lớn",
    "isRadical": true,
    "mainRadical": "大",
    "totalStrokes": 3,
    "lucThu": "Hội ý",
    "ids": "⿻一人",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Đại — To lớn), xuất hiện trong 7 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "大",
      "契",
      "因",
      "夫",
      "失",
      "奚",
      "天"
    ]
  },
  "𠃌": {
    "symbol": "𠃌",
    "hanViet": "Nét gập",
    "meaning": "Nét ngang gập móc",
    "isRadical": false,
    "memoryHint": "Thành phần cấu tạo \"Nét gập\" (Nét ngang gập móc), xuất hiện trong 4 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "方",
      "力",
      "司",
      "幻"
    ],
    "mainRadical": "乙",
    "totalStrokes": 1,
    "pinyin": "gǔn"
  },
  "从": {
    "symbol": "从",
    "hanViet": "Tòng",
    "pinyin": "cóng",
    "meaning": "Hai người đi theo nhau",
    "isRadical": false,
    "mainRadical": "人",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿰人人",
    "subComponents": [
      {
        "symbol": "人",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Tòng\" (Hai người đi theo nhau), đóng vai trò gợi ý hoặc gợi âm trong 3 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "來",
      "坐",
      "從"
    ]
  },
  "广": {
    "symbol": "广",
    "hanViet": "Nghiễm",
    "pinyin": "guǎng",
    "meaning": "Mái hiên nhà",
    "isRadical": true,
    "mainRadical": "广",
    "totalStrokes": 3,
    "lucThu": "Hội ý",
    "ids": "⿱丶厂",
    "subComponents": [
      {
        "symbol": "丶",
        "hanViet": "Chủ",
        "meaning": "Nét chấm đơn",
        "isRadical": true
      },
      {
        "symbol": "厂",
        "hanViet": "Hán",
        "meaning": "Sườn non, vách đá",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Nghiễm — Mái hiên nhà), xuất hiện trong 6 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "庶",
      "廢",
      "庸",
      "平",
      "床",
      "席"
    ]
  },
  "廿": {
    "symbol": "廿",
    "hanViet": "Nhập",
    "pinyin": "niàn",
    "meaning": "Số hai mươi",
    "isRadical": false,
    "mainRadical": "廾",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿻廾一",
    "subComponents": [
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
      }
    ],
    "memoryHint": "Chữ thành phần \"Nhập\" (Số hai mươi), đóng vai trò gợi ý hoặc gợi âm trong 2 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "庶",
      "席"
    ]
  },
  "爭": {
    "symbol": "爭",
    "hanViet": "Tranh",
    "pinyin": "zhēng",
    "meaning": "Giành giật",
    "isRadical": false,
    "mainRadical": "爪",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿱爫⿻彐亅",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Tranh\" (Giành giật), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "淨"
    ]
  },
  "业": {
    "symbol": "业",
    "hanViet": "Nghiệp",
    "pinyin": "yè",
    "meaning": "Giá gỗ / sự nghiệp",
    "isRadical": false,
    "mainRadical": "一",
    "totalStrokes": 5,
    "memoryHint": "Thành phần cấu tạo \"Nghiệp\" (Giá gỗ / sự nghiệp), xuất hiện trong 2 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "業",
      "對"
    ]
  },
  "𦍎": {
    "symbol": "𦍎",
    "hanViet": "Dương",
    "meaning": "Biến thể đầu bộ Dương",
    "isRadical": false,
    "ids": "⿱䒑未",
    "subComponents": [
      {
        "symbol": "未",
        "hanViet": "Vị",
        "meaning": "Chưa",
        "isRadical": false
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Dương\" (Biến thể đầu bộ Dương), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "業"
    ],
    "mainRadical": "羊",
    "totalStrokes": 8
  },
  "敬": {
    "symbol": "敬",
    "hanViet": "Kính",
    "pinyin": "jìng",
    "meaning": "Cung kính, nghiêm cẩn tự răn",
    "isRadical": false,
    "mainRadical": "攴",
    "totalStrokes": 13,
    "lucThu": "Hội ý",
    "ids": "⿰苟攵",
    "subComponents": [
      {
        "symbol": "攵",
        "hanViet": "Phốc",
        "meaning": "Tay cầm roi đánh nhẹ, giáo hóa",
        "isRadical": true
      }
    ],
    "memoryHint": "Ghép với bộ Ngôn (言 — lời nói) tạo thành chữ Cảnh (警 — dùng lời nghiêm kính để răn nhắc, Cảnh sách).",
    "usedInChars": [
      "警"
    ]
  },
  "⺮": {
    "symbol": "⺮",
    "hanViet": "Trúc",
    "pinyin": "zhú",
    "meaning": "Cây tre",
    "isRadical": true,
    "mainRadical": "⺮",
    "totalStrokes": 6,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Trúc — Cây tre), xuất hiện trong 3 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "策",
      "筋",
      "籌"
    ]
  },
  "朿": {
    "symbol": "朿",
    "hanViet": "Thứ",
    "pinyin": "cì",
    "meaning": "Gai nhọn",
    "isRadical": false,
    "mainRadical": "木",
    "totalStrokes": 6,
    "ids": "⿻木冂",
    "subComponents": [
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      },
      {
        "symbol": "冂",
        "hanViet": "Quynh",
        "meaning": "Vây ba phía bên ngoài",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Thứ\" (Gai nhọn), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "策"
    ]
  },
  "罒": {
    "symbol": "罒",
    "hanViet": "Võng",
    "pinyin": "wǎng",
    "meaning": "Tấm lưới",
    "isRadical": true,
    "mainRadical": "网",
    "totalStrokes": 5,
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Võng — Tấm lưới), xuất hiện trong 5 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "德",
      "罰",
      "眾",
      "夢",
      "聽"
    ]
  },
  "厶": {
    "symbol": "厶",
    "hanViet": "Tư",
    "pinyin": "sī",
    "meaning": "Nét cong, riêng tư",
    "isRadical": true,
    "mainRadical": "厶",
    "totalStrokes": 2,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Tư — Nét cong, riêng tư), xuất hiện trong 10 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "云",
      "去",
      "矣",
      "至",
      "私",
      "牟",
      "能",
      "參",
      "棄",
      "強"
    ]
  },
  "谷": {
    "symbol": "谷",
    "hanViet": "Cốc",
    "pinyin": "gǔ",
    "meaning": "Thung lũng",
    "isRadical": true,
    "mainRadical": "谷",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿱八⿱人口",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Cốc — Thung lũng), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "谷",
      "欲"
    ]
  },
  "攸": {
    "symbol": "攸",
    "hanViet": "Du",
    "pinyin": "yōu",
    "meaning": "Dòng chảy thông suốt",
    "isRadical": false,
    "mainRadical": "攴",
    "totalStrokes": 7,
    "ids": "⿲亻丨攵",
    "subComponents": [
      {
        "symbol": "亻",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "丨",
        "hanViet": "Sổ",
        "meaning": "Nét sổ thẳng đứng",
        "isRadical": true
      },
      {
        "symbol": "攵",
        "hanViet": "Phốc",
        "meaning": "Tay cầm roi đánh nhẹ, giáo hóa",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Du\" (Dòng chảy thông suốt), xuất hiện trong 2 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "修",
      "倏"
    ]
  },
  "彡": {
    "symbol": "彡",
    "hanViet": "Sam",
    "pinyin": "shān",
    "meaning": "Bóng, nét trang trí, lông",
    "isRadical": true,
    "mainRadical": "彡",
    "totalStrokes": 3,
    "lucThu": "Tượng hình",
    "ids": "⿳丿丿丿",
    "subComponents": [
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Sam — Bóng, nét trang trí, lông), xuất hiện trong 3 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "修",
      "須",
      "參"
    ]
  },
  "皀": {
    "symbol": "皀",
    "hanViet": "Tấp",
    "pinyin": "jí / bī",
    "meaning": "Mùi thơm của ngũ cốc khi chín (bộ Bạch 白 + 2 nét; tránh nhầm với 皂 Tạo)",
    "isRadical": false,
    "mainRadical": "白",
    "totalStrokes": 7,
    "lucThu": "Tượng hình",
    "ids": "⿱白匕",
    "subComponents": [
      {
        "symbol": "白",
        "hanViet": "Bạch",
        "meaning": "Màu trắng, trong sáng",
        "isRadical": true
      },
      {
        "symbol": "匕",
        "hanViet": "Bỉ",
        "meaning": "Cái thìa, cái môi",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ Tấp (皀 = trên là Bạch 白, dưới là Bỉ 匕 — tổng 7 nét, bộ Bạch + 2 nét), nghĩa gốc trong Thuyết Văn là mùi thơm của hạt ngũ cốc khi chín; xuất hiện ở vế trái chữ 既 (Ký — ăn xong quay đi) và 即 (Tức — ngồi ngay bên bát cơm). Tránh nhầm với chữ 皂 (Tạo).",
    "usedInChars": [
      "既",
      "即"
    ]
  },
  "旡": {
    "symbol": "旡",
    "hanViet": "Vô / Ký",
    "pinyin": "jì / wú",
    "meaning": "Biến thể bộ Vô (无); đứng riêng đọc Ký nghĩa là nghẹn hơi không nuốt thêm được",
    "isRadical": true,
    "mainRadical": "无",
    "totalStrokes": 4,
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Vô — Không có), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "既"
    ]
  },
  "絜": {
    "symbol": "絜",
    "hanViet": "Khiết",
    "pinyin": "jié",
    "meaning": "Dây đo / sạch sẽ",
    "isRadical": false,
    "mainRadical": "糸",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿱㓞糸",
    "subComponents": [
      {
        "symbol": "糸",
        "hanViet": "Mịch",
        "meaning": "Sợi tơ, nối liền",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Khiết\" (Dây đo / sạch sẽ), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "潔"
    ]
  },
  "丁": {
    "symbol": "丁",
    "hanViet": "Đinh",
    "pinyin": "dīng",
    "meaning": "Cây đinh, chữ Đinh",
    "isRadical": false,
    "mainRadical": "一",
    "totalStrokes": 2,
    "lucThu": "Tượng hình",
    "ids": "一",
    "subComponents": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Đinh\" (Cây đinh, chữ Đinh), đóng vai trò gợi ý hoặc gợi âm trong 4 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "可",
      "成",
      "寧",
      "打"
    ]
  },
  "戈": {
    "symbol": "戈",
    "hanViet": "Qua",
    "pinyin": "gē",
    "meaning": "Cây đòng, binh khí",
    "isRadical": true,
    "mainRadical": "戈",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "ids": "⿻弋丿",
    "subComponents": [
      {
        "symbol": "弋",
        "hanViet": "Dực",
        "meaning": "Cọc trâu, mũi tên buộc dây",
        "isRadical": true
      },
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Qua — Cây đòng, binh khí), xuất hiện trong 4 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "成",
      "我",
      "或",
      "戰"
    ]
  },
  "享": {
    "symbol": "享",
    "hanViet": "Hưởng",
    "pinyin": "xiǎng",
    "meaning": "Dâng lễ, hưởng thụ",
    "isRadical": false,
    "mainRadical": "亠",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿳亠口子",
    "subComponents": [
      {
        "symbol": "亠",
        "hanViet": "Đầu",
        "meaning": "Nét chấm đầu trên cùng",
        "isRadical": true
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      },
      {
        "symbol": "子",
        "hanViet": "Tử",
        "meaning": "Con",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Hưởng\" (Dâng lễ, hưởng thụ), đóng vai trò gợi ý hoặc gợi âm trong 2 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "淳",
      "孰"
    ]
  },
  "囗": {
    "symbol": "囗",
    "hanViet": "Vi",
    "pinyin": "wéi",
    "meaning": "Vây kín bốn phía",
    "isRadical": true,
    "mainRadical": "囗",
    "totalStrokes": 3,
    "ids": "⿱冂一",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Vi — Vây kín bốn phía), xuất hiện trong 3 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "因",
      "西",
      "四"
    ]
  },
  "古": {
    "symbol": "古",
    "hanViet": "Cổ",
    "pinyin": "gǔ",
    "meaning": "Xưa cũ",
    "isRadical": false,
    "mainRadical": "口",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "ids": "⿱十口",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Cổ\" (Xưa cũ), đóng vai trò gợi ý hoặc gợi âm trong 3 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "故",
      "胡",
      "怙"
    ]
  },
  "仒": {
    "symbol": "仒",
    "hanViet": "Băng",
    "meaning": "Hai nét lạnh",
    "isRadical": false,
    "ids": "⿱人⺀",
    "subComponents": [
      {
        "symbol": "人",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Băng\" (Hai nét lạnh), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "於"
    ],
    "mainRadical": "人",
    "totalStrokes": 4,
    "pinyin": "bīng"
  },
  "丨": {
    "symbol": "丨",
    "hanViet": "Sổ",
    "pinyin": "shù",
    "meaning": "Nét sổ thẳng đứng",
    "isRadical": true,
    "mainRadical": "丨",
    "totalStrokes": 1,
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Sổ — Nét sổ thẳng đứng), xuất hiện trong 5 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "中",
      "曲",
      "用",
      "山",
      "十"
    ]
  },
  "堇": {
    "symbol": "堇",
    "hanViet": "Cận",
    "pinyin": "jǐn",
    "meaning": "Đất sét / rau cận",
    "isRadical": false,
    "mainRadical": "土",
    "totalStrokes": 11,
    "lucThu": "Hội ý",
    "ids": "⿱黄土",
    "subComponents": [
      {
        "symbol": "土",
        "hanViet": "Thổ",
        "meaning": "Đất",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Cận\" (Đất sét / rau cận), đóng vai trò gợi ý hoặc gợi âm trong 2 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "勤",
      "難"
    ]
  },
  "力": {
    "symbol": "力",
    "hanViet": "Lực",
    "pinyin": "lì",
    "meaning": "Sức khỏe, cố gắng",
    "isRadical": true,
    "mainRadical": "力",
    "totalStrokes": 2,
    "lucThu": "Hội ý",
    "ids": "⿻丿𠃌",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Lực — Sức khỏe, cố gắng), xuất hiện trong 11 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "勤",
      "辦",
      "功",
      "勵",
      "務",
      "力",
      "勞",
      "劫",
      "男",
      "勝",
      "努"
    ]
  },
  "身": {
    "symbol": "身",
    "hanViet": "Thân",
    "pinyin": "shēn",
    "meaning": "Thân mình",
    "isRadical": true,
    "mainRadical": "身",
    "totalStrokes": 7,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Thân — Thân mình), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "身"
    ]
  },
  "音": {
    "symbol": "音",
    "hanViet": "Âm",
    "pinyin": "yīn",
    "meaning": "Âm thanh, tiếng vang",
    "isRadical": true,
    "mainRadical": "音",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿱立日",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Âm — Âm thanh, tiếng vang), xuất hiện trong 4 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "意",
      "暗",
      "竟",
      "音"
    ]
  },
  "刂": {
    "symbol": "刂",
    "hanViet": "Đao",
    "pinyin": "dāo",
    "meaning": "Con dao",
    "isRadical": true,
    "mainRadical": "刀",
    "totalStrokes": 2,
    "ids": "⿰丨亅",
    "subComponents": [
      {
        "symbol": "丨",
        "hanViet": "Sổ",
        "meaning": "Nét sổ thẳng đứng",
        "isRadical": true
      },
      {
        "symbol": "亅",
        "hanViet": "Móc",
        "meaning": "Nét sổ móc lên",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Đao — Con dao), xuất hiện trong 7 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "則",
      "前",
      "罰",
      "刻",
      "利",
      "別",
      "剎"
    ]
  },
  "礻": {
    "symbol": "礻",
    "hanViet": "Thị",
    "pinyin": "shì",
    "meaning": "Bàn thờ cúng tổ tiên, lễ nghi",
    "isRadical": true,
    "mainRadical": "示",
    "totalStrokes": 5,
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Thị — Bàn thờ cúng tổ tiên, lễ nghi), xuất hiện trong 5 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "禪",
      "禮",
      "神",
      "祖",
      "祇"
    ]
  },
  "單": {
    "symbol": "單",
    "hanViet": "Đơn",
    "pinyin": "dān",
    "meaning": "Đơn thuần, chiếc khiên",
    "isRadical": false,
    "mainRadical": "口",
    "totalStrokes": 12,
    "ids": "⿱吅⿻甲一",
    "subComponents": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Đơn\" (Đơn thuần, chiếc khiên), xuất hiện trong 3 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "禪",
      "戰",
      "憚"
    ]
  },
  "豊": {
    "symbol": "豊",
    "hanViet": "Lễ",
    "pinyin": "lǐ",
    "meaning": "Chiếc bát thờ cổ đựng đầy lễ vật tế tự",
    "isRadical": false,
    "mainRadical": "豆",
    "totalStrokes": 13,
    "lucThu": "Tượng hình",
    "ids": "⿱曲豆",
    "subComponents": [
      {
        "symbol": "曲",
        "hanViet": "Khúc",
        "meaning": "Cong uốn, giỏ tre",
        "isRadical": false
      },
      {
        "symbol": "豆",
        "hanViet": "Đậu",
        "meaning": "Bát đựng đồ thờ, hạt đậu",
        "isRadical": true
      }
    ],
    "memoryHint": "Trên là hai nhánh ngọc lễ vật (曲), dưới là bát thờ Đậu (豆) — chính là chữ gốc của chữ Lễ (禮 = 礻 + 豊).",
    "usedInChars": [
      "禮"
    ]
  },
  "風": {
    "symbol": "風",
    "hanViet": "Phong",
    "pinyin": "fēng",
    "meaning": "Gió",
    "isRadical": true,
    "mainRadical": "風",
    "totalStrokes": 9,
    "ids": "⿵几虫",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Phong — Gió), xuất hiện trong 3 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "諷",
      "飄",
      "風"
    ]
  },
  "甬": {
    "symbol": "甬",
    "hanViet": "Dũng",
    "pinyin": "yǒng",
    "meaning": "Ống thông suốt, nụ hoa",
    "isRadical": false,
    "mainRadical": "用",
    "totalStrokes": 7,
    "lucThu": "Hình thanh",
    "ids": "⿱龴用",
    "subComponents": [
      {
        "symbol": "龴",
        "hanViet": "Nét gập",
        "meaning": "Đầu nét chữ Mâu/Dũng",
        "isRadical": false
      },
      {
        "symbol": "用",
        "hanViet": "Dụng",
        "meaning": "Dùng, công dụng",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Dũng\" (Ống thông suốt, nụ hoa), xuất hiện trong 3 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "誦",
      "痛",
      "通"
    ]
  },
  "糹": {
    "symbol": "糹",
    "hanViet": "Mịch",
    "pinyin": "sī",
    "meaning": "Sợi tơ, nối liền",
    "isRadical": true,
    "mainRadical": "糸",
    "totalStrokes": 6,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Mịch — Sợi tơ, nối liền), xuất hiện trong 10 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "繼",
      "約",
      "緣",
      "終",
      "縮",
      "緇",
      "細",
      "續",
      "縱",
      "纔"
    ]
  },
  "㡭": {
    "symbol": "㡭",
    "hanViet": "Kế",
    "pinyin": "jì",
    "meaning": "Nối sợi tơ",
    "isRadical": false,
    "mainRadical": "幺",
    "totalStrokes": 14,
    "lucThu": "Hội ý",
    "ids": "⿱𢆸𢆸",
    "memoryHint": "Chữ thành phần \"Kế\" (Nối sợi tơ), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "繼"
    ]
  },
  "女": {
    "symbol": "女",
    "hanViet": "Nữ",
    "pinyin": "nǚ",
    "meaning": "Người phụ nữ",
    "isRadical": true,
    "mainRadical": "女",
    "totalStrokes": 3,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Nữ — Người phụ nữ), xuất hiện trong 4 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "如",
      "要",
      "安",
      "女"
    ]
  },
  "疋": {
    "symbol": "疋",
    "hanViet": "Sơ",
    "pinyin": "pǐ",
    "meaning": "Tấm vải, bàn chân",
    "isRadical": true,
    "mainRadical": "疋",
    "totalStrokes": 5,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Sơ — Tấm vải, bàn chân), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "是",
      "疑"
    ]
  },
  "聿": {
    "symbol": "聿",
    "hanViet": "Duật",
    "pinyin": "yù",
    "meaning": "Cây bút viết",
    "isRadical": true,
    "mainRadical": "聿",
    "totalStrokes": 6,
    "lucThu": "Tượng hình",
    "ids": "⿻肀二",
    "subComponents": [
      {
        "symbol": "二",
        "hanViet": "Nhị",
        "meaning": "Số hai",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Duật — Cây bút viết), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "晝",
      "盡"
    ]
  },
  "故": {
    "symbol": "故",
    "hanViet": "Cố",
    "pinyin": "gù",
    "meaning": "Nguyên cớ, xưa",
    "isRadical": false,
    "mainRadical": "攴",
    "totalStrokes": 9,
    "lucThu": "Hình thanh",
    "ids": "⿰古攵",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Cố\" (Nguyên cớ, xưa), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "做"
    ]
  },
  "卩": {
    "symbol": "卩",
    "hanViet": "Tiết",
    "pinyin": "jié",
    "meaning": "Đốt tre, ấn tín (2 nét)",
    "isRadical": true,
    "mainRadical": "卩",
    "totalStrokes": 2,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Tiết — Đốt tre, ấn tín (2 nét)), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "即",
      "服"
    ]
  },
  "王": {
    "symbol": "王",
    "hanViet": "Ngọc",
    "pinyin": "wáng",
    "meaning": "Đá quý",
    "isRadical": true,
    "mainRadical": "玉",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿱一土",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Ngọc — Đá quý), xuất hiện trong 4 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "現",
      "主",
      "聽",
      "王"
    ]
  },
  "刖": {
    "symbol": "刖",
    "hanViet": "Ngoạt",
    "pinyin": "yuè",
    "meaning": "Chặt chân (hình phạt cổ)",
    "isRadical": false,
    "mainRadical": "刀",
    "totalStrokes": 6,
    "lucThu": "Hình thanh",
    "ids": "⿰月刂",
    "subComponents": [
      {
        "symbol": "月",
        "hanViet": "Nguyệt",
        "meaning": "Mặt trăng (hoặc biến thể bộ Nhục – thịt)",
        "isRadical": true
      },
      {
        "symbol": "刂",
        "hanViet": "Đao",
        "meaning": "Con dao",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Nguyệt\" (Thuyền / chặt chân), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "前"
    ]
  },
  "未": {
    "symbol": "未",
    "hanViet": "Vị",
    "pinyin": "wèi",
    "meaning": "Chưa",
    "isRadical": false,
    "mainRadical": "木",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "ids": "⿻一木",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Vị\" (Chưa), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "昧"
    ]
  },
  "辛": {
    "symbol": "辛",
    "hanViet": "Tân",
    "pinyin": "xīn",
    "meaning": "Dao hành hình, cay đắng",
    "isRadical": true,
    "mainRadical": "辛",
    "totalStrokes": 7,
    "lucThu": "Tượng hình",
    "ids": "⿱立十",
    "subComponents": [
      {
        "symbol": "立",
        "hanViet": "Lập",
        "meaning": "Đứng vững",
        "isRadical": true
      },
      {
        "symbol": "十",
        "hanViet": "Thập",
        "meaning": "Số mười, tròn đủ",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Tân — Dao hành hình, cay đắng), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "辦"
    ]
  },
  "矢": {
    "symbol": "矢",
    "hanViet": "Thỉ",
    "pinyin": "shǐ",
    "meaning": "Mũi tên",
    "isRadical": true,
    "mainRadical": "矢",
    "totalStrokes": 5,
    "lucThu": "Tượng hình",
    "ids": "⿻丿天",
    "subComponents": [
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      },
      {
        "symbol": "天",
        "hanViet": "Thiên",
        "meaning": "Bầu trời, cõi trời",
        "isRadical": false
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Thỉ — Mũi tên), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "矣",
      "知"
    ]
  },
  "卜": {
    "symbol": "卜",
    "hanViet": "Bốc",
    "pinyin": "bo",
    "meaning": "Xem bói",
    "isRadical": true,
    "mainRadical": "卜",
    "totalStrokes": 2,
    "lucThu": "Tượng hình",
    "ids": "⿻丨丶",
    "subComponents": [
      {
        "symbol": "丨",
        "hanViet": "Sổ",
        "meaning": "Nét sổ thẳng đứng",
        "isRadical": true
      },
      {
        "symbol": "丶",
        "hanViet": "Chủ",
        "meaning": "Nét chấm đơn",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Bốc — Xem bói), xuất hiện trong 3 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "外",
      "赴",
      "下"
    ]
  },
  "炎": {
    "symbol": "炎",
    "hanViet": "Viêm",
    "pinyin": "yán",
    "meaning": "Hai ngọn lửa bốc nóng",
    "isRadical": false,
    "mainRadical": "火",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿱火火",
    "subComponents": [
      {
        "symbol": "火",
        "hanViet": "Hỏa",
        "meaning": "Lửa",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Viêm\" (Hai ngọn lửa bốc nóng), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "談"
    ]
  },
  "妾": {
    "symbol": "妾",
    "hanViet": "Thiếp",
    "pinyin": "qiè",
    "meaning": "Người đứng hầu",
    "isRadical": false,
    "mainRadical": "女",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿱辛女",
    "subComponents": [
      {
        "symbol": "辛",
        "hanViet": "Tân",
        "meaning": "Dao hành hình, cay đắng",
        "isRadical": true
      },
      {
        "symbol": "女",
        "hanViet": "Nữ",
        "meaning": "Người phụ nữ",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Thiếp\" (Người đứng hầu), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "接"
    ]
  },
  "羊": {
    "symbol": "羊",
    "hanViet": "Dương",
    "pinyin": "yáng",
    "meaning": "Con dê, cừu",
    "isRadical": true,
    "mainRadical": "羊",
    "totalStrokes": 6,
    "lucThu": "Tượng hình",
    "ids": "⿱䒑⿻二丨",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Dương — Con dê, cừu), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "對",
      "養"
    ]
  },
  "主": {
    "symbol": "主",
    "hanViet": "Chủ",
    "pinyin": "zhǔ",
    "meaning": "Ngọn đèn, người làm chủ",
    "isRadical": false,
    "mainRadical": "丶",
    "totalStrokes": 5,
    "lucThu": "Tượng hình",
    "ids": "⿱丶王",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Chủ\" (Ngọn đèn, người làm chủ), đóng vai trò gợi ý hoặc gợi âm trong 3 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "往",
      "住",
      "駐"
    ]
  },
  "發": {
    "symbol": "發",
    "hanViet": "Phát",
    "pinyin": "fā",
    "meaning": "Phóng ra, khởi phát",
    "isRadical": false,
    "mainRadical": "癶",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿱癶⿰弓殳",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Phát\" (Phóng ra, khởi phát), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "廢"
    ]
  },
  "工": {
    "symbol": "工",
    "hanViet": "Công",
    "pinyin": "gōng",
    "meaning": "Thợ thuyền, công phu",
    "isRadical": true,
    "mainRadical": "工",
    "totalStrokes": 3,
    "lucThu": "Tượng hình",
    "ids": "⿱一丄",
    "subComponents": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Công — Thợ thuyền, công phu), xuất hiện trong 3 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "功",
      "壽",
      "空"
    ]
  },
  "𠂇": {
    "symbol": "𠂇",
    "hanViet": "Tả",
    "meaning": "Bàn tay trái",
    "isRadical": false,
    "memoryHint": "Thành phần cấu tạo \"Tả\" (Bàn tay trái), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "有"
    ],
    "mainRadical": "丿",
    "totalStrokes": 2,
    "pinyin": "zuǒ"
  },
  "韋": {
    "symbol": "韋",
    "hanViet": "Vi",
    "pinyin": "wéi",
    "meaning": "Da mềm, vây quanh",
    "isRadical": true,
    "mainRadical": "韋",
    "totalStrokes": 9,
    "ids": "⿳𫝀口㐄",
    "subComponents": [
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Vi — Da mềm, vây quanh), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "違"
    ]
  },
  "止": {
    "symbol": "止",
    "hanViet": "Chỉ",
    "pinyin": "zhǐ",
    "meaning": "Bàn chân tạm dừng",
    "isRadical": true,
    "mainRadical": "止",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "ids": "⿻上丨",
    "subComponents": [
      {
        "symbol": "丨",
        "hanViet": "Sổ",
        "meaning": "Nét sổ thẳng đứng",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Chỉ — Bàn chân tạm dừng), xuất hiện trong 6 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "此",
      "步",
      "歧",
      "肯",
      "歷",
      "歸"
    ]
  },
  "夫": {
    "symbol": "夫",
    "hanViet": "Phu",
    "pinyin": "fū",
    "meaning": "Bậc trượng phu",
    "isRadical": false,
    "mainRadical": "大",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿻一大",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Phu\" (Bậc trượng phu), đóng vai trò gợi ý hoặc gợi âm trong 2 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "規",
      "失"
    ]
  },
  "勺": {
    "symbol": "勺",
    "hanViet": "Thược",
    "pinyin": "sháo",
    "meaning": "Cái muôi múc",
    "isRadical": false,
    "mainRadical": "勹",
    "totalStrokes": 3,
    "lucThu": "Hội ý",
    "ids": "⿹勹丶",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Thược\" (Cái muôi múc), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "約"
    ]
  },
  "耂": {
    "symbol": "耂",
    "hanViet": "Lão",
    "pinyin": "lǎo",
    "meaning": "Người già",
    "isRadical": true,
    "mainRadical": "老",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿻土丿",
    "subComponents": [
      {
        "symbol": "土",
        "hanViet": "Thổ",
        "meaning": "Đất",
        "isRadical": true
      },
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Lão — Người già), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "者",
      "老"
    ]
  },
  "丶": {
    "symbol": "丶",
    "hanViet": "Chủ",
    "pinyin": "diǎn",
    "meaning": "Nét chấm đơn",
    "isRadical": true,
    "mainRadical": "丶",
    "totalStrokes": 1,
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Chủ — Nét chấm đơn), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "主",
      "夕"
    ]
  },
  "與": {
    "symbol": "與",
    "hanViet": "Dữ",
    "pinyin": "yǔ",
    "meaning": "Cùng trao nhau",
    "isRadical": false,
    "mainRadical": "臼",
    "totalStrokes": 14,
    "memoryHint": "Thành phần cấu tạo \"Dữ\" (Cùng trao nhau), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "舉"
    ]
  },
  "柬": {
    "symbol": "柬",
    "hanViet": "Giản",
    "pinyin": "jiǎn",
    "meaning": "Chọn lọc, thẻ tre",
    "isRadical": false,
    "mainRadical": "木",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿻束八",
    "subComponents": [
      {
        "symbol": "束",
        "hanViet": "Thúc",
        "meaning": "Bó buộc gọn",
        "isRadical": false
      },
      {
        "symbol": "八",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Giản\" (Chọn lọc, thẻ tre), đóng vai trò gợi ý hoặc gợi âm trong 2 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "諫",
      "揀"
    ]
  },
  "足": {
    "symbol": "足",
    "hanViet": "Túc",
    "pinyin": "zú",
    "meaning": "Bàn chân",
    "isRadical": true,
    "mainRadical": "足",
    "totalStrokes": 7,
    "lucThu": "Tượng hình",
    "ids": "⿱口龰",
    "subComponents": [
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Túc — Bàn chân), xuất hiện trong 3 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "從",
      "促",
      "路"
    ]
  },
  "飠": {
    "symbol": "飠",
    "hanViet": "Thực",
    "pinyin": "shí",
    "meaning": "Đồ ăn, nuôi dưỡng",
    "isRadical": true,
    "mainRadical": "食",
    "totalStrokes": 9,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Thực — Đồ ăn, nuôi dưỡng), xuất hiện trong 3 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "饒",
      "飯",
      "飲"
    ]
  },
  "堯": {
    "symbol": "堯",
    "hanViet": "Nghiêu",
    "pinyin": "yáo",
    "meaning": "Cao lớn, dồi dào",
    "isRadical": false,
    "mainRadical": "土",
    "totalStrokes": 12,
    "lucThu": "Hội ý",
    "ids": "⿱垚兀",
    "subComponents": [
      {
        "symbol": "兀",
        "hanViet": "Ngột",
        "meaning": "Cao vút, bệ đứng",
        "isRadical": false
      }
    ],
    "memoryHint": "Chữ thành phần \"Nghiêu\" (Cao lớn, dồi dào), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "饒"
    ]
  },
  "屮": {
    "symbol": "屮",
    "hanViet": "Triệt",
    "pinyin": "chè",
    "meaning": "Mầm cỏ non, rêu",
    "isRadical": true,
    "mainRadical": "屮",
    "totalStrokes": 3,
    "lucThu": "Tượng hình",
    "ids": "⿻凵丨",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Triệt — Mầm cỏ non, rêu), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "出"
    ]
  },
  "凵": {
    "symbol": "凵",
    "hanViet": "Khảm",
    "pinyin": "qiǎn",
    "meaning": "Hố sâu, cái hộp mở",
    "isRadical": true,
    "mainRadical": "凵",
    "totalStrokes": 2,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Khảm — Hố sâu, cái hộp mở), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "出",
      "山"
    ]
  },
  "兀": {
    "symbol": "兀",
    "hanViet": "Ngột",
    "pinyin": "wù",
    "meaning": "Cao vút, bệ đứng",
    "isRadical": false,
    "mainRadical": "儿",
    "totalStrokes": 3,
    "lucThu": "Hội ý",
    "ids": "⿱一儿",
    "subComponents": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "儿",
        "hanViet": "Nhân",
        "meaning": "Đôi chân người",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Ngột\" (Cao vút, bệ đứng), đóng vai trò gợi ý hoặc gợi âm trong 3 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "西",
      "微",
      "光"
    ]
  },
  "令": {
    "symbol": "令",
    "hanViet": "Lệnh",
    "pinyin": "lìng",
    "meaning": "Mệnh lệnh, khiến cho",
    "isRadical": false,
    "mainRadical": "人",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "ids": "⿱亽龴",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Lệnh\" (Mệnh lệnh, khiến cho), đóng vai trò gợi ý hoặc gợi âm trong 2 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "命",
      "零"
    ]
  },
  "乎": {
    "symbol": "乎",
    "hanViet": "Hồ",
    "pinyin": "hū",
    "meaning": "Trợ từ cảm thán",
    "isRadical": false,
    "mainRadical": "丿",
    "totalStrokes": 5,
    "memoryHint": "Thành phần cấu tạo \"Hồ\" (Trợ từ cảm thán), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "呼"
    ]
  },
  "及": {
    "symbol": "及",
    "hanViet": "Cập",
    "pinyin": "jí",
    "meaning": "Đuổi kịp, kéo vào",
    "isRadical": false,
    "mainRadical": "又",
    "totalStrokes": 4,
    "memoryHint": "Thành phần cấu tạo \"Cập\" (Đuổi kịp, kéo vào), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "吸"
    ]
  },
  "小": {
    "symbol": "小",
    "hanViet": "Tiểu",
    "pinyin": "xiǎo",
    "meaning": "Nhỏ bé",
    "isRadical": true,
    "mainRadical": "小",
    "totalStrokes": 3,
    "lucThu": "Hội ý",
    "ids": "⿻亅八",
    "subComponents": [
      {
        "symbol": "亅",
        "hanViet": "Móc",
        "meaning": "Nét sổ móc lên",
        "isRadical": true
      },
      {
        "symbol": "八",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Tiểu — Nhỏ bé), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "少"
    ]
  },
  "㸚": {
    "symbol": "㸚",
    "hanViet": "Lệ",
    "meaning": "Đan xen sáng rõ",
    "isRadical": false,
    "ids": "⿰爻爻",
    "subComponents": [
      {
        "symbol": "爻",
        "hanViet": "Hào",
        "meaning": "Vạch hào Kinh Dịch, giao nhau",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Lệ\" (Đan xen sáng rõ), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "爾"
    ],
    "mainRadical": "爻",
    "totalStrokes": 8,
    "pinyin": "lǐ"
  },
  "兄": {
    "symbol": "兄",
    "hanViet": "Huynh",
    "pinyin": "xiōng",
    "meaning": "Người anh",
    "isRadical": false,
    "mainRadical": "儿",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "ids": "⿱口儿",
    "subComponents": [
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      },
      {
        "symbol": "儿",
        "hanViet": "Nhân",
        "meaning": "Đôi chân người",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Huynh\" (Người anh), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "況"
    ]
  },
  "亽": {
    "symbol": "亽",
    "hanViet": "Tập",
    "meaning": "Tụ hợp (phần đầu)",
    "isRadical": false,
    "ids": "⿱人丶",
    "subComponents": [
      {
        "symbol": "人",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "丶",
        "hanViet": "Chủ",
        "meaning": "Nét chấm đơn",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Tập\" (Tụ hợp (phần đầu)), xuất hiện trong 2 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "今",
      "令"
    ],
    "mainRadical": "人",
    "totalStrokes": 3,
    "pinyin": "jí"
  },
  "㇇": {
    "symbol": "㇇",
    "hanViet": "Nét phết",
    "meaning": "Nét ngang phết",
    "isRadical": false,
    "memoryHint": "Thành phần cấu tạo \"Nét phết\" (Nét ngang phết), xuất hiện trong 2 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "今",
      "水"
    ]
  },
  "山": {
    "symbol": "山",
    "hanViet": "Sơn",
    "pinyin": "shān",
    "meaning": "Núi",
    "isRadical": true,
    "mainRadical": "山",
    "totalStrokes": 3,
    "lucThu": "Tượng hình",
    "ids": "⿶凵丨",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Sơn — Núi), xuất hiện trong 4 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "微",
      "豈",
      "峰",
      "山"
    ]
  },
  "𦓐": {
    "symbol": "𦓐",
    "hanViet": "Nhi",
    "meaning": "Biến thể nét cổ",
    "isRadical": false,
    "ids": "⿱丿𦉫",
    "subComponents": [
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Nhi\" (Biến thể nét cổ), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "而"
    ],
    "mainRadical": "而",
    "totalStrokes": 5,
    "pinyin": "jué"
  },
  "車": {
    "symbol": "車",
    "hanViet": "Xa",
    "pinyin": "chē",
    "meaning": "Chiếc xe",
    "isRadical": true,
    "mainRadical": "車",
    "totalStrokes": 7,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Xa — Chiếc xe), xuất hiện trong 4 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "輕",
      "輔",
      "輪",
      "轉"
    ]
  },
  "巠": {
    "symbol": "巠",
    "hanViet": "Kinh",
    "pinyin": "jīng",
    "meaning": "Mạch nước thẳng",
    "isRadical": false,
    "mainRadical": "川",
    "totalStrokes": 7,
    "lucThu": "Hình thanh",
    "ids": "⿱⿱一巛工",
    "subComponents": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "巛",
        "hanViet": "Xuyên",
        "meaning": "Sông",
        "isRadical": true
      },
      {
        "symbol": "工",
        "hanViet": "Công",
        "meaning": "Thợ thuyền, công phu",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Kinh\" (Mạch nước thẳng), đóng vai trò gợi ý hoặc gợi âm trong 2 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "輕",
      "徑"
    ]
  },
  "甘": {
    "symbol": "甘",
    "hanViet": "Cam",
    "pinyin": "gān",
    "meaning": "Ngọt ngào",
    "isRadical": true,
    "mainRadical": "甘",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "ids": "⿵卄二",
    "subComponents": [
      {
        "symbol": "卄",
        "hanViet": "Nhập",
        "meaning": "Số hai mươi / đầu thảo",
        "isRadical": false
      },
      {
        "symbol": "二",
        "hanViet": "Nhị",
        "meaning": "Số hai",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Cam — Ngọt ngào), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "其"
    ]
  },
  "吾": {
    "symbol": "吾",
    "hanViet": "Ngô",
    "pinyin": "wú",
    "meaning": "Ta, chúng ta",
    "isRadical": false,
    "mainRadical": "口",
    "totalStrokes": 7,
    "lucThu": "Hình thanh",
    "ids": "⿱五口",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Ngô\" (Ta, chúng ta), đóng vai trò gợi ý hoặc gợi âm trong 2 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "語",
      "悟"
    ]
  },
  "田": {
    "symbol": "田",
    "hanViet": "Điền",
    "pinyin": "tián",
    "meaning": "Ruộng",
    "isRadical": true,
    "mainRadical": "田",
    "totalStrokes": 5,
    "lucThu": "Tượng hình",
    "ids": "⿵冂土",
    "subComponents": [
      {
        "symbol": "冂",
        "hanViet": "Quynh",
        "meaning": "Vây ba phía bên ngoài",
        "isRadical": true
      },
      {
        "symbol": "土",
        "hanViet": "Thổ",
        "meaning": "Đất",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Điền — Ruộng), xuất hiện trong 8 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "當",
      "畢",
      "思",
      "由",
      "界",
      "細",
      "男",
      "魚"
    ]
  },
  "雚": {
    "symbol": "雚",
    "hanViet": "Quán",
    "pinyin": "guàn",
    "meaning": "Chim hạc mắt tinh",
    "isRadical": false,
    "mainRadical": "隹",
    "totalStrokes": 18,
    "lucThu": "Hình thanh",
    "ids": "⿱艹𨾴",
    "subComponents": [
      {
        "symbol": "艹",
        "hanViet": "Thảo",
        "meaning": "Cây cỏ",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Quán\" (Chim hạc mắt tinh), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "觀"
    ]
  },
  "龍": {
    "symbol": "龍",
    "hanViet": "Long",
    "pinyin": "lóng",
    "meaning": "Con rồng",
    "isRadical": true,
    "mainRadical": "龍",
    "totalStrokes": 16,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Long — Con rồng), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "聾",
      "龍"
    ]
  },
  "髟": {
    "symbol": "髟",
    "hanViet": "Tiêu",
    "pinyin": "biāo",
    "meaning": "Mái tóc dài",
    "isRadical": true,
    "mainRadical": "髟",
    "totalStrokes": 10,
    "lucThu": "Hội ý",
    "ids": "⿰镸彡",
    "subComponents": [
      {
        "symbol": "镸",
        "hanViet": "Trường",
        "meaning": "Dài lâu",
        "isRadical": true
      },
      {
        "symbol": "彡",
        "hanViet": "Sam",
        "meaning": "Bóng, nét trang trí, lông",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Tiêu — Mái tóc dài), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "髮"
    ]
  },
  "犮": {
    "symbol": "犮",
    "hanViet": "Bạt",
    "pinyin": "bá",
    "meaning": "Con chó chạy nhanh",
    "isRadical": false,
    "mainRadical": "犬",
    "totalStrokes": 5,
    "ids": "⿺友丶",
    "subComponents": [
      {
        "symbol": "丶",
        "hanViet": "Chủ",
        "meaning": "Nét chấm đơn",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Bạt\" (Con chó chạy nhanh), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "髮"
    ]
  },
  "白": {
    "symbol": "白",
    "hanViet": "Bạch",
    "pinyin": "bái",
    "meaning": "Màu trắng, trong sáng",
    "isRadical": true,
    "mainRadical": "白",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Bạch — Màu trắng, trong sáng), xuất hiện trong 3 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "白",
      "百",
      "樂"
    ]
  },
  "丆": {
    "symbol": "丆",
    "hanViet": "Hán (nét)",
    "meaning": "Nét ngang phết trên",
    "isRadical": false,
    "ids": "⿱一丿",
    "subComponents": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Hán (nét)\" (Nét ngang phết trên), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "面"
    ],
    "mainRadical": "一",
    "totalStrokes": 2,
    "pinyin": "hǎn"
  },
  "囬": {
    "symbol": "囬",
    "hanViet": "Hồi",
    "meaning": "Quay vòng",
    "isRadical": false,
    "memoryHint": "Thành phần cấu tạo \"Hồi\" (Quay vòng), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "面"
    ],
    "mainRadical": "囗",
    "totalStrokes": 7,
    "pinyin": "huí"
  },
  "芻": {
    "symbol": "芻",
    "hanViet": "Sô",
    "pinyin": "chú",
    "meaning": "Bó cỏ khô",
    "isRadical": false,
    "mainRadical": "艹",
    "totalStrokes": 10,
    "lucThu": "Hội ý",
    "ids": "⿱⿹勹屮⿹勹屮",
    "subComponents": [
      {
        "symbol": "勹",
        "hanViet": "Bao",
        "meaning": "Ôm bọc",
        "isRadical": true
      },
      {
        "symbol": "屮",
        "hanViet": "Triệt",
        "meaning": "Mầm cỏ non, rêu",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Sô\" (Bó cỏ khô), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "皺"
    ]
  },
  "皮": {
    "symbol": "皮",
    "hanViet": "Bì",
    "pinyin": "pí",
    "meaning": "Da",
    "isRadical": true,
    "mainRadical": "皮",
    "totalStrokes": 5,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Bì — Da), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "皺",
      "彼"
    ]
  },
  "北": {
    "symbol": "北",
    "hanViet": "Bắc",
    "pinyin": "běi",
    "meaning": "Hai người quay lưng",
    "isRadical": false,
    "mainRadical": "匕",
    "totalStrokes": 5,
    "lucThu": "Tượng hình",
    "memoryHint": "Chữ thành phần \"Bắc\" (Hai người quay lưng), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "背"
    ]
  },
  "⺼": {
    "symbol": "⺼",
    "hanViet": "Nhục",
    "meaning": "Thịt, cơ thể",
    "isRadical": true,
    "mainRadical": "⺼",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "ids": "⿵⺆冫",
    "subComponents": [
      {
        "symbol": "冫",
        "hanViet": "Băng",
        "meaning": "Băng giá, lạnh (2 nét)",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Nhục — Thịt, cơ thể), xuất hiện trong 7 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "背",
      "骨",
      "胡",
      "能",
      "散",
      "脫",
      "肯"
    ]
  },
  "區": {
    "symbol": "區",
    "hanViet": "Khu",
    "pinyin": "qū",
    "meaning": "Khung cong, khu vực",
    "isRadical": false,
    "mainRadical": "匸",
    "totalStrokes": 11,
    "lucThu": "Hội ý",
    "ids": "⿷匸品",
    "subComponents": [
      {
        "symbol": "匸",
        "hanViet": "Hễ",
        "meaning": "Khung che giấu",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Khu\" (Khung cong, khu vực), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "傴"
    ]
  },
  "覀": {
    "symbol": "覀",
    "hanViet": "Á",
    "pinyin": "xī",
    "meaning": "Che đậy lên trên",
    "isRadical": true,
    "mainRadical": "襾",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿱一⿻口⿰丨丨",
    "subComponents": [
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
        "symbol": "丨",
        "hanViet": "Sổ",
        "meaning": "Nét sổ thẳng đứng",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Á — Che đậy lên trên), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "要"
    ]
  },
  "曰": {
    "symbol": "曰",
    "hanViet": "Viết",
    "pinyin": "yuē",
    "meaning": "Nói rằng",
    "isRadical": true,
    "mainRadical": "曰",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿴口一",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Viết — Nói rằng), xuất hiện trong 5 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "曲",
      "曹",
      "昌",
      "曰",
      "最"
    ]
  },
  "冎": {
    "symbol": "冎",
    "hanViet": "Quả",
    "pinyin": "guǎ",
    "meaning": "Khớp xương",
    "isRadical": false,
    "mainRadical": "冂",
    "totalStrokes": 5,
    "lucThu": "Tượng hình",
    "ids": "⿱⿵冂𠃍冂",
    "subComponents": [
      {
        "symbol": "冂",
        "hanViet": "Quynh",
        "meaning": "Vây ba phía bên ngoài",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Quả\" (Khớp xương), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "骨"
    ]
  },
  "疒": {
    "symbol": "疒",
    "hanViet": "Nạch",
    "pinyin": "nè",
    "meaning": "Ốm đau, bệnh tật",
    "isRadical": true,
    "mainRadical": "疒",
    "totalStrokes": 5,
    "ids": "⿻广冫",
    "subComponents": [
      {
        "symbol": "广",
        "hanViet": "Nghiễm",
        "meaning": "Mái hiên nhà",
        "isRadical": true
      },
      {
        "symbol": "冫",
        "hanViet": "Băng",
        "meaning": "Băng giá, lạnh (2 nét)",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Nạch — Ốm đau, bệnh tật), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "痛",
      "病"
    ]
  },
  "肋": {
    "symbol": "肋",
    "hanViet": "Lặc",
    "pinyin": "lē",
    "meaning": "Xương sườn",
    "isRadical": false,
    "mainRadical": "肉",
    "totalStrokes": 6,
    "lucThu": "Hình thanh",
    "ids": "⿰⺼力",
    "subComponents": [
      {
        "symbol": "⺼",
        "hanViet": "Nhục",
        "meaning": "Thịt, cơ thể",
        "isRadical": true
      },
      {
        "symbol": "力",
        "hanViet": "Lực",
        "meaning": "Sức khỏe, cố gắng",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Lặc\" (Xương sườn), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "筋"
    ]
  },
  "䜌": {
    "symbol": "䜌",
    "hanViet": "Luyên",
    "pinyin": "luán",
    "meaning": "Rối rít, quấn buộc",
    "isRadical": false,
    "mainRadical": "言",
    "totalStrokes": 19,
    "lucThu": "Hội ý",
    "ids": "⿲糹言糹",
    "subComponents": [
      {
        "symbol": "糹",
        "hanViet": "Mịch",
        "meaning": "Sợi tơ, nối liền",
        "isRadical": true
      },
      {
        "symbol": "言",
        "hanViet": "Ngôn",
        "meaning": "Lời nói",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Luyên\" (Rối rít, quấn buộc), đóng vai trò gợi ý hoặc gợi âm trong 2 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "攣",
      "戀"
    ]
  },
  "𣥂": {
    "symbol": "𣥂",
    "hanViet": "Học/phục",
    "meaning": "Dáng bước chân",
    "isRadical": false,
    "memoryHint": "Thành phần cấu tạo \"Học/phục\" (Dáng bước chân), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "步"
    ],
    "mainRadical": "止",
    "totalStrokes": 4,
    "pinyin": "tà"
  },
  "尸": {
    "symbol": "尸",
    "hanViet": "Thi",
    "pinyin": "shī",
    "meaning": "Xác thân, dáng nằm",
    "isRadical": true,
    "mainRadical": "尸",
    "totalStrokes": 3,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Thi — Xác thân, dáng nằm), xuất hiện trong 3 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "履",
      "尼",
      "屬"
    ]
  },
  "復": {
    "symbol": "復",
    "hanViet": "Phục",
    "pinyin": "fù",
    "meaning": "Quay lại, lặp lại",
    "isRadical": false,
    "mainRadical": "彳",
    "totalStrokes": 12,
    "lucThu": "Hội ý",
    "ids": "⿰彳复",
    "subComponents": [
      {
        "symbol": "彳",
        "hanViet": "Xích",
        "meaning": "Bước chân đi",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Phục\" (Quay lại, lặp lại), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "履"
    ]
  },
  "立": {
    "symbol": "立",
    "hanViet": "Lập",
    "pinyin": "lì",
    "meaning": "Đứng vững",
    "isRadical": true,
    "mainRadical": "立",
    "totalStrokes": 5,
    "lucThu": "Tượng hình",
    "ids": "⿳亠丷一",
    "subComponents": [
      {
        "symbol": "亠",
        "hanViet": "Đầu",
        "meaning": "Nét chấm đầu trên cùng",
        "isRadical": true
      },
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
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Lập — Đứng vững), xuất hiện trong 5 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "競",
      "龍",
      "竟",
      "竭",
      "音"
    ]
  },
  "釒": {
    "symbol": "釒",
    "hanViet": "Kim",
    "pinyin": "jīn",
    "meaning": "Vàng, kim loại",
    "isRadical": true,
    "mainRadical": "金",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Kim — Vàng, kim loại), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "鍾",
      "銘"
    ]
  },
  "重": {
    "symbol": "重",
    "hanViet": "Trọng",
    "pinyin": "zhòng",
    "meaning": "Nặng nề, chồng chất",
    "isRadical": false,
    "mainRadical": "里",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿻千里",
    "subComponents": [
      {
        "symbol": "千",
        "hanViet": "Thiên",
        "meaning": "Một ngàn",
        "isRadical": false
      },
      {
        "symbol": "里",
        "hanViet": "Lý",
        "meaning": "Làng xóm",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Trọng\" (Nặng nề, chồng chất), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "鍾"
    ]
  },
  "申": {
    "symbol": "申",
    "hanViet": "Thân",
    "pinyin": "shēn",
    "meaning": "Tia chớp, duỗi thẳng",
    "isRadical": false,
    "mainRadical": "田",
    "totalStrokes": 5,
    "lucThu": "Tượng hình",
    "ids": "⿻日丨",
    "subComponents": [
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      },
      {
        "symbol": "丨",
        "hanViet": "Sổ",
        "meaning": "Nét sổ thẳng đứng",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Thân\" (Tia chớp, duỗi thẳng), đóng vai trò gợi ý hoặc gợi âm trong 2 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "神",
      "呻"
    ]
  },
  "氏": {
    "symbol": "氏",
    "hanViet": "Thị",
    "pinyin": "shì",
    "meaning": "Họ của con người",
    "isRadical": true,
    "mainRadical": "氏",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Thị — Họ của con người), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "昏",
      "祇"
    ]
  },
  "𡨄": {
    "symbol": "𡨄",
    "hanViet": "Tắc (trên)",
    "meaning": "Chất kín dưới mái nhà",
    "isRadical": false,
    "ids": "⿳宀𠀎八",
    "subComponents": [
      {
        "symbol": "宀",
        "hanViet": "Miên",
        "meaning": "Mái nhà",
        "isRadical": true
      },
      {
        "symbol": "八",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Tắc (trên)\" (Chất kín dưới mái nhà), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "塞"
    ],
    "mainRadical": "宀",
    "totalStrokes": 10,
    "pinyin": "xià"
  },
  "辟": {
    "symbol": "辟",
    "hanViet": "Tịch / Bích",
    "pinyin": "pì / bì",
    "meaning": "Pháp luật, mở mang, bậc vua",
    "isRadical": false,
    "mainRadical": "辛",
    "totalStrokes": 13,
    "lucThu": "Hội ý",
    "ids": "⿰⿸尸口辛",
    "subComponents": [
      {
        "symbol": "尸",
        "hanViet": "Thi",
        "meaning": "Xác thân, dáng nằm",
        "isRadical": true
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      },
      {
        "symbol": "辛",
        "hanViet": "Tân",
        "meaning": "Dao hành hình, cay đắng",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Tịch\" (Phân định, phép tắc), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "譬"
    ]
  },
  "者": {
    "symbol": "者",
    "hanViet": "Giả",
    "pinyin": "zhě",
    "meaning": "Người mà, kẻ mà",
    "isRadical": false,
    "mainRadical": "老",
    "totalStrokes": 9,
    "ids": "⿸耂日",
    "subComponents": [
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
    "memoryHint": "Thành phần cấu tạo \"Giả\" (Người mà, kẻ mà), xuất hiện trong 2 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "諸",
      "著"
    ]
  },
  "昭": {
    "symbol": "昭",
    "hanViet": "Chiêu",
    "pinyin": "zhāo",
    "meaning": "Sáng tỏ rõ ràng",
    "isRadical": false,
    "mainRadical": "日",
    "totalStrokes": 9,
    "lucThu": "Hình thanh",
    "ids": "⿰日召",
    "subComponents": [
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Chiêu\" (Sáng tỏ rõ ràng), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "照"
    ]
  },
  "⺌": {
    "symbol": "⺌",
    "hanViet": "Tiểu",
    "meaning": "Nhỏ bé",
    "isRadical": true,
    "mainRadical": "⺌",
    "totalStrokes": 3,
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Tiểu — Nhỏ bé), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "光",
      "尚"
    ]
  },
  "京": {
    "symbol": "京",
    "hanViet": "Kinh",
    "pinyin": "jīng",
    "meaning": "Kinh đô, lầu cao",
    "isRadical": false,
    "mainRadical": "亠",
    "totalStrokes": 8,
    "lucThu": "Tượng hình",
    "ids": "⿳亠口小",
    "subComponents": [
      {
        "symbol": "亠",
        "hanViet": "Đầu",
        "meaning": "Nét chấm đầu trên cùng",
        "isRadical": true
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      },
      {
        "symbol": "小",
        "hanViet": "Tiểu",
        "meaning": "Nhỏ bé",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Kinh\" (Kinh đô, lầu cao), đóng vai trò gợi ý hoặc gợi âm trong 2 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "景",
      "涼"
    ]
  },
  "衣": {
    "symbol": "衣",
    "hanViet": "Y",
    "pinyin": "yī",
    "meaning": "Áo quần",
    "isRadical": true,
    "mainRadical": "衣",
    "totalStrokes": 6,
    "lucThu": "Tượng hình",
    "ids": "⿱亠𧘇",
    "subComponents": [
      {
        "symbol": "亠",
        "hanViet": "Đầu",
        "meaning": "Nét chấm đầu trên cùng",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Y — Áo quần), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "衰"
    ]
  },
  "早": {
    "symbol": "早",
    "hanViet": "Tảo",
    "pinyin": "zǎo",
    "meaning": "Sớm mai",
    "isRadical": false,
    "mainRadical": "日",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿱日十",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Tảo\" (Sớm mai), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "草"
    ]
  },
  "卬": {
    "symbol": "卬",
    "hanViet": "Ngang",
    "pinyin": "áng",
    "meaning": "Ngẩng lên đón",
    "isRadical": false,
    "mainRadical": "卩",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿰匕卩",
    "subComponents": [
      {
        "symbol": "匕",
        "hanViet": "Bỉ",
        "meaning": "Cái thìa, cái môi",
        "isRadical": true
      },
      {
        "symbol": "卩",
        "hanViet": "Tiết",
        "meaning": "Đốt tre, ấn tín (2 nét)",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Ngang\" (Ngẩng lên đón), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "迎"
    ]
  },
  "禾": {
    "symbol": "禾",
    "hanViet": "Hòa",
    "pinyin": "hé",
    "meaning": "Cây lúa",
    "isRadical": true,
    "mainRadical": "禾",
    "totalStrokes": 5,
    "lucThu": "Tượng hình",
    "ids": "⿱丿木",
    "subComponents": [
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      },
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Hòa — Cây lúa), xuất hiện trong 6 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "秋",
      "利",
      "私",
      "和",
      "稍",
      "移"
    ]
  },
  "火": {
    "symbol": "火",
    "hanViet": "Hỏa",
    "pinyin": "huǒ",
    "meaning": "Lửa",
    "isRadical": true,
    "mainRadical": "火",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "ids": "⿻丷人",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Hỏa — Lửa), xuất hiện trong 5 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "秋",
      "煩",
      "燈",
      "火",
      "熄"
    ]
  },
  "周": {
    "symbol": "周",
    "hanViet": "Chu",
    "pinyin": "zhōu",
    "meaning": "Khắp quanh, chu toàn",
    "isRadical": false,
    "mainRadical": "口",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿵冂⿱土口",
    "subComponents": [
      {
        "symbol": "冂",
        "hanViet": "Quynh",
        "meaning": "Vây ba phía bên ngoài",
        "isRadical": true
      },
      {
        "symbol": "土",
        "hanViet": "Thổ",
        "meaning": "Đất",
        "isRadical": true
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Chu\" (Khắp quanh, chu toàn), đóng vai trò gợi ý hoặc gợi âm trong 2 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "凋",
      "調"
    ]
  },
  "雨": {
    "symbol": "雨",
    "hanViet": "Vũ",
    "pinyin": "yǔ",
    "meaning": "Mưa",
    "isRadical": true,
    "mainRadical": "雨",
    "totalStrokes": 8,
    "lucThu": "Tượng hình",
    "ids": "⿱一𠕒",
    "subComponents": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Vũ — Mưa), xuất hiện trong 3 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "零",
      "雪",
      "靈"
    ]
  },
  "亥": {
    "symbol": "亥",
    "hanViet": "Hợi",
    "pinyin": "hài",
    "meaning": "Chi Hợi, hạt mầm",
    "isRadical": false,
    "mainRadical": "亠",
    "totalStrokes": 6,
    "ids": "⿳亠𠂈人",
    "subComponents": [
      {
        "symbol": "亠",
        "hanViet": "Đầu",
        "meaning": "Nét chấm đầu trên cùng",
        "isRadical": true
      },
      {
        "symbol": "人",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Hợi\" (Chi Hợi, hạt mầm), xuất hiện trong 2 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "刻",
      "骸"
    ]
  },
  "𠁣": {
    "symbol": "𠁣",
    "hanViet": "Nét cong",
    "meaning": "Phần khung cổ",
    "isRadical": false,
    "memoryHint": "Thành phần cấu tạo \"Nét cong\" (Phần khung cổ), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "門"
    ],
    "mainRadical": "丨",
    "totalStrokes": 4
  },
  "𠃛": {
    "symbol": "𠃛",
    "hanViet": "Nét gập",
    "meaning": "Phần khung cổ",
    "isRadical": false,
    "memoryHint": "Thành phần cấu tạo \"Nét gập\" (Phần khung cổ), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "門"
    ],
    "mainRadical": "乙",
    "totalStrokes": 4
  },
  "各": {
    "symbol": "各",
    "hanViet": "Các",
    "pinyin": "gè",
    "meaning": "Mỗi người",
    "isRadical": false,
    "mainRadical": "口",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿱夂口",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Các\" (Mỗi người), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "路"
    ]
  },
  "汒": {
    "symbol": "汒",
    "hanViet": "Mang",
    "pinyin": "máng",
    "meaning": "Nước tràn mất dấu",
    "isRadical": false,
    "mainRadical": "水",
    "totalStrokes": 6,
    "lucThu": "Hình thanh",
    "ids": "⿰氵亡",
    "subComponents": [
      {
        "symbol": "氵",
        "hanViet": "Thủy",
        "meaning": "Nước",
        "isRadical": true
      },
      {
        "symbol": "亡",
        "hanViet": "Vong",
        "meaning": "Mất đi, khuất bóng",
        "isRadical": false
      }
    ],
    "memoryHint": "Chữ thành phần \"Mang\" (Nước tràn mất dấu), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "茫"
    ]
  },
  "卄": {
    "symbol": "卄",
    "hanViet": "Nhập",
    "pinyin": "niàn",
    "meaning": "Số hai mươi / đầu thảo",
    "isRadical": false,
    "mainRadical": "一",
    "totalStrokes": 3,
    "lucThu": "Hội ý",
    "ids": "⿻十丨",
    "subComponents": [
      {
        "symbol": "十",
        "hanViet": "Thập",
        "meaning": "Số mười, tròn đủ",
        "isRadical": true
      },
      {
        "symbol": "丨",
        "hanViet": "Sổ",
        "meaning": "Nét sổ thẳng đứng",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Nhập\" (Số hai mươi / đầu thảo), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "畢"
    ]
  },
  "儿": {
    "symbol": "儿",
    "hanViet": "Nhân",
    "pinyin": "ér",
    "meaning": "Đôi chân người",
    "isRadical": true,
    "mainRadical": "儿",
    "totalStrokes": 2,
    "lucThu": "Tượng hình",
    "ids": "⿰丿乚",
    "subComponents": [
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      },
      {
        "symbol": "乚",
        "hanViet": "Ất",
        "meaning": "Chim én, nét móc cong",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Nhân — Đôi chân người), xuất hiện trong 5 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "光",
      "竟",
      "兢",
      "見",
      "四"
    ]
  },
  "成": {
    "symbol": "成",
    "hanViet": "Thành",
    "pinyin": "chéng",
    "meaning": "Hoàn thành",
    "isRadical": false,
    "mainRadical": "戈",
    "totalStrokes": 7,
    "ids": "⿰丁戈",
    "subComponents": [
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
    "memoryHint": "Thành phần cấu tạo \"Thành\" (Hoàn thành), xuất hiện trong 2 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "誠",
      "城"
    ]
  },
  "禺": {
    "symbol": "禺",
    "hanViet": "Ngu",
    "pinyin": "yú",
    "meaning": "Con khỉ, vượn",
    "isRadical": false,
    "mainRadical": "禸",
    "totalStrokes": 9,
    "ids": "⿱日禸",
    "subComponents": [
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      },
      {
        "symbol": "禸",
        "hanViet": "Nhữu",
        "meaning": "Dấu chân thú",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Ngu\" (Con khỉ, vượn), xuất hiện trong 2 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "愚",
      "萬"
    ]
  },
  "户": {
    "symbol": "户",
    "hanViet": "Hộ",
    "pinyin": "hù",
    "meaning": "Cánh cửa",
    "isRadical": true,
    "mainRadical": "戶",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "ids": "⿱丶尸",
    "subComponents": [
      {
        "symbol": "丶",
        "hanViet": "Chủ",
        "meaning": "Nét chấm đơn",
        "isRadical": true
      },
      {
        "symbol": "尸",
        "hanViet": "Thi",
        "meaning": "Xác thân, dáng nằm",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Hộ — Cánh cửa), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "所"
    ]
  },
  "斤": {
    "symbol": "斤",
    "hanViet": "Cân",
    "pinyin": "jīn",
    "meaning": "Chiếc rìu",
    "isRadical": true,
    "mainRadical": "斤",
    "totalStrokes": 4,
    "ids": "⿸厂下",
    "subComponents": [
      {
        "symbol": "厂",
        "hanViet": "Hán",
        "meaning": "Sườn non, vách đá",
        "isRadical": true
      },
      {
        "symbol": "下",
        "hanViet": "Hạ",
        "meaning": "Xuống dưới, buông xuống",
        "isRadical": false
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Cân — Chiếc rìu), xuất hiện trong 3 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "所",
      "欣",
      "斯"
    ]
  },
  "肰": {
    "symbol": "肰",
    "hanViet": "Nhiên",
    "pinyin": "rán",
    "meaning": "Thịt nướng",
    "isRadical": false,
    "mainRadical": "肉",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿰⺼犬",
    "subComponents": [
      {
        "symbol": "⺼",
        "hanViet": "Nhục",
        "meaning": "Thịt, cơ thể",
        "isRadical": true
      },
      {
        "symbol": "犬",
        "hanViet": "Khuyển",
        "meaning": "Con chó",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Nhiên\" (Thịt nướng), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "然"
    ]
  },
  "犭": {
    "symbol": "犭",
    "hanViet": "Khuyển",
    "pinyin": "quǎn",
    "meaning": "Con chó",
    "isRadical": true,
    "mainRadical": "犬",
    "totalStrokes": 3,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Khuyển — Con chó), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "猛",
      "猶"
    ]
  },
  "孟": {
    "symbol": "孟",
    "hanViet": "Mạnh",
    "pinyin": "mèng",
    "meaning": "Trưởng, mạnh mẽ",
    "isRadical": false,
    "mainRadical": "子",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿱子皿",
    "subComponents": [
      {
        "symbol": "子",
        "hanViet": "Tử",
        "meaning": "Con",
        "isRadical": true
      },
      {
        "symbol": "皿",
        "hanViet": "Mãnh",
        "meaning": "Cái bát, bồn đựng",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Mạnh\" (Trưởng, mạnh mẽ), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "猛"
    ]
  },
  "少": {
    "symbol": "少",
    "hanViet": "Thiểu",
    "pinyin": "shào",
    "meaning": "Ít ỏi, nhỏ bé",
    "isRadical": false,
    "mainRadical": "小",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "ids": "⿱小丿",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Thiểu\" (Ít ỏi, nhỏ bé), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "省"
    ]
  },
  "克": {
    "symbol": "克",
    "hanViet": "Khắc",
    "pinyin": "kè",
    "meaning": "Chế ngự, gánh vác",
    "isRadical": false,
    "mainRadical": "儿",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿱十兄",
    "subComponents": [
      {
        "symbol": "十",
        "hanViet": "Thập",
        "meaning": "Số mười, tròn đủ",
        "isRadical": true
      },
      {
        "symbol": "兄",
        "hanViet": "Huynh",
        "meaning": "Người anh",
        "isRadical": false
      }
    ],
    "memoryHint": "Chữ thành phần \"Khắc\" (Chế ngự, gánh vác), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "兢"
    ]
  },
  "易": {
    "symbol": "易",
    "hanViet": "Dịch",
    "pinyin": "yì",
    "meaning": "Biến đổi, dễ dàng",
    "isRadical": false,
    "mainRadical": "日",
    "totalStrokes": 8,
    "ids": "⿱日勿",
    "subComponents": [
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
    "memoryHint": "Thành phần cấu tạo \"Dịch\" (Biến đổi, dễ dàng), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "惕"
    ]
  },
  "厲": {
    "symbol": "厲",
    "hanViet": "Lệ",
    "pinyin": "lì",
    "meaning": "Đá mài sắc",
    "isRadical": false,
    "mainRadical": "厂",
    "totalStrokes": 15,
    "ids": "⿸厂萬",
    "subComponents": [
      {
        "symbol": "厂",
        "hanViet": "Hán",
        "meaning": "Sườn non, vách đá",
        "isRadical": true
      },
      {
        "symbol": "萬",
        "hanViet": "Vạn",
        "meaning": "Mười ngàn, muôn vàn",
        "isRadical": false
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Lệ\" (Đá mài sắc), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "勵"
    ]
  },
  "帝": {
    "symbol": "帝",
    "hanViet": "Đế",
    "pinyin": "dì",
    "meaning": "Bậc vua tối tôn",
    "isRadical": false,
    "mainRadical": "巾",
    "totalStrokes": 9,
    "lucThu": "Tượng hình",
    "ids": "⿱立巾",
    "subComponents": [
      {
        "symbol": "立",
        "hanViet": "Lập",
        "meaning": "Đứng vững",
        "isRadical": true
      },
      {
        "symbol": "巾",
        "hanViet": "Cân",
        "meaning": "Khăn vải",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Đế\" (Bậc vua tối tôn), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "諦"
    ]
  },
  "夬": {
    "symbol": "夬",
    "hanViet": "Quái",
    "pinyin": "guài",
    "meaning": "Quyết đoán, mở toang",
    "isRadical": false,
    "mainRadical": "大",
    "totalStrokes": 4,
    "ids": "⿻𠃍大",
    "subComponents": [
      {
        "symbol": "大",
        "hanViet": "Đại",
        "meaning": "To lớn",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Quái\" (Quyết đoán, mở toang), xuất hiện trong 3 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "決",
      "缺",
      "快"
    ]
  },
  "士": {
    "symbol": "士",
    "hanViet": "Sỹ",
    "pinyin": "shì",
    "meaning": "Người có học, quan",
    "isRadical": true,
    "mainRadical": "士",
    "totalStrokes": 3,
    "ids": "⿱十一",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Sỹ — Người có học, quan), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "志",
      "壽"
    ]
  },
  "彖": {
    "symbol": "彖",
    "hanViet": "Thoán",
    "pinyin": "tuàn",
    "meaning": "Lời đoán / con heo chạy",
    "isRadical": false,
    "mainRadical": "彑",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿱彑豕",
    "subComponents": [
      {
        "symbol": "彑",
        "hanViet": "Kệ",
        "meaning": "Đầu con heo",
        "isRadical": true
      },
      {
        "symbol": "豕",
        "hanViet": "Thỉ",
        "meaning": "Con heo",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Thoán\" (Lời đoán / con heo chạy), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "緣"
    ]
  },
  "众": {
    "symbol": "众",
    "hanViet": "Chúng",
    "pinyin": "zhòng",
    "meaning": "Ba người tụ hội",
    "isRadical": false,
    "mainRadical": "人",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿱人⿰人人",
    "subComponents": [
      {
        "symbol": "人",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Chúng\" (Ba người tụ hội), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "眾"
    ]
  },
  "戠": {
    "symbol": "戠",
    "hanViet": "Chức",
    "pinyin": "zhī",
    "meaning": "Ghi dấu",
    "isRadical": false,
    "mainRadical": "戈",
    "totalStrokes": 13,
    "lucThu": "Hình thanh",
    "ids": "⿰音戈",
    "subComponents": [
      {
        "symbol": "音",
        "hanViet": "Âm",
        "meaning": "Âm thanh, tiếng vang",
        "isRadical": true
      },
      {
        "symbol": "戈",
        "hanViet": "Qua",
        "meaning": "Cây đòng, binh khí",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Chức\" (Ghi dấu), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "職"
    ]
  },
  "甫": {
    "symbol": "甫",
    "hanViet": "Phủ",
    "pinyin": "fǔ",
    "meaning": "Rộng lớn, mới bắt đầu",
    "isRadical": false,
    "mainRadical": "用",
    "totalStrokes": 7,
    "ids": "⿻十用",
    "subComponents": [
      {
        "symbol": "十",
        "hanViet": "Thập",
        "meaning": "Số mười, tròn đủ",
        "isRadical": true
      },
      {
        "symbol": "用",
        "hanViet": "Dụng",
        "meaning": "Dùng, công dụng",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Phủ\" (Rộng lớn, mới bắt đầu), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "輔"
    ]
  },
  "羽": {
    "symbol": "羽",
    "hanViet": "Vũ",
    "pinyin": "yǔ",
    "meaning": "Đôi cánh, lông chim",
    "isRadical": true,
    "mainRadical": "羽",
    "totalStrokes": 6,
    "lucThu": "Tượng hình",
    "ids": "⿰习习",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Vũ — Đôi cánh, lông chim), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "翼"
    ]
  },
  "異": {
    "symbol": "異",
    "hanViet": "Dị",
    "pinyin": "yì",
    "meaning": "Khác biệt",
    "isRadical": false,
    "mainRadical": "田",
    "totalStrokes": 11,
    "lucThu": "Tượng hình",
    "ids": "⿱田共",
    "subComponents": [
      {
        "symbol": "田",
        "hanViet": "Điền",
        "meaning": "Ruộng",
        "isRadical": true
      },
      {
        "symbol": "共",
        "hanViet": "Cộng",
        "meaning": "Cùng chung",
        "isRadical": false
      }
    ],
    "memoryHint": "Chữ thành phần \"Dị\" (Khác biệt), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "翼"
    ]
  },
  "丵": {
    "symbol": "丵",
    "hanViet": "Trác",
    "pinyin": "zhuó",
    "meaning": "Khóm cỏ cây mọc chen chúc dày đặc (bộ Cổn 丨 + 9 nét)",
    "isRadical": false,
    "mainRadical": "丨",
    "totalStrokes": 10,
    "lucThu": "Tượng hình",
    "ids": "⿱业⿱丷干",
    "subComponents": [
      {
        "symbol": "业",
        "hanViet": "Nghiệp",
        "meaning": "Giá gỗ / sự nghiệp",
        "isRadical": false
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
    "memoryHint": "Hình bụi cây mọc san sát từng chùm — đặt trên chữ Thủ (取) tạo thành chữ Tùng (叢 — rừng rậm, Tùng lâm).",
    "usedInChars": [
      "叢"
    ]
  },
  "又": {
    "symbol": "又",
    "hanViet": "Hựu",
    "pinyin": "yòu",
    "meaning": "Bàn tay phải",
    "isRadical": true,
    "mainRadical": "又",
    "totalStrokes": 2,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Hựu — Bàn tay phải), xuất hiện trong 5 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "叢",
      "丈",
      "服",
      "侵",
      "又"
    ]
  },
  "共": {
    "symbol": "共",
    "hanViet": "Cộng",
    "pinyin": "gòng",
    "meaning": "Cùng chung",
    "isRadical": false,
    "mainRadical": "八",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿳廾一八",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Cộng\" (Cùng chung), đóng vai trò gợi ý hoặc gợi âm trong 2 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "供",
      "洪"
    ]
  },
  "食": {
    "symbol": "食",
    "hanViet": "Thực",
    "pinyin": "shí",
    "meaning": "Đồ ăn, nuôi dưỡng",
    "isRadical": true,
    "mainRadical": "食",
    "totalStrokes": 9,
    "lucThu": "Tượng hình",
    "ids": "⿱人良",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Thực — Đồ ăn, nuôi dưỡng), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "養",
      "食"
    ]
  },
  "去": {
    "symbol": "去",
    "hanViet": "Khứ",
    "pinyin": "qù",
    "meaning": "Đi qua, rời bỏ",
    "isRadical": false,
    "mainRadical": "厶",
    "totalStrokes": 5,
    "ids": "⿱土厶",
    "subComponents": [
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
    "memoryHint": "Thành phần cấu tạo \"Khứ\" (Đi qua, rời bỏ), xuất hiện trong 2 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "法",
      "劫"
    ]
  },
  "曾": {
    "symbol": "曾",
    "hanViet": "Tằng",
    "pinyin": "céng",
    "meaning": "Từng trải, thêm tầng",
    "isRadical": false,
    "mainRadical": "曰",
    "totalStrokes": 12,
    "lucThu": "Hội ý",
    "ids": "⿱丷𭥴",
    "subComponents": [
      {
        "symbol": "丷",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Tằng\" (Từng trải, thêm tầng), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "僧"
    ]
  },
  "珤": {
    "symbol": "珤",
    "hanViet": "Bảo",
    "pinyin": "bǎo",
    "meaning": "Ngọc quý và bình sành",
    "isRadical": false,
    "mainRadical": "玉",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿰王缶",
    "subComponents": [
      {
        "symbol": "王",
        "hanViet": "Ngọc",
        "meaning": "Đá quý",
        "isRadical": true
      },
      {
        "symbol": "缶",
        "hanViet": "Phẫu",
        "meaning": "Đồ sành nung",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Bảo\" (Ngọc quý và bình sành), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "寶"
    ]
  },
  "矛": {
    "symbol": "矛",
    "hanViet": "Mâu",
    "pinyin": "máo",
    "meaning": "Cây giáo, mâu",
    "isRadical": true,
    "mainRadical": "矛",
    "totalStrokes": 5,
    "lucThu": "Tượng hình",
    "ids": "⿱龴⿹𠄐丿",
    "subComponents": [
      {
        "symbol": "龴",
        "hanViet": "Nét gập",
        "meaning": "Đầu nét chữ Mâu/Dũng",
        "isRadical": false
      },
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Mâu — Cây giáo, mâu), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "務"
    ]
  },
  "务": {
    "symbol": "务",
    "hanViet": "Vụ",
    "pinyin": "wù",
    "meaning": "Chuyên lo",
    "isRadical": false,
    "mainRadical": "力",
    "totalStrokes": 6,
    "ids": "⿱夂力",
    "subComponents": [
      {
        "symbol": "夂",
        "hanViet": "Trỉ",
        "meaning": "Bàn chân bước tới",
        "isRadical": true
      },
      {
        "symbol": "力",
        "hanViet": "Lực",
        "meaning": "Sức khỏe, cố gắng",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Vụ\" (Chuyên lo), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "務"
    ]
  },
  "皿": {
    "symbol": "皿",
    "hanViet": "Mãnh",
    "pinyin": "mǐn",
    "meaning": "Cái bát, bồn đựng",
    "isRadical": true,
    "mainRadical": "皿",
    "totalStrokes": 5,
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Mãnh — Cái bát, bồn đựng), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "盡",
      "寧"
    ]
  },
  "曷": {
    "symbol": "曷",
    "hanViet": "Hạt",
    "pinyin": "hé",
    "meaning": "Sao chẳng, hỏi vặn",
    "isRadical": false,
    "mainRadical": "曰",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿱日匃",
    "subComponents": [
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Hạt\" (Sao chẳng, hỏi vặn), đóng vai trò gợi ý hoặc gợi âm trong 2 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "竭",
      "偈"
    ]
  },
  "酋": {
    "symbol": "酋",
    "hanViet": "Tù",
    "pinyin": "qiú",
    "meaning": "Rượu ủ lâu, thủ lĩnh",
    "isRadical": false,
    "mainRadical": "酉",
    "totalStrokes": 9,
    "lucThu": "Tượng hình",
    "ids": "⿱丷酉",
    "subComponents": [
      {
        "symbol": "丷",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      },
      {
        "symbol": "酉",
        "hanViet": "Dậu",
        "meaning": "Vò rượu, giờ Dậu",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Tù\" (Rượu ủ lâu, thủ lĩnh), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "猶"
    ]
  },
  "巩": {
    "symbol": "巩",
    "hanViet": "Củng",
    "pinyin": "gǒng",
    "meaning": "Ôm giữ, đập nhịp",
    "isRadical": false,
    "mainRadical": "工",
    "totalStrokes": 6,
    "lucThu": "Hình thanh",
    "ids": "⿰工凡",
    "subComponents": [
      {
        "symbol": "工",
        "hanViet": "Công",
        "meaning": "Thợ thuyền, công phu",
        "isRadical": true
      },
      {
        "symbol": "凡",
        "hanViet": "Phàm",
        "meaning": "Phàm tục, nói chung",
        "isRadical": false
      }
    ],
    "memoryHint": "Chữ thành phần \"Củng\" (Ôm giữ, đập nhịp), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "恐"
    ]
  },
  "厂": {
    "symbol": "厂",
    "hanViet": "Hán",
    "pinyin": "chǎng",
    "meaning": "Sườn non, vách đá",
    "isRadical": true,
    "mainRadical": "厂",
    "totalStrokes": 2,
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Hán — Sườn non, vách đá), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "厭"
    ]
  },
  "猒": {
    "symbol": "猒",
    "hanViet": "Yếm",
    "pinyin": "yān",
    "meaning": "No chán",
    "isRadical": false,
    "mainRadical": "犬",
    "totalStrokes": 12,
    "ids": "⿰明犬",
    "subComponents": [
      {
        "symbol": "明",
        "hanViet": "Minh",
        "meaning": "Sáng sủa, rõ ràng",
        "isRadical": false
      },
      {
        "symbol": "犬",
        "hanViet": "Khuyển",
        "meaning": "Con chó",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Yếm\" (No chán), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "厭"
    ]
  },
  "乇": {
    "symbol": "乇",
    "hanViet": "Thác",
    "pinyin": "tuō",
    "meaning": "Rễ cỏ gửi thân",
    "isRadical": false,
    "mainRadical": "丿",
    "totalStrokes": 3,
    "ids": "⿱丿七",
    "subComponents": [
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      },
      {
        "symbol": "七",
        "hanViet": "Thất",
        "meaning": "Số bảy",
        "isRadical": false
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Thác\" (Rễ cỏ gửi thân), xuất hiện trong 2 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "託",
      "宅"
    ]
  },
  "俞": {
    "symbol": "俞",
    "hanViet": "Du",
    "pinyin": "yú",
    "meaning": "Thuyền gỗ, ưng thuận",
    "isRadical": false,
    "mainRadical": "人",
    "totalStrokes": 9,
    "ids": "⿱亼刖",
    "subComponents": [
      {
        "symbol": "刖",
        "hanViet": "Ngoạt",
        "meaning": "Chặt chân (hình phạt cổ)",
        "isRadical": false
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Du\" (Thuyền gỗ, ưng thuận), xuất hiện trong 2 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "偷",
      "榆"
    ]
  },
  "𤰇": {
    "symbol": "𤰇",
    "hanViet": "Điền",
    "meaning": "Thửa ruộng",
    "isRadical": false,
    "ids": "⿱艹⿸丆用",
    "subComponents": [
      {
        "symbol": "艹",
        "hanViet": "Thảo",
        "meaning": "Cây cỏ",
        "isRadical": true
      },
      {
        "symbol": "丆",
        "hanViet": "Hán (nét)",
        "meaning": "Nét ngang phết trên",
        "isRadical": false
      },
      {
        "symbol": "用",
        "hanViet": "Dụng",
        "meaning": "Dùng, công dụng",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Điền\" (Thửa ruộng), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "備"
    ],
    "mainRadical": "用",
    "totalStrokes": 10
  },
  "般": {
    "symbol": "般",
    "hanViet": "Ban",
    "pinyin": "bān",
    "meaning": "Xoay thuyền, hạng loại",
    "isRadical": false,
    "mainRadical": "舟",
    "totalStrokes": 10,
    "lucThu": "Hội ý",
    "ids": "⿰舟殳",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Ban\" (Xoay thuyền, hạng loại), đóng vai trò gợi ý hoặc gợi âm trong 2 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "搬",
      "槃"
    ]
  },
  "此": {
    "symbol": "此",
    "hanViet": "Thử",
    "pinyin": "cǐ",
    "meaning": "Này, tại đây",
    "isRadical": false,
    "mainRadical": "止",
    "totalStrokes": 6,
    "lucThu": "Hình thanh",
    "ids": "⿰止匕",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Thử\" (Này, tại đây), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "柴"
    ]
  },
  "軍": {
    "symbol": "軍",
    "hanViet": "Quân",
    "pinyin": "jūn",
    "meaning": "Đoàn xe quân đội",
    "isRadical": false,
    "mainRadical": "車",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿱冖車",
    "subComponents": [
      {
        "symbol": "冖",
        "hanViet": "Mịch",
        "meaning": "Trùm phủ lên trên",
        "isRadical": true
      },
      {
        "symbol": "車",
        "hanViet": "Xa",
        "meaning": "Chiếc xe",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Quân\" (Đoàn xe quân đội), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "運"
    ]
  },
  "乀": {
    "symbol": "乀",
    "hanViet": "Nét mác",
    "meaning": "Nét mác kéo phải",
    "isRadical": false,
    "memoryHint": "Thành phần cấu tạo \"Nét mác\" (Nét mác kéo phải), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "水"
    ],
    "mainRadical": "丿",
    "totalStrokes": 1,
    "pinyin": "fú"
  },
  "首": {
    "symbol": "首",
    "hanViet": "Thủ",
    "pinyin": "shǒu",
    "meaning": "Cái đầu",
    "isRadical": true,
    "mainRadical": "首",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿱丷自",
    "subComponents": [
      {
        "symbol": "丷",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      },
      {
        "symbol": "自",
        "hanViet": "Tự",
        "meaning": "Tự mình, cái mũi",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Thủ — Cái đầu), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "道"
    ]
  },
  "乍": {
    "symbol": "乍",
    "hanViet": "Sạ",
    "pinyin": "zhà",
    "meaning": "Vừa mới khởi lên",
    "isRadical": false,
    "mainRadical": "丿",
    "totalStrokes": 5,
    "ids": "⿸丿⿻下一",
    "subComponents": [
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      },
      {
        "symbol": "下",
        "hanViet": "Hạ",
        "meaning": "Xuống dưới, buông xuống",
        "isRadical": false
      },
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Sạ\" (Vừa mới khởi lên), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "作"
    ]
  },
  "才": {
    "symbol": "才",
    "hanViet": "Tài",
    "pinyin": "cái",
    "meaning": "Mầm cây, tài năng",
    "isRadical": false,
    "mainRadical": "手",
    "totalStrokes": 3,
    "lucThu": "Hội ý",
    "memoryHint": "Chữ thành phần \"Tài\" (Mầm cây, tài năng), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "在"
    ]
  },
  "炏": {
    "symbol": "炏",
    "hanViet": "Viêm",
    "pinyin": "kài",
    "meaning": "Hai ngọn lửa đèn",
    "isRadical": false,
    "mainRadical": "火",
    "totalStrokes": 8,
    "lucThu": "Tượng hình",
    "ids": "⿰火火",
    "subComponents": [
      {
        "symbol": "火",
        "hanViet": "Hỏa",
        "meaning": "Lửa",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Viêm\" (Hai ngọn lửa đèn), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "勞"
    ]
  },
  "曲": {
    "symbol": "曲",
    "hanViet": "Khúc",
    "pinyin": "qū",
    "meaning": "Cong uốn, giỏ tre",
    "isRadical": false,
    "mainRadical": "曰",
    "totalStrokes": 6,
    "lucThu": "Tượng hình",
    "ids": "⿻曰⿰丨丨",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Khúc\" (Cong uốn, giỏ tre), đóng vai trò gợi ý hoặc gợi âm trong 2 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "曹",
      "典"
    ]
  },
  "奚": {
    "symbol": "奚",
    "hanViet": "Hề",
    "pinyin": "xī",
    "meaning": "Sao lại",
    "isRadical": false,
    "mainRadical": "大",
    "totalStrokes": 10,
    "ids": "⿱爫⿱幺大",
    "subComponents": [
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
    "memoryHint": "Thành phần cấu tạo \"Hề\" (Sao lại), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "溪"
    ]
  },
  "𡗗": {
    "symbol": "𡗗",
    "hanViet": "Thung (trên)",
    "meaning": "Hai tay cầm chày giã",
    "isRadical": false,
    "ids": "⿻三人",
    "subComponents": [
      {
        "symbol": "三",
        "hanViet": "Tam",
        "meaning": "Số ba",
        "isRadical": false
      },
      {
        "symbol": "人",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Thung (trên)\" (Hai tay cầm chày giã), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "舂"
    ],
    "mainRadical": "大",
    "totalStrokes": 5,
    "pinyin": "pěng"
  },
  "臼": {
    "symbol": "臼",
    "hanViet": "Cữu",
    "pinyin": "jiù",
    "meaning": "Cái cối giã gạo",
    "isRadical": true,
    "mainRadical": "臼",
    "totalStrokes": 6,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Cữu — Cái cối giã gạo), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "舂"
    ]
  },
  "夆": {
    "symbol": "夆",
    "hanViet": "Phùng",
    "pinyin": "féng",
    "meaning": "Gặp gỡ, vươn nhọn lên (thành phần chữ Phong 峰)",
    "isRadical": false,
    "mainRadical": "夂",
    "totalStrokes": 7,
    "lucThu": "Hình thanh",
    "ids": "⿱夂丰",
    "subComponents": [
      {
        "symbol": "夂",
        "hanViet": "Trỉ",
        "meaning": "Bàn chân bước tới",
        "isRadical": true
      },
      {
        "symbol": "丰",
        "hanViet": "Phong",
        "meaning": "Cỏ cây tươi tốt sum suê / vạch khắc (bộ Cổn 丨 + 3 nét)",
        "isRadical": false
      }
    ],
    "memoryHint": "Chữ thành phần \"Phong\" (Bước chạm đỉnh nhọn), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "峰"
    ]
  },
  "𠮛": {
    "symbol": "𠮛",
    "hanViet": "Khẩu",
    "meaning": "Miệng",
    "isRadical": false,
    "ids": "⿱一口",
    "subComponents": [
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
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Khẩu\" (Miệng), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "司"
    ],
    "mainRadical": "口",
    "totalStrokes": 4
  },
  "為": {
    "symbol": "為",
    "hanViet": "Vi",
    "pinyin": "wéi",
    "meaning": "Làm, vì",
    "isRadical": false,
    "mainRadical": "火",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "memoryHint": "Chữ thành phần \"Vi\" (Làm, vì), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "溈"
    ]
  },
  "良": {
    "symbol": "良",
    "hanViet": "Lương",
    "pinyin": "liáng",
    "meaning": "Tốt lành",
    "isRadical": false,
    "mainRadical": "艮",
    "totalStrokes": 7,
    "ids": "⿱丶艮",
    "subComponents": [
      {
        "symbol": "丶",
        "hanViet": "Chủ",
        "meaning": "Nét chấm đơn",
        "isRadical": true
      },
      {
        "symbol": "艮",
        "hanViet": "Cấn",
        "meaning": "Quẻ Cấn, dừng vững",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Lương\" (Tốt lành), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "食"
    ]
  },
  "先": {
    "symbol": "先",
    "hanViet": "Tiên",
    "pinyin": "xiān",
    "meaning": "Đi trước",
    "isRadical": false,
    "mainRadical": "儿",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿱𠂒儿",
    "subComponents": [
      {
        "symbol": "儿",
        "hanViet": "Nhân",
        "meaning": "Đôi chân người",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Tiên\" (Đi trước), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "洗"
    ]
  },
  "壽": {
    "symbol": "壽",
    "hanViet": "Thọ",
    "pinyin": "shòu",
    "meaning": "Trường thọ",
    "isRadical": false,
    "mainRadical": "士",
    "totalStrokes": 14,
    "lucThu": "Hội ý",
    "ids": "⿳⿳士乛工一吋",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Thọ\" (Trường thọ), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "籌"
    ]
  },
  "乛": {
    "symbol": "乛",
    "hanViet": "Nét móc",
    "pinyin": "ya",
    "meaning": "Nét ngang móc",
    "isRadical": false,
    "mainRadical": "乙",
    "totalStrokes": 1,
    "memoryHint": "Thành phần cấu tạo \"Nét móc\" (Nét ngang móc), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "壽"
    ]
  },
  "吋": {
    "symbol": "吋",
    "hanViet": "Thốn",
    "pinyin": "cùn",
    "meaning": "Tấc (tổ hợp 口+寸)",
    "isRadical": false,
    "mainRadical": "口",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿰口寸",
    "subComponents": [
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      },
      {
        "symbol": "寸",
        "hanViet": "Thốn",
        "meaning": "Tấc, gang tay, phép tắc",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Thốn\" (Tấc (tổ hợp 口+寸)), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "壽"
    ]
  },
  "冬": {
    "symbol": "冬",
    "hanViet": "Đông",
    "pinyin": "dōng",
    "meaning": "Mùa đông cuối năm",
    "isRadical": false,
    "mainRadical": "冫",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "ids": "⿱夂⺀",
    "subComponents": [
      {
        "symbol": "夂",
        "hanViet": "Trỉ",
        "meaning": "Bàn chân bước tới",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Đông\" (Mùa đông cuối năm), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "終"
    ]
  },
  "耒": {
    "symbol": "耒",
    "hanViet": "Lỗi",
    "pinyin": "lěi",
    "meaning": "Cái cày ruộng",
    "isRadical": true,
    "mainRadical": "耒",
    "totalStrokes": 6,
    "lucThu": "Tượng hình",
    "ids": "⿻丰八",
    "subComponents": [
      {
        "symbol": "丰",
        "hanViet": "Phong",
        "meaning": "Cỏ cây tươi tốt sum suê / vạch khắc (bộ Cổn 丨 + 3 nét)",
        "isRadical": false
      },
      {
        "symbol": "八",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Lỗi — Cái cày ruộng), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "耕"
    ]
  },
  "井": {
    "symbol": "井",
    "hanViet": "Tỉnh",
    "pinyin": "jǐng",
    "meaning": "Cái giếng, ô đất vuông",
    "isRadical": false,
    "mainRadical": "二",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "memoryHint": "Chữ thành phần \"Tỉnh\" (Cái giếng, ô đất vuông), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "耕"
    ]
  },
  "具": {
    "symbol": "具",
    "hanViet": "Cụ",
    "pinyin": "jù",
    "meaning": "Đầy đủ",
    "isRadical": false,
    "mainRadical": "八",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿱目⿱一八",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Cụ\" (Đầy đủ), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "俱"
    ]
  },
  "旁": {
    "symbol": "旁",
    "hanViet": "Bàng",
    "pinyin": "páng",
    "meaning": "Bên cạnh",
    "isRadical": false,
    "mainRadical": "方",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿱立方",
    "subComponents": [
      {
        "symbol": "立",
        "hanViet": "Lập",
        "meaning": "Đứng vững",
        "isRadical": true
      },
      {
        "symbol": "方",
        "hanViet": "Phương",
        "meaning": "Vuông, phương hướng",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Bàng\" (Bên cạnh), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "榜"
    ]
  },
  "羕": {
    "symbol": "羕",
    "hanViet": "Dạng",
    "pinyin": "yàng",
    "meaning": "Dòng nước dài / kiểu mẫu",
    "isRadical": false,
    "mainRadical": "羊",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿱羊永",
    "subComponents": [
      {
        "symbol": "羊",
        "hanViet": "Dương",
        "meaning": "Con dê, cừu",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Dạng\" (Dòng nước dài / kiểu mẫu), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "樣"
    ]
  },
  "釆": {
    "symbol": "釆",
    "hanViet": "Thái / Biện",
    "pinyin": "biàn",
    "meaning": "Tay hái rau / phân biệt (bộ 165)",
    "isRadical": true,
    "mainRadical": "采",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿱丿米",
    "subComponents": [
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      },
      {
        "symbol": "米",
        "hanViet": "Mễ",
        "meaning": "Hạt gạo",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Thái / Biện — Tay hái rau / phân biệt (bộ 165)), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "悉",
      "釋"
    ]
  },
  "專": {
    "symbol": "專",
    "hanViet": "Chuyên",
    "pinyin": "zhuān",
    "meaning": "Chuyên nhất",
    "isRadical": false,
    "mainRadical": "寸",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿱叀寸",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Chuyên\" (Chuyên nhất), đóng vai trò gợi ý hoặc gợi âm trong 2 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "傳",
      "轉"
    ]
  },
  "登": {
    "symbol": "登",
    "hanViet": "Đăng",
    "pinyin": "dēng",
    "meaning": "Bước lên cao",
    "isRadical": false,
    "mainRadical": "癶",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿱癶豆",
    "subComponents": [
      {
        "symbol": "癶",
        "hanViet": "Bát",
        "meaning": "Dang hai chân bước",
        "isRadical": true
      },
      {
        "symbol": "豆",
        "hanViet": "Đậu",
        "meaning": "Bát đựng đồ thờ, hạt đậu",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Đăng\" (Bước lên cao), đóng vai trò gợi ý hoặc gợi âm trong 2 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "燈",
      "證"
    ]
  },
  "其": {
    "symbol": "其",
    "hanViet": "Kỳ",
    "pinyin": "qí",
    "meaning": "Cái thúng, ấy",
    "isRadical": false,
    "mainRadical": "八",
    "totalStrokes": 8,
    "ids": "⿱甘⿱一八",
    "subComponents": [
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
    "memoryHint": "Thành phần cấu tạo \"Kỳ\" (Cái thúng, ấy), xuất hiện trong 2 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "斯",
      "期"
    ]
  },
  "幸": {
    "symbol": "幸",
    "hanViet": "Hạnh",
    "pinyin": "xìng",
    "meaning": "May mắn, cởi trói",
    "isRadical": false,
    "mainRadical": "干",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿱土⿱丷干",
    "subComponents": [
      {
        "symbol": "土",
        "hanViet": "Thổ",
        "meaning": "Đất",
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
    "memoryHint": "Chữ thành phần \"Hạnh\" (May mắn, cởi trói), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "執"
    ]
  },
  "丸": {
    "symbol": "丸",
    "hanViet": "Hoàn",
    "pinyin": "wán",
    "meaning": "Viên tròn",
    "isRadical": false,
    "mainRadical": "丶",
    "totalStrokes": 3,
    "lucThu": "Tượng hình",
    "ids": "⿻九丶",
    "subComponents": [
      {
        "symbol": "丶",
        "hanViet": "Chủ",
        "meaning": "Nét chấm đơn",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Hoàn\" (Viên tròn), đóng vai trò gợi ý hoặc gợi âm trong 2 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "執",
      "孰"
    ]
  },
  "朱": {
    "symbol": "朱",
    "hanViet": "Chu",
    "pinyin": "zhū",
    "meaning": "Lõi gỗ đỏ",
    "isRadical": false,
    "mainRadical": "木",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿻一木",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Chu\" (Lõi gỗ đỏ), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "殊"
    ]
  },
  "乚": {
    "symbol": "乚",
    "hanViet": "Ất",
    "pinyin": "gōu",
    "meaning": "Chim én, nét móc cong",
    "isRadical": true,
    "mainRadical": "乙",
    "totalStrokes": 1,
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Ất — Chim én, nét móc cong), xuất hiện trong 3 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "也",
      "亂",
      "七"
    ]
  },
  "廾": {
    "symbol": "廾",
    "hanViet": "Củng",
    "pinyin": "gǒng",
    "meaning": "Chắp hai tay",
    "isRadical": true,
    "mainRadical": "廾",
    "totalStrokes": 3,
    "lucThu": "Hội ý",
    "ids": "⿻一⿰丿丨",
    "subComponents": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      },
      {
        "symbol": "丨",
        "hanViet": "Sổ",
        "meaning": "Nét sổ thẳng đứng",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Củng — Chắp hai tay), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "共",
      "棄"
    ]
  },
  "母": {
    "symbol": "母",
    "hanViet": "Vô",
    "pinyin": "mǔ",
    "meaning": "Đừng, chớ",
    "isRadical": true,
    "mainRadical": "毋",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Vô — Đừng, chớ), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "每"
    ]
  },
  "缶": {
    "symbol": "缶",
    "hanViet": "Phẫu",
    "pinyin": "fǒu",
    "meaning": "Đồ sành nung",
    "isRadical": true,
    "mainRadical": "缶",
    "totalStrokes": 6,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Phẫu — Đồ sành nung), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "缺"
    ]
  },
  "廷": {
    "symbol": "廷",
    "hanViet": "Đình",
    "pinyin": "tíng",
    "meaning": "Sân triều đình thẳng",
    "isRadical": false,
    "mainRadical": "廴",
    "totalStrokes": 7,
    "lucThu": "Hình thanh",
    "ids": "⿺廴壬",
    "subComponents": [
      {
        "symbol": "廴",
        "hanViet": "Dẫn",
        "meaning": "Đi gần, bước dài",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Đình\" (Sân triều đình thẳng), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "挺"
    ]
  },
  "幺": {
    "symbol": "幺",
    "hanViet": "Yêu",
    "pinyin": "yāo",
    "meaning": "Nhỏ bé, sợi tơ nhỏ",
    "isRadical": true,
    "mainRadical": "幺",
    "totalStrokes": 3,
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Yêu — Nhỏ bé, sợi tơ nhỏ), xuất hiện trong 4 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "奚",
      "樂",
      "幻",
      "後"
    ]
  },
  "艮": {
    "symbol": "艮",
    "hanViet": "Cấn",
    "pinyin": "gěn",
    "meaning": "Quẻ Cấn, dừng vững",
    "isRadical": true,
    "mainRadical": "艮",
    "totalStrokes": 6,
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Cấn — Quẻ Cấn, dừng vững), xuất hiện trong 3 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "退",
      "眼",
      "根"
    ]
  },
  "宿": {
    "symbol": "宿",
    "hanViet": "Túc",
    "pinyin": "sù",
    "meaning": "Nghỉ đêm, từ xưa",
    "isRadical": false,
    "mainRadical": "宀",
    "totalStrokes": 11,
    "lucThu": "Hội ý",
    "ids": "⿱宀佰",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Túc\" (Nghỉ đêm, từ xưa), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "縮"
    ]
  },
  "余": {
    "symbol": "余",
    "hanViet": "Dư",
    "pinyin": "yú",
    "meaning": "Ta, dư dả",
    "isRadical": false,
    "mainRadical": "人",
    "totalStrokes": 7,
    "ids": "⿱亼朩",
    "memoryHint": "Thành phần cấu tạo \"Dư\" (Ta, dư dả), xuất hiện trong 2 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "除",
      "徐"
    ]
  },
  "五": {
    "symbol": "五",
    "hanViet": "Ngũ",
    "pinyin": "wǔ",
    "meaning": "Số năm",
    "isRadical": false,
    "mainRadical": "二",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿱一𫝀",
    "subComponents": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Ngũ\" (Số năm), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "吾"
    ]
  },
  "莫": {
    "symbol": "莫",
    "hanViet": "Mạc",
    "pinyin": "mò",
    "meaning": "Chớ, chiều muộn",
    "isRadical": false,
    "mainRadical": "艹",
    "totalStrokes": 11,
    "ids": "⿱艹旲",
    "subComponents": [
      {
        "symbol": "艹",
        "hanViet": "Thảo",
        "meaning": "Cây cỏ",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Mạc\" (Chớ, chiều muộn), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "暮"
    ]
  },
  "㠯": {
    "symbol": "㠯",
    "hanViet": "Dĩ",
    "pinyin": "yǐ",
    "meaning": "Lấy, dùng (dạng cổ của 以)",
    "isRadical": false,
    "mainRadical": "己",
    "totalStrokes": 5,
    "memoryHint": "Thành phần cấu tạo \"Dĩ\" (Lấy, dùng (dạng cổ của 以)), xuất hiện trong 2 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "師",
      "歸"
    ]
  },
  "帀": {
    "symbol": "帀",
    "hanViet": "Táp",
    "pinyin": "zā",
    "meaning": "Đi vòng quanh",
    "isRadical": false,
    "mainRadical": "巾",
    "totalStrokes": 4,
    "ids": "⿱一巾",
    "subComponents": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "巾",
        "hanViet": "Cân",
        "meaning": "Khăn vải",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Táp\" (Đi vòng quanh), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "師"
    ]
  },
  "睪": {
    "symbol": "睪",
    "hanViet": "Dịch",
    "pinyin": "yì",
    "meaning": "Quan sát xét kỹ, tháo gỡ dây buộc",
    "isRadical": false,
    "mainRadical": "目",
    "totalStrokes": 13,
    "lucThu": "Hội ý",
    "ids": "⿱罒幸",
    "subComponents": [
      {
        "symbol": "罒",
        "hanViet": "Võng",
        "meaning": "Tấm lưới",
        "isRadical": true
      },
      {
        "symbol": "幸",
        "hanViet": "Hạnh",
        "meaning": "May mắn, cởi trói",
        "isRadical": false
      }
    ],
    "memoryHint": "Trên là con mắt ngang (罒) quan sát, dưới là tháo cởi (幸) — ghép với bộ Biện (釆) thành chữ Thích (釋 — cởi mở, họ Đức Phật Thích Ca).",
    "usedInChars": [
      "釋"
    ]
  },
  "加": {
    "symbol": "加",
    "hanViet": "Gia",
    "pinyin": "jiā",
    "meaning": "Thêm vào",
    "isRadical": false,
    "mainRadical": "力",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "ids": "⿰力口",
    "subComponents": [
      {
        "symbol": "力",
        "hanViet": "Lực",
        "meaning": "Sức khỏe, cố gắng",
        "isRadical": true
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Gia\" (Thêm vào), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "迦"
    ]
  },
  "牛": {
    "symbol": "牛",
    "hanViet": "Ngưu",
    "pinyin": "niú",
    "meaning": "Con trâu, bò",
    "isRadical": true,
    "mainRadical": "牛",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Ngưu — Con trâu, bò), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "牟",
      "犍"
    ]
  },
  "关": {
    "symbol": "关",
    "hanViet": "Quan",
    "pinyin": "guān",
    "meaning": "Đóng mở / hai tay cầm",
    "isRadical": false,
    "mainRadical": "八",
    "totalStrokes": 6,
    "ids": "⿱丷天",
    "subComponents": [
      {
        "symbol": "丷",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      },
      {
        "symbol": "天",
        "hanViet": "Thiên",
        "meaning": "Bầu trời, cõi trời",
        "isRadical": false
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Quan\" (Đóng mở / hai tay cầm), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "送"
    ]
  },
  "叒": {
    "symbol": "叒",
    "hanViet": "Nhược",
    "pinyin": "ruò",
    "meaning": "Ba bàn tay thuận hòa",
    "isRadical": false,
    "mainRadical": "又",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿱又⿰又又",
    "subComponents": [
      {
        "symbol": "又",
        "hanViet": "Hựu",
        "meaning": "Bàn tay phải",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Nhược\" (Ba bàn tay thuận hòa), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "桑"
    ]
  },
  "冘": {
    "symbol": "冘",
    "hanViet": "Dâm / Do",
    "pinyin": "yín",
    "meaning": "Chìm xuống, do dự bước đi",
    "isRadical": false,
    "mainRadical": "冖",
    "totalStrokes": 4,
    "lucThu": "Hình thanh",
    "ids": "⿸巾乚",
    "subComponents": [
      {
        "symbol": "巾",
        "hanViet": "Cân",
        "meaning": "Khăn vải",
        "isRadical": true
      },
      {
        "symbol": "乚",
        "hanViet": "Ất",
        "meaning": "Chim én, nét móc cong",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Dâm\" (Chìm xuống, do dự), đóng vai trò gợi ý hoặc gợi âm trong 2 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "沈",
      "枕"
    ]
  },
  "馬": {
    "symbol": "馬",
    "hanViet": "Mã",
    "pinyin": "mǎ",
    "meaning": "Con ngựa",
    "isRadical": true,
    "mainRadical": "馬",
    "totalStrokes": 10,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Mã — Con ngựa), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "駐"
    ]
  },
  "丙": {
    "symbol": "丙",
    "hanViet": "Bính",
    "pinyin": "bǐng",
    "meaning": "Lửa sáng nóng bên trong",
    "isRadical": false,
    "mainRadical": "一",
    "totalStrokes": 5,
    "ids": "⿱一内",
    "subComponents": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Bính\" (Lửa sáng nóng bên trong), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "病"
    ]
  },
  "勿": {
    "symbol": "勿",
    "hanViet": "Vật",
    "pinyin": "wù",
    "meaning": "Chớ, đừng",
    "isRadical": false,
    "mainRadical": "勹",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿹勹⿰丿丿",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Vật\" (Chớ, đừng), đóng vai trò gợi ý hoặc gợi âm trong 2 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "易",
      "忽"
    ]
  },
  "林": {
    "symbol": "林",
    "hanViet": "Lâm",
    "pinyin": "lín",
    "meaning": "Rừng hai cây",
    "isRadical": false,
    "mainRadical": "木",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿰木木",
    "subComponents": [
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Lâm\" (Rừng hai cây), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "禁"
    ]
  },
  "示": {
    "symbol": "示",
    "hanViet": "Thị",
    "pinyin": "shì",
    "meaning": "Bàn thờ cúng tổ tiên, lễ nghi",
    "isRadical": true,
    "mainRadical": "示",
    "totalStrokes": 5,
    "lucThu": "Tượng hình",
    "ids": "⿱二小",
    "subComponents": [
      {
        "symbol": "二",
        "hanViet": "Nhị",
        "meaning": "Số hai",
        "isRadical": true
      },
      {
        "symbol": "小",
        "hanViet": "Tiểu",
        "meaning": "Nhỏ bé",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Thị — Bàn thờ cúng tổ tiên, lễ nghi), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "禁"
    ]
  },
  "龷": {
    "symbol": "龷",
    "hanViet": "Cộng (đầu)",
    "meaning": "Phần đầu chữ Cộng/Tích",
    "isRadical": false,
    "ids": "⿱卄一",
    "subComponents": [
      {
        "symbol": "卄",
        "hanViet": "Nhập",
        "meaning": "Số hai mươi / đầu thảo",
        "isRadical": false
      },
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Cộng (đầu)\" (Phần đầu chữ Cộng/Tích), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "散"
    ],
    "mainRadical": "艹",
    "totalStrokes": 4
  },
  "侌": {
    "symbol": "侌",
    "hanViet": "Âm",
    "pinyin": "yīn",
    "meaning": "Mây che bóng râm",
    "isRadical": false,
    "mainRadical": "人",
    "totalStrokes": 8,
    "lucThu": "Hình thanh",
    "ids": "⿱今云",
    "subComponents": [
      {
        "symbol": "今",
        "hanViet": "Kim",
        "meaning": "Nay, hiện tại",
        "isRadical": false
      },
      {
        "symbol": "云",
        "hanViet": "Vân",
        "meaning": "Nói rằng, dạy rằng",
        "isRadical": false
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Âm\" (Mây che bóng râm), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "陰"
    ]
  },
  "甾": {
    "symbol": "甾",
    "hanViet": "Tai / Truy",
    "pinyin": "zī / zāi",
    "meaning": "Đất mới khai khẩn (thành phần chữ Tri 緇)",
    "isRadical": false,
    "mainRadical": "田",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿱巛田",
    "subComponents": [
      {
        "symbol": "巛",
        "hanViet": "Xuyên",
        "meaning": "Sông",
        "isRadical": true
      },
      {
        "symbol": "田",
        "hanViet": "Điền",
        "meaning": "Ruộng",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Tri\" (Đất mới vỡ / màu sẫm), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "緇"
    ]
  },
  "龶": {
    "symbol": "龶",
    "hanViet": "Thanh (đầu)",
    "meaning": "Mầm cây vươn trên",
    "isRadical": false,
    "mainRadical": "土",
    "totalStrokes": 4,
    "memoryHint": "Thành phần cấu tạo \"Thanh (đầu)\" (Mầm cây vươn trên), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "素"
    ]
  },
  "糸": {
    "symbol": "糸",
    "hanViet": "Mịch",
    "pinyin": "mì",
    "meaning": "Sợi tơ, nối liền",
    "isRadical": true,
    "mainRadical": "糸",
    "totalStrokes": 6,
    "lucThu": "Tượng hình",
    "ids": "⿱幺小",
    "subComponents": [
      {
        "symbol": "幺",
        "hanViet": "Yêu",
        "meaning": "Nhỏ bé, sợi tơ nhỏ",
        "isRadical": true
      },
      {
        "symbol": "小",
        "hanViet": "Tiểu",
        "meaning": "Nhỏ bé",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Mịch — Sợi tơ, nối liền), xuất hiện trong 3 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "緇",
      "素",
      "繫"
    ]
  },
  "介": {
    "symbol": "介",
    "hanViet": "Giới",
    "pinyin": "jiè",
    "meaning": "Ngăn ranh, ở giữa",
    "isRadical": false,
    "mainRadical": "人",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿱人⿰丿丨",
    "subComponents": [
      {
        "symbol": "人",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      },
      {
        "symbol": "丨",
        "hanViet": "Sổ",
        "meaning": "Nét sổ thẳng đứng",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Giới\" (Ngăn ranh, ở giữa), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "界"
    ]
  },
  "穴": {
    "symbol": "穴",
    "hanViet": "Huyệt",
    "pinyin": "xué",
    "meaning": "Cái hang",
    "isRadical": true,
    "mainRadical": "穴",
    "totalStrokes": 5,
    "lucThu": "Tượng hình",
    "ids": "⿱宀八",
    "subComponents": [
      {
        "symbol": "宀",
        "hanViet": "Miên",
        "meaning": "Mái nhà",
        "isRadical": true
      },
      {
        "symbol": "八",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Huyệt — Cái hang), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "空"
    ]
  },
  "化": {
    "symbol": "化",
    "hanViet": "Hóa",
    "pinyin": "huà",
    "meaning": "Biến hóa",
    "isRadical": false,
    "mainRadical": "匕",
    "totalStrokes": 4,
    "ids": "⿰亻匕",
    "subComponents": [
      {
        "symbol": "亻",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "匕",
        "hanViet": "Bỉ",
        "meaning": "Cái thìa, cái môi",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Hóa\" (Biến hóa), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "花"
    ]
  },
  "七": {
    "symbol": "七",
    "hanViet": "Thất",
    "pinyin": "qī",
    "meaning": "Số bảy",
    "isRadical": false,
    "mainRadical": "一",
    "totalStrokes": 2,
    "ids": "⿻一乚",
    "subComponents": [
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
    "memoryHint": "Thành phần cấu tạo \"Thất\" (Số bảy), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "切"
    ]
  },
  "氺": {
    "symbol": "氺",
    "hanViet": "Thủy",
    "pinyin": "shui",
    "meaning": "Nước",
    "isRadical": true,
    "mainRadical": "水",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "ids": "⿻亅⿱丷八",
    "subComponents": [
      {
        "symbol": "亅",
        "hanViet": "Móc",
        "meaning": "Nét sổ móc lên",
        "isRadical": true
      },
      {
        "symbol": "丷",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      },
      {
        "symbol": "八",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Thủy — Nước), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "屬"
    ]
  },
  "右": {
    "symbol": "右",
    "hanViet": "Hữu",
    "pinyin": "yòu",
    "meaning": "Bên phải",
    "isRadical": false,
    "mainRadical": "口",
    "totalStrokes": 5,
    "ids": "⿸𠂇口",
    "subComponents": [
      {
        "symbol": "𠂇",
        "hanViet": "Tả",
        "meaning": "Bàn tay trái",
        "isRadical": false
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Hữu\" (Bên phải), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "若"
    ]
  },
  "亍": {
    "symbol": "亍",
    "hanViet": "Xúc",
    "pinyin": "chù",
    "meaning": "Bước chân phải ngắn",
    "isRadical": false,
    "mainRadical": "二",
    "totalStrokes": 3,
    "ids": "⿱一丁",
    "subComponents": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "丁",
        "hanViet": "Đinh",
        "meaning": "Cây đinh, chữ Đinh",
        "isRadical": false
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Xúc\" (Bước chân phải), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "行"
    ]
  },
  "遀": {
    "symbol": "遀",
    "hanViet": "Tùy",
    "pinyin": "suí",
    "meaning": "Theo sau",
    "isRadical": false,
    "mainRadical": "辶",
    "totalStrokes": 13,
    "ids": "⿺辶⿱左月",
    "subComponents": [
      {
        "symbol": "辶",
        "hanViet": "Sước",
        "meaning": "Đi xa, bước đi",
        "isRadical": true
      },
      {
        "symbol": "月",
        "hanViet": "Nguyệt",
        "meaning": "Mặt trăng (hoặc biến thể bộ Nhục – thịt)",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Tùy\" (Theo sau), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "隨"
    ]
  },
  "竟": {
    "symbol": "竟",
    "hanViet": "Cánh",
    "pinyin": "jìng",
    "meaning": "Cuối cùng, rốt cuộc",
    "isRadical": false,
    "mainRadical": "音",
    "totalStrokes": 11,
    "lucThu": "Hội ý",
    "ids": "⿱音儿",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Cánh\" (Cuối cùng, rốt cuộc), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "境"
    ]
  },
  "票": {
    "symbol": "票",
    "hanViet": "Phiếu",
    "pinyin": "piào",
    "meaning": "Lửa nhẹ bay bổng",
    "isRadical": false,
    "mainRadical": "示",
    "totalStrokes": 11,
    "lucThu": "Hội ý",
    "ids": "⿱覀示",
    "subComponents": [
      {
        "symbol": "覀",
        "hanViet": "Á",
        "meaning": "Che đậy lên trên",
        "isRadical": true
      },
      {
        "symbol": "示",
        "hanViet": "Thị",
        "meaning": "Bàn thờ cúng tổ tiên, lễ nghi",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Phiếu\" (Lửa nhẹ bay bổng), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "飄"
    ]
  },
  "㐬": {
    "symbol": "㐬",
    "hanViet": "Lưu",
    "pinyin": "liú",
    "meaning": "Dòng chảy xuôi",
    "isRadical": false,
    "mainRadical": "亠",
    "totalStrokes": 7,
    "ids": "⿳亠厶川",
    "subComponents": [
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
        "symbol": "川",
        "hanViet": "Xuyên",
        "meaning": "Sông",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Lưu\" (Dòng chảy xuôi), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "流"
    ]
  },
  "長": {
    "symbol": "長",
    "hanViet": "Trường",
    "pinyin": "cháng",
    "meaning": "Dài lâu",
    "isRadical": true,
    "mainRadical": "長",
    "totalStrokes": 8,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Trường — Dài lâu), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "長"
    ]
  },
  "敃": {
    "symbol": "敃",
    "hanViet": "Mẫn",
    "pinyin": "mǐn",
    "meaning": "Cố gắng, thương xót",
    "isRadical": false,
    "mainRadical": "攴",
    "totalStrokes": 9,
    "lucThu": "Hình thanh",
    "ids": "⿰民攵",
    "subComponents": [
      {
        "symbol": "攵",
        "hanViet": "Phốc",
        "meaning": "Tay cầm roi đánh nhẹ, giáo hóa",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Mẫn\" (Cố gắng, thương xót), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "愍"
    ]
  },
  "孝": {
    "symbol": "孝",
    "hanViet": "Hiếu",
    "pinyin": "xiào",
    "meaning": "Lòng hiếu thảo",
    "isRadical": false,
    "mainRadical": "子",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿸耂子",
    "subComponents": [
      {
        "symbol": "耂",
        "hanViet": "Lão",
        "meaning": "Người già",
        "isRadical": true
      },
      {
        "symbol": "子",
        "hanViet": "Tử",
        "meaning": "Con",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Hiếu\" (Lòng hiếu thảo), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "教"
    ]
  },
  "龴": {
    "symbol": "龴",
    "hanViet": "Nét gập",
    "meaning": "Đầu nét chữ Mâu/Dũng",
    "isRadical": false,
    "memoryHint": "Thành phần cấu tạo \"Nét gập\" (Đầu nét chữ Mâu/Dũng), xuất hiện trong 2 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "令",
      "疑"
    ],
    "mainRadical": "乙",
    "totalStrokes": 2
  },
  "巛": {
    "symbol": "巛",
    "hanViet": "Xuyên",
    "pinyin": "chuān",
    "meaning": "Sông",
    "isRadical": true,
    "mainRadical": "川",
    "totalStrokes": 3,
    "lucThu": "Tượng hình",
    "ids": "⿲𡿨𡿨𡿨",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Xuyên — Sông), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "惱"
    ]
  },
  "囟": {
    "symbol": "囟",
    "hanViet": "Tín",
    "pinyin": "xìn",
    "meaning": "Thóp đầu, bộ não",
    "isRadical": false,
    "mainRadical": "囗",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿱丿⿴囗乂",
    "subComponents": [
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      },
      {
        "symbol": "囗",
        "hanViet": "Vi",
        "meaning": "Vây kín bốn phía",
        "isRadical": true
      },
      {
        "symbol": "乂",
        "hanViet": "Nghệ",
        "meaning": "Cắt cỏ, trị an",
        "isRadical": false
      }
    ],
    "memoryHint": "Chữ thành phần \"Tín\" (Thóp đầu, bộ não), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "惱"
    ]
  },
  "虍": {
    "symbol": "虍",
    "hanViet": "Hổ",
    "pinyin": "hū",
    "meaning": "Vằn hổ, con hùm",
    "isRadical": true,
    "mainRadical": "虍",
    "totalStrokes": 6,
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Hổ — Vằn hổ, con hùm), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "處"
    ]
  },
  "処": {
    "symbol": "処",
    "hanViet": "Xứ",
    "pinyin": "chǔ",
    "meaning": "Dừng nghỉ",
    "isRadical": false,
    "mainRadical": "几",
    "totalStrokes": 5,
    "lucThu": "Hình thanh",
    "ids": "⿺夂几",
    "subComponents": [
      {
        "symbol": "夂",
        "hanViet": "Trỉ",
        "meaning": "Bàn chân bước tới",
        "isRadical": true
      },
      {
        "symbol": "几",
        "hanViet": "Kỷ",
        "meaning": "Cái bàn nhỏ, ghế tựa",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Xứ\" (Dừng nghỉ), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "處"
    ]
  },
  "圼": {
    "symbol": "圼",
    "hanViet": "Niết",
    "pinyin": "niè",
    "meaning": "Đất lắng trong nước",
    "isRadical": false,
    "mainRadical": "土",
    "totalStrokes": 7,
    "lucThu": "Hình thanh",
    "ids": "⿱日土",
    "subComponents": [
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      },
      {
        "symbol": "土",
        "hanViet": "Thổ",
        "meaning": "Đất",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Niết\" (Đất lắng trong nước), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "涅"
    ]
  },
  "兌": {
    "symbol": "兌",
    "hanViet": "Đoái",
    "pinyin": "duì",
    "meaning": "Vui vẻ, trao đổi",
    "isRadical": false,
    "mainRadical": "儿",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿳八口儿",
    "subComponents": [
      {
        "symbol": "八",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      },
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      },
      {
        "symbol": "儿",
        "hanViet": "Nhân",
        "meaning": "Đôi chân người",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Đoái\" (Vui vẻ, trao đổi), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "脫"
    ]
  },
  "厽": {
    "symbol": "厽",
    "hanViet": "Lũy",
    "pinyin": "lěi",
    "meaning": "Đắp cao nhiều tầng",
    "isRadical": false,
    "mainRadical": "厶",
    "totalStrokes": 6,
    "ids": "⿱厶⿰厶厶",
    "subComponents": [
      {
        "symbol": "厶",
        "hanViet": "Tư",
        "meaning": "Nét cong, riêng tư",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Lũy\" (Đắp cao nhiều tầng), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "參"
    ]
  },
  "佰": {
    "symbol": "佰",
    "hanViet": "Bách",
    "pinyin": "bǎi",
    "meaning": "Trăm người / chiếu nằm",
    "isRadical": false,
    "mainRadical": "人",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿰亻百",
    "subComponents": [
      {
        "symbol": "亻",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "百",
        "hanViet": "Bách",
        "meaning": "Một trăm",
        "isRadical": false
      }
    ],
    "memoryHint": "Chữ thành phần \"Bách\" (Trăm người / chiếu nằm), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "宿"
    ]
  },
  "巫": {
    "symbol": "巫",
    "hanViet": "Vu",
    "pinyin": "wū",
    "meaning": "Người thông linh cầu đạo",
    "isRadical": false,
    "mainRadical": "工",
    "totalStrokes": 7,
    "lucThu": "Tượng hình",
    "ids": "⿻工从",
    "subComponents": [
      {
        "symbol": "工",
        "hanViet": "Công",
        "meaning": "Thợ thuyền, công phu",
        "isRadical": true
      },
      {
        "symbol": "从",
        "hanViet": "Tòng",
        "meaning": "Hai người đi theo nhau",
        "isRadical": false
      }
    ],
    "memoryHint": "Chữ thành phần \"Vu\" (Người thông linh cầu đạo), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "靈"
    ]
  },
  "隋": {
    "symbol": "隋",
    "hanViet": "Tùy",
    "pinyin": "suí",
    "meaning": "Sụp đổ / nhà Tùy",
    "isRadical": false,
    "mainRadical": "阜",
    "totalStrokes": 12,
    "ids": "⿰阝⿱左⺼",
    "subComponents": [
      {
        "symbol": "阝",
        "hanViet": "Phụ",
        "meaning": "Đồi đất (阝 bên trái)",
        "isRadical": true
      },
      {
        "symbol": "⺼",
        "hanViet": "Nhục",
        "meaning": "Thịt, cơ thể",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Tùy\" (Sụp đổ / nhà Tùy), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "墮"
    ]
  },
  "支": {
    "symbol": "支",
    "hanViet": "Chi",
    "pinyin": "zhī",
    "meaning": "Tay cầm que, cành nhánh",
    "isRadical": true,
    "mainRadical": "支",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿱十又",
    "subComponents": [
      {
        "symbol": "十",
        "hanViet": "Thập",
        "meaning": "Số mười, tròn đủ",
        "isRadical": true
      },
      {
        "symbol": "又",
        "hanViet": "Hựu",
        "meaning": "Bàn tay phải",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Chi — Tay cầm que, cành nhánh), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "歧"
    ]
  },
  "涂": {
    "symbol": "涂",
    "hanViet": "Đồ",
    "pinyin": "tú",
    "meaning": "Bùn nước",
    "isRadical": false,
    "mainRadical": "水",
    "totalStrokes": 10,
    "lucThu": "Hình thanh",
    "ids": "⿰氵余",
    "subComponents": [
      {
        "symbol": "氵",
        "hanViet": "Thủy",
        "meaning": "Nước",
        "isRadical": true
      },
      {
        "symbol": "余",
        "hanViet": "Dư",
        "meaning": "Ta, dư dả",
        "isRadical": false
      }
    ],
    "memoryHint": "Chữ thành phần \"Đồ\" (Bùn nước), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "塗"
    ]
  },
  "用": {
    "symbol": "用",
    "hanViet": "Dụng",
    "pinyin": "yòng",
    "meaning": "Dùng, công dụng",
    "isRadical": true,
    "mainRadical": "用",
    "totalStrokes": 5,
    "ids": "⿵冂⿻二丨",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Dụng — Dùng, công dụng), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "用",
      "庸"
    ]
  },
  "入": {
    "symbol": "入",
    "hanViet": "Nhập",
    "pinyin": "rù",
    "meaning": "Đi vào",
    "isRadical": true,
    "mainRadical": "入",
    "totalStrokes": 2,
    "lucThu": "Hội ý",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Nhập — Đi vào), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "入",
      "內"
    ]
  },
  "舟": {
    "symbol": "舟",
    "hanViet": "Châu",
    "pinyin": "zhōu",
    "meaning": "Thuyền bè",
    "isRadical": true,
    "mainRadical": "舟",
    "totalStrokes": 6,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Châu — Thuyền bè), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "般"
    ]
  },
  "彗": {
    "symbol": "彗",
    "hanViet": "Tuệ",
    "pinyin": "huì",
    "meaning": "Cây chổi quét sạch",
    "isRadical": false,
    "mainRadical": "彑",
    "totalStrokes": 11,
    "lucThu": "Hội ý",
    "ids": "⿱⿰丰丰彐",
    "subComponents": [
      {
        "symbol": "丰",
        "hanViet": "Phong",
        "meaning": "Cỏ cây tươi tốt sum suê / vạch khắc (bộ Cổn 丨 + 3 nét)",
        "isRadical": false
      },
      {
        "symbol": "彐",
        "hanViet": "Kệ",
        "meaning": "Đầu con heo",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Tuệ\" (Cây chổi quét sạch), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "慧"
    ]
  },
  "⺳": {
    "symbol": "⺳",
    "hanViet": "Võng",
    "meaning": "Tấm lưới",
    "isRadical": true,
    "mainRadical": "⺳",
    "totalStrokes": 4,
    "ids": "⿱冖八",
    "subComponents": [
      {
        "symbol": "冖",
        "hanViet": "Mịch",
        "meaning": "Trùm phủ lên trên",
        "isRadical": true
      },
      {
        "symbol": "八",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Võng — Tấm lưới), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "罕"
    ]
  },
  "皆": {
    "symbol": "皆",
    "hanViet": "Giai",
    "pinyin": "jiē",
    "meaning": "Đều cả, tất thảy",
    "isRadical": false,
    "mainRadical": "白",
    "totalStrokes": 9,
    "ids": "⿱比白",
    "subComponents": [
      {
        "symbol": "比",
        "hanViet": "Tỷ",
        "meaning": "So sánh",
        "isRadical": true
      },
      {
        "symbol": "白",
        "hanViet": "Bạch",
        "meaning": "Màu trắng, trong sáng",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Giai\" (Đều cả, tất thảy), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "階"
    ]
  },
  "取": {
    "symbol": "取",
    "hanViet": "Thủ",
    "pinyin": "qǔ",
    "meaning": "Cầm lấy, thâu nhận",
    "isRadical": false,
    "mainRadical": "又",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿰耳又",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Thủ\" (Cầm lấy, thâu nhận), đóng vai trò gợi ý hoặc gợi âm trong 2 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "最",
      "趣"
    ]
  },
  "疌": {
    "symbol": "疌",
    "hanViet": "Tiệp",
    "pinyin": "jié",
    "meaning": "Nhanh nhạy",
    "isRadical": false,
    "mainRadical": "疋",
    "totalStrokes": 8,
    "lucThu": "Hình thanh",
    "ids": "⿱彐疋",
    "subComponents": [
      {
        "symbol": "彐",
        "hanViet": "Kệ",
        "meaning": "Đầu con heo",
        "isRadical": true
      },
      {
        "symbol": "疋",
        "hanViet": "Sơ",
        "meaning": "Tấm vải, bàn chân",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Tiệp\" (Nhanh nhạy), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "捷"
    ]
  },
  "知": {
    "symbol": "知",
    "hanViet": "Tri",
    "pinyin": "zhī",
    "meaning": "Biết rõ",
    "isRadical": false,
    "mainRadical": "矢",
    "totalStrokes": 8,
    "lucThu": "Hình thanh",
    "ids": "⿰矢口",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Tri\" (Biết rõ), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "智"
    ]
  },
  "凡": {
    "symbol": "凡",
    "hanViet": "Phàm",
    "pinyin": "fán",
    "meaning": "Phàm tục, nói chung",
    "isRadical": false,
    "mainRadical": "几",
    "totalStrokes": 3,
    "lucThu": "Hội ý",
    "ids": "⿵几丶",
    "subComponents": [
      {
        "symbol": "几",
        "hanViet": "Kỷ",
        "meaning": "Cái bàn nhỏ, ghế tựa",
        "isRadical": true
      },
      {
        "symbol": "丶",
        "hanViet": "Chủ",
        "meaning": "Nét chấm đơn",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Phàm\" (Phàm tục, nói chung), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "同"
    ]
  },
  "斗": {
    "symbol": "斗",
    "hanViet": "Đấu",
    "pinyin": "dòu",
    "meaning": "Cái đấu để đong",
    "isRadical": true,
    "mainRadical": "斗",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Đấu — Cái đấu để đong), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "料"
    ]
  },
  "𠤕": {
    "symbol": "𠤕",
    "hanViet": "Thất",
    "meaning": "Biến thể cổ",
    "isRadical": false,
    "ids": "⿱匕矢",
    "subComponents": [
      {
        "symbol": "匕",
        "hanViet": "Bỉ",
        "meaning": "Cái thìa, cái môi",
        "isRadical": true
      },
      {
        "symbol": "矢",
        "hanViet": "Thỉ",
        "meaning": "Mũi tên",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Thất\" (Biến thể cổ), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "疑"
    ],
    "mainRadical": "匕",
    "totalStrokes": 7,
    "pinyin": "yí"
  },
  "亡": {
    "symbol": "亡",
    "hanViet": "Vong",
    "pinyin": "wáng",
    "meaning": "Mất đi, khuất bóng",
    "isRadical": false,
    "mainRadical": "亠",
    "totalStrokes": 3,
    "lucThu": "Hội ý",
    "ids": "⿱亠𠃊",
    "subComponents": [
      {
        "symbol": "亠",
        "hanViet": "Đầu",
        "meaning": "Nét chấm đầu trên cùng",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Vong\" (Mất đi, khuất bóng), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "忘"
    ]
  },
  "子": {
    "symbol": "子",
    "hanViet": "Tử",
    "pinyin": "zi",
    "meaning": "Con",
    "isRadical": true,
    "mainRadical": "子",
    "totalStrokes": 3,
    "lucThu": "Tượng hình",
    "ids": "⿻了一",
    "subComponents": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Tử — Con), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "孰",
      "字"
    ]
  },
  "厤": {
    "symbol": "厤",
    "hanViet": "Lịch",
    "pinyin": "lì",
    "meaning": "Hàng lúa ngay ngắn",
    "isRadical": false,
    "mainRadical": "厂",
    "totalStrokes": 12,
    "lucThu": "Hình thanh",
    "ids": "⿸厂秝",
    "subComponents": [
      {
        "symbol": "厂",
        "hanViet": "Hán",
        "meaning": "Sườn non, vách đá",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Lịch\" (Hàng lúa ngay ngắn), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "歷"
    ]
  },
  "肖": {
    "symbol": "肖",
    "hanViet": "Tiếu",
    "pinyin": "xiào",
    "meaning": "Nhỏ bé, giống nhau",
    "isRadical": false,
    "mainRadical": "肉",
    "totalStrokes": 7,
    "lucThu": "Hình thanh",
    "ids": "⿱⺌⺼",
    "subComponents": [
      {
        "symbol": "⺌",
        "hanViet": "Tiểu",
        "meaning": "Nhỏ bé",
        "isRadical": true
      },
      {
        "symbol": "⺼",
        "hanViet": "Nhục",
        "meaning": "Thịt, cơ thể",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Tiếu\" (Nhỏ bé, giống nhau), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "稍"
    ]
  },
  "𤔔": {
    "symbol": "𤔔",
    "hanViet": "Loạn (trái)",
    "meaning": "Hai tay gỡ cuộn tơ rối",
    "isRadical": false,
    "ids": "⿳爫龴⿵冂⿱厶又",
    "subComponents": [
      {
        "symbol": "爫",
        "hanViet": "Trảo",
        "meaning": "Móng vuốt, bàn tay úp",
        "isRadical": true
      },
      {
        "symbol": "龴",
        "hanViet": "Nét gập",
        "meaning": "Đầu nét chữ Mâu/Dũng",
        "isRadical": false
      },
      {
        "symbol": "冂",
        "hanViet": "Quynh",
        "meaning": "Vây ba phía bên ngoài",
        "isRadical": true
      },
      {
        "symbol": "厶",
        "hanViet": "Tư",
        "meaning": "Nét cong, riêng tư",
        "isRadical": true
      },
      {
        "symbol": "又",
        "hanViet": "Hựu",
        "meaning": "Bàn tay phải",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Loạn (trái)\" (Hai tay gỡ cuộn tơ rối), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "亂"
    ],
    "mainRadical": "爪",
    "totalStrokes": 12,
    "pinyin": "luàn"
  },
  "癶": {
    "symbol": "癶",
    "hanViet": "Bát",
    "pinyin": "bō",
    "meaning": "Dang hai chân bước",
    "isRadical": true,
    "mainRadical": "癶",
    "totalStrokes": 5,
    "lucThu": "Tượng hình",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Bát — Dang hai chân bước), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "發"
    ]
  },
  "賣": {
    "symbol": "賣",
    "hanViet": "Mại",
    "pinyin": "mài",
    "meaning": "Bán, trao đổi (khác với 買 Mãi — mua)",
    "isRadical": false,
    "mainRadical": "貝",
    "totalStrokes": 15,
    "lucThu": "Hình thanh",
    "ids": "⿳士罒貝",
    "subComponents": [
      {
        "symbol": "士",
        "hanViet": "Sỹ",
        "meaning": "Người có học, quan",
        "isRadical": true
      },
      {
        "symbol": "罒",
        "hanViet": "Võng",
        "meaning": "Tấm lưới",
        "isRadical": true
      },
      {
        "symbol": "貝",
        "hanViet": "Bối",
        "meaning": "Tiền vỏ sò, của quý",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Mãi\" (Buôn bán, nối dài), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "續"
    ]
  },
  "毄": {
    "symbol": "毄",
    "hanViet": "Kích",
    "pinyin": "jī",
    "meaning": "Xe va chạm",
    "isRadical": false,
    "mainRadical": "殳",
    "totalStrokes": 14,
    "lucThu": "Hình thanh",
    "ids": "⿰軎殳",
    "subComponents": [
      {
        "symbol": "殳",
        "hanViet": "Thù",
        "meaning": "Tay cầm chày/búa",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Kích\" (Xe va chạm), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "繫"
    ]
  },
  "從": {
    "symbol": "從",
    "hanViet": "Tòng",
    "pinyin": "cóng",
    "meaning": "Đi theo",
    "isRadical": false,
    "mainRadical": "彳",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿰彳⿱从足",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Tòng\" (Đi theo), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "縱"
    ]
  },
  "多": {
    "symbol": "多",
    "hanViet": "Đa",
    "pinyin": "duō",
    "meaning": "Nhiều",
    "isRadical": false,
    "mainRadical": "夕",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿱夕夕",
    "subComponents": [
      {
        "symbol": "夕",
        "hanViet": "Tịch",
        "meaning": "Chiều tối, khuya",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Đa\" (Nhiều), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "移"
    ]
  },
  "亟": {
    "symbol": "亟",
    "hanViet": "Cức",
    "pinyin": "jí",
    "meaning": "Cấp bách, tột đỉnh",
    "isRadical": false,
    "mainRadical": "二",
    "totalStrokes": 9,
    "ids": "⿱⿻了叹一",
    "subComponents": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Cức\" (Cấp bách, tột đỉnh), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "極"
    ]
  },
  "帚": {
    "symbol": "帚",
    "hanViet": "Trửu",
    "pinyin": "zhǒu",
    "meaning": "Cây chổi quét nhà",
    "isRadical": false,
    "mainRadical": "巾",
    "totalStrokes": 8,
    "lucThu": "Tượng hình",
    "ids": "⿱彐⿱冖巾",
    "subComponents": [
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
        "symbol": "巾",
        "hanViet": "Cân",
        "meaning": "Khăn vải",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Trửu\" (Cây chổi quét nhà), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "歸"
    ]
  },
  "劵": {
    "symbol": "劵",
    "hanViet": "Quyển",
    "pinyin": "juàn",
    "meaning": "Mỏi mệt (có bộ Lực 力; khác với 券 Khoán có bộ Đao 刀)",
    "isRadical": false,
    "mainRadical": "力",
    "totalStrokes": 8,
    "lucThu": "Hình thanh",
    "ids": "⿱龹力",
    "subComponents": [
      {
        "symbol": "力",
        "hanViet": "Lực",
        "meaning": "Sức khỏe, cố gắng",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Khoán\" (Chứng khế), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "勝"
    ]
  },
  "奴": {
    "symbol": "奴",
    "hanViet": "Nô",
    "pinyin": "nú",
    "meaning": "Người làm việc",
    "isRadical": false,
    "mainRadical": "女",
    "totalStrokes": 5,
    "lucThu": "Hội ý",
    "ids": "⿰女又",
    "subComponents": [
      {
        "symbol": "女",
        "hanViet": "Nữ",
        "meaning": "Người phụ nữ",
        "isRadical": true
      },
      {
        "symbol": "又",
        "hanViet": "Hựu",
        "meaning": "Bàn tay phải",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Nô\" (Người làm việc), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "努"
    ]
  },
  "婁": {
    "symbol": "婁",
    "hanViet": "Lâu",
    "pinyin": "lóu",
    "meaning": "Trống rỗng, nhiều tầng",
    "isRadical": false,
    "mainRadical": "女",
    "totalStrokes": 11,
    "lucThu": "Hội ý",
    "ids": "⿱母女",
    "subComponents": [
      {
        "symbol": "母",
        "hanViet": "Vô",
        "meaning": "Đừng, chớ",
        "isRadical": true
      },
      {
        "symbol": "女",
        "hanViet": "Nữ",
        "meaning": "Người phụ nữ",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Lâu\" (Trống rỗng, nhiều tầng), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "數"
    ]
  },
  "斦": {
    "symbol": "斦",
    "hanViet": "Ngân",
    "pinyin": "yín",
    "meaning": "Hai cái rìu cân xứng",
    "isRadical": false,
    "mainRadical": "斤",
    "totalStrokes": 8,
    "lucThu": "Hình thanh",
    "ids": "⿰斤斤",
    "subComponents": [
      {
        "symbol": "斤",
        "hanViet": "Cân",
        "meaning": "Chiếc rìu",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Ngân\" (Hai cái rìu cân xứng), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "質"
    ]
  },
  "奐": {
    "symbol": "奐",
    "hanViet": "Hoán",
    "pinyin": "huàn",
    "meaning": "Rộng sáng, trao đổi",
    "isRadical": false,
    "mainRadical": "大",
    "totalStrokes": 9,
    "ids": "⿱⿱𠂊𠔿大",
    "subComponents": [
      {
        "symbol": "大",
        "hanViet": "Đại",
        "meaning": "To lớn",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Hoán\" (Rộng sáng, trao đổi), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "換"
    ]
  },
  "𢦏": {
    "symbol": "𢦏",
    "hanViet": "Tai",
    "meaning": "Cây đòng và mầm",
    "isRadical": false,
    "ids": "⿶戈十",
    "subComponents": [
      {
        "symbol": "戈",
        "hanViet": "Qua",
        "meaning": "Cây đòng, binh khí",
        "isRadical": true
      },
      {
        "symbol": "十",
        "hanViet": "Thập",
        "meaning": "Số mười, tròn đủ",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Tai\" (Cây đòng và mầm), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "哉"
    ],
    "mainRadical": "戈",
    "totalStrokes": 6,
    "pinyin": "zāi"
  },
  "公": {
    "symbol": "公",
    "hanViet": "Công",
    "pinyin": "gōng",
    "meaning": "Chung, công bằng",
    "isRadical": false,
    "mainRadical": "八",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿱八厶",
    "subComponents": [
      {
        "symbol": "八",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      },
      {
        "symbol": "厶",
        "hanViet": "Tư",
        "meaning": "Nét cong, riêng tư",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Công\" (Chung, công bằng), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "頌"
    ]
  },
  "离": {
    "symbol": "离",
    "hanViet": "Ly",
    "pinyin": "lí",
    "meaning": "Rời xa, thú rừng",
    "isRadical": false,
    "mainRadical": "禸",
    "totalStrokes": 11,
    "lucThu": "Tượng hình",
    "ids": "⿱⿱亠凶禸",
    "subComponents": [
      {
        "symbol": "亠",
        "hanViet": "Đầu",
        "meaning": "Nét chấm đầu trên cùng",
        "isRadical": true
      },
      {
        "symbol": "禸",
        "hanViet": "Nhữu",
        "meaning": "Dấu chân thú",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Ly\" (Rời xa, thú rừng), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "離"
    ]
  },
  "甚": {
    "symbol": "甚",
    "hanViet": "Thậm",
    "pinyin": "shén",
    "meaning": "Rất mực, sâu nặng",
    "isRadical": false,
    "mainRadical": "甘",
    "totalStrokes": 9,
    "ids": "⿱甘匹",
    "subComponents": [
      {
        "symbol": "甘",
        "hanViet": "Cam",
        "meaning": "Ngọt ngào",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Thậm\" (Rất mực, sâu nặng), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "堪"
    ]
  },
  "刃": {
    "symbol": "刃",
    "hanViet": "Nhận / Nhẫn",
    "pinyin": "rèn",
    "meaning": "Lưỡi dao sắc bén",
    "isRadical": false,
    "mainRadical": "刀",
    "totalStrokes": 3,
    "lucThu": "Hội ý",
    "ids": "⿹刀丶",
    "subComponents": [
      {
        "symbol": "刀",
        "hanViet": "Đao",
        "meaning": "Con dao",
        "isRadical": true
      },
      {
        "symbol": "丶",
        "hanViet": "Chủ",
        "meaning": "Nét chấm đơn",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Nhận\" (Lưỡi dao sắc), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "忍"
    ]
  },
  "妻": {
    "symbol": "妻",
    "hanViet": "Thê",
    "pinyin": "qī",
    "meaning": "Người vợ / ngang bằng",
    "isRadical": false,
    "mainRadical": "女",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿱⿻十彐女",
    "subComponents": [
      {
        "symbol": "十",
        "hanViet": "Thập",
        "meaning": "Số mười, tròn đủ",
        "isRadical": true
      },
      {
        "symbol": "彐",
        "hanViet": "Kệ",
        "meaning": "Đầu con heo",
        "isRadical": true
      },
      {
        "symbol": "女",
        "hanViet": "Nữ",
        "meaning": "Người phụ nữ",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Thê\" (Người vợ / ngang bằng), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "棲"
    ]
  },
  "乡": {
    "symbol": "乡",
    "hanViet": "Hương",
    "pinyin": "xiāng",
    "meaning": "Dạng giản của quê hương",
    "isRadical": false,
    "mainRadical": "幺",
    "totalStrokes": 3,
    "ids": "幺",
    "subComponents": [
      {
        "symbol": "幺",
        "hanViet": "Yêu",
        "meaning": "Nhỏ bé, sợi tơ nhỏ",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Hương\" (Dạng giản của quê hương), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "鄉"
    ]
  },
  "郎": {
    "symbol": "郎",
    "hanViet": "Lang",
    "pinyin": "láng",
    "meaning": "Chàng trai, hành lang",
    "isRadical": false,
    "mainRadical": "邑",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿰良阝",
    "subComponents": [
      {
        "symbol": "良",
        "hanViet": "Lương",
        "meaning": "Tốt lành",
        "isRadical": false
      },
      {
        "symbol": "阝",
        "hanViet": "Phụ",
        "meaning": "Đồi đất (阝 bên trái)",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Lang\" (Chàng trai, hành lang), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "鄉"
    ]
  },
  "侖": {
    "symbol": "侖",
    "hanViet": "Luân",
    "pinyin": "lún",
    "meaning": "Xếp đặt ngay ngắn",
    "isRadical": false,
    "mainRadical": "人",
    "totalStrokes": 8,
    "lucThu": "Hội ý",
    "ids": "⿱亼冊",
    "memoryHint": "Chữ thành phần \"Luân\" (Xếp đặt ngay ngắn), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "輪"
    ]
  },
  "另": {
    "symbol": "另",
    "hanViet": "Lánh",
    "pinyin": "lìng",
    "meaning": "Tách riêng",
    "isRadical": false,
    "mainRadical": "口",
    "totalStrokes": 5,
    "ids": "⿱口力",
    "subComponents": [
      {
        "symbol": "口",
        "hanViet": "Khẩu",
        "meaning": "Cái miệng",
        "isRadical": true
      },
      {
        "symbol": "力",
        "hanViet": "Lực",
        "meaning": "Sức khỏe, cố gắng",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Lánh\" (Tách riêng), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "別"
    ]
  },
  "虫": {
    "symbol": "虫",
    "hanViet": "Trùng",
    "pinyin": "chóng",
    "meaning": "Côn trùng, sâu bọ",
    "isRadical": true,
    "mainRadical": "虫",
    "totalStrokes": 6,
    "lucThu": "Hình thanh",
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Trùng — Côn trùng, sâu bọ), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "強",
      "風"
    ]
  },
  "冉": {
    "symbol": "冉",
    "hanViet": "Nhiễm",
    "pinyin": "rǎn",
    "meaning": "Mềm mại, dần dần",
    "isRadical": false,
    "mainRadical": "冂",
    "totalStrokes": 5,
    "ids": "⿻冂土",
    "subComponents": [
      {
        "symbol": "冂",
        "hanViet": "Quynh",
        "meaning": "Vây ba phía bên ngoài",
        "isRadical": true
      },
      {
        "symbol": "土",
        "hanViet": "Thổ",
        "meaning": "Đất",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Nhiễm\" (Mềm mại, dần dần), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "再"
    ]
  },
  "安": {
    "symbol": "安",
    "hanViet": "An",
    "pinyin": "ān",
    "meaning": "Yên ổn",
    "isRadical": false,
    "mainRadical": "宀",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿱宀女",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"An\" (Yên ổn), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "按"
    ]
  },
  "旨": {
    "symbol": "旨",
    "hanViet": "Chỉ",
    "pinyin": "zhǐ",
    "meaning": "Ý chính, ngon ngọt",
    "isRadical": false,
    "mainRadical": "日",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿱匕日",
    "subComponents": [
      {
        "symbol": "匕",
        "hanViet": "Bỉ",
        "meaning": "Cái thìa, cái môi",
        "isRadical": true
      },
      {
        "symbol": "日",
        "hanViet": "Nhật",
        "meaning": "Mặt trời, ban ngày",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Chỉ\" (Ý chính, ngon ngọt), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "指"
    ]
  },
  "丰": {
    "symbol": "丰",
    "hanViet": "Phong",
    "pinyin": "fēng",
    "meaning": "Cỏ cây tươi tốt sum suê / vạch khắc (bộ Cổn 丨 + 3 nét)",
    "isRadical": false,
    "mainRadical": "丨",
    "totalStrokes": 4,
    "lucThu": "Tượng hình",
    "ids": "⿻三丨",
    "subComponents": [
      {
        "symbol": "三",
        "hanViet": "Tam",
        "meaning": "Số ba",
        "isRadical": false
      },
      {
        "symbol": "丨",
        "hanViet": "Sổ",
        "meaning": "Nét sổ thẳng đứng",
        "isRadical": true
      }
    ],
    "memoryHint": "Ba nét ngang chồng nhau xuyên qua trục thẳng (丨) — hình cành lá sum suê hoặc thẻ tre khắc ba vạch.",
    "usedInChars": [
      "邦"
    ]
  },
  "骨": {
    "symbol": "骨",
    "hanViet": "Cốt",
    "pinyin": "gǔ",
    "meaning": "Xương",
    "isRadical": true,
    "mainRadical": "骨",
    "totalStrokes": 10,
    "lucThu": "Hội ý",
    "ids": "⿵冎⺼",
    "subComponents": [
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
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Cốt — Xương), xuất hiện trong 2 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "骨",
      "骸"
    ]
  },
  "斬": {
    "symbol": "斬",
    "hanViet": "Trảm",
    "pinyin": "zhǎn",
    "meaning": "Chặt đứt",
    "isRadical": false,
    "mainRadical": "斤",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿰車斤",
    "subComponents": [
      {
        "symbol": "車",
        "hanViet": "Xa",
        "meaning": "Chiếc xe",
        "isRadical": true
      },
      {
        "symbol": "斤",
        "hanViet": "Cân",
        "meaning": "Chiếc rìu",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Trảm\" (Chặt đứt), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "漸"
    ]
  },
  "咸": {
    "symbol": "咸",
    "hanViet": "Hàm",
    "pinyin": "xián",
    "meaning": "Đều khắp, gom chung",
    "isRadical": false,
    "mainRadical": "口",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿵戊⿱一口",
    "subComponents": [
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
      }
    ],
    "memoryHint": "Chữ thành phần \"Hàm\" (Đều khắp, gom chung), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "減"
    ]
  },
  "殹": {
    "symbol": "殹",
    "hanViet": "Ý",
    "pinyin": "yì",
    "meaning": "Tiếng đánh, rút mũi tên chữa thương (phần trên chữ Y 醫)",
    "isRadical": false,
    "mainRadical": "殳",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿰医殳",
    "subComponents": [
      {
        "symbol": "殳",
        "hanViet": "Thù",
        "meaning": "Tay cầm chày/búa",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Ế\" (Rút mũi tên chữa thương), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "醫"
    ]
  },
  "樂": {
    "symbol": "樂",
    "hanViet": "Lạc",
    "pinyin": "lè",
    "meaning": "Âm nhạc, an vui",
    "isRadical": false,
    "mainRadical": "木",
    "totalStrokes": 15,
    "lucThu": "Hội ý",
    "ids": "⿱⿲幺白幺木",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Lạc\" (Âm nhạc, an vui), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "藥"
    ]
  },
  "更": {
    "symbol": "更",
    "hanViet": "Canh",
    "pinyin": "gèng",
    "meaning": "Thay đổi, chỉnh lại",
    "isRadical": false,
    "mainRadical": "曰",
    "totalStrokes": 7,
    "ids": "⿱一⿻曰乂",
    "subComponents": [
      {
        "symbol": "一",
        "hanViet": "Nhất",
        "meaning": "Số một, duy nhất",
        "isRadical": true
      },
      {
        "symbol": "曰",
        "hanViet": "Viết",
        "meaning": "Nói rằng",
        "isRadical": true
      },
      {
        "symbol": "乂",
        "hanViet": "Nghệ",
        "meaning": "Cắt cỏ, trị an",
        "isRadical": false
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Canh\" (Thay đổi, chỉnh lại), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "便"
    ]
  },
  "旉": {
    "symbol": "旉",
    "hanViet": "Phu",
    "pinyin": "fū",
    "meaning": "Trải rộng ra",
    "isRadical": false,
    "mainRadical": "方",
    "totalStrokes": 11,
    "lucThu": "Hình thanh",
    "ids": "⿱甫方",
    "subComponents": [
      {
        "symbol": "甫",
        "hanViet": "Phủ",
        "meaning": "Rộng lớn, mới bắt đầu",
        "isRadical": false
      },
      {
        "symbol": "方",
        "hanViet": "Phương",
        "meaning": "Vuông, phương hướng",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Phu\" (Trải rộng ra), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "敷"
    ]
  },
  "斿": {
    "symbol": "斿",
    "hanViet": "Du",
    "pinyin": "yóu",
    "meaning": "Cờ bay thong dong",
    "isRadical": false,
    "mainRadical": "方",
    "totalStrokes": 9,
    "ids": "⿰方⿱𠂉子",
    "subComponents": [
      {
        "symbol": "方",
        "hanViet": "Phương",
        "meaning": "Vuông, phương hướng",
        "isRadical": true
      },
      {
        "symbol": "𠂉",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "子",
        "hanViet": "Tử",
        "meaning": "Con",
        "isRadical": true
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Du\" (Cờ bay thong dong), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "遊"
    ]
  },
  "父": {
    "symbol": "父",
    "hanViet": "Phụ",
    "pinyin": "fù",
    "meaning": "Cha, bố",
    "isRadical": true,
    "mainRadical": "父",
    "totalStrokes": 4,
    "lucThu": "Hội ý",
    "ids": "⿱八乂",
    "subComponents": [
      {
        "symbol": "八",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      },
      {
        "symbol": "乂",
        "hanViet": "Nghệ",
        "meaning": "Cắt cỏ, trị an",
        "isRadical": false
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Phụ — Cha, bố), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "釜"
    ]
  },
  "金": {
    "symbol": "金",
    "hanViet": "Kim",
    "pinyin": "jīn",
    "meaning": "Vàng, kim loại",
    "isRadical": true,
    "mainRadical": "金",
    "totalStrokes": 8,
    "lucThu": "Tượng hình",
    "ids": "⿱人⿻王丷",
    "subComponents": [
      {
        "symbol": "人",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "王",
        "hanViet": "Ngọc",
        "meaning": "Đá quý",
        "isRadical": true
      },
      {
        "symbol": "丷",
        "hanViet": "Bát",
        "meaning": "Số tám, chia tách",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Kim — Vàng, kim loại), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "釜"
    ]
  },
  "几": {
    "symbol": "几",
    "hanViet": "Kỷ",
    "pinyin": "jǐ",
    "meaning": "Cái bàn nhỏ, ghế tựa",
    "isRadical": true,
    "mainRadical": "几",
    "totalStrokes": 2,
    "lucThu": "Tượng hình",
    "ids": "⿰丿乙",
    "subComponents": [
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      },
      {
        "symbol": "乙",
        "hanViet": "Ất",
        "meaning": "Chim én, nét móc cong",
        "isRadical": true
      }
    ],
    "memoryHint": "Là một trong 214 bộ thủ Khang Hi (Bộ Kỷ — Cái bàn nhỏ, ghế tựa), xuất hiện trong 1 chữ của bộ Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "風"
    ]
  },
  "杀": {
    "symbol": "杀",
    "hanViet": "Sát",
    "pinyin": "shā",
    "meaning": "Cắt chặt (phần chữ Sát 剎)",
    "isRadical": false,
    "mainRadical": "木",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿱乂木",
    "subComponents": [
      {
        "symbol": "乂",
        "hanViet": "Nghệ",
        "meaning": "Cắt cỏ, trị an",
        "isRadical": false
      },
      {
        "symbol": "木",
        "hanViet": "Mộc",
        "meaning": "Cây, gỗ",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Sát\" (Cắt chặt (phần chữ Sát 剎)), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "剎"
    ]
  },
  "息": {
    "symbol": "息",
    "hanViet": "Tức",
    "pinyin": "xī",
    "meaning": "Hơi thở, lắng nghỉ",
    "isRadical": false,
    "mainRadical": "心",
    "totalStrokes": 10,
    "lucThu": "Hội ý",
    "ids": "⿱自心",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Tức\" (Hơi thở, lắng nghỉ), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "熄"
    ]
  },
  "烕": {
    "symbol": "烕",
    "hanViet": "Diệt",
    "pinyin": "miè",
    "meaning": "Dập tắt lửa",
    "isRadical": false,
    "mainRadical": "火",
    "totalStrokes": 10,
    "lucThu": "Hội ý",
    "ids": "⿵戊灭",
    "memoryHint": "Chữ thành phần \"Diệt\" (Dập tắt lửa), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "滅"
    ]
  },
  "名": {
    "symbol": "名",
    "hanViet": "Danh",
    "pinyin": "míng",
    "meaning": "Tên gọi",
    "isRadical": false,
    "mainRadical": "口",
    "totalStrokes": 6,
    "lucThu": "Hội ý",
    "ids": "⿸夕口",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Danh\" (Tên gọi), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "銘"
    ]
  },
  "乂": {
    "symbol": "乂",
    "hanViet": "Nghệ",
    "pinyin": "yì",
    "meaning": "Cắt cỏ, trị an",
    "isRadical": false,
    "mainRadical": "丿",
    "totalStrokes": 2,
    "lucThu": "Hội ý",
    "ids": "⿻丿乀",
    "subComponents": [
      {
        "symbol": "丿",
        "hanViet": "Phết",
        "meaning": "Nét phết chéo trái",
        "isRadical": true
      },
      {
        "symbol": "乀",
        "hanViet": "Nét mác",
        "meaning": "Nét mác kéo phải",
        "isRadical": false
      }
    ],
    "memoryHint": "Chữ thành phần \"Nghệ\" (Cắt cỏ, trị an), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "文"
    ]
  },
  "建": {
    "symbol": "建",
    "hanViet": "Kiến",
    "pinyin": "jiàn",
    "meaning": "Xây dựng vững chắc",
    "isRadical": false,
    "mainRadical": "廴",
    "totalStrokes": 9,
    "lucThu": "Hình thanh",
    "ids": "⿺廴聿",
    "subComponents": [
      {
        "symbol": "廴",
        "hanViet": "Dẫn",
        "meaning": "Đi gần, bước dài",
        "isRadical": true
      },
      {
        "symbol": "聿",
        "hanViet": "Duật",
        "meaning": "Cây bút viết",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Kiến\" (Xây dựng vững chắc), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "犍"
    ]
  },
  "舍": {
    "symbol": "舍",
    "hanViet": "Xá",
    "pinyin": "shě",
    "meaning": "Ngôi nhà, buông xả",
    "isRadical": false,
    "mainRadical": "舌",
    "totalStrokes": 8,
    "lucThu": "Hình thanh",
    "ids": "⿱人舌",
    "subComponents": [
      {
        "symbol": "人",
        "hanViet": "Nhân",
        "meaning": "Người",
        "isRadical": true
      },
      {
        "symbol": "舌",
        "hanViet": "Thiệt",
        "meaning": "Cái lưỡi",
        "isRadical": true
      }
    ],
    "memoryHint": "Chữ thành phần \"Xá\" (Ngôi nhà, buông xả), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "舒"
    ]
  },
  "予": {
    "symbol": "予",
    "hanViet": "Dư",
    "pinyin": "yǔ",
    "meaning": "Trao tặng",
    "isRadical": false,
    "mainRadical": "亅",
    "totalStrokes": 4,
    "ids": "⿱龴𠄐",
    "subComponents": [
      {
        "symbol": "龴",
        "hanViet": "Nét gập",
        "meaning": "Đầu nét chữ Mâu/Dũng",
        "isRadical": false
      }
    ],
    "memoryHint": "Thành phần cấu tạo \"Dư\" (Trao tặng), xuất hiện trong 1 chữ thuộc 8 bài Mộc Bản – Cảnh Sách.",
    "usedInChars": [
      "舒"
    ]
  },
  "洛": {
    "symbol": "洛",
    "hanViet": "Lạc",
    "pinyin": "luò",
    "meaning": "Sông Lạc",
    "isRadical": false,
    "mainRadical": "水",
    "totalStrokes": 9,
    "lucThu": "Hình thanh",
    "ids": "⿰氵各",
    "subComponents": [
      {
        "symbol": "氵",
        "hanViet": "Thủy",
        "meaning": "Nước",
        "isRadical": true
      },
      {
        "symbol": "各",
        "hanViet": "Các",
        "meaning": "Mỗi người",
        "isRadical": false
      }
    ],
    "memoryHint": "Chữ thành phần \"Lạc\" (Sông Lạc), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "落"
    ]
  },
  "毚": {
    "symbol": "毚",
    "hanViet": "Sàm",
    "pinyin": "chán",
    "meaning": "Con thỏ chạy nhanh",
    "isRadical": false,
    "mainRadical": "比",
    "totalStrokes": 17,
    "lucThu": "Hội ý",
    "ids": "⿱㲋兔",
    "subComponents": [
      {
        "symbol": "兔",
        "hanViet": "Thố",
        "meaning": "Con thỏ",
        "isRadical": false
      }
    ],
    "memoryHint": "Chữ thành phần \"Sàm\" (Con thỏ chạy nhanh), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "纔"
    ]
  },
  "則": {
    "symbol": "則",
    "hanViet": "Tắc",
    "pinyin": "zé",
    "meaning": "Phép tắc",
    "isRadical": false,
    "mainRadical": "刀",
    "totalStrokes": 9,
    "lucThu": "Hội ý",
    "ids": "⿰貝刂",
    "subComponents": [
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
    "memoryHint": "Chữ thành phần \"Tắc\" (Phép tắc), đóng vai trò gợi ý hoặc gợi âm trong 1 chữ thuộc 8 bài Cảnh sách.",
    "usedInChars": [
      "側"
    ]
  },
  "邑": {
    "symbol": "邑",
    "hanViet": "Ấp",
    "pinyin": "yì",
    "meaning": "Thôn ấp, vùng đất (khi viết rút gọn thành 阝 nằm bên phải)",
    "isRadical": true,
    "mainRadical": "邑",
    "totalStrokes": 7,
    "lucThu": "Hội ý",
    "ids": "⿱口巴",
    "memoryHint": "Là bộ thủ thứ 163 trong 214 bộ Khang Hi (Khổ 1 · Câu 10: \"Ruộng ĐIỀN, thôn ẤP, què UÔNG, LÃO già\"). Rất quan trọng cho người mới: nét 阝 nằm bên PHẢI là bộ Ấp (làng ấp), còn 阝 nằm bên TRÁI là bộ Phụ (阜 — đồi đất)!",
    "usedInChars": [
      "鄉",
      "邦",
      "那"
    ]
  }
};
