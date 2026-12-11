/**
 * CSDL Độc Lập & Từ Vựng Dùng Chung: Sơ Đẳng Phật Học Giáo Khoa Thư (初等佛學教科書)
 * Nguồn: Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt · Thích Nữ Hạnh Minh biên dịch & phân tích theo phương pháp GS. Nguyễn Khuê.
 * Đồng bộ trực tiếp từ kho Sơ Cấp Phật Học & nguyên văn PDF (418 trang).
 *
 * - Trang Sơ Đẳng Phật Học Giáo Khoa Thư (/tri-tue-phat-phap/so-dang-phat-hoc-giao-khoa-thu) hoạt động hoàn toàn độc lập.
 * - Khi học chữ/từ trùng lặp ở Mộc Bản – Cảnh Sách, hệ thống tự động nạp phần giải nghĩa từ vựng & trích dẫn giáo lý từ kho này.
 */

export interface SoDangVocabNote {
  word: string;
  hanViet: string;
  radical: string;
  meaning: string;
}

export interface SoDangSegment {
  id: string;
  label: string;
  chuHan: string[];
  hanViet: string[];
  dichNghia: string[];
}

export interface SoDangLesson {
  id: string;
  partId: string;
  order: number;
  title: string;
  chuHanTitle: string;
  bookPage: number;
  grammarFocus: string | null;
  sharedTermIds: string[];
  author: string;
  texts?: {
    chuHan: string[];
    hanViet: string[];
    dichNghia: string[];
  };
  segments?: SoDangSegment[];
  mainIdea?: string;
  takeaways?: { name: string; description: string }[];
  vocabNotes?: SoDangVocabNote[];
}

export interface SoDangPart {
  id: string;
  order: number;
  title: string;
  lessons: SoDangLesson[];
}

export interface SharedGrammarPoint {
  id: string;
  chuHan: string;
  category: string;
  lessonRef: string;
  explanation: string;
}

export interface SharedBuddhistTerm {
  id: string;
  term: string;
  chuHan: string;
  meaning: string;
}

export interface SoDangVocabExplanation {
  id: string;
  term: string;
  chuHan: string;
  coreMeaning: string;
  explanation: string;
  originalQuote?: string;
  quoteTranslation?: string;
  sourceRef: string;
  lessonId: string;
}

export const SO_DANG_COURSE_META = {
  id: 'so-dang-phat-hoc-giao-khoa-thu',
  title: 'Sơ Đẳng Phật Học Giáo Khoa Thư',
  chuHanTitle: '初等佛學教科書',
  author: 'Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt · Thích Nữ Hạnh Minh biên dịch (theo phương pháp GS. Nguyễn Khuê)',
  publisher: 'NXB Tôn Giáo / NXB Hồng Đức (418 trang)',
  totalLessons: 122,
  fullTextCount: 13,
  route: '/tri-tue-phat-phap/so-dang-phat-hoc-giao-khoa-thu',
};

export const SO_DANG_PARTS: SoDangPart[] = [
  {
    "id": "quyen-1-phat-hoc-co-ban",
    "order": 1,
    "title": "Quyển I: Kiến thức Phật học cơ bản & Thập giới – Bát Chánh Đạo (80 bài)",
    "lessons": [
      {
        "id": "q1-bai-01",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 1,
        "title": "Bài 1: Phật",
        "chuHanTitle": "佛",
        "bookPage": 7,
        "grammarFocus": "之 (Giới từ)",
        "sharedTermIds": [
          "phat",
          "tam-bao"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt",
        "texts": {
          "chuHan": [
            "佛者，佛陀之省稱，是覺悟自心，救度眾生，達到圓滿者之德號。如中國之尊稱孔子為聖人一樣，有歷史，有事實，而其智慧，能力尤大，所以尊稱為佛。",
            "佛之智慧是專為破除貪，瞋，癡，慢等煩惱，佛之能力，確能使一切眾生離一切苦，得究竟樂，故吾人當立志學佛。"
          ],
          "hanViet": [
            "Phật giả, Phật Đà chi tỉnh xưng, thị giác ngộ tự tâm, cứu độ chúng sanh, đạt đáo viên mãn giả chi đức hiệu. Như Trung Quốc chi tôn xưng Khổng Tử vi Thánh Nhân nhứt dạng, hữu lịch sử, hữu sự thật; nhi kỳ trí huệ năng lực vưu đại, sở dĩ tôn xưng vi Phật.",
            "Phật chi trí huệ, thị chuyên vi phá trừ tham, sân, si, mạn đẳng phiền não. Phật chi năng lực, xác năng sử nhất thiết chúng sanh, ly nhứt thiết khổ, đắc cứu cánh lạc, cố ngô nhơn đương lập chí học Phật."
          ],
          "dichNghia": [
            "Phật là tên gọi tóm tắt của Phật Đà, là đức hiệu của bậc giác ngộ tự tâm, cứu độ chúng sanh, đạt đến chỗ viên mãn. Cũng giống như Trung Quốc tôn xưng đức Khổng Tử là Thánh Nhân, có lịch sử, có sự thật. Nhưng trí huệ và năng lực của Ngài rất lớn, do đó tôn xưng Ngài là Phật.",
            "Trí huệ của Phật chuyên để phá trừ các phiền não tham, sân, si, mạn v.v… Năng lực của Phật chắc chắn có thể làm cho hết thảy chúng sanh lìa mọi điều khổ, được an lạc rốt ráo. Cho nên chúng ta phải lập chí học theo Đức Phật."
          ]
        },
        "segments": [
          {
            "id": "q1-bai-01-d1",
            "label": "Định nghĩa chữ Phật",
            "chuHan": [
              "佛者，佛陀之省稱，",
              "是覺悟自心，救度眾生，達到圓滿者之德號。",
              "如中國之尊稱孔子為聖人一樣，有歷史，有事實，",
              "而其智慧，能力尤大，所以尊稱為佛。"
            ],
            "hanViet": [
              "Phật giả, Phật Đà chi tỉnh xưng,",
              "thị giác ngộ tự tâm, cứu độ chúng sanh, đạt đáo viên mãn giả chi đức hiệu.",
              "Như Trung Quốc chi tôn xưng Khổng Tử vi Thánh Nhân nhứt dạng, hữu lịch sử, hữu sự thật;",
              "nhi kỳ trí huệ năng lực vưu đại, sở dĩ tôn xưng vi Phật."
            ],
            "dichNghia": [
              "Phật là tên gọi tóm tắt của Phật Đà,",
              "là đức hiệu của bậc giác ngộ tự tâm, cứu độ chúng sanh, đạt đến chỗ viên mãn.",
              "Cũng giống như Trung Quốc tôn xưng đức Khổng Tử là Thánh Nhân, có lịch sử, có sự thật.",
              "Nhưng trí huệ và năng lực của Ngài rất lớn, do đó tôn xưng Ngài là Phật."
            ]
          },
          {
            "id": "q1-bai-01-d2",
            "label": "Trí huệ và năng lực của Phật",
            "chuHan": [
              "佛之智慧是專為破除貪，瞋，癡，慢等煩惱，",
              "佛之能力，確能使一切眾生離一切苦，得究竟樂，",
              "故吾人當立志學佛。"
            ],
            "hanViet": [
              "Phật chi trí huệ, thị chuyên vi phá trừ tham, sân, si, mạn đẳng phiền não.",
              "Phật chi năng lực, xác năng sử nhất thiết chúng sanh, ly nhứt thiết khổ, đắc cứu cánh lạc,",
              "cố ngô nhơn đương lập chí học Phật."
            ],
            "dichNghia": [
              "Trí huệ của Phật chuyên để phá trừ các phiền não tham, sân, si, mạn v.v…",
              "Năng lực của Phật chắc chắn có thể làm cho hết thảy chúng sanh lìa mọi điều khổ, được an lạc rốt ráo.",
              "Cho nên chúng ta phải lập chí học theo Đức Phật."
            ]
          }
        ],
        "mainIdea": "Bài mở đầu định nghĩa chữ Phật: gọi tắt của Phật Đà, đức hiệu của bậc tự giác ngộ tâm mình và cứu độ chúng sanh đến viên mãn. Trí huệ của Phật phá trừ tham, sân, si, mạn; năng lực của Phật giúp chúng sanh lìa khổ được vui rốt ráo — vì vậy người học Phật phải lập chí học theo Ngài.",
        "takeaways": [
          {
            "name": "Phật là bậc Giác ngộ",
            "description": "Tự giác ngộ tâm mình và cứu độ chúng sanh, công đức viên mãn."
          },
          {
            "name": "Trí huệ phá phiền não",
            "description": "Trí huệ của Phật chuyên phá trừ tham, sân, si, mạn."
          },
          {
            "name": "Lập chí học Phật",
            "description": "Biết rõ Phật là ai thì phát tâm lập chí học theo Ngài."
          }
        ],
        "vocabNotes": [
          {
            "word": "佛陀",
            "hanViet": "Phật Đà",
            "radical": "亻 / 阝",
            "meaning": "Phiên âm tiếng Phạn Buddha, dịch là Giác giả — bậc tự giác ngộ tâm mình và cứu độ chúng sanh."
          },
          {
            "word": "省稱",
            "hanViet": "Tỉnh xưng",
            "radical": "目 / 禾",
            "meaning": "Tên gọi tắt, gọi giản lược."
          },
          {
            "word": "德號",
            "hanViet": "Đức hiệu",
            "radical": "彳 / 虍",
            "meaning": "Danh hiệu biểu thị đức hạnh của bậc Thánh."
          }
        ]
      },
      {
        "id": "q1-bai-02",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 2,
        "title": "Bài 2: Pháp",
        "chuHanTitle": "法",
        "bookPage": 16,
        "grammarFocus": "所 (Đại từ)",
        "sharedTermIds": [
          "tam-bao"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt",
        "texts": {
          "chuHan": [
            "法，即法則，世間一切萬物，皆有定理，皆有軌範，人類亦然，其法尤周密。故各國聖人，皆有使人行入正軌之法，如禮教，法律，規約等是也。",
            "我佛世尊所說之法，雖不止此，然於人生法，亦大致相同。其尤要者，是在教吾人守五戒，行八正道，以不失人格，故人應當學佛法。"
          ],
          "hanViet": [
            "Pháp, tức pháp tắc. Thế gian nhất thiết vạn vật, giai hữu định lý, giai hữu quỹ phạm. Nhân loại diệc nhiên, kỳ pháp vưu chu mật. Cố các quốc Thánh nhân, giai hữu sử nhân hành nhập chánh quỹ chi pháp, như lễ giáo, pháp luật, quy ước đẳng thị dã.",
            "Ngã Phật Thế Tôn sở thuyết chi pháp, tuy bất chỉ thử, nhiên ư nhân sanh pháp, diệc đại trí tương đồng. Kỳ vưu yếu giả, thị tại giáo ngô nhân thủ ngũ giới, hành Bát chánh đạo, dĩ bất thất nhân cách, cố nhân ưng đương học Phật pháp."
          ],
          "dichNghia": [
            "Pháp tức là phép tắc. Hết thảy muôn vật trên thế gian đều có lẽ nhất định, đều có khuôn phép. Nhân loại cũng vậy, mà khuôn phép của nhân loại lại càng chu đáo hơn. Cho nên Thánh nhân các nước đều có phép tắc giúp con người đi vào khuôn phép đúng đắn, như lễ giáo, pháp luật, quy ước v.v… vậy.",
            "Pháp mà Đức Phật Thế Tôn nói ra tuy không chỉ dừng ở đó, nhưng đối với phép sống của con người thì đại khái cũng tương đồng. Điều cốt yếu hơn cả là dạy chúng ta giữ Ngũ giới, hành Bát Chánh Đạo, để không đánh mất nhân cách; cho nên con người cần phải học Phật pháp."
          ]
        },
        "segments": [
          {
            "id": "q1-bai-02-d1",
            "label": "Pháp là phép tắc",
            "chuHan": [
              "法，即法則，",
              "世間一切萬物，皆有定理，皆有軌範，",
              "人類亦然，其法尤周密。",
              "故各國聖人，皆有使人行入正軌之法，",
              "如禮教，法律，規約等是也。"
            ],
            "hanViet": [
              "Pháp, tức pháp tắc.",
              "Thế gian nhất thiết vạn vật, giai hữu định lý, giai hữu quỹ phạm.",
              "Nhân loại diệc nhiên, kỳ pháp vưu chu mật.",
              "Cố các quốc Thánh nhân, giai hữu sử nhân hành nhập chánh quỹ chi pháp,",
              "như lễ giáo, pháp luật, quy ước đẳng thị dã."
            ],
            "dichNghia": [
              "Pháp tức là phép tắc.",
              "Hết thảy muôn vật trên thế gian đều có lẽ nhất định, đều có khuôn phép.",
              "Nhân loại cũng vậy, mà khuôn phép của nhân loại lại càng chu đáo hơn.",
              "Cho nên Thánh nhân các nước đều có phép tắc giúp con người đi vào khuôn phép đúng đắn,",
              "như lễ giáo, pháp luật, quy ước v.v… vậy."
            ]
          },
          {
            "id": "q1-bai-02-d2",
            "label": "Phật pháp dạy giữ nhân cách",
            "chuHan": [
              "我佛世尊所說之法，雖不止此，",
              "然於人生法，亦大致相同。",
              "其尤要者，是在教吾人守五戒，行八正道，",
              "以不失人格，故人應當學佛法。"
            ],
            "hanViet": [
              "Ngã Phật Thế Tôn sở thuyết chi pháp, tuy bất chỉ thử,",
              "nhiên ư nhân sanh pháp, diệc đại trí tương đồng.",
              "Kỳ vưu yếu giả, thị tại giáo ngô nhân thủ ngũ giới, hành Bát chánh đạo,",
              "dĩ bất thất nhân cách, cố nhân ưng đương học Phật pháp."
            ],
            "dichNghia": [
              "Pháp mà Đức Phật Thế Tôn nói ra tuy không chỉ dừng ở đó,",
              "nhưng đối với phép sống của con người thì đại khái cũng tương đồng.",
              "Điều cốt yếu hơn cả là dạy chúng ta giữ Ngũ giới, hành Bát Chánh Đạo,",
              "để không đánh mất nhân cách; cho nên con người cần phải học Phật pháp."
            ]
          }
        ],
        "mainIdea": "Pháp là phép tắc: muôn vật đều có định lý, có khuôn phép; xã hội loài người có lễ giáo, pháp luật, quy ước. Phật pháp cốt yếu dạy giữ Ngũ giới, hành Bát Chánh Đạo để không đánh mất nhân cách — vì thế ai cũng nên học Phật pháp.",
        "takeaways": [
          {
            "name": "Pháp là khuôn phép",
            "description": "Muôn vật đều vận hành theo định lý, con người cần khuôn phép để sống đúng."
          },
          {
            "name": "Ngũ giới · Bát Chánh Đạo",
            "description": "Cốt lõi của Phật pháp trong đời sống hằng ngày."
          },
          {
            "name": "Giữ gìn nhân cách",
            "description": "Học Phật pháp trước hết là để làm người trọn vẹn."
          }
        ],
        "vocabNotes": [
          {
            "word": "法",
            "hanViet": "Pháp",
            "radical": "氵",
            "meaning": "Phép tắc, khuôn phép, chân lý vận hành vạn vật."
          },
          {
            "word": "規約",
            "hanViet": "Quy ước",
            "radical": "見 / 糸",
            "meaning": "Khuôn phép, điều lệ chung trong đoàn thể."
          },
          {
            "word": "所",
            "hanViet": "Sở",
            "radical": "戶",
            "meaning": "Cấu trúc “所 + Động từ” (所說之法 = pháp mà Phật đã nói)."
          }
        ]
      },
      {
        "id": "q1-bai-03",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 3,
        "title": "Bài 3: Tăng",
        "chuHanTitle": "僧",
        "bookPage": 23,
        "grammarFocus": "乃 (Phó từ)",
        "sharedTermIds": [
          "tam-bao"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt",
        "texts": {
          "chuHan": [
            "僧者，僧伽之省稱。意為和合眾。和有六種：一戒和同修。二見和同解。三身和同住。四利和同均。五口和無諍。六意和同悅。故此僧字，實佛弟子團體之名也。",
            "一人，二人，三人皆不得稱僧，必須四人以上，乃可稱僧。僧字，乃佛弟子之團體名稱，故應固結僧團，協力護法，非份外事也。"
          ],
          "hanViet": [
            "Tăng giả, Tăng-già chi tỉnh xưng, ý vi hòa hợp chúng. Hòa hữu lục chủng: Nhất giới hòa đồng tu, nhị kiến hòa đồng giải, tam thân hòa đồng trụ, tứ lợi hòa đồng quân, ngũ khẩu hòa vô tránh, lục ý hòa đồng duyệt. Cố thử Tăng tự, thật Phật đệ tử đoàn thể chi danh dã.",
            "Nhất nhân, nhị nhân, tam nhân giai bất đắc xưng Tăng, tất tu tứ nhân dĩ thượng, nãi khả xưng Tăng. Tăng tự, nãi Phật đệ tử chi đoàn thể danh xưng, cố ưng cố kết Tăng đoàn, hiệp lực hộ pháp, phi phận ngoại sự dã."
          ],
          "dichNghia": [
            "Tăng là tên gọi tắt của Tăng-già, nghĩa là đoàn thể hòa hợp. Hòa có sáu phép: Một là giới hòa đồng tu, hai là kiến hòa đồng giải, ba là thân hòa đồng trụ, bốn là lợi hòa đồng quân, năm là khẩu hòa vô tranh, sáu là ý hòa đồng duyệt. Cho nên chữ Tăng này thật là tên gọi của đoàn thể đệ tử Phật vậy.",
            "Một người, hai người, ba người đều chưa được gọi là Tăng, phải từ bốn vị trở lên mới có thể gọi là Tăng. Chữ Tăng chính là tên gọi đoàn thể đệ tử Phật, nên phải đoàn kết Tăng đoàn, chung sức hộ trì Chánh pháp — đó không phải việc ngoài bổn phận vậy."
          ]
        },
        "segments": [
          {
            "id": "q1-bai-03-d1",
            "label": "Tăng-già và sáu phép hòa",
            "chuHan": [
              "僧者，僧伽之省稱。",
              "意為和合眾。",
              "和有六種：",
              "一戒和同修。二見和同解。",
              "三身和同住。四利和同均。",
              "五口和無諍。六意和同悅。",
              "故此僧字，實佛弟子團體之名也。"
            ],
            "hanViet": [
              "Tăng giả, Tăng-già chi tỉnh xưng,",
              "ý vi hòa hợp chúng.",
              "Hòa hữu lục chủng:",
              "Nhất giới hòa đồng tu, nhị kiến hòa đồng giải,",
              "tam thân hòa đồng trụ, tứ lợi hòa đồng quân,",
              "ngũ khẩu hòa vô tránh, lục ý hòa đồng duyệt.",
              "Cố thử Tăng tự, thật Phật đệ tử đoàn thể chi danh dã."
            ],
            "dichNghia": [
              "Tăng là tên gọi tắt của Tăng-già,",
              "nghĩa là đoàn thể hòa hợp.",
              "Hòa có sáu phép:",
              "Một là giới hòa đồng tu, hai là kiến hòa đồng giải,",
              "ba là thân hòa đồng trụ, bốn là lợi hòa đồng quân,",
              "năm là khẩu hòa vô tranh, sáu là ý hòa đồng duyệt.",
              "Cho nên chữ Tăng này thật là tên gọi của đoàn thể đệ tử Phật vậy."
            ]
          },
          {
            "id": "q1-bai-03-d2",
            "label": "Từ bốn vị trở lên mới gọi là Tăng",
            "chuHan": [
              "一人，二人，三人皆不得稱僧，",
              "必須四人以上，乃可稱僧。",
              "僧字，乃佛弟子之團體名稱，",
              "故應固結僧團，協力護法，非份外事也。"
            ],
            "hanViet": [
              "Nhất nhân, nhị nhân, tam nhân giai bất đắc xưng Tăng,",
              "tất tu tứ nhân dĩ thượng, nãi khả xưng Tăng.",
              "Tăng tự, nãi Phật đệ tử chi đoàn thể danh xưng,",
              "cố ưng cố kết Tăng đoàn, hiệp lực hộ pháp, phi phận ngoại sự dã."
            ],
            "dichNghia": [
              "Một người, hai người, ba người đều chưa được gọi là Tăng,",
              "phải từ bốn vị trở lên mới có thể gọi là Tăng.",
              "Chữ Tăng chính là tên gọi đoàn thể đệ tử Phật,",
              "nên phải đoàn kết Tăng đoàn, chung sức hộ trì Chánh pháp — đó không phải việc ngoài bổn phận vậy."
            ]
          }
        ],
        "mainIdea": "Tăng là gọi tắt của Tăng-già, nghĩa là đoàn thể hòa hợp sống theo sáu phép hòa (Lục hòa). Phải từ bốn vị trở lên mới gọi là Tăng; đã là thành viên Tăng đoàn thì đoàn kết, chung sức hộ pháp là bổn phận chứ không phải việc ngoài phận sự.",
        "takeaways": [
          {
            "name": "Lục hòa",
            "description": "Giới – Kiến – Thân – Lợi – Khẩu – Ý đều hòa hợp."
          },
          {
            "name": "Tăng là đoàn thể",
            "description": "Từ bốn vị trở lên mới thành Tăng; Tăng là tên gọi đoàn thể đệ tử Phật."
          },
          {
            "name": "Hộ pháp là bổn phận",
            "description": "Đoàn kết Tăng đoàn, chung sức hộ pháp — “phi phận ngoại sự dã”."
          }
        ],
        "vocabNotes": [
          {
            "word": "僧",
            "hanViet": "Tăng",
            "radical": "亻",
            "meaning": "Gọi tắt của Tăng-già (Sangha — đoàn thể hòa hợp từ 4 vị trở lên giữ Lục hòa)."
          },
          {
            "word": "非份外事也",
            "hanViet": "Phi phận ngoại sự dã",
            "radical": "非 / 刀",
            "meaning": "Không phải việc ngoài bổn phận vậy."
          }
        ]
      },
      {
        "id": "q1-bai-04",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 4,
        "title": "Bài 4: Thích Ca Mâu Ni",
        "chuHanTitle": "釋迦牟尼",
        "bookPage": 28,
        "grammarFocus": "被動式 (Bị động thức)",
        "sharedTermIds": [
          "phat"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt",
        "texts": {
          "chuHan": [
            "釋迦是佛之姓。牟尼是佛之名。我國譯為能仁寂默。能即能力。仁即慈悲。寂者不為苦樂所動，默者不為煩惱所擾。自度度他，功德圓滿。故號釋迦牟尼。",
            "今我輩既是佛之弟子，即應學佛之能仁寂默，纔算真正佛子。"
          ],
          "hanViet": [
            "Thích Ca thị Phật chi tánh. Mâu Ni thị Phật chi danh. Ngã quốc dịch vi Năng nhân tịch mặc. Năng tức năng lực. Nhân tức từ bi. Tịch giả bất vi khổ lạc sở động, mặc giả bất vi phiền não sở nhiễu. Tự độ độ tha, công đức viên mãn. Cố hiệu Thích Ca Mâu Ni.",
            "Kim ngã bối ký thị Phật chi đệ tử, tức ưng học Phật chi Năng nhân tịch mặc, tài toán chơn chánh Phật tử."
          ],
          "dichNghia": [
            "Thích Ca là họ của Phật, Mâu Ni là tên của Phật. Nước ta dịch là Năng nhân tịch mặc. Năng tức là năng lực, Nhân tức là từ bi. Tịch là chẳng bị khổ vui lay động, Mặc là chẳng bị phiền não quấy nhiễu. Tự độ mình và độ người, công đức viên mãn, cho nên hiệu là Thích Ca Mâu Ni.",
            "Nay chúng ta đã là đệ tử của Phật, thì nên học theo đức Năng nhân tịch mặc của Phật, mới xứng đáng là người con Phật chân chính."
          ]
        },
        "segments": [
          {
            "id": "q1-bai-04-d1",
            "label": "Danh hiệu Thích Ca Mâu Ni",
            "chuHan": [
              "釋迦是佛之姓。牟尼是佛之名。",
              "我國譯為能仁寂默。",
              "能即能力。仁即慈悲。",
              "寂者不為苦樂所動，",
              "默者不為煩惱所擾。",
              "自度度他，功德圓滿。故號釋迦牟尼。"
            ],
            "hanViet": [
              "Thích Ca thị Phật chi tánh. Mâu Ni thị Phật chi danh.",
              "Ngã quốc dịch vi Năng nhân tịch mặc.",
              "Năng tức năng lực. Nhân tức từ bi.",
              "Tịch giả bất vi khổ lạc sở động,",
              "mặc giả bất vi phiền não sở nhiễu.",
              "Tự độ độ tha, công đức viên mãn. Cố hiệu Thích Ca Mâu Ni."
            ],
            "dichNghia": [
              "Thích Ca là họ của Phật, Mâu Ni là tên của Phật.",
              "Nước ta dịch là Năng nhân tịch mặc.",
              "Năng tức là năng lực, Nhân tức là từ bi.",
              "Tịch là chẳng bị khổ vui lay động,",
              "Mặc là chẳng bị phiền não quấy nhiễu.",
              "Tự độ mình và độ người, công đức viên mãn, cho nên hiệu là Thích Ca Mâu Ni."
            ]
          },
          {
            "id": "q1-bai-04-d2",
            "label": "Học theo đức Năng nhân tịch mặc",
            "chuHan": [
              "今我輩既是佛之弟子，",
              "即應學佛之能仁寂默，",
              "纔算真正佛子。"
            ],
            "hanViet": [
              "Kim ngã bối ký thị Phật chi đệ tử,",
              "tức ưng học Phật chi Năng nhân tịch mặc,",
              "tài toán chơn chánh Phật tử."
            ],
            "dichNghia": [
              "Nay chúng ta đã là đệ tử của Phật,",
              "thì nên học theo đức Năng nhân tịch mặc của Phật,",
              "mới xứng đáng là người con Phật chân chính."
            ]
          }
        ],
        "mainIdea": "Thích Ca là họ, Mâu Ni là tên của Phật, dịch là Năng nhân tịch mặc: có năng lực và lòng từ bi, tâm không bị khổ vui lay động, không bị phiền não quấy nhiễu; tự độ độ tha công đức viên mãn. Người đệ tử Phật phải học theo đức Năng nhân tịch mặc ấy.",
        "takeaways": [
          {
            "name": "Năng nhân",
            "description": "Có năng lực và lòng từ bi để cứu giúp chúng sanh."
          },
          {
            "name": "Tịch mặc",
            "description": "Không bị khổ vui lay động, không bị phiền não quấy nhiễu."
          },
          {
            "name": "Phật tử chân chính",
            "description": "Đã là đệ tử thì học theo đức hạnh của Thầy."
          }
        ],
        "vocabNotes": [
          {
            "word": "釋",
            "hanViet": "Thích",
            "radical": "釆",
            "meaning": "1. Giải thích, cắt nghĩa; 2. Thả ra; 3. Gọi tắt của Thích Ca, họ của Phật, chư Tăng xuất gia theo họ Phật nên gọi là họ Thích."
          },
          {
            "word": "迦",
            "hanViet": "Ca",
            "radical": "辶",
            "meaning": "Dùng phiên âm tiếng Phạn trong Thích Ca (Śākya)."
          },
          {
            "word": "寂默",
            "hanViet": "Tịch mặc",
            "radical": "宀 / 黑",
            "meaning": "Tịch: không bị khổ lạc lay động; Mặc: không bị phiền não quấy nhiễu."
          }
        ]
      },
      {
        "id": "q1-bai-05",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 5,
        "title": "Bài 5: La Hán cập Bồ Tát",
        "chuHanTitle": "羅漢及菩薩",
        "bookPage": 32,
        "grammarFocus": "其 (Đại từ)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt",
        "texts": {
          "chuHan": [
            "羅漢有三義：（一）破三毒賊。（二）應人天供。（三）來世不生。",
            "菩薩是印度語，我國譯為覺有情。覺即覺悟。有情即眾生。言其以佛法教人，能令眾生開悟，出苦海也。"
          ],
          "hanViet": [
            "La Hán hữu tam nghĩa: (Nhất) Phá tam độc tặc. (Nhị) Ứng nhân thiên cúng. (Tam) Lai thế bất sanh.",
            "Bồ Tát thị Ấn Độ ngữ, ngã quốc dịch vi Giác hữu tình. Giác tức giác ngộ. Hữu tình tức chúng sanh. Ngôn kỳ dĩ Phật pháp giáo nhân, năng linh chúng sanh khai ngộ, xuất khổ hải dã."
          ],
          "dichNghia": [
            "La Hán có ba nghĩa: (1) Phá trừ giặc tam độc (tham, sân, si); (2) Xứng đáng nhận sự cúng dường của trời và người; (3) Đời sau không còn tái sinh trong vòng luân hồi.",
            "Bồ Tát là tiếng Ấn Độ, nước ta dịch là Giác hữu tình. Giác tức là giác ngộ, Hữu tình tức là chúng sanh. Nghĩa là bậc dùng Phật pháp giáo hóa người, có thể khiến chúng sanh khai ngộ, ra khỏi biển khổ vậy."
          ]
        },
        "segments": [
          {
            "id": "q1-bai-05-d1",
            "label": "Ba nghĩa của La Hán",
            "chuHan": [
              "羅漢有三義：",
              "（一）破三毒賊。",
              "（二）應人天供。",
              "（三）來世不生。"
            ],
            "hanViet": [
              "La Hán hữu tam nghĩa:",
              "(Nhất) Phá tam độc tặc.",
              "(Nhị) Ứng nhân thiên cúng.",
              "(Tam) Lai thế bất sanh."
            ],
            "dichNghia": [
              "La Hán có ba nghĩa:",
              "(1) Phá trừ giặc tam độc (tham, sân, si);",
              "(2) Xứng đáng nhận sự cúng dường của trời và người;",
              "(3) Đời sau không còn tái sinh trong vòng luân hồi."
            ]
          },
          {
            "id": "q1-bai-05-d2",
            "label": "Bồ Tát là Giác hữu tình",
            "chuHan": [
              "菩薩是印度語，我國譯為覺有情。",
              "覺即覺悟。有情即眾生。",
              "言其以佛法教人，",
              "能令眾生開悟，出苦海也。"
            ],
            "hanViet": [
              "Bồ Tát thị Ấn Độ ngữ, ngã quốc dịch vi Giác hữu tình.",
              "Giác tức giác ngộ. Hữu tình tức chúng sanh.",
              "Ngôn kỳ dĩ Phật pháp giáo nhân,",
              "năng linh chúng sanh khai ngộ, xuất khổ hải dã."
            ],
            "dichNghia": [
              "Bồ Tát là tiếng Ấn Độ, nước ta dịch là Giác hữu tình.",
              "Giác tức là giác ngộ, Hữu tình tức là chúng sanh.",
              "Nghĩa là bậc dùng Phật pháp giáo hóa người,",
              "có thể khiến chúng sanh khai ngộ, ra khỏi biển khổ vậy."
            ]
          }
        ],
        "mainIdea": "La Hán có ba nghĩa: phá giặc tam độc, xứng đáng nhận cúng dường của trời người, đời sau không còn tái sinh. Bồ Tát dịch là Giác hữu tình — bậc dùng Phật pháp giáo hóa, khiến chúng sanh khai ngộ, ra khỏi biển khổ.",
        "takeaways": [
          {
            "name": "Sát tặc · Ứng cúng · Bất sanh",
            "description": "Ba nghĩa của quả vị A-la-hán."
          },
          {
            "name": "Giác hữu tình",
            "description": "Bồ Tát tự giác ngộ và giác ngộ cho chúng sanh."
          },
          {
            "name": "Ra khỏi biển khổ",
            "description": "Mục đích của giáo hóa là đưa chúng sanh khai ngộ, giải thoát."
          }
        ],
        "vocabNotes": [
          {
            "word": "菩薩",
            "hanViet": "Bồ Tát",
            "radical": "艹 / 艹",
            "meaning": "Phiên âm tiếng Phạn Bodhisattva, dịch là Giác hữu tình: bậc lấy Phật pháp giáo hóa khiến chúng sanh khai ngộ, ra khỏi biển khổ."
          },
          {
            "word": "羅漢",
            "hanViet": "La Hán",
            "radical": "网 / 氵",
            "meaning": "Gọi tắt của A-la-hán, gồm 3 nghĩa: Sát tặc (phá tam độc), Ứng cúng (đáng trời người cúng dường), Bất sanh (không còn tái sanh luân hồi)."
          }
        ]
      },
      {
        "id": "q1-bai-06",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 6,
        "title": "Bài 6: Tu hành",
        "chuHanTitle": "修行",
        "bookPage": 36,
        "grammarFocus": "者⋯⋯也 (Câu phán đoán tỉnh lược động từ)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt",
        "texts": {
          "chuHan": [
            "修行者，修改行為，捨惡取善，離俗從道也。行住坐臥要恭敬，說話要和平謙遜。",
            "意不貪瞋癡，身不殺盜淫。口不兩舌，不惡口，不妄語，不綺語，不喫葷酒等。是為修行。"
          ],
          "hanViet": [
            "Tu hành giả, tu cải hành vi, xả ác thủ thiện, ly tục tùng đạo dã. Hành trụ tọa ngọa yếu cung kính, thuyết thoại yếu hòa bình khiêm tốn.",
            "Ý bất tham sân si, thân bất sát đạo dâm. Khẩu bất lưỡng thiệt, bất ác khẩu, bất vọng ngữ, bất ỷ ngữ, bất khiết huân tửu đẳng. Thị vi tu hành."
          ],
          "dichNghia": [
            "Tu hành là sửa đổi hành vi, bỏ điều ác làm điều lành, rời thói tục mà nương theo đạo vậy. Đi, đứng, ngồi, nằm phải cung kính, nói năng phải hòa nhã khiêm tốn.",
            "Ý không tham, sân, si; thân không sát sinh, trộm cắp, tà dâm; miệng không nói hai lưỡi, không nói lời ác, không nói dối, không nói lời thêu dệt, không ăn mặn uống rượu v.v… Như thế gọi là tu hành."
          ]
        },
        "segments": [
          {
            "id": "q1-bai-06-d1",
            "label": "Tu hành là sửa đổi hành vi",
            "chuHan": [
              "修行者，修改行為，",
              "捨惡取善，離俗從道也。",
              "行住坐臥要恭敬，",
              "說話要和平謙遜。"
            ],
            "hanViet": [
              "Tu hành giả, tu cải hành vi,",
              "xả ác thủ thiện, ly tục tùng đạo dã.",
              "Hành trụ tọa ngọa yếu cung kính,",
              "thuyết thoại yếu hòa bình khiêm tốn."
            ],
            "dichNghia": [
              "Tu hành là sửa đổi hành vi,",
              "bỏ điều ác làm điều lành, rời thói tục mà nương theo đạo vậy.",
              "Đi, đứng, ngồi, nằm phải cung kính,",
              "nói năng phải hòa nhã khiêm tốn."
            ]
          },
          {
            "id": "q1-bai-06-d2",
            "label": "Thanh tịnh ba nghiệp Thân – Khẩu – Ý",
            "chuHan": [
              "意不貪瞋癡，",
              "身不殺盜淫。",
              "口不兩舌，不惡口，不妄語，不綺語，",
              "不喫葷酒等。是為修行。"
            ],
            "hanViet": [
              "Ý bất tham sân si,",
              "thân bất sát đạo dâm.",
              "Khẩu bất lưỡng thiệt, bất ác khẩu, bất vọng ngữ, bất ỷ ngữ,",
              "bất khiết huân tửu đẳng. Thị vi tu hành."
            ],
            "dichNghia": [
              "Ý không tham, sân, si;",
              "thân không sát sinh, trộm cắp, tà dâm;",
              "miệng không nói hai lưỡi, không nói lời ác, không nói dối, không nói lời thêu dệt,",
              "không ăn mặn uống rượu v.v… Như thế gọi là tu hành."
            ]
          }
        ],
        "mainIdea": "Tu hành là sửa đổi hành vi: bỏ ác làm lành, rời tục theo đạo. Trong bốn oai nghi đi đứng ngồi nằm phải cung kính, nói năng hòa nhã khiêm tốn; giữ ý không tham sân si, thân không sát đạo dâm, miệng không nói lời bất thiện và không ăn mặn uống rượu.",
        "takeaways": [
          {
            "name": "Xả ác thủ thiện",
            "description": "Bỏ điều ác, làm điều lành — nền tảng của tu hành."
          },
          {
            "name": "Bốn oai nghi cung kính",
            "description": "Đi, đứng, ngồi, nằm đều giữ tâm cung kính."
          },
          {
            "name": "Ba nghiệp thanh tịnh",
            "description": "Ý – Thân – Khẩu đều xa lìa điều bất thiện."
          }
        ],
        "vocabNotes": [
          {
            "word": "修行",
            "hanViet": "Tu hành",
            "radical": "亻 / 行",
            "meaning": "Sửa đổi ba nghiệp Thân – Khẩu – Ý, bỏ ác làm lành, rời tục theo đạo."
          },
          {
            "word": "者⋯⋯也",
            "hanViet": "Giả… dã",
            "radical": "耂 / 乙",
            "meaning": "Mẫu câu định nghĩa Hán cổ kinh điển: “[Chủ ngữ] 者，[định nghĩa] 也”."
          }
        ]
      },
      {
        "id": "q1-bai-07",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 7,
        "title": "Bài 7: Lễ tụng",
        "chuHanTitle": "禮誦",
        "bookPage": 40,
        "grammarFocus": "則⋯⋯矣",
        "sharedTermIds": [
          "sam-hoi-le-tung"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt",
        "texts": {
          "chuHan": [
            "禮者，禮拜。誦者諷誦。諷誦，則深薰般若種子。禮拜則三業清淨。",
            "（一）使我心入佛心。（二）求佛心入我心。兩兩互相攝入，則感應道交矣。"
          ],
          "hanViet": [
            "Lễ giả, lễ bái. Tụng giả phúng tụng. Phúng tụng, tắc thâm huân Bát-nhã chủng tử. Lễ bái tắc tam nghiệp thanh tịnh.",
            "(Nhất) Sử ngã tâm nhập Phật tâm. (Nhị) Cầu Phật tâm nhập ngã tâm. Lưỡng lưỡng hỗ tương nhiếp nhập, tắc cảm ứng đạo giao hỹ."
          ],
          "dichNghia": [
            "Lễ là lễ bái, Tụng là đọc tụng thành tiếng. Phúng tụng thì huân sâu hạt giống trí tuệ Bát-nhã; lễ bái thì ba nghiệp được thanh tịnh.",
            "(1) Khiến tâm ta nhập vào tâm Phật; (2) Cầu tâm Phật nhập vào tâm ta. Hai bên nhiếp nhập vào nhau thì thành cảm ứng đạo giao vậy."
          ]
        },
        "segments": [
          {
            "id": "q1-bai-07-d1",
            "label": "Lễ bái và phúng tụng",
            "chuHan": [
              "禮者，禮拜。誦者諷誦。",
              "諷誦，則深薰般若種子。",
              "禮拜則三業清淨。"
            ],
            "hanViet": [
              "Lễ giả, lễ bái. Tụng giả phúng tụng.",
              "Phúng tụng, tắc thâm huân Bát-nhã chủng tử.",
              "Lễ bái tắc tam nghiệp thanh tịnh."
            ],
            "dichNghia": [
              "Lễ là lễ bái, Tụng là đọc tụng thành tiếng.",
              "Phúng tụng thì huân sâu hạt giống trí tuệ Bát-nhã;",
              "lễ bái thì ba nghiệp được thanh tịnh."
            ]
          },
          {
            "id": "q1-bai-07-d2",
            "label": "Cảm ứng đạo giao",
            "chuHan": [
              "（一）使我心入佛心。",
              "（二）求佛心入我心。",
              "兩兩互相攝入，則感應道交矣。"
            ],
            "hanViet": [
              "(Nhất) Sử ngã tâm nhập Phật tâm.",
              "(Nhị) Cầu Phật tâm nhập ngã tâm.",
              "Lưỡng lưỡng hỗ tương nhiếp nhập, tắc cảm ứng đạo giao hỹ."
            ],
            "dichNghia": [
              "(1) Khiến tâm ta nhập vào tâm Phật;",
              "(2) Cầu tâm Phật nhập vào tâm ta.",
              "Hai bên nhiếp nhập vào nhau thì thành cảm ứng đạo giao vậy."
            ]
          }
        ],
        "mainIdea": "Lễ là lễ bái, Tụng là phúng tụng. Tụng kinh huân sâu hạt giống trí tuệ Bát-nhã; lễ bái làm ba nghiệp thanh tịnh. Tâm ta nhập vào tâm Phật, tâm Phật nhập vào tâm ta, hai bên nhiếp nhập thì cảm ứng đạo giao.",
        "takeaways": [
          {
            "name": "Phúng tụng",
            "description": "Huân tập hạt giống trí tuệ Bát-nhã."
          },
          {
            "name": "Lễ bái",
            "description": "Làm cho thân, khẩu, ý thanh tịnh."
          },
          {
            "name": "Cảm ứng đạo giao",
            "description": "Tâm ta và tâm Phật hòa nhập trong lúc lễ tụng chí thành."
          }
        ],
        "vocabNotes": [
          {
            "word": "誦",
            "hanViet": "Tụng",
            "radical": "言",
            "meaning": "Đọc to thành tiếng, xưng tụng kinh chú."
          },
          {
            "word": "拜",
            "hanViet": "Bái",
            "radical": "手",
            "meaning": "Lễ, lạy, cúi đầu bày tỏ lòng chí kính."
          },
          {
            "word": "諷",
            "hanViet": "Phúng",
            "radical": "言",
            "meaning": "Đọc cao giọng, diễn đọc theo âm điệu."
          },
          {
            "word": "薰",
            "hanViet": "Huân",
            "radical": "艹",
            "meaning": "Cỏ thơm, xông ướp thấm sâu vào tâm thức (huân tập)."
          }
        ]
      },
      {
        "id": "q1-bai-08",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 8,
        "title": "Bài 8: Sám hối",
        "chuHanTitle": "懺悔",
        "bookPage": 44,
        "grammarFocus": "寧⋯⋯不 (Phó từ)",
        "sharedTermIds": [
          "sam-hoi-le-tung"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-09",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 9,
        "title": "Bài 9: Nam Mô Như Lai Hòa Nam",
        "chuHanTitle": "南無如來和南",
        "bookPage": 48,
        "grammarFocus": "所謂",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt",
        "texts": {
          "chuHan": [
            "梵語南無，又稱曩謨。我國譯為皈依。又曰歸命。至心向佛之語。",
            "如來者，乘真如實性，來成正覺。佛之德號也。梵語和南，我國譯為禮拜，所謂五體投地，敬之至矣。"
          ],
          "hanViet": [
            "Phạn ngữ Nam mô, hựu xưng Nẵng mồ. Ngã quốc dịch vi quy y. Hựu viết quy mạng. Chí tâm hướng Phật chi ngữ.",
            "Như Lai giả, thừa chơn như thật tánh, lai thành chánh giác. Phật chi đức hiệu dã. Phạn ngữ Hòa Nam, ngã quốc dịch vi lễ bái, Sở vị ngũ thể đầu địa, kính chi chí hỹ."
          ],
          "dichNghia": [
            "Tiếng Phạn Nam Mô, lại gọi là Nẵng Mồ. Nước ta dịch là quy y, lại gọi là quy mạng. Đó là lời hết lòng chí thành hướng về Phật.",
            "Như Lai là nương theo thật tánh chơn như mà đến thành bậc chánh giác, đó là đức hiệu của Phật vậy. Tiếng Phạn Hòa Nam, nước ta dịch là lễ bái, tức là cúi năm vóc sát đất, tỏ lòng cung kính đến tột bậc vậy."
          ]
        },
        "segments": [
          {
            "id": "q1-bai-09-d1",
            "label": "Nam Mô là Quy y",
            "chuHan": [
              "梵語南無，又稱曩謨。",
              "我國譯為皈依。又曰歸命。",
              "至心向佛之語。"
            ],
            "hanViet": [
              "Phạn ngữ Nam mô, hựu xưng Nẵng mồ.",
              "Ngã quốc dịch vi quy y. Hựu viết quy mạng.",
              "Chí tâm hướng Phật chi ngữ."
            ],
            "dichNghia": [
              "Tiếng Phạn Nam Mô, lại gọi là Nẵng Mồ.",
              "Nước ta dịch là quy y, lại gọi là quy mạng.",
              "Đó là lời hết lòng chí thành hướng về Phật."
            ]
          },
          {
            "id": "q1-bai-09-d2",
            "label": "Như Lai và Hòa Nam",
            "chuHan": [
              "如來者，乘真如實性，來成正覺。",
              "佛之德號也。",
              "梵語和南，我國譯為禮拜，",
              "所謂五體投地，敬之至矣。"
            ],
            "hanViet": [
              "Như Lai giả, thừa chơn như thật tánh, lai thành chánh giác.",
              "Phật chi đức hiệu dã.",
              "Phạn ngữ Hòa Nam, ngã quốc dịch vi lễ bái,",
              "Sở vị ngũ thể đầu địa, kính chi chí hỹ."
            ],
            "dichNghia": [
              "Như Lai là nương theo thật tánh chơn như mà đến thành bậc chánh giác,",
              "đó là đức hiệu của Phật vậy.",
              "Tiếng Phạn Hòa Nam, nước ta dịch là lễ bái,",
              "tức là cúi năm vóc sát đất, tỏ lòng cung kính đến tột bậc vậy."
            ]
          }
        ],
        "mainIdea": "Nam Mô (Nẵng Mồ) dịch là quy y, quy mạng — lời chí thành hướng về Phật. Như Lai là đức hiệu của Phật: nương thật tánh chơn như mà đến thành chánh giác. Hòa Nam dịch là lễ bái, cúi năm vóc sát đất tỏ lòng cung kính tột bậc.",
        "takeaways": [
          {
            "name": "Nam Mô",
            "description": "Quy y, quy mạng — hết lòng hướng về Phật."
          },
          {
            "name": "Như Lai",
            "description": "Nương chơn như mà đến thành chánh giác."
          },
          {
            "name": "Hòa Nam",
            "description": "Lễ bái năm vóc sát đất, cung kính đến tột cùng."
          }
        ],
        "vocabNotes": [
          {
            "word": "南無",
            "hanViet": "Nam Mô",
            "radical": "十 / 灬",
            "meaning": "Phiên âm tiếng Phạn Namo (cũng gọi Nẵng Mồ), dịch là Quy y, Quy mạng — lời chí thành hướng về Phật."
          },
          {
            "word": "如來",
            "hanViet": "Như Lai",
            "radical": "女 / 人",
            "meaning": "Đức hiệu của Phật: nương theo thật tánh chơn như (Như) mà đến thành bậc chánh giác (Lai)."
          },
          {
            "word": "和南",
            "hanViet": "Hòa Nam",
            "radical": "口 / 十",
            "meaning": "Phiên âm tiếng Phạn Vandana, dịch là Lễ bái — cúi năm vóc sát đất tỏ lòng chí kính."
          }
        ]
      },
      {
        "id": "q1-bai-10",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 10,
        "title": "Bài 10: Quan Âm",
        "chuHanTitle": "觀音",
        "bookPage": 51,
        "grammarFocus": "此、何以 (Hình dung từ chỉ thị)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-11",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 11,
        "title": "Bài 11: Vi Đà",
        "chuHanTitle": "韋馱",
        "bookPage": 54,
        "grammarFocus": "其 (Hình dung từ sở hữu)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-12",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 12,
        "title": "Bài 12: Tòng lâm – Già lam – Am viện",
        "chuHanTitle": "叢林・伽藍・庵院",
        "bookPage": 59,
        "grammarFocus": "云 (Động từ, Trợ từ)",
        "sharedTermIds": [
          "tong-lam-tu-vien"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt",
        "texts": {
          "chuHan": [
            "叢林者，僧眾聚集修學之地也。昔佛在世，常與弟子聚處祇陀林，或竹林而為說法。故號為伽藍。",
            "伽藍者梵語，華言叢林也。庵者，安也。僧眾安居之所。又稱禪林，或名禪院，皆修禪之清淨地云爾。"
          ],
          "hanViet": [
            "Tòng lâm giả, Tăng chúng tụ tập tu học chi địa dã. Tích Phật tại thế, thường dữ đệ tử tụ xứ Kỳ Đà Lâm, hoặc Trúc Lâm nhi vị thuyết pháp. Cố hiệu vi Già lam.",
            "Già lam giả Phạn ngữ, Hoa ngôn Tòng lâm dã. Am giả, an dã. Tăng chúng an cư chi sở. Hựu xưng Thiền lâm, hoặc danh Thiền viện, giai tu thiền chi thanh tịnh địa vân nhĩ."
          ],
          "dichNghia": [
            "Tòng lâm là nơi Tăng chúng tụ tập tu học. Xưa khi Đức Phật còn tại thế, thường cùng đệ tử tụ họp ở rừng Kỳ Đà hoặc Trúc Lâm để thuyết pháp. Cho nên gọi là Già lam.",
            "Già lam là tiếng Phạn, tiếng Hoa gọi là Tòng lâm. Am nghĩa là yên ổn — chỗ Tăng chúng an cư. Lại gọi là Thiền lâm, hoặc gọi là Thiền viện, đều là chốn thanh tịnh để tu thiền vậy."
          ]
        },
        "segments": [
          {
            "id": "q1-bai-12-d1",
            "label": "Tòng lâm và Già lam",
            "chuHan": [
              "叢林者，僧眾聚集修學之地也。",
              "昔佛在世，常與弟子聚處祇陀林，或竹林而為說法。",
              "故號為伽藍。"
            ],
            "hanViet": [
              "Tòng lâm giả, Tăng chúng tụ tập tu học chi địa dã.",
              "Tích Phật tại thế, thường dữ đệ tử tụ xứ Kỳ Đà Lâm, hoặc Trúc Lâm nhi vị thuyết pháp.",
              "Cố hiệu vi Già lam."
            ],
            "dichNghia": [
              "Tòng lâm là nơi Tăng chúng tụ tập tu học.",
              "Xưa khi Đức Phật còn tại thế, thường cùng đệ tử tụ họp ở rừng Kỳ Đà hoặc Trúc Lâm để thuyết pháp.",
              "Cho nên gọi là Già lam."
            ]
          },
          {
            "id": "q1-bai-12-d2",
            "label": "Am – Thiền lâm – Thiền viện",
            "chuHan": [
              "伽藍者梵語，華言叢林也。",
              "庵者，安也。僧眾安居之所。",
              "又稱禪林，或名禪院，",
              "皆修禪之清淨地云爾。"
            ],
            "hanViet": [
              "Già lam giả Phạn ngữ, Hoa ngôn Tòng lâm dã.",
              "Am giả, an dã. Tăng chúng an cư chi sở.",
              "Hựu xưng Thiền lâm, hoặc danh Thiền viện,",
              "giai tu thiền chi thanh tịnh địa vân nhĩ."
            ],
            "dichNghia": [
              "Già lam là tiếng Phạn, tiếng Hoa gọi là Tòng lâm.",
              "Am nghĩa là yên ổn — chỗ Tăng chúng an cư.",
              "Lại gọi là Thiền lâm, hoặc gọi là Thiền viện,",
              "đều là chốn thanh tịnh để tu thiền vậy."
            ]
          }
        ],
        "mainIdea": "Tòng lâm là nơi Tăng chúng tụ tập tu học. Xưa Đức Phật cùng đệ tử ở rừng Kỳ Đà, Trúc Lâm thuyết pháp nên gọi là Già lam (tiếng Hoa là Tòng lâm). Am là chỗ an cư; Thiền lâm, Thiền viện đều là chốn thanh tịnh để tu thiền.",
        "takeaways": [
          {
            "name": "Tòng lâm",
            "description": "Như rừng cây sum suê — Tăng chúng đông đảo hòa hợp tu học."
          },
          {
            "name": "Già lam",
            "description": "Tiếng Phạn chỉ nơi Tăng chúng tụ hội, bắt nguồn từ thời Phật."
          },
          {
            "name": "Am · Thiền viện",
            "description": "Chốn an cư thanh tịnh để tu thiền."
          }
        ],
        "vocabNotes": [
          {
            "word": "叢",
            "hanViet": "Tùng / Tòng",
            "radical": "又",
            "meaning": "Cây cối mọc tụ họp xúm xít — ví Tăng chúng hòa hợp đông đảo có quy củ."
          },
          {
            "word": "林",
            "hanViet": "Lâm",
            "radical": "木",
            "meaning": "Khu rừng; phàm nơi đông chúng tụ họp tu học đều gọi là Lâm."
          }
        ]
      },
      {
        "id": "q1-bai-13",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 13,
        "title": "Bài 13: Tự",
        "chuHanTitle": "寺",
        "bookPage": 63,
        "grammarFocus": "所 (Danh từ)",
        "sharedTermIds": [
          "tong-lam-tu-vien"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-14",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 14,
        "title": "Bài 14: Ba y – Bát cụ",
        "chuHanTitle": "三衣・鉢具",
        "bookPage": 66,
        "grammarFocus": null,
        "sharedTermIds": [
          "tam-y-ung-khi"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-15",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 15,
        "title": "Bài 15: Phương trượng",
        "chuHanTitle": "方丈",
        "bookPage": 69,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-16",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 16,
        "title": "Bài 16: Điển tòa – Đàn na",
        "chuHanTitle": "典座・檀那",
        "bookPage": 72,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-17",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 17,
        "title": "Bài 17: Yết ma",
        "chuHanTitle": "羯磨",
        "bookPage": 77,
        "grammarFocus": null,
        "sharedTermIds": [
          "yet-ma"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-18",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 18,
        "title": "Bài 18: Phù đồ – Xá Lợi – Bảo tháp",
        "chuHanTitle": "浮屠・舍利・寶塔",
        "bookPage": 79,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-19",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 19,
        "title": "Bài 19: Tuần liêu – Quải đáp",
        "chuHanTitle": "巡寮・掛搭",
        "bookPage": 83,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-20",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 20,
        "title": "Bài 20: Sa Di – Tỳ Kheo – Sa Môn",
        "chuHanTitle": "沙彌・比丘・沙門",
        "bookPage": 87,
        "grammarFocus": null,
        "sharedTermIds": [
          "sa-di",
          "sa-mon"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-21",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 21,
        "title": "Bài 21: Duy Na – Tích trượng",
        "chuHanTitle": "維那・錫杖",
        "bookPage": 90,
        "grammarFocus": "彼 (Đại từ chỉ thị)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-22",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 22,
        "title": "Bài 22: Xuất gia – Thiền hòa – Pháp sư",
        "chuHanTitle": "出家・禪和・法師",
        "bookPage": 96,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-23",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 23,
        "title": "Bài 23: Tam tạng – Thập nhị bộ",
        "chuHanTitle": "三藏・十二部",
        "bookPage": 97,
        "grammarFocus": "與 (Liên từ)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-24",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 24,
        "title": "Bài 24: Thiền – Liêu nguyên – Hòa thượng",
        "chuHanTitle": "禪・寮元・和尚",
        "bookPage": 101,
        "grammarFocus": null,
        "sharedTermIds": [
          "hoa-thuong"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt",
        "texts": {
          "chuHan": [
            "禪者：梵語禪那。華言靜慮。又曰思維修。",
            "寮元：又稱寮首座，撿點各寮中之非法。調和不睦之爭論。教誡新到者之規矩也。",
            "和尚：和尚是梵語。我國譯為力生。謂其道力，能使弟子生智慧也。又翻為親教師。"
          ],
          "hanViet": [
            "Thiền giả: Phạn ngữ Thiền Na, Hoa ngôn Tịnh lự, hựu viết Tư duy tu.",
            "Liêu nguyên: Hựu xưng Liêu thủ tòa, kiểm điểm các liêu trung chi phi pháp, điều hòa bất mục chi tranh luận, giáo giới tân đáo giả chi quy củ dã.",
            "Hòa thượng: Hòa thượng thị Phạn ngữ. Ngã quốc dịch vi Lực sanh. Vị kỳ đạo lực, năng sử đệ tử sanh trí huệ dã. Hựu phiên vi Thân giáo sư."
          ],
          "dichNghia": [
            "Thiền: tiếng Phạn là Thiền Na, tiếng Hoa dịch là Tịnh lự, lại gọi là Tư duy tu.",
            "Liêu nguyên, còn gọi là Liêu thủ tòa, xem xét những việc phi pháp trong các liêu, hòa giải những cuộc tranh luận thiếu hòa kính, răn dạy phép tắc cho người mới đến vậy.",
            "Hòa thượng là tiếng Phạn. Nước ta dịch là Lực sanh, nghĩa là đạo lực của Ngài có thể khiến đệ tử phát sanh trí tuệ vậy. Cũng dịch là Thân giáo sư."
          ]
        },
        "segments": [
          {
            "id": "q1-bai-24-d1",
            "label": "Thiền",
            "chuHan": [
              "禪者：梵語禪那。",
              "華言靜慮。又曰思維修。"
            ],
            "hanViet": [
              "Thiền giả: Phạn ngữ Thiền Na,",
              "Hoa ngôn Tịnh lự, hựu viết Tư duy tu."
            ],
            "dichNghia": [
              "Thiền: tiếng Phạn là Thiền Na,",
              "tiếng Hoa dịch là Tịnh lự, lại gọi là Tư duy tu."
            ]
          },
          {
            "id": "q1-bai-24-d2",
            "label": "Liêu nguyên",
            "chuHan": [
              "寮元：又稱寮首座，",
              "撿點各寮中之非法。",
              "調和不睦之爭論。",
              "教誡新到者之規矩也。"
            ],
            "hanViet": [
              "Liêu nguyên: Hựu xưng Liêu thủ tòa,",
              "kiểm điểm các liêu trung chi phi pháp,",
              "điều hòa bất mục chi tranh luận,",
              "giáo giới tân đáo giả chi quy củ dã."
            ],
            "dichNghia": [
              "Liêu nguyên, còn gọi là Liêu thủ tòa,",
              "xem xét những việc phi pháp trong các liêu,",
              "hòa giải những cuộc tranh luận thiếu hòa kính,",
              "răn dạy phép tắc cho người mới đến vậy."
            ]
          },
          {
            "id": "q1-bai-24-d3",
            "label": "Hòa thượng",
            "chuHan": [
              "和尚：和尚是梵語。",
              "我國譯為力生。",
              "謂其道力，能使弟子生智慧也。",
              "又翻為親教師。"
            ],
            "hanViet": [
              "Hòa thượng: Hòa thượng thị Phạn ngữ.",
              "Ngã quốc dịch vi Lực sanh.",
              "Vị kỳ đạo lực, năng sử đệ tử sanh trí huệ dã.",
              "Hựu phiên vi Thân giáo sư."
            ],
            "dichNghia": [
              "Hòa thượng là tiếng Phạn.",
              "Nước ta dịch là Lực sanh,",
              "nghĩa là đạo lực của Ngài có thể khiến đệ tử phát sanh trí tuệ vậy.",
              "Cũng dịch là Thân giáo sư."
            ]
          }
        ],
        "mainIdea": "Thiền (Thiền Na) dịch là Tịnh lự, Tư duy tu. Liêu nguyên (Liêu thủ tòa) xem xét việc phi pháp trong các liêu, hòa giải tranh luận, răn dạy phép tắc cho người mới đến. Hòa thượng dịch là Lực sanh — đạo lực của Thầy khiến đệ tử sanh trí tuệ — cũng gọi là Thân giáo sư.",
        "takeaways": [
          {
            "name": "Tịnh lự",
            "description": "Thiền là lắng tâm mà quán xét sáng suốt."
          },
          {
            "name": "Giữ quy củ liêu chúng",
            "description": "Liêu nguyên điều hòa đại chúng và dạy phép tắc cho người mới."
          },
          {
            "name": "Lực sanh",
            "description": "Hòa thượng dùng đạo lực giúp đệ tử phát sanh trí tuệ."
          }
        ],
        "vocabNotes": [
          {
            "word": "禪",
            "hanViet": "Thiền",
            "radical": "示",
            "meaning": "Gọi tắt của tiếng Phạn Thiền Na (Dhyāna), dịch là Tịnh lự, Tư duy tu."
          },
          {
            "word": "和尚",
            "hanViet": "Hòa thượng",
            "radical": "口 / 小",
            "meaning": "Tiếng Phạn (Upādhyāya), dịch là Lực sanh (đạo lực khiến đệ tử sinh trí tuệ) hoặc Thân giáo sư."
          },
          {
            "word": "慮",
            "hanViet": "Lự",
            "radical": "心",
            "meaning": "Suy nghĩ, lắng tâm quán xét."
          }
        ]
      },
      {
        "id": "q1-bai-25",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 25,
        "title": "Bài 25: Tam giới – Lục đạo – Vô minh",
        "chuHanTitle": "三界・六道・無明",
        "bookPage": 103,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt",
        "texts": {
          "chuHan": [
            "三界者：欲界，色界，無色界也。六道者：天，人，阿修羅，地獄，鬼，畜生也。",
            "無明者：不明白也，一不明白身體非我。二不明白萬物皆空。三不明白一切是假。"
          ],
          "hanViet": [
            "Tam giới giả: Dục giới, Sắc giới, Vô sắc giới dã. Lục đạo giả: Thiên, nhơn, A-tu-la, địa ngục, quỷ, súc sanh dã.",
            "Vô minh giả: bất minh bạch dã — nhất, bất minh bạch thân thể phi ngã; nhị, bất minh bạch vạn vật giai không; tam, bất minh bạch nhất thiết thị giả."
          ],
          "dichNghia": [
            "Tam giới là: cõi Dục, cõi Sắc và cõi Vô sắc. Sáu đường là: Trời, Người, A-tu-la, Địa ngục, Ngạ quỷ, Súc sanh.",
            "Vô minh là không nhận rõ: 1. Không nhận rõ thân thể này không phải là ta; 2. Không nhận rõ vạn vật đều là không; 3. Không nhận rõ tất cả đều là giả tạo."
          ]
        },
        "segments": [
          {
            "id": "q1-bai-25-d1",
            "label": "Tam giới và Lục đạo",
            "chuHan": [
              "三界者：欲界，色界，無色界也。",
              "六道者：天，人，阿修羅，地獄，鬼，畜生也。"
            ],
            "hanViet": [
              "Tam giới giả: Dục giới, Sắc giới, Vô sắc giới dã.",
              "Lục đạo giả: Thiên, nhơn, A-tu-la, địa ngục, quỷ, súc sanh dã."
            ],
            "dichNghia": [
              "Tam giới là: cõi Dục, cõi Sắc và cõi Vô sắc.",
              "Sáu đường là: Trời, Người, A-tu-la, Địa ngục, Ngạ quỷ, Súc sanh."
            ]
          },
          {
            "id": "q1-bai-25-d2",
            "label": "Ba điều Vô minh",
            "chuHan": [
              "無明者：不明白也，",
              "一不明白身體非我。",
              "二不明白萬物皆空。",
              "三不明白一切是假。"
            ],
            "hanViet": [
              "Vô minh giả: bất minh bạch dã —",
              "nhất, bất minh bạch thân thể phi ngã;",
              "nhị, bất minh bạch vạn vật giai không;",
              "tam, bất minh bạch nhất thiết thị giả."
            ],
            "dichNghia": [
              "Vô minh là không nhận rõ:",
              "1. Không nhận rõ thân thể này không phải là ta;",
              "2. Không nhận rõ vạn vật đều là không;",
              "3. Không nhận rõ tất cả đều là giả tạo."
            ]
          }
        ],
        "mainIdea": "Tam giới gồm Dục giới, Sắc giới, Vô sắc giới; Lục đạo gồm Trời, Người, A-tu-la, Địa ngục, Ngạ quỷ, Súc sanh. Chúng sanh trôi lăn trong đó vì Vô minh — không nhận rõ thân này chẳng phải ta, vạn vật đều không, tất cả đều giả tạo.",
        "takeaways": [
          {
            "name": "Tam giới",
            "description": "Ba cõi luân hồi: Dục, Sắc, Vô sắc."
          },
          {
            "name": "Lục đạo",
            "description": "Sáu nẻo luân chuyển của chúng sanh còn mê."
          },
          {
            "name": "Vô minh",
            "description": "Gốc rễ luân hồi: không thấy rõ vô ngã, không, giả."
          }
        ],
        "vocabNotes": [
          {
            "word": "三界",
            "hanViet": "Tam giới",
            "radical": "一 / 田",
            "meaning": "Ba cõi luân hồi: Dục giới, Sắc giới và Vô sắc giới."
          },
          {
            "word": "六道",
            "hanViet": "Lục đạo",
            "radical": "八 / 辶",
            "meaning": "Sáu nẻo luân hồi: Trời, Người, A-tu-la, Địa ngục, Ngạ quỷ, Súc sanh."
          },
          {
            "word": "無明",
            "hanViet": "Vô minh",
            "radical": "灬 / 日",
            "meaning": "Không nhận rõ 3 sự thật: thân chẳng phải ta, vạn vật đều không, tất cả đều giả."
          }
        ]
      },
      {
        "id": "q1-bai-26",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 26,
        "title": "Bài 26: Diêm la",
        "chuHanTitle": "閻羅",
        "bookPage": 105,
        "grammarFocus": "與 (Giới từ)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-27",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 27,
        "title": "Bài 27: Tứ Phần Luật – A Tăng Kỳ – Hằng hà sa số",
        "chuHanTitle": "四分律・阿僧祇・恆河沙數",
        "bookPage": 107,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-28",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 28,
        "title": "Bài 28: Thuấn Nhã – Thước Ca – Thập phương – Tam thế",
        "chuHanTitle": "瞬若・十方・三世",
        "bookPage": 110,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-29",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 29,
        "title": "Bài 29: Tiểu tam tai – Tam đồ",
        "chuHanTitle": "小三災・三途",
        "bookPage": 112,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-30",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 30,
        "title": "Bài 30: Bát nạn – Đại tam tai",
        "chuHanTitle": "八難・大三災",
        "bookPage": 114,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-31",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 31,
        "title": "Bài 31: Tứ ân – Tam hữu",
        "chuHanTitle": "四恩・三有",
        "bookPage": 117,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-32",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 32,
        "title": "Bài 32: Tứ sanh – Cửu hữu",
        "chuHanTitle": "四生・九有",
        "bookPage": 120,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-33",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 33,
        "title": "Bài 33: Tam quy",
        "chuHanTitle": "三歸",
        "bookPage": 122,
        "grammarFocus": null,
        "sharedTermIds": [
          "tam-bao"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-34",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 34,
        "title": "Bài 34: Tứ đại bộ châu – Nhị thập ngũ hữu",
        "chuHanTitle": "四大部洲・二十五有",
        "bookPage": 125,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-35",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 35,
        "title": "Bài 35: A Di Đà Phật",
        "chuHanTitle": "阿彌陀佛",
        "bookPage": 128,
        "grammarFocus": "彼 (Hình dung từ chỉ thị)",
        "sharedTermIds": [
          "phat"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt",
        "texts": {
          "chuHan": [
            "彌陀經云：舍利弗。於汝意云何。彼佛何故號阿彌陀。舍利弗。彼佛光明無量。照十方國。無所障礙。是故號阿彌陀。",
            "又舍利弗。彼佛壽命及其人民。無量無邊阿僧祇劫。故名阿彌陀。舍利弗。阿彌陀佛成佛以來於今十劫。"
          ],
          "hanViet": [
            "Di Đà kinh vân: Xá Lợi Phất! Ư nhữ ý vân hà? Bỉ Phật hà cố hiệu A Di Đà? Xá Lợi Phất! Bỉ Phật quang minh vô lượng, chiếu thập phương quốc, vô sở chướng ngại, thị cố hiệu A Di Đà.",
            "Hựu Xá Lợi Phất! Bỉ Phật thọ mạng cập kỳ nhân dân, vô lượng vô biên A-tăng-kỳ kiếp, cố danh A Di Đà. Xá Lợi Phất! A Di Đà Phật thành Phật dĩ lai ư kim thập kiếp."
          ],
          "dichNghia": [
            "Kinh A Di Đà nói rằng: “Này Xá Lợi Phất! Theo ý ông thế nào? Vì sao Đức Phật kia hiệu là A Di Đà? Này Xá Lợi Phất! Hào quang của Đức Phật kia vô lượng, chiếu khắp các cõi nước mười phương không gì ngăn ngại, vì thế hiệu là A Di Đà.",
            "Lại nữa, này Xá Lợi Phất! Thọ mạng của Đức Phật kia và nhân dân cõi Ngài vô lượng vô biên A-tăng-kỳ kiếp, cho nên gọi là A Di Đà. Này Xá Lợi Phất! Đức A Di Đà thành Phật đến nay đã mười kiếp.”"
          ]
        },
        "segments": [
          {
            "id": "q1-bai-35-d1",
            "label": "Vô Lượng Quang",
            "chuHan": [
              "彌陀經云：",
              "舍利弗。於汝意云何。",
              "彼佛何故號阿彌陀。",
              "舍利弗。彼佛光明無量。照十方國。無所障礙。",
              "是故號阿彌陀。"
            ],
            "hanViet": [
              "Di Đà kinh vân:",
              "Xá Lợi Phất! Ư nhữ ý vân hà?",
              "Bỉ Phật hà cố hiệu A Di Đà?",
              "Xá Lợi Phất! Bỉ Phật quang minh vô lượng, chiếu thập phương quốc, vô sở chướng ngại,",
              "thị cố hiệu A Di Đà."
            ],
            "dichNghia": [
              "Kinh A Di Đà nói rằng:",
              "“Này Xá Lợi Phất! Theo ý ông thế nào?",
              "Vì sao Đức Phật kia hiệu là A Di Đà?",
              "Này Xá Lợi Phất! Hào quang của Đức Phật kia vô lượng, chiếu khắp các cõi nước mười phương không gì ngăn ngại,",
              "vì thế hiệu là A Di Đà."
            ]
          },
          {
            "id": "q1-bai-35-d2",
            "label": "Vô Lượng Thọ",
            "chuHan": [
              "又舍利弗。彼佛壽命及其人民。",
              "無量無邊阿僧祇劫。故名阿彌陀。",
              "舍利弗。阿彌陀佛成佛以來於今十劫。"
            ],
            "hanViet": [
              "Hựu Xá Lợi Phất! Bỉ Phật thọ mạng cập kỳ nhân dân,",
              "vô lượng vô biên A-tăng-kỳ kiếp, cố danh A Di Đà.",
              "Xá Lợi Phất! A Di Đà Phật thành Phật dĩ lai ư kim thập kiếp."
            ],
            "dichNghia": [
              "Lại nữa, này Xá Lợi Phất! Thọ mạng của Đức Phật kia và nhân dân cõi Ngài",
              "vô lượng vô biên A-tăng-kỳ kiếp, cho nên gọi là A Di Đà.",
              "Này Xá Lợi Phất! Đức A Di Đà thành Phật đến nay đã mười kiếp.”"
            ]
          }
        ],
        "mainIdea": "Trích Kinh A Di Đà giải thích danh hiệu A Di Đà: hào quang của Phật vô lượng, chiếu khắp mười phương không chướng ngại (Vô Lượng Quang); thọ mạng của Phật và nhân dân cõi ấy vô lượng vô biên A-tăng-kỳ kiếp (Vô Lượng Thọ). Đức A Di Đà thành Phật đến nay đã mười kiếp.",
        "takeaways": [
          {
            "name": "Vô Lượng Quang",
            "description": "Ánh sáng trí tuệ chiếu khắp mười phương không ngăn ngại."
          },
          {
            "name": "Vô Lượng Thọ",
            "description": "Thọ mạng vô lượng vô biên A-tăng-kỳ kiếp."
          },
          {
            "name": "Niệm Phật cầu vãng sanh",
            "description": "Nền tảng của pháp môn Tịnh Độ niệm Lục tự hồng danh."
          }
        ],
        "vocabNotes": [
          {
            "word": "阿彌陀佛",
            "hanViet": "A Di Đà Phật",
            "radical": "阝 / 弓 / 亻",
            "meaning": "Vô Lượng Quang (hào quang chiếu khắp mười phương không chướng ngại) & Vô Lượng Thọ (thọ mạng vô lượng A-tăng-kỳ kiếp)."
          },
          {
            "word": "彼",
            "hanViet": "Bỉ",
            "radical": "彳",
            "meaning": "Kia, vị ấy (đại từ chỉ thị)."
          }
        ]
      },
      {
        "id": "q1-bai-36",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 36,
        "title": "Bài 36: Tục tiền (A Di Đà Phật)",
        "chuHanTitle": "續前",
        "bookPage": 131,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-37",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 37,
        "title": "Bài 37: Bồ Đề Đạt Ma – A Nan – Xá Lợi Phất",
        "chuHanTitle": "菩提達磨・阿難・舍利弗",
        "bookPage": 133,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-38",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 38,
        "title": "Bài 38: Đồng tử cúng Phật",
        "chuHanTitle": "童子供佛",
        "bookPage": 136,
        "grammarFocus": "與 (Động từ)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-39",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 39,
        "title": "Bài 39: Thận vật phóng dật",
        "chuHanTitle": "慎勿放逸",
        "bookPage": 141,
        "grammarFocus": "斯 (Liên từ)",
        "sharedTermIds": [
          "than-vat-phong-dat"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt",
        "texts": {
          "chuHan": [
            "光陰似箭。日月如梭，非常迅速，切莫蹉跎。",
            "是日已過。命亦隨減。如少水魚。斯有何樂。",
            "大眾當勤精進如救頭然。但念無常。慎勿放逸。"
          ],
          "hanViet": [
            "Quang âm tự tiễn, nhật nguyệt như thoa, phi thường tấn tốc, thiết mạc tha đà.",
            "Thị nhật dĩ quá, mạng diệc tùy giảm, như thiểu thủy ngư, tư hữu hà lạc.",
            "Đại chúng đương cần tinh tấn như cứu đầu nhiên, đản niệm vô thường, thận vật phóng dật."
          ],
          "dichNghia": [
            "Thời gian nhanh như tên bắn, ngày tháng tựa thoi đưa, vô thường rất mau chóng, chớ nên chần chờ lần lữa.",
            "Ngày nay đã qua, mạng sống cũng theo đó giảm dần, như cá trong vũng nước cạn, nào có vui gì?",
            "Đại chúng phải siêng năng tinh tấn như cứu lửa cháy trên đầu; chỉ luôn nhớ nghĩ vô thường, cẩn thận chớ buông lung!"
          ]
        },
        "segments": [
          {
            "id": "q1-bai-39-d1",
            "label": "Thời gian như tên bắn",
            "chuHan": [
              "光陰似箭。日月如梭，",
              "非常迅速，切莫蹉跎。"
            ],
            "hanViet": [
              "Quang âm tự tiễn, nhật nguyệt như thoa,",
              "phi thường tấn tốc, thiết mạc tha đà."
            ],
            "dichNghia": [
              "Thời gian nhanh như tên bắn, ngày tháng tựa thoi đưa,",
              "vô thường rất mau chóng, chớ nên chần chờ lần lữa."
            ]
          },
          {
            "id": "q1-bai-39-d2",
            "label": "Như cá thiếu nước",
            "chuHan": [
              "是日已過。命亦隨減。",
              "如少水魚。斯有何樂。"
            ],
            "hanViet": [
              "Thị nhật dĩ quá, mạng diệc tùy giảm,",
              "như thiểu thủy ngư, tư hữu hà lạc."
            ],
            "dichNghia": [
              "Ngày nay đã qua, mạng sống cũng theo đó giảm dần,",
              "như cá trong vũng nước cạn, nào có vui gì?"
            ]
          },
          {
            "id": "q1-bai-39-d3",
            "label": "Tinh tấn chớ buông lung",
            "chuHan": [
              "大眾當勤精進如救頭然。",
              "但念無常。慎勿放逸。"
            ],
            "hanViet": [
              "Đại chúng đương cần tinh tấn như cứu đầu nhiên,",
              "đản niệm vô thường, thận vật phóng dật."
            ],
            "dichNghia": [
              "Đại chúng phải siêng năng tinh tấn như cứu lửa cháy trên đầu;",
              "chỉ luôn nhớ nghĩ vô thường, cẩn thận chớ buông lung!"
            ]
          }
        ],
        "mainIdea": "Thời gian trôi nhanh như tên bắn, ngày tháng như thoi đưa; mỗi ngày qua đi mạng sống giảm dần như cá trong vũng nước cạn. Vì vậy đại chúng phải tinh tấn như cứu lửa cháy đầu, luôn nhớ vô thường, cẩn thận chớ buông lung.",
        "takeaways": [
          {
            "name": "Quang âm tự tiễn",
            "description": "Thời gian không chờ đợi ai — chớ chần chờ lần lữa."
          },
          {
            "name": "Như thiểu thủy ngư",
            "description": "Quán mạng sống mong manh như cá thiếu nước."
          },
          {
            "name": "Thận vật phóng dật",
            "description": "Tinh tấn như cứu lửa cháy đầu, thường niệm vô thường."
          }
        ],
        "vocabNotes": [
          {
            "word": "慎勿放逸",
            "hanViet": "Thận vật phóng dật",
            "radical": "心 / 勹 / 攴 / 辶",
            "meaning": "Cẩn thận chớ buông lung — luôn nhớ vô thường, tinh tấn như cứu lửa cháy trên đầu."
          },
          {
            "word": "光陰",
            "hanViet": "Quang âm",
            "radical": "儿 / 阝",
            "meaning": "Thời gian ngày tháng trôi nhanh như tên bắn."
          },
          {
            "word": "斯",
            "hanViet": "Tư",
            "radical": "斤",
            "meaning": "Thì / này (liên từ, đại từ)."
          }
        ]
      },
      {
        "id": "q1-bai-40",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 40,
        "title": "Bài 40: Ngộ sát hữu báo",
        "chuHanTitle": "誤殺有報",
        "bookPage": 143,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-41",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 41,
        "title": "Bài 41: Kính Phật",
        "chuHanTitle": "敬佛",
        "bookPage": 147,
        "grammarFocus": null,
        "sharedTermIds": [
          "phat"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-42",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 42,
        "title": "Bài 42: Điển bích vật ỷ vật",
        "chuHanTitle": "典壁物倚物",
        "bookPage": 151,
        "grammarFocus": "矣 (Trợ từ)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-43",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 43,
        "title": "Bài 43: Chích thân cầu pháp",
        "chuHanTitle": "隻身求法",
        "bookPage": 153,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-44",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 44,
        "title": "Bài 44: Kính Pháp",
        "chuHanTitle": "敬法",
        "bookPage": 159,
        "grammarFocus": null,
        "sharedTermIds": [
          "tam-bao"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-45",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 45,
        "title": "Bài 45: Giới sát",
        "chuHanTitle": "戒殺",
        "bookPage": 162,
        "grammarFocus": "以 (Giới từ)",
        "sharedTermIds": [
          "thap-gioi-sa-di"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-46",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 46,
        "title": "Bài 46: Giới đạo",
        "chuHanTitle": "戒盜",
        "bookPage": 167,
        "grammarFocus": "若 ('nếu')",
        "sharedTermIds": [
          "thap-gioi-sa-di"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-47",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 47,
        "title": "Bài 47: Giới dâm",
        "chuHanTitle": "戒淫",
        "bookPage": 171,
        "grammarFocus": "豈 (Phó từ nghi vấn)",
        "sharedTermIds": [
          "thap-gioi-sa-di"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-48",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 48,
        "title": "Bài 48: Trinh tiết nhi tử",
        "chuHanTitle": "貞節而死",
        "bookPage": 173,
        "grammarFocus": null,
        "sharedTermIds": [
          "thap-gioi-sa-di"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-49",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 49,
        "title": "Bài 49: Giới vọng ngữ",
        "chuHanTitle": "戒妄語",
        "bookPage": 175,
        "grammarFocus": "是、非 (Hệ từ, Danh từ)",
        "sharedTermIds": [
          "thap-gioi-sa-di"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-50",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 50,
        "title": "Bài 50: Tục tiền (Giới vọng ngữ)",
        "chuHanTitle": "續前",
        "bookPage": 180,
        "grammarFocus": null,
        "sharedTermIds": [
          "thap-gioi-sa-di"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-51",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 51,
        "title": "Bài 51: Giới tửu",
        "chuHanTitle": "戒酒",
        "bookPage": 182,
        "grammarFocus": "寧 (Tình nguyện từ)",
        "sharedTermIds": [
          "thap-gioi-sa-di"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-52",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 52,
        "title": "Bài 52: Giới trước hương hoa man cập hương đồ thân",
        "chuHanTitle": "戒著香花鬘及香塗身",
        "bookPage": 186,
        "grammarFocus": null,
        "sharedTermIds": [
          "thap-gioi-sa-di"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-53",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 53,
        "title": "Bài 53: Tục tiền",
        "chuHanTitle": "續前",
        "bookPage": 190,
        "grammarFocus": null,
        "sharedTermIds": [
          "thap-gioi-sa-di"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-54",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 54,
        "title": "Bài 54: Giới ca vũ xướng kỹ cập vãng quan thính",
        "chuHanTitle": "戒歌舞倡伎及往觀聽",
        "bookPage": 193,
        "grammarFocus": null,
        "sharedTermIds": [
          "thap-gioi-sa-di"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-55",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 55,
        "title": "Bài 55: Giới tọa cao quảng đại sàng",
        "chuHanTitle": "戒坐高廣大床",
        "bookPage": 197,
        "grammarFocus": null,
        "sharedTermIds": [
          "thap-gioi-sa-di"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-56",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 56,
        "title": "Bài 56: Giới phi thời thực",
        "chuHanTitle": "戒非時食",
        "bookPage": 200,
        "grammarFocus": "況 (Liên từ)",
        "sharedTermIds": [
          "thap-gioi-sa-di"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-57",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 57,
        "title": "Bài 57: Giới tróc trì sanh tượng kim ngân bảo vật",
        "chuHanTitle": "戒捉持生像金銀寶物",
        "bookPage": 204,
        "grammarFocus": null,
        "sharedTermIds": [
          "thap-gioi-sa-di"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-58",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 58,
        "title": "Bài 58: Tục tiền",
        "chuHanTitle": "續前",
        "bookPage": 207,
        "grammarFocus": "或、如 (Liên từ)",
        "sharedTermIds": [
          "thap-gioi-sa-di"
        ],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-59",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 59,
        "title": "Bài 59: Tứ quả La Hán",
        "chuHanTitle": "四果羅漢",
        "bookPage": 210,
        "grammarFocus": "故 (Liên từ)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-60",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 60,
        "title": "Bài 60: Thập nhị đầu đà hạnh",
        "chuHanTitle": "十二頭陀行",
        "bookPage": 212,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-61",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 61,
        "title": "Bài 61: Văn Thù – Di Lặc – Tam thân – Ngũ căn ngũ lực",
        "chuHanTitle": "文殊・彌勒・三身・五根五力",
        "bookPage": 214,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-62",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 62,
        "title": "Bài 62: Nhị thừa hữu học cập vô học",
        "chuHanTitle": "二乘有學及無學",
        "bookPage": 217,
        "grammarFocus": "者 (Đại từ)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-63",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 63,
        "title": "Bài 63: Chánh tri kiến",
        "chuHanTitle": "正知見",
        "bookPage": 220,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-64",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 64,
        "title": "Bài 64: Chánh tư duy",
        "chuHanTitle": "正思惟",
        "bookPage": 226,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-65",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 65,
        "title": "Bài 65: Chánh ngữ",
        "chuHanTitle": "正語",
        "bookPage": 230,
        "grammarFocus": "夫 (Trợ từ)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-66",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 66,
        "title": "Bài 66: Chánh nghiệp",
        "chuHanTitle": "正業",
        "bookPage": 235,
        "grammarFocus": "其中之所謂",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-67",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 67,
        "title": "Bài 67: Chánh mạng",
        "chuHanTitle": "正命",
        "bookPage": 237,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-68",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 68,
        "title": "Bài 68: Chánh tinh tấn",
        "chuHanTitle": "正精進",
        "bookPage": 240,
        "grammarFocus": "然",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-69",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 69,
        "title": "Bài 69: Chánh niệm",
        "chuHanTitle": "正念",
        "bookPage": 243,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-70",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 70,
        "title": "Bài 70: Tục tiền (Chánh niệm)",
        "chuHanTitle": "續前",
        "bookPage": 246,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-71",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 71,
        "title": "Bài 71: Chánh định",
        "chuHanTitle": "正定",
        "bookPage": 248,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-72",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 72,
        "title": "Bài 72: Tứ đế",
        "chuHanTitle": "四諦",
        "bookPage": 250,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-73",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 73,
        "title": "Bài 73: Lục căn – Lục trần – Lục thức – Lục độ",
        "chuHanTitle": "六根・六塵・六識・六度",
        "bookPage": 253,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-74",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 74,
        "title": "Bài 74: Thập nhị nhân duyên",
        "chuHanTitle": "十二因緣",
        "bookPage": 255,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-75",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 75,
        "title": "Bài 75: Ngũ ấm hựu danh Ngũ uẩn",
        "chuHanTitle": "五陰又名五蘊",
        "bookPage": 259,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-76",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 76,
        "title": "Bài 76: Đạo đức",
        "chuHanTitle": "道德",
        "bookPage": 261,
        "grammarFocus": "莫 (Phó từ, Đại từ phiếm chỉ)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-77",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 77,
        "title": "Bài 77: Học vấn",
        "chuHanTitle": "學問",
        "bookPage": 266,
        "grammarFocus": "斯 (Đại từ chỉ thị)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-78",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 78,
        "title": "Bài 78: Tranh thí lợi bị tổn",
        "chuHanTitle": "爭施利被損",
        "bookPage": 272,
        "grammarFocus": "若",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-79",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 79,
        "title": "Bài 79: Tự cam đạm bạc",
        "chuHanTitle": "自甘淡泊",
        "bookPage": 277,
        "grammarFocus": "安 (Phó từ, Đại từ nghi vấn)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q1-bai-80",
        "partId": "quyen-1-phat-hoc-co-ban",
        "order": 80,
        "title": "Bài 80: Hằng cửu kiên chí",
        "chuHanTitle": "恆久堅志",
        "bookPage": 281,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      }
    ]
  },
  {
    "id": "quyen-2-phat-su",
    "order": 2,
    "title": "Quyển II: Phật sử — Cuộc đời Đức Bản Sư Thích Ca Mâu Ni (42 bài)",
    "lessons": [
      {
        "id": "q2-bai-01",
        "partId": "quyen-2-phat-su",
        "order": 1,
        "title": "Bài 1: Thích Tôn cập Khổng gia chi sanh niên",
        "chuHanTitle": "釋尊及孔家之生年",
        "bookPage": 284,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-02",
        "partId": "quyen-2-phat-su",
        "order": 2,
        "title": "Bài 2: Tục tiền",
        "chuHanTitle": "續前",
        "bookPage": 286,
        "grammarFocus": "殆 (Trạng từ)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-03",
        "partId": "quyen-2-phat-su",
        "order": 3,
        "title": "Bài 3: Chúng Thánh điển ký thuyết",
        "chuHanTitle": "眾聖點記說",
        "bookPage": 289,
        "grammarFocus": "云何、云胡 (Trợ từ)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-04",
        "partId": "quyen-2-phat-su",
        "order": 4,
        "title": "Bài 4: Nhiên Đăng thọ ký",
        "chuHanTitle": "燃燈授記",
        "bookPage": 293,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-05",
        "partId": "quyen-2-phat-su",
        "order": 5,
        "title": "Bài 5: Phát nguyện thành Phật",
        "chuHanTitle": "發願成佛",
        "bookPage": 296,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-06",
        "partId": "quyen-2-phat-su",
        "order": 6,
        "title": "Bài 6: Thọ hạ đản sanh",
        "chuHanTitle": "樹下誕生",
        "bookPage": 300,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-07",
        "partId": "quyen-2-phat-su",
        "order": 7,
        "title": "Bài 7: Di mẫu dưỡng dục",
        "chuHanTitle": "姨母養育",
        "bookPage": 302,
        "grammarFocus": "汝 (Đại từ nhân xưng)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-08",
        "partId": "quyen-2-phat-su",
        "order": 8,
        "title": "Bài 8: Học tập thư số",
        "chuHanTitle": "學習書數",
        "bookPage": 305,
        "grammarFocus": "何 (Đại từ nghi vấn, phiếm chỉ)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-09",
        "partId": "quyen-2-phat-su",
        "order": 9,
        "title": "Bài 9: Diễn tập võ kỹ",
        "chuHanTitle": "演習武技",
        "bookPage": 309,
        "grammarFocus": "誰、所⋯⋯者 (Nghi vấn đại từ)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-10",
        "partId": "quyen-2-phat-su",
        "order": 10,
        "title": "Bài 10: Chư vương thô lực",
        "chuHanTitle": "諸王角力",
        "bookPage": 313,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-11",
        "partId": "quyen-2-phat-su",
        "order": 11,
        "title": "Bài 11: Du quán nông vụ",
        "chuHanTitle": "遊觀農務",
        "bookPage": 316,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-12",
        "partId": "quyen-2-phat-su",
        "order": 12,
        "title": "Bài 12: Lộ phùng lão nhơn",
        "chuHanTitle": "路逢老人",
        "bookPage": 320,
        "grammarFocus": "從 (Giới từ)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-13",
        "partId": "quyen-2-phat-su",
        "order": 13,
        "title": "Bài 13: Đạo kiến bệnh ngọa",
        "chuHanTitle": "道見病臥",
        "bookPage": 323,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-14",
        "partId": "quyen-2-phat-su",
        "order": 14,
        "title": "Bài 14: Lộ đổ tử thi",
        "chuHanTitle": "路睹死屍",
        "bookPage": 325,
        "grammarFocus": "曰 (Động từ)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-15",
        "partId": "quyen-2-phat-su",
        "order": 15,
        "title": "Bài 15: Du tường xuất gia",
        "chuHanTitle": "逾城出家",
        "bookPage": 328,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-16",
        "partId": "quyen-2-phat-su",
        "order": 16,
        "title": "Bài 16: Tục tiền với những nghĩa khác",
        "chuHanTitle": "續前",
        "bookPage": 331,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-17",
        "partId": "quyen-2-phat-su",
        "order": 17,
        "title": "Bài 17: Cật vấn lâm tiên",
        "chuHanTitle": "詰問林仙",
        "bookPage": 335,
        "grammarFocus": "乃至 (Giới từ)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-18",
        "partId": "quyen-2-phat-su",
        "order": 18,
        "title": "Bài 18: Điều phục nhị tiên",
        "chuHanTitle": "調伏二仙",
        "bookPage": 338,
        "grammarFocus": "耶 (Trợ từ nghi vấn)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-19",
        "partId": "quyen-2-phat-su",
        "order": 19,
        "title": "Bài 19: Tục tiền",
        "chuHanTitle": "續前",
        "bookPage": 341,
        "grammarFocus": "因 (Danh từ)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-20",
        "partId": "quyen-2-phat-su",
        "order": 20,
        "title": "Bài 20: Lục niên khổ hạnh",
        "chuHanTitle": "六年苦行",
        "bookPage": 344,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-21",
        "partId": "quyen-2-phat-su",
        "order": 21,
        "title": "Bài 21: Tục tiền",
        "chuHanTitle": "續前",
        "bookPage": 346,
        "grammarFocus": "耳 (Trợ từ)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-22",
        "partId": "quyen-2-phat-su",
        "order": 22,
        "title": "Bài 22: Mục nữ hiến mi",
        "chuHanTitle": "牧女獻糜",
        "bookPage": 349,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-23",
        "partId": "quyen-2-phat-su",
        "order": 23,
        "title": "Bài 23: Tục tiền",
        "chuHanTitle": "續前",
        "bookPage": 352,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-24",
        "partId": "quyen-2-phat-su",
        "order": 24,
        "title": "Bài 24: Tọa Bồ Đề tòa",
        "chuHanTitle": "坐菩提座",
        "bookPage": 355,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-25",
        "partId": "quyen-2-phat-su",
        "order": 25,
        "title": "Bài 25: Thành đẳng chánh giác",
        "chuHanTitle": "成等正覺",
        "bookPage": 357,
        "grammarFocus": "於 (Giới từ)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-26",
        "partId": "quyen-2-phat-su",
        "order": 26,
        "title": "Bài 26: Tục tiền",
        "chuHanTitle": "續前",
        "bookPage": 361,
        "grammarFocus": "從 (Giới từ)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-27",
        "partId": "quyen-2-phat-su",
        "order": 27,
        "title": "Bài 27: Đốn thọ đại giới",
        "chuHanTitle": "頓授大戒",
        "bookPage": 363,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-28",
        "partId": "quyen-2-phat-su",
        "order": 28,
        "title": "Bài 28: Độ ngũ Tỳ-kheo",
        "chuHanTitle": "度五比丘",
        "bookPage": 366,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-29",
        "partId": "quyen-2-phat-su",
        "order": 29,
        "title": "Bài 29: Tục tiền",
        "chuHanTitle": "續前",
        "bookPage": 368,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-30",
        "partId": "quyen-2-phat-su",
        "order": 30,
        "title": "Bài 30: Độ tam Ca Diếp",
        "chuHanTitle": "度三迦葉",
        "bookPage": 371,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-31",
        "partId": "quyen-2-phat-su",
        "order": 31,
        "title": "Bài 31: Tục tiền",
        "chuHanTitle": "續前",
        "bookPage": 374,
        "grammarFocus": "乎 (Trợ từ)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-32",
        "partId": "quyen-2-phat-su",
        "order": 32,
        "title": "Bài 32: Độ Xá Lợi Phất, Mục Liên",
        "chuHanTitle": "度舍利弗・目連",
        "bookPage": 377,
        "grammarFocus": "然 (Liên từ)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-33",
        "partId": "quyen-2-phat-su",
        "order": 33,
        "title": "Bài 33: Tục tiền",
        "chuHanTitle": "續前",
        "bookPage": 381,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-34",
        "partId": "quyen-2-phat-su",
        "order": 34,
        "title": "Bài 34: Độ Ưu Bà Tắc",
        "chuHanTitle": "度優婆塞",
        "bookPage": 384,
        "grammarFocus": "否 (Phủ định từ)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-35",
        "partId": "quyen-2-phat-su",
        "order": 35,
        "title": "Bài 35: Kỳ Viên Tịnh Xá",
        "chuHanTitle": "祇園精舍",
        "bookPage": 386,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-36",
        "partId": "quyen-2-phat-su",
        "order": 36,
        "title": "Bài 36: Tục tiền",
        "chuHanTitle": "續前",
        "bookPage": 390,
        "grammarFocus": "乃 (Phó từ)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-37",
        "partId": "quyen-2-phat-su",
        "order": 37,
        "title": "Bài 37: Di mẫu cầu độ",
        "chuHanTitle": "姨母求度",
        "bookPage": 393,
        "grammarFocus": "遂",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-38",
        "partId": "quyen-2-phat-su",
        "order": 38,
        "title": "Bài 38: Tối hậu thùy huấn",
        "chuHanTitle": "最後垂訓",
        "bookPage": 398,
        "grammarFocus": "以 (Giới từ)",
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-39",
        "partId": "quyen-2-phat-su",
        "order": 39,
        "title": "Bài 39: Tục tiền",
        "chuHanTitle": "續前",
        "bookPage": 401,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-40",
        "partId": "quyen-2-phat-su",
        "order": 40,
        "title": "Bài 40: Lâm chung di giáo",
        "chuHanTitle": "臨終遺教",
        "bookPage": 403,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-41",
        "partId": "quyen-2-phat-su",
        "order": 41,
        "title": "Bài 41: Tục tiền",
        "chuHanTitle": "續前",
        "bookPage": 406,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      },
      {
        "id": "q2-bai-42",
        "partId": "quyen-2-phat-su",
        "order": 42,
        "title": "Bài 42: Song lâm nhập diệt",
        "chuHanTitle": "雙林入滅",
        "bookPage": 409,
        "grammarFocus": null,
        "sharedTermIds": [],
        "author": "Thích Thiện Nhơn (善因) biên soạn · Đại Sư Thái Hư (太虛) xét duyệt"
      }
    ]
  }
];

export const ALL_SO_DANG_LESSONS: SoDangLesson[] = SO_DANG_PARTS.flatMap((p) => p.lessons);

export const SHARED_GRAMMAR_POINTS: SharedGrammarPoint[] = [
  {
    "id": "chi-gioi-tu",
    "chuHan": "之",
    "category": "Giới từ",
    "lessonRef": "Q1-Bài 1",
    "explanation": "Giới từ/trợ từ nối nghĩa là \"của\" hoặc nối định ngữ trước danh từ (VD: 自利利他之務 = việc tự lợi lợi tha)."
  },
  {
    "id": "so-dai-tu",
    "chuHan": "所",
    "category": "Đại từ / Danh từ",
    "lessonRef": "Q1-Bài 2, 13",
    "explanation": "Đặt trước động từ (所 + Động từ) biến hành động thành danh từ \"điều mà / chỗ mà\" (VD: 非愚所知 = chẳng phải điều kẻ ngu biết)."
  },
  {
    "id": "nai-pho-tu",
    "chuHan": "乃",
    "category": "Phó từ",
    "lessonRef": "Q1-Bài 3, Q2-Bài 36",
    "explanation": "Phó từ nghĩa là \"bèn, mới, chính là\" (VD: 乃可稱僧 = mới có thể gọi là Tăng)."
  },
  {
    "id": "bi-dong-thuc",
    "chuHan": "被動式",
    "category": "Cấu trúc bị động",
    "lessonRef": "Q1-Bài 4",
    "explanation": "Cấu trúc bị động trong Hán cổ (dùng 被, 為…所, 見…) diễn tả chủ ngữ chịu tác động."
  },
  {
    "id": "ky-dai-tu",
    "chuHan": "其",
    "category": "Đại từ / Hình dung từ sở hữu",
    "lessonRef": "Q1-Bài 5, 11",
    "explanation": "Đại từ / tính từ sở hữu nghĩa là \"ấy, của người ấy, nó\" (VD: 勿輕其語 = chớ xem nhẹ lời nói ấy)."
  },
  {
    "id": "gia-da-phan-doan",
    "chuHan": "者⋯⋯也",
    "category": "Câu phán đoán tỉnh lược động từ",
    "lessonRef": "Q1-Bài 6",
    "explanation": "Mẫu câu phán đoán/định nghĩa kinh điển: \"A 者，B 也\" = A là B (VD: 執勞服役，殊非分外事也)."
  },
  {
    "id": "tac-hi",
    "chuHan": "則⋯⋯矣",
    "category": "Cấu trúc kết quả / trợ từ ngữ khí",
    "lessonRef": "Q1-Bài 7",
    "explanation": "Cấu trúc \"則 (thì)… 矣 (vậy/rồi)\" chốt kết quả chắc chắn (VD: 若不修行，則隨其幻境)."
  },
  {
    "id": "ninh-bat",
    "chuHan": "寧⋯⋯不",
    "category": "Phó từ / Tình nguyện từ",
    "lessonRef": "Q1-Bài 8, 51",
    "explanation": "Cấu trúc phản vấn mạnh \"寧不…\" = há chẳng… sao! (VD: 寧不快哉 = há chẳng vui sướng lắm thay!)."
  },
  {
    "id": "so-vi",
    "chuHan": "所謂",
    "category": "Cụm định nghĩa / chỉ định",
    "lessonRef": "Q1-Bài 9, 66",
    "explanation": "Cụm chỉ định nghĩa là \"cái gọi là…\"."
  },
  {
    "id": "thu-ha-di",
    "chuHan": "此、何以",
    "category": "Hình dung từ chỉ thị / Nghi vấn",
    "lessonRef": "Q1-Bài 10",
    "explanation": "此 (này, cái này: 當觀此身 = hãy quán thân này); 何以 (vì sao, lấy gì để…)."
  },
  {
    "id": "van-dong-tu",
    "chuHan": "云",
    "category": "Động từ / Trợ từ",
    "lessonRef": "Q1-Bài 12",
    "explanation": "Động từ nghĩa là \"nói rằng, dạy rằng\" (VD: 古德云 = cổ đức dạy rằng)."
  },
  {
    "id": "bi-chi-thi",
    "chuHan": "彼",
    "category": "Đại từ / Hình dung từ chỉ thị",
    "lessonRef": "Q1-Bài 21, 35",
    "explanation": "Đại từ chỉ thị nghĩa là \"kia, bên kia, người ấy\" (VD: 彼此不備 = đôi bên đều không chu toàn)."
  },
  {
    "id": "du-lien-tu-gioi-tu",
    "chuHan": "與",
    "category": "Liên từ / Giới từ / Động từ",
    "lessonRef": "Q1-Bài 23, 26, 38",
    "explanation": "Liên từ \"và, cùng với\" hoặc động từ \"ban cho\"."
  },
  {
    "id": "tu-lien-tu-dai-tu",
    "chuHan": "斯",
    "category": "Liên từ / Đại từ chỉ thị",
    "lessonRef": "Q1-Bài 39, 77",
    "explanation": "Đại từ \"này, việc ấy\" hoặc liên từ \"thì\" (VD: 由斯觀之 = từ đó mà xem; 有斯勝利 = có thắng lợi này)."
  },
  {
    "id": "hi-tro-tu",
    "chuHan": "矣",
    "category": "Trợ từ",
    "lessonRef": "Q1-Bài 42",
    "explanation": "Trợ từ đặt cuối câu khẳng định trạng thái đã hoàn thành \"rồi vậy!\" (VD: 道業可辦矣)."
  },
  {
    "id": "di-gioi-tu",
    "chuHan": "以",
    "category": "Giới từ",
    "lessonRef": "Q1-Bài 45, Q2-Bài 38",
    "explanation": "Giới từ nghĩa là \"lấy, dùng để, vì mà\" (VD: 勿以人微 = chớ vì người nhỏ mọn; 以廢功夫 = đến nỗi bỏ phế công phu)."
  },
  {
    "id": "nhuoc-lien-tu",
    "chuHan": "若",
    "category": "Liên từ ('nếu')",
    "lessonRef": "Q1-Bài 46, 78",
    "explanation": "Liên từ điều kiện nghĩa là \"nếu, giả như\" (VD: 若不修行 = nếu chẳng tu hành)."
  },
  {
    "id": "khoi-pho-tu",
    "chuHan": "豈",
    "category": "Phó từ nghi vấn",
    "lessonRef": "Q1-Bài 47",
    "explanation": "Phó từ phản vấn mạnh \"há có lẽ nào?!\" (VD: 豈可欣此厭彼 = há có thể thích việc này ghét việc kia!)."
  },
  {
    "id": "thi-phi-he-tu",
    "chuHan": "是、非",
    "category": "Hệ từ / Danh từ",
    "lessonRef": "Q1-Bài 49",
    "explanation": "是 (đúng, ấy, là: 如是 = như thế); 非 (chẳng phải, sai trái: 無非是道 = chẳng gì không phải là đạo)."
  },
  {
    "id": "huong-lien-tu",
    "chuHan": "況",
    "category": "Liên từ",
    "lessonRef": "Q1-Bài 56",
    "explanation": "Liên từ tăng tiến \"huống chi, huống hồ\" (VD: 何況老乎 = huống chi đã già!)."
  },
  {
    "id": "hoac-nhu-lien-tu",
    "chuHan": "或、如",
    "category": "Liên từ",
    "lessonRef": "Q1-Bài 58",
    "explanation": "或 (hoặc giả, có khi: 其或未然 = nếu giả như chưa vậy); 如 (giống như: 世界如空花)."
  },
  {
    "id": "co-lien-tu",
    "chuHan": "故",
    "category": "Liên từ",
    "lessonRef": "Q1-Bài 59",
    "explanation": "Liên từ chỉ kết quả \"cho nên, vì thế\" (VD: 故知此身不久 = cho nên biết thân này chẳng lâu)."
  },
  {
    "id": "gia-dai-tu",
    "chuHan": "者",
    "category": "Đại từ",
    "lessonRef": "Q1-Bài 62",
    "explanation": "Đặt sau cụm động/tính từ chỉ \"người mà / kẻ mà\" (VD: 有違此規約者 = kẻ nào vi phạm quy ước này)."
  },
  {
    "id": "phu-tro-tu",
    "chuHan": "夫",
    "category": "Trợ từ phát ngữ",
    "lessonRef": "Q1-Bài 65",
    "explanation": "Trợ từ phát ngữ đặt đầu câu để mở ý trang trọng (VD: 夫為職事者 = phàm người làm chức sự)."
  },
  {
    "id": "nhien-lien-tu",
    "chuHan": "然",
    "category": "Liên từ / Trợ từ",
    "lessonRef": "Q1-Bài 68, Q2-Bài 32",
    "explanation": "Liên từ chuyển ý \"nhưng mà / tuy nhiên\" hoặc \"như vậy\" (VD: 然供他即是供己)."
  },
  {
    "id": "mac-pho-tu",
    "chuHan": "莫",
    "category": "Phó từ / Đại từ phiếm chỉ",
    "lessonRef": "Q1-Bài 76",
    "explanation": "Phó từ cấm chỉ \"chớ, đừng\" (tương đương 勿) hoặc \"chẳng ai\"."
  },
  {
    "id": "an-nghi-van",
    "chuHan": "安",
    "category": "Phó từ / Đại từ nghi vấn",
    "lessonRef": "Q1-Bài 79",
    "explanation": "Dùng làm nghi vấn từ \"sao, đâu có\" hoặc nghĩa \"yên ổn\" (偷安 = trộm hưởng nhàn)."
  },
  {
    "id": "dai-trang-tu",
    "chuHan": "殆",
    "category": "Trạng từ",
    "lessonRef": "Q2-Bài 2",
    "explanation": "Trạng từ nghĩa là \"hầu như, e rằng, gần như\"."
  },
  {
    "id": "van-ha-van-ho",
    "chuHan": "云何、云胡",
    "category": "Trợ từ nghi vấn",
    "lessonRef": "Q2-Bài 3",
    "explanation": "Cụm nghi vấn nghĩa là \"thế nào? sao lại?\"."
  },
  {
    "id": "nhu-dai-tu",
    "chuHan": "汝",
    "category": "Đại từ nhân xưng",
    "lessonRef": "Q2-Bài 7",
    "explanation": "Đại từ nhân xưng ngôi thứ 2 nghĩa là \"ông, ngươi\"."
  },
  {
    "id": "ha-thuy-so-gia",
    "chuHan": "何、誰、所⋯⋯者",
    "category": "Đại từ nghi vấn / phiếm chỉ",
    "lessonRef": "Q2-Bài 8, 9",
    "explanation": "何 (gì, đâu: 畢竟何往 = rốt cuộc đi về đâu?); 誰 (ai: 死至誰能戀 = chết đến ai giữ nổi?)."
  },
  {
    "id": "tong-gioi-tu",
    "chuHan": "從",
    "category": "Giới từ",
    "lessonRef": "Q2-Bài 12, 26",
    "explanation": "Giới từ \"từ, theo\" (VD: 諫而不從 = khuyên can mà chẳng nghe theo)."
  },
  {
    "id": "viet-dong-tu",
    "chuHan": "曰",
    "category": "Động từ",
    "lessonRef": "Q2-Bài 14",
    "explanation": "Động từ nghĩa là \"nói rằng, gọi là\" (VD: 要而言之有三，曰參禪、念佛、修觀)."
  },
  {
    "id": "nai-chi-gioi-tu",
    "chuHan": "乃至",
    "category": "Giới từ",
    "lessonRef": "Q2-Bài 17",
    "explanation": "Cụm mở rộng nghĩa là \"cho đến tận, thậm chí đến\"."
  },
  {
    "id": "da-ho-nhi-tro-tu",
    "chuHan": "耶、耳、乎",
    "category": "Trợ từ nghi vấn / hạn định",
    "lessonRef": "Q2-Bài 18, 21, 31",
    "explanation": "Trợ từ ngữ khí cuối câu: 乎 (chăng? thay! — 何況病乎), 耳 (thôi vậy), 耶 (ư?)."
  },
  {
    "id": "o-nhan-phu-toai",
    "chuHan": "於、因、否、遂",
    "category": "Giới từ / Danh từ / Phủ định / Phó từ",
    "lessonRef": "Q2-Bài 19, 25, 34, 37",
    "explanation": "於 (ở tại, trong: 促於呼吸 = ngắn trong hơi thở); 因 (nhân duyên, bởi vì)."
  }
];

export const SHARED_BUDDHIST_GLOSSARY: SharedBuddhistTerm[] = [
  {
    "id": "phat",
    "term": "Phật (Phật Đà)",
    "chuHan": "佛（佛陀）",
    "meaning": "Đức hiệu của bậc giác ngộ tự tâm, cứu độ chúng sanh đạt đến chỗ viên mãn; trí tuệ phá trừ tham, sân, si, mạn; năng lực làm chúng sanh lìa khổ được vui cứu cánh."
  },
  {
    "id": "tam-bao",
    "term": "Tam Bảo (Phật – Pháp – Tăng)",
    "chuHan": "三寶（佛・法・僧）",
    "meaning": "Ba ngôi báu quy y của người học Phật: Phật (bậc giác ngộ), Pháp (giáo lý giải thoát), Tăng (đoàn thể hòa hợp thanh tịnh)."
  },
  {
    "id": "sa-di",
    "term": "Sa Di",
    "chuHan": "沙彌",
    "meaning": "Người mới xuất gia thọ 10 giới; có ba nghĩa: Tức từ (息慈), Cần sách (勤策), Cầu tịch (求寂). Chia thành Hình đồng Sa Di (形同沙彌) và Pháp đồng Sa Di (法同沙彌)."
  },
  {
    "id": "sa-mon",
    "term": "Sa Môn",
    "chuHan": "沙門",
    "meaning": "Dịch ý là Cần lao (勤勞) hay Cần tức (勤息: siêng tu giới định tuệ, dứt trừ tham sân si), chỉ chung các bậc Tỳ-kheo xuất gia tịnh tu có nhiều công đức."
  },
  {
    "id": "hoa-thuong",
    "term": "Hòa Thượng",
    "chuHan": "和尚",
    "meaning": "Phạn âm Ô Ba Già Da (鄔波遮耶 / Upādhyāya), dịch ý là Lực sinh (力生) — vị thầy có khả năng sinh trưởng Giới – Định – Tuệ cho đệ tử."
  },
  {
    "id": "yet-ma",
    "term": "Yết Ma",
    "chuHan": "羯磨",
    "meaning": "Tác pháp, biện sự — nghi thức nghị quyết và truyền giới hợp pháp của Tăng đoàn (liên hệ Yết Ma A Xà Lê 羯磨阿闍梨)."
  },
  {
    "id": "tam-y-ung-khi",
    "term": "Tam Y & Ứng Lượng Khí (Ba Y – Bát Cụ)",
    "chuHan": "三衣・應量器（鉢具）",
    "meaning": "Ba pháp y (An-đà-hội, Uất-đa-la-tăng, Tăng-già-lê) và bình bát (Ứng lượng khí) — pháp vật tùy thân thiết yếu của người xuất gia."
  },
  {
    "id": "tong-lam-tu-vien",
    "term": "Tòng Lâm – Già Lam – Tự Viện",
    "chuHan": "叢林・伽藍・寺院",
    "meaning": "Chốn đại chúng Tăng-già hòa hợp cộng trụ tu học theo thanh quy, nền nếp (như rừng cây mọc thẳng đều nhau)."
  },
  {
    "id": "than-vat-phong-dat",
    "term": "Thận Vật Phóng Dật",
    "chuHan": "慎勿放逸",
    "meaning": "Cẩn thận chớ buông lung, giải đãi — câu cảnh tỉnh cốt lõi khắc trên Mộc bản thiền môn và bài học nền tảng về tinh tiến."
  },
  {
    "id": "thap-gioi-sa-di",
    "term": "Thập Giới Sa Di",
    "chuHan": "沙彌十戒",
    "meaning": "10 giới căn bản của người xuất gia sơ cơ (không sát sinh, không trộm cắp, không dâm dục, không nói dối, không uống rượu, không trang điểm hương hoa, không ca múa xem nghe, không nằm giường cao rộng, không ăn phi thời, không giữ tiền bạc vàng ngọc) — nền tảng song hành với 24 Chương Oai Nghi."
  },
  {
    "id": "luc-hoa",
    "term": "Lục Hòa",
    "chuHan": "六和敬",
    "meaning": "Sáu phép hòa kính của Tăng đoàn: Thân hòa đồng trụ, Khẩu hòa vô tranh, Kiến hòa đồng giải, Giới hòa đồng tu, Lợi hòa đồng quân, Ý hòa đồng duyệt."
  },
  {
    "id": "sam-hoi-le-tung",
    "term": "Lễ Tụng & Sám Hối",
    "chuHan": "禮誦・懺悔",
    "meaning": "Phép lễ bái tụng kinh theo thời khóa và ăn năn chừa bỏ lỗi lầm (Hợp chưởng hồ quỳ sám hối) để thanh tịnh ba nghiệp thân, khẩu, ý."
  }
];

export const SO_DANG_VOCAB_ENTRIES: Record<string, SoDangVocabExplanation> = {
  "phat": {
    "id": "phat",
    "term": "Phật · Phật Đà",
    "chuHan": "佛 · 佛陀",
    "coreMeaning": "Bậc Giác Ngộ viên mãn (Tự giác · Giác tha)",
    "explanation": "Phật là tên gọi tóm tắt của Phật Đà — đức hiệu của bậc giác ngộ tự tâm, cứu độ chúng sanh, đạt đến chỗ viên mãn. Trí huệ của Phật chuyên phá trừ các phiền não tham, sân, si, mạn; năng lực của Phật chắc chắn có thể khiến hết thảy chúng sanh lìa mọi khổ, được an lạc rốt ráo. Vì vậy người học phải lập chí học theo Đức Phật.",
    "originalQuote": "佛者，佛陀之省稱，是覺悟自心，救度眾生，達到圓滿者之德號。",
    "quoteTranslation": "Phật là tên gọi tóm tắt của Phật Đà, là đức hiệu của bậc giác ngộ tự tâm, cứu độ chúng sanh, đạt đến viên mãn.",
    "sourceRef": "Quyển I · Bài 1: Phật 佛 (tr. 7)",
    "lessonId": "q1-bai-01"
  },
  "phap": {
    "id": "phap",
    "term": "Pháp",
    "chuHan": "法 · 佛法",
    "coreMeaning": "Phép tắc · Quỹ phạm · Chánh đạo giữ gìn nhân cách",
    "explanation": "Pháp tức là phép tắc (pháp tắc). Hết thảy muôn vật trong thế gian đều có định lý và khuôn phép; riêng Phật pháp do Đức Thế Tôn nói ra cốt yếu dạy con người giữ Ngũ giới, thực hành Bát Chánh Đạo để không đánh mất nhân cách, bước đi trên chánh quỹ giải thoát.",
    "originalQuote": "法，即法則，世間一切萬物，皆有定理，皆有軌範……教吾人守五戒，行八正道。",
    "quoteTranslation": "Pháp tức là phép tắc; muôn vật đều có định lý khuôn phép… Phật pháp dạy giữ Ngũ giới, hành Bát Chánh Đạo.",
    "sourceRef": "Quyển I · Bài 2: Pháp 法 (tr. 16)",
    "lessonId": "q1-bai-02"
  },
  "quy-uoc": {
    "id": "quy-uoc",
    "term": "Quy ước",
    "chuHan": "規約",
    "coreMeaning": "Khuôn phép, điều lệ chung giữ nề nếp đoàn thể",
    "explanation": "Trong bài “Pháp”, Quy ước được xếp cùng Lễ giáo và Pháp luật như những khuôn phép giúp con người đi vào chánh quỹ. Trong thiền môn, mọi quy ước đại chúng đặt ra đều nhằm bảo hộ đạo tâm và sự thanh tịnh chung.",
    "originalQuote": "皆有使人行入正軌之法，如禮教，法律，規約等是也。",
    "quoteTranslation": "Đều có phép tắc đưa người vào đường ngay nẻo chánh, như lễ giáo, pháp luật, quy ước vậy.",
    "sourceRef": "Quyển I · Bài 2: Pháp 法 (tr. 16)",
    "lessonId": "q1-bai-02"
  },
  "tang": {
    "id": "tang",
    "term": "Tăng · Tăng-già",
    "chuHan": "僧 · 僧伽",
    "coreMeaning": "Hòa hợp chúng (từ 4 vị trở lên giữ Lục hòa)",
    "explanation": "Tăng là gọi tắt của Tăng-già, nghĩa là đoàn thể hòa hợp gồm 6 phép (Lục hòa): Giới hòa đồng tu, Kiến hòa đồng giải, Thân hòa đồng trụ, Lợi hòa đồng quân, Khẩu hòa vô tranh, Ý hòa đồng duyệt. Phải từ 4 vị trở lên mới gọi là Tăng; đoàn kết Tăng đoàn và chung sức hộ pháp không phải việc ngoài bổn phận (非份外事也).",
    "originalQuote": "僧者，僧伽之省稱。意為和合眾……必須四人以上，乃可稱僧。",
    "quoteTranslation": "Tăng là gọi tắt của Tăng-già, nghĩa là đoàn thể hòa hợp… phải từ bốn người trở lên mới được gọi là Tăng.",
    "sourceRef": "Quyển I · Bài 3: Tăng 僧 (tr. 23)",
    "lessonId": "q1-bai-03"
  },
  "tam-bao": {
    "id": "tam-bao",
    "term": "Tam Bảo",
    "chuHan": "三寶（佛法僧）",
    "coreMeaning": "Ba ngôi quý báu: Phật bảo · Pháp bảo · Tăng bảo",
    "explanation": "Phật là bậc giác ngộ chỉ đường, Pháp là chân lý và phép tắc giải thoát (Ngũ giới, Bát Chánh Đạo), Tăng là đoàn thể hòa hợp (Lục hòa) gìn giữ và truyền thừa Chánh pháp. Ba ngôi báu ấy là chỗ nương tựa tối thượng của người tu học.",
    "sourceRef": "Quyển I · Bài 1: Phật 佛 (tr. 7)",
    "lessonId": "q1-bai-01"
  },
  "thich-ca-mau-ni": {
    "id": "thich-ca-mau-ni",
    "term": "Thích Ca Mâu Ni",
    "chuHan": "釋迦牟尼",
    "coreMeaning": "Năng nhân tịch mặc (能仁寂默)",
    "explanation": "Thích Ca là họ của Phật, Mâu Ni là tên của Phật, dịch là Năng nhân tịch mặc. Năng là năng lực, Nhân là từ bi; Tịch là không bị khổ vui lay động, Mặc là không bị phiền não quấy nhiễu. Tự độ độ tha công đức viên mãn nên hiệu là Thích Ca Mâu Ni. Chư Tăng xuất gia theo họ Phật nên đều mang họ Thích.",
    "originalQuote": "釋迦是佛之姓。牟尼是佛之名。我國譯為能仁寂默。寂者不為苦樂所動，默者不為煩惱所擾。",
    "quoteTranslation": "Thích Ca là họ Phật, Mâu Ni là tên Phật, dịch là Năng nhân tịch mặc: không bị khổ vui động, không bị phiền não nhiễu.",
    "sourceRef": "Quyển I · Bài 4: Thích Ca Mâu Ni 釋迦牟尼 (tr. 28)",
    "lessonId": "q1-bai-04"
  },
  "bo-tat": {
    "id": "bo-tat",
    "term": "Bồ Tát · Ma Ha Tát",
    "chuHan": "菩薩 · 摩訶薩",
    "coreMeaning": "Giác hữu tình (覺有情) · Đại Bồ-tát tâm lượng rộng lớn",
    "explanation": "Bồ Tát là tiếng Ấn Độ (Bồ-đề tát-đỏa), dịch là Giác hữu tình: Giác tức giác ngộ, Hữu tình tức chúng sanh — bậc lấy Phật pháp giáo hóa người, khiến hết thảy chúng sanh khai ngộ, ra khỏi biển khổ. Ma Ha Tát (摩訶薩 — Mahāsattva) nghĩa là Đại Bồ-tát, bậc hữu tình có đại tâm nguyện rộng lớn (như Thường Tinh Tiến Bồ-tát Ma-ha-tát).",
    "originalQuote": "菩薩是印度語，我國譯為覺有情。覺即覺悟。有情即眾生。言其以佛法教人，能令眾生開悟，出苦海也。",
    "quoteTranslation": "Bồ Tát dịch là Giác hữu tình: dùng Phật pháp dạy người, khiến chúng sanh khai ngộ, thoát khỏi biển khổ.",
    "sourceRef": "Quyển I · Bài 5: La Hán cập Bồ Tát 羅漢及菩薩 (tr. 32)",
    "lessonId": "q1-bai-05"
  },
  "bon-su": {
    "id": "bon-su",
    "term": "Bản Sư (Bổn Sư)",
    "chuHan": "本師（本師釋迦牟尼佛）",
    "coreMeaning": "Bậc Thầy gốc khai sáng Chánh pháp tại cõi Ta-bà",
    "explanation": "Bản Sư (Bổn Sư) là bậc Thầy căn bản, Thầy gốc của hàng đệ tử Phật trong cõi Ta-bà hiện tại — tức Đức Phật Thích Ca Mâu Ni (Năng nhân tịch mặc). Mọi giáo pháp, giới luật và truyền thống xuất gia đều bắt nguồn từ ân giáo dưỡng của Đức Bản Sư.",
    "originalQuote": "今我輩既是佛之弟子，即應學佛之能仁寂默，纔算真正佛子。",
    "quoteTranslation": "Nay chúng ta đã là đệ tử của Phật, thì nên học theo đức Năng nhân tịch mặc của Phật, mới xứng là người con Phật chân chính.",
    "sourceRef": "Quyển I · Bài 4: Thích Ca Mâu Ni 釋迦牟尼 (tr. 28)",
    "lessonId": "q1-bai-04"
  },
  "tu-hanh": {
    "id": "tu-hanh",
    "term": "Tu hành",
    "chuHan": "修行",
    "coreMeaning": "Sửa đổi ba nghiệp Thân – Khẩu – Ý, bỏ ác làm lành",
    "explanation": "Tu hành là sửa đổi hành vi, bỏ điều ác làm điều lành, rời thói tục theo đạo. Đi đứng nằm ngồi phải cung kính, nói năng hòa nhã khiêm tốn; ý không tham sân si, thân không sát đạo dâm, miệng không hai lưỡi, ác khẩu, vọng ngữ, ỷ ngữ và không ăn mặn uống rượu.",
    "originalQuote": "修行者，修改行為，捨惡取善，離俗從道也。行住坐臥要恭敬，說話要和平謙遜。",
    "quoteTranslation": "Tu hành là sửa đổi hành vi, bỏ ác lấy thiện, rời tục theo đạo; đi đứng nằm ngồi phải cung kính.",
    "sourceRef": "Quyển I · Bài 6: Tu hành 修行 (tr. 36)",
    "lessonId": "q1-bai-06"
  },
  "le-tung": {
    "id": "le-tung",
    "term": "Lễ tụng",
    "chuHan": "禮誦（禮拜 · 諷誦）",
    "coreMeaning": "Phúng tụng huân Bát-nhã · Lễ bái thanh tịnh tam nghiệp",
    "explanation": "Lễ là lễ bái, Tụng là đọc tụng thành tiếng (phúng tụng). Phúng tụng kinh điển thì huân sâu hạt giống trí tuệ Bát-nhã; lễ bái thì ba nghiệp thân khẩu ý thanh tịnh: một là khiến tâm ta nhập vào tâm Phật, hai là cầu tâm Phật nhập vào tâm ta — hai bên hòa quyện gọi là cảm ứng đạo giao.",
    "originalQuote": "諷誦，則深薰般若種子。禮拜則三業清淨……兩兩互相攝入，則感應道交矣。",
    "quoteTranslation": "Phúng tụng thì huân sâu hạt giống Bát-nhã; lễ bái thì ba nghiệp thanh tịnh, hai tâm hòa nhập thành cảm ứng đạo giao.",
    "sourceRef": "Quyển I · Bài 7: Lễ tụng 禮誦 (tr. 40)",
    "lessonId": "q1-bai-07"
  },
  "nam-mo": {
    "id": "nam-mo",
    "term": "Nam Mô",
    "chuHan": "南無（曩謨）",
    "coreMeaning": "Quy y · Quy mạng — lời chí thành hướng về Phật",
    "explanation": "Tiếng Phạn Nam Mô (lại phiên là Nẵng Mồ), dịch là Quy y hoặc Quy mạng — lời hết lòng chí thành kính hướng về Đức Phật. Khi xướng danh hiệu Phật hay Bồ Tát (như Nam Mô A Di Đà Phật, Nam Mô Thường Tinh Tấn Bồ Tát), hai chữ Nam Mô mở đầu bày tỏ trọn vẹn tâm quy ngưỡng.",
    "originalQuote": "梵語南無，又稱曩謨。我國譯為皈依。又曰歸命。至心向佛之語。",
    "quoteTranslation": "Tiếng Phạn Nam Mô, dịch là Quy y hay Quy mạng — lời hết lòng hướng về Phật.",
    "sourceRef": "Quyển I · Bài 9: Nam Mô Như Lai Hòa Nam 南無如來和南 (tr. 48)",
    "lessonId": "q1-bai-09"
  },
  "nhu-lai": {
    "id": "nhu-lai",
    "term": "Như Lai",
    "chuHan": "如來",
    "coreMeaning": "Nương thật tánh chơn như mà đến thành Chánh giác",
    "explanation": "Như Lai là một trong mười đức hiệu cao quý của Đức Phật: “Như” là thật tánh chơn như bất biến, “Lai” là nương theo thật tánh chơn như ấy mà hiện đến thế gian thành bậc Chánh giác cứu độ chúng sanh.",
    "originalQuote": "如來者，乘真如實性，來成正覺。佛之德號也。",
    "quoteTranslation": "Như Lai là nương theo thật tánh chơn như mà đến thành Chánh giác, ấy là đức hiệu của Phật.",
    "sourceRef": "Quyển I · Bài 9: Nam Mô Như Lai Hòa Nam 南無如來和南 (tr. 48)",
    "lessonId": "q1-bai-09"
  },
  "tong-lam": {
    "id": "tong-lam",
    "term": "Tòng lâm · Già lam",
    "chuHan": "叢林 · 伽藍",
    "coreMeaning": "Chốn Tăng chúng tụ họp tu học hòa hợp như cây rừng",
    "explanation": "Tòng lâm là nơi Tăng chúng tụ tập tu học thanh tịnh có quy củ. Xưa Đức Phật tại thế thường cùng đệ tử tụ họp tại Kỳ Đà Lâm hay Trúc Lâm để thuyết pháp, tiếng Phạn gọi là Già lam, dịch ra tiếng Hoa là Tòng lâm (cũng gọi là Thiền lâm, Thiền viện).",
    "originalQuote": "叢林者，僧眾聚集修學之地也……伽藍者梵語，華言叢林也。",
    "quoteTranslation": "Tòng lâm là chỗ Tăng chúng tụ tập tu học; tiếng Phạn Già lam dịch là Tòng lâm vậy.",
    "sourceRef": "Quyển I · Bài 12: Tòng lâm – Già lam – Am viện 叢林・伽藍・庵院 (tr. 59)",
    "lessonId": "q1-bai-12"
  },
  "dien-toa": {
    "id": "dien-toa",
    "term": "Điển tòa",
    "chuHan": "典座",
    "coreMeaning": "Chức sự lo việc ăn uống, trai đường trong tòng lâm",
    "explanation": "Trong hệ thống chức sự tòng lâm, Điển tòa là vị Tăng có trách nhiệm coi sóc việc nấu nướng, ẩm thực cúng dường đại chúng — là pháp môn tu hành thiết thực như gương tổ Quy Sơn làm Điển thực năm xưa.",
    "sourceRef": "Quyển I · Bài 16: Điển tòa – Đàn na 典座・檀那 (tr. 72)",
    "lessonId": "q1-bai-16"
  },
  "thien": {
    "id": "thien",
    "term": "Thiền · Thiền Na",
    "chuHan": "禪 · 禪那",
    "coreMeaning": "Tịnh lự · Tư duy tu (lắng yên suy xét chân lý)",
    "explanation": "Thiền là gọi tắt của tiếng Phạn Thiền Na (Dhyāna), dịch là Tịnh lự (tâm lắng yên mà sáng suốt quán chiếu), lại gọi là Tư duy tu (tu tập bằng chánh tư duy thanh tịnh, nhiếp phục tán loạn).",
    "originalQuote": "禪者：梵語禪那。華言靜慮。又曰思維修。",
    "quoteTranslation": "Thiền là tiếng Phạn Thiền Na, dịch là Tịnh lự, lại gọi là Tư duy tu.",
    "sourceRef": "Quyển I · Bài 24: Thiền – Liêu nguyên – Hòa thượng 禪・寮元・和尚 (tr. 101)",
    "lessonId": "q1-bai-24"
  },
  "hoa-thuong": {
    "id": "hoa-thuong",
    "term": "Hòa thượng",
    "chuHan": "和尚",
    "coreMeaning": "Lực sanh · Thân giáo sư (đạo lực khiến đệ tử sinh trí tuệ)",
    "explanation": "Hòa thượng là phiên âm tiếng Phạn (Upādhyāya), dịch là Lực sanh — nghĩa là đạo lực và đức hạnh của bậc Thầy có thể khiến cho người đệ tử phát sanh trí tuệ giải thoát; cũng dịch là Thân giáo sư (vị Thầy trực tiếp giáo dưỡng).",
    "originalQuote": "和尚是梵語。我國譯為力生。謂其道力，能使弟子生智慧也。又翻為親教師。",
    "quoteTranslation": "Hòa thượng dịch là Lực sanh, nghĩa là đạo lực của Ngài khiến đệ tử phát sanh trí tuệ, cũng gọi là Thân giáo sư.",
    "sourceRef": "Quyển I · Bài 24: Thiền – Liêu nguyên – Hòa thượng 禪・寮元・和尚 (tr. 101)",
    "lessonId": "q1-bai-24"
  },
  "tam-gioi": {
    "id": "tam-gioi",
    "term": "Tam giới · Lục đạo",
    "chuHan": "三界 · 六道",
    "coreMeaning": "Ba cõi (Dục, Sắc, Vô sắc) & Sáu đường luân hồi",
    "explanation": "Tam giới gồm: Dục giới, Sắc giới và Vô sắc giới — ba cõi mà chúng sanh còn vô minh phải xoay vần trong Lục đạo (Trời, Người, A-tu-la, Địa ngục, Ngạ quỷ, Súc sanh). Vô minh là không nhận rõ: thân này chẳng phải ta, vạn vật đều là không, tất cả đều giả tạo.",
    "originalQuote": "三界者：欲界，色界，無色界也。六道者：天，人，阿修羅，地獄，鬼，畜生也。",
    "quoteTranslation": "Tam giới là Dục giới, Sắc giới, Vô sắc giới; Sáu đường là Trời, Người, A-tu-la, Địa ngục, Quỷ, Súc sanh.",
    "sourceRef": "Quyển I · Bài 25: Tam giới – Lục đạo – Vô minh 三界・六道・無明 (tr. 103)",
    "lessonId": "q1-bai-25"
  },
  "tam-quy": {
    "id": "tam-quy",
    "term": "Tam quy",
    "chuHan": "三歸（歸依佛法僧）",
    "coreMeaning": "Quay về nương tựa ba ngôi Phật – Pháp – Tăng",
    "explanation": "Quy (歸) là quay về nương tựa. Tam quy là quay về nương tựa Phật (bậc giác ngộ), Pháp (chân lý chánh đạo) và Tăng (đoàn thể hòa hợp thanh tịnh) — bước khởi đầu xác lập thân phận người đệ tử Phật.",
    "sourceRef": "Quyển I · Bài 33: Tam quy 三歸 (tr. 122)",
    "lessonId": "q1-bai-33"
  },
  "a-di-da": {
    "id": "a-di-da",
    "term": "A Di Đà Phật",
    "chuHan": "阿彌陀佛",
    "coreMeaning": "Vô Lượng Quang · Vô Lượng Thọ",
    "explanation": "Trích Kinh A Di Đà: Đức Phật cõi Cực Lạc hiệu là A Di Đà vì hai nghĩa lớn — Hào quang vô lượng chiếu khắp mười phương quốc độ không gì chướng ngại (Vô Lượng Quang), và thọ mạng của Ngài cùng nhân dân cõi ấy vô lượng vô biên A-tăng-kỳ kiếp (Vô Lượng Thọ).",
    "originalQuote": "彼佛光明無量，照十方國，無所障礙……彼佛壽命及其人民，無量無邊阿僧祇劫，故名阿彌陀。",
    "quoteTranslation": "Hào quang Đức Phật kia vô lượng chiếu khắp mười phương; thọ mạng Ngài và nhân dân vô lượng vô biên kiếp, nên hiệu A Di Đà.",
    "sourceRef": "Quyển I · Bài 35: A Di Đà Phật 阿彌陀佛 (tr. 128)",
    "lessonId": "q1-bai-35"
  },
  "than-vat-phong-dat": {
    "id": "than-vat-phong-dat",
    "term": "Thận vật phóng dật",
    "chuHan": "慎勿放逸",
    "coreMeaning": "Cẩn thận chớ buông lung · Thường niệm vô thường",
    "explanation": "Thời gian trôi nhanh như tên bắn, ngày tháng tựa thoi đưa (光陰似箭，日月如梭). Ngày nay đã qua thì mạng sống cũng giảm dần như cá trong vũng nước cạn (如少水魚). Người tu phải siêng năng tinh tấn như cứu lửa cháy trên đầu, chỉ luôn nhớ vô thường, cẩn thận chớ buông lung.",
    "originalQuote": "是日已過，命亦隨減，如少水魚，斯有何樂。大眾當勤精進如救頭然，但念無常，慎勿放逸。",
    "quoteTranslation": "Ngày nay đã qua mạng cũng giảm theo như cá ít nước; đại chúng hãy tinh tấn như cứu lửa cháy đầu, nhớ vô thường, chớ buông lung.",
    "sourceRef": "Quyển I · Bài 39: Thận vật phóng dật 慎勿放逸 (tr. 141)",
    "lessonId": "q1-bai-39"
  },
  "chanh-tinh-tan": {
    "id": "chanh-tinh-tan",
    "term": "Chánh tinh tấn",
    "chuHan": "正精進",
    "coreMeaning": "Siêng năng đúng chánh pháp — dứt ác, sinh thiện",
    "explanation": "Là chi phần thứ 6 trong Bát Chánh Đạo: tinh chuyên nỗ lực làm bốn việc (Tứ chánh cần) — việc ác chưa sinh không cho sinh, đã sinh mau dứt trừ; việc thiện chưa sinh làm cho sinh, đã sinh làm cho tăng trưởng. Cũng là tinh thần “đương cần tinh tấn như cứu đầu nhiên” ở Bài 39.",
    "sourceRef": "Quyển I · Bài 68: Chánh tinh tấn 正精進 (tr. 240)",
    "lessonId": "q1-bai-68"
  },
  "chanh-niem": {
    "id": "chanh-niem",
    "term": "Chánh niệm",
    "chuHan": "正念",
    "coreMeaning": "Ghi nhớ tỉnh giác chánh pháp, không tán loạn mê mờ",
    "explanation": "Là chi phần thứ 7 trong Bát Chánh Đạo: giữ tâm rõ ràng, tỉnh thức trên chánh pháp và thiện nghiệp (như Lục niệm, Niệm Phật, Tứ niệm xứ), không để vọng tưởng và phóng dật lôi kéo.",
    "sourceRef": "Quyển I · Bài 69: Chánh niệm 正念 (tr. 243)",
    "lessonId": "q1-bai-69"
  },
  "tu-de": {
    "id": "tu-de",
    "term": "Tứ Diệu Đế",
    "chuHan": "四諦（苦集滅道）",
    "coreMeaning": "Bốn chân lý chắc thật: Khổ – Tập – Diệt – Đạo",
    "explanation": "Đế (諦) là chân lý chắc thật không sai chạy. Tứ Đế gồm: Khổ đế (bản chất khổ của sanh tử), Tập đế (nguyên nhân gây khổ là phiền não nghiệp tập), Diệt đế (cảnh giới Niết-bàn dứt khổ) và Đạo đế (con đường Bát Chánh Đạo đưa đến dứt khổ).",
    "sourceRef": "Quyển I · Bài 72: Tứ đế 四諦 (tr. 250)",
    "lessonId": "q1-bai-72"
  },
  "luc-can-luc-tran": {
    "id": "luc-can-luc-tran",
    "term": "Lục căn · Lục trần",
    "chuHan": "六根 · 六塵",
    "coreMeaning": "Sáu giác quan tiếp xúc sáu cảnh giới bên ngoài",
    "explanation": "Lục căn là 6 cơ quan nhận biết (Nhãn, Nhĩ, Tỷ, Thiệt, Thân, Ý); Lục trần là 6 đối tượng bên ngoài (Sắc, Thanh, Hương, Vị, Xúc, Pháp) dễ làm nhiễm ô tâm thức như bụi trần. Khi căn tiếp xúc trần mà thiếu chánh niệm thì phiền não đua nhau khởi dậy.",
    "sourceRef": "Quyển I · Bài 73: Lục căn – Lục trần – Lục thức – Lục độ 六根・六塵・六識・六度 (tr. 253)",
    "lessonId": "q1-bai-73"
  },
  "tu-mon-lao-benh-tu": {
    "id": "tu-mon-lao-benh-tu",
    "term": "Già · Bệnh · Chết (Tứ môn du quán)",
    "chuHan": "老 · 病 · 死",
    "coreMeaning": "Ba nỗi khổ vô thường đánh thức chí xuất gia",
    "explanation": "Trong Phật sử Quyển II, khi Thái tử Tất-đạt-đa dạo bốn cửa thành gặp người già yếu (Bài 12), người bệnh nằm đau đớn (Bài 13) và tử thi vô thường (Bài 14), Ngài thấu rõ thân mạng mong manh mà kiên quyết xuất gia tìm đạo giải thoát cho muôn loài.",
    "sourceRef": "Quyển II · Bài 12: Lộ phùng lão nhơn 路逢老人 (tr. 320)",
    "lessonId": "q2-bai-12"
  }
};

export const CHAR_TO_SO_DANG_VOCAB_IDS: Record<string, string[]> = {
  "佛": [
    "phat"
  ],
  "法": [
    "phap"
  ],
  "規": [
    "quy-uoc"
  ],
  "約": [
    "quy-uoc"
  ],
  "僧": [
    "tang"
  ],
  "寶": [
    "tam-bao"
  ],
  "釋": [
    "thich-ca-mau-ni"
  ],
  "迦": [
    "thich-ca-mau-ni"
  ],
  "牟": [
    "thich-ca-mau-ni"
  ],
  "尼": [
    "thich-ca-mau-ni"
  ],
  "菩": [
    "bo-tat"
  ],
  "薩": [
    "bo-tat"
  ],
  "摩": [
    "bo-tat"
  ],
  "訶": [
    "bo-tat"
  ],
  "本": [
    "bon-su"
  ],
  "師": [
    "bon-su",
    "hoa-thuong"
  ],
  "常": [
    "than-vat-phong-dat",
    "chanh-tinh-tan"
  ],
  "修": [
    "tu-hanh"
  ],
  "行": [
    "tu-hanh"
  ],
  "業": [
    "tu-hanh",
    "le-tung"
  ],
  "禮": [
    "le-tung"
  ],
  "拜": [
    "le-tung"
  ],
  "諷": [
    "le-tung"
  ],
  "誦": [
    "le-tung"
  ],
  "南": [
    "nam-mo"
  ],
  "無": [
    "nam-mo",
    "tam-gioi"
  ],
  "如": [
    "nhu-lai"
  ],
  "來": [
    "nhu-lai"
  ],
  "叢": [
    "tong-lam"
  ],
  "林": [
    "tong-lam"
  ],
  "典": [
    "dien-toa"
  ],
  "禪": [
    "thien"
  ],
  "和": [
    "hoa-thuong",
    "tang"
  ],
  "尚": [
    "hoa-thuong"
  ],
  "界": [
    "tam-gioi"
  ],
  "歸": [
    "tam-quy",
    "nam-mo"
  ],
  "阿": [
    "a-di-da"
  ],
  "彌": [
    "a-di-da"
  ],
  "陀": [
    "a-di-da"
  ],
  "慎": [
    "than-vat-phong-dat"
  ],
  "勿": [
    "than-vat-phong-dat"
  ],
  "放": [
    "than-vat-phong-dat"
  ],
  "逸": [
    "than-vat-phong-dat"
  ],
  "迅": [
    "than-vat-phong-dat"
  ],
  "速": [
    "than-vat-phong-dat"
  ],
  "陰": [
    "than-vat-phong-dat"
  ],
  "減": [
    "than-vat-phong-dat"
  ],
  "魚": [
    "than-vat-phong-dat"
  ],
  "精": [
    "chanh-tinh-tan"
  ],
  "進": [
    "chanh-tinh-tan"
  ],
  "念": [
    "chanh-niem"
  ],
  "諦": [
    "tu-de"
  ],
  "根": [
    "luc-can-luc-tran"
  ],
  "塵": [
    "luc-can-luc-tran"
  ],
  "老": [
    "tu-mon-lao-benh-tu"
  ],
  "病": [
    "tu-mon-lao-benh-tu"
  ],
  "死": [
    "tu-mon-lao-benh-tu"
  ]
};

export const CHAR_TO_GRAMMAR_IDS: Record<string, string[]> = {
  "之": [
    "chi-gioi-tu"
  ],
  "所": [
    "so-dai-tu",
    "so-vi"
  ],
  "乃": [
    "nai-pho-tu",
    "nai-chi-gioi-tu"
  ],
  "其": [
    "ky-dai-tu"
  ],
  "者": [
    "gia-dai-tu",
    "gia-da-phan-doan"
  ],
  "也": [
    "gia-da-phan-doan"
  ],
  "則": [
    "tac-hi"
  ],
  "矣": [
    "hi-tro-tu",
    "tac-hi"
  ],
  "寧": [
    "ninh-bat"
  ],
  "此": [
    "thu-ha-di"
  ],
  "云": [
    "van-dong-tu"
  ],
  "彼": [
    "bi-chi-thi"
  ],
  "與": [
    "du-lien-tu-gioi-tu"
  ],
  "斯": [
    "tu-lien-tu-dai-tu"
  ],
  "以": [
    "di-gioi-tu"
  ],
  "若": [
    "nhuoc-lien-tu"
  ],
  "豈": [
    "khoi-pho-tu"
  ],
  "是": [
    "thi-phi-he-tu"
  ],
  "非": [
    "thi-phi-he-tu"
  ],
  "況": [
    "huong-lien-tu"
  ],
  "或": [
    "hoac-nhu-lien-tu"
  ],
  "如": [
    "hoac-nhu-lien-tu"
  ],
  "故": [
    "co-lien-tu"
  ],
  "夫": [
    "phu-tro-tu"
  ],
  "然": [
    "nhien-lien-tu"
  ],
  "安": [
    "an-nghi-van"
  ],
  "何": [
    "ha-thuy-so-gia"
  ],
  "誰": [
    "ha-thuy-so-gia"
  ],
  "從": [
    "tong-gioi-tu"
  ],
  "曰": [
    "viet-dong-tu"
  ],
  "乎": [
    "da-ho-nhi-tro-tu"
  ],
  "於": [
    "o-nhan-phu-toai"
  ],
  "因": [
    "o-nhan-phu-toai"
  ]
};

export function getSoDangLessonById(id: string): SoDangLesson | undefined {
  return ALL_SO_DANG_LESSONS.find((l) => l.id === id);
}

/** Tra cứu giải nghĩa từ vựng chuyên sâu & ngữ pháp Hán cổ từ nội dung Sơ Đẳng Phật Học cho 1 chữ Hán */
export function getSoDangVocabForChar(char: string): {
  vocabEntries: SoDangVocabExplanation[];
  grammarPoints: SharedGrammarPoint[];
} {
  const vIds = CHAR_TO_SO_DANG_VOCAB_IDS[char] || [];
  const vocabEntries = vIds
    .map((vid) => SO_DANG_VOCAB_ENTRIES[vid])
    .filter((v): v is SoDangVocabExplanation => Boolean(v));

  const gIds = CHAR_TO_GRAMMAR_IDS[char] || [];
  const grammarPoints = gIds
    .map((gid) => SHARED_GRAMMAR_POINTS.find((g) => g.id === gid))
    .filter((g): g is SharedGrammarPoint => Boolean(g));

  return { vocabEntries, grammarPoints };
}
