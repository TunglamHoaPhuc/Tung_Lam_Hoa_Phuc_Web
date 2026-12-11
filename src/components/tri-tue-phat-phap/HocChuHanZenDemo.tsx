'use client';

import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Volume2,
  RotateCcw,
  Pin,
  PinOff,
  Play,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Search,
  Sparkles,
  X,
  PenTool,
  AlertTriangle,
  Award,
  ExternalLink,
  LayoutGrid,
} from 'lucide-react';
import {
  NHAP_MON_LESSONS,
  SEVEN_STROKE_RULES,
  CONFUSABLE_GROUPS,
  SO_CAP_GRADUATION_AND_THIEU_CHUU,
  POPULAR_KANGXI_RADICALS,
  VINH_TU_BAT_PHAP,
  type NhapMonLesson,
  type HanziLessonItem,
} from '@/data/nhap-mon-han-nom-data';
import { POEM_214_STANZAS } from '@/data/bo-thu-214-data';
import { getMocBanOccurrencesForChar, getSoDangOccurrencesForChar } from '@/data/cross-text-concordance';
import { getSoDangVocabForChar } from '@/data/so-dang-phat-hoc-data';

interface StrokeData {
  strokes: string[];
  medians: number[][][];
}

interface ThieuChuuEntry {
  c: string;
  r: string[];
  p?: string;
  rad?: number;
  res?: number;
  st?: number;
  s: string[];
}

const strokeCache = new Map<string, StrokeData>();

const STAGES = [
  { id: 'thu-phap', code: '01', label: 'Thư Pháp & Chiết Tự' },
  { id: 'dai-y', code: '02', label: 'Đại Ý & Điển Tích' },
  { id: 'but-thuan-doi-sanh', code: '03', label: 'Bút Lông · Bút Thuận & Đối Sánh' },
  { id: 'so-cap-on-tap', code: '04', label: 'Chuẩn Sơ Cấp & Ôn Chữ' },
  { id: 'thieu-chuu-dict', code: '05', label: 'Từ Điển Thiều Chửu (9.897 Chữ)' },
] as const;

const INLINE_CJK_SPLIT = /([\u2E80-\u2FDF\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF\u{20000}-\u{2CEAF}]+)/gu;
const INLINE_CJK_TEST = /[\u2E80-\u2FDF\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF\u{20000}-\u{2CEAF}]/u;

function renderWithLargeHanzi(
  text?: string,
  hanziCls = 'font-fzkai text-[20px] sm:text-[22px] text-[#9E2A2B] font-normal mx-[1.5px] leading-snug align-[-0.06em]'
): React.ReactNode {
  if (!text) return null;
  const parts = text.split(INLINE_CJK_SPLIT);
  if (parts.length === 1) return text;
  return parts.map((part, idx) =>
    INLINE_CJK_TEST.test(part) ? (
      <span key={idx} className={hanziCls}>
        {part}
      </span>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

function medianToPath(points: number[][]): string {
  if (!points || points.length === 0) return '';
  return points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ');
}

function HanziStrokeAnimator({ char, sizeClass = 'w-24 h-24 sm:w-28 sm:h-28' }: { char: string; sizeClass?: string }) {
  const [data, setData] = useState<StrokeData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [currentStroke, setCurrentStroke] = useState<number>(0);
  const [playKey, setPlayKey] = useState<number>(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    async function loadStrokes() {
      const cached = strokeCache.get(char);
      if (cached) {
        if (!cancelled) {
          setData(cached);
          setLoading(false);
        }
        return;
      }
      try {
        const res = await fetch(`https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/${encodeURIComponent(char)}.json`);
        if (!res.ok) throw new Error('Không tải được dữ liệu nét');
        const json = (await res.json()) as StrokeData;
        strokeCache.set(char, json);
        if (!cancelled) {
          setData(json);
          setLoading(false);
        }
      } catch {
        if (!cancelled) {
          setData(null);
          setLoading(false);
        }
      }
    }

    loadStrokes();
    return () => {
      cancelled = true;
    };
  }, [char]);

  const startStrokeAnimation = useCallback((totalStrokes: number) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setCurrentStroke(0);
    setPlayKey((k) => k + 1);
    let idx = 0;
    timerRef.current = setInterval(() => {
      idx += 1;
      setCurrentStroke(idx);
      if (idx >= totalStrokes && timerRef.current) {
        clearInterval(timerRef.current);
      }
    }, 480);
  }, []);

  useEffect(() => {
    if (data && data.strokes.length > 0) {
      startStrokeAnimation(data.strokes.length);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [data, startStrokeAnimation]);

  const total = data?.strokes.length || 0;

  return (
    <div className="flex flex-col items-center gap-1.5 shrink-0">
      <div
        className={`relative ${sizeClass} rounded-xl bg-[#FAF8F3] border border-[#1A1613]/12 overflow-hidden flex items-center justify-center`}
      >
        {/* Khung điền tự cách chuẩn */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
          <line x1="50" y1="0" x2="50" y2="100" stroke="#8C7B65" strokeWidth="0.7" strokeDasharray="3 3" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="#8C7B65" strokeWidth="0.7" strokeDasharray="3 3" />
          <line x1="0" y1="0" x2="100" y2="100" stroke="#8C7B65" strokeWidth="0.5" strokeDasharray="3 4" />
          <line x1="100" y1="0" x2="0" y2="100" stroke="#8C7B65" strokeWidth="0.5" strokeDasharray="3 4" />
        </svg>

        {loading ? (
          <span className="font-fzkai text-5xl text-[#1A1613]/25">{char}</span>
        ) : data ? (
          <svg
            key={`${char}-${playKey}`}
            viewBox="0 0 1024 1024"
            className="relative z-10 w-[86%] h-[86%]"
            aria-label={`Thứ tự nét viết chữ ${char}`}
          >
            <g transform="scale(1, -1) translate(0, -900)">
              {data.strokes.map((d, i) => (
                <path key={`bg-${i}`} d={d} fill="#1A1613" fillOpacity="0.11" />
              ))}

              {data.strokes.map((d, i) => {
                if (i >= currentStroke) return null;
                const isActive = i === currentStroke - 1;
                const clipId = `clip-${char.codePointAt(0)}-${playKey}-${i}`;
                const medianD = medianToPath(data.medians[i] || []);
                return (
                  <g key={`st-${i}`}>
                    <defs>
                      <clipPath id={clipId}>
                        <path d={d} />
                      </clipPath>
                    </defs>
                    {isActive && medianD ? (
                      <path
                        d={medianD}
                        fill="none"
                        stroke="#9E2A2B"
                        strokeWidth="128"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        clipPath={`url(#${clipId})`}
                        className="hanzi-stroke-draw"
                      />
                    ) : (
                      <path d={d} fill="#1A1613" />
                    )}
                  </g>
                );
              })}
            </g>
          </svg>
        ) : (
          <span className="font-fzkai text-5xl text-[#1A1613]">{char}</span>
        )}
      </div>

      {total > 0 && (
        <div className="flex items-center gap-2 text-[10px] text-[#1A1613]/60">
          <span>
            Nét {Math.min(currentStroke, total)}/{total}
          </span>
          <button
            type="button"
            onClick={() => startStrokeAnimation(total)}
            className="inline-flex items-center gap-0.5 text-[#9E2A2B] hover:underline font-bold cursor-pointer"
          >
            <Play className="w-2.5 h-2.5 fill-current" />
            <span>Viết lại</span>
          </button>
        </div>
      )}
    </div>
  );
}

interface ClassroomStrokeGuide {
  id: string;
  order: string;
  nameVi: string;
  tenHan: string;
  hanViet: string;
  symbol: string;
  exampleChar: string;
  technique: string;
  postureNote: string;
}

const COMPLEX_CLASSROOM_STROKES: ClassroomStrokeGuide[] = [
  {
    id: 'ngang-gap',
    order: 'Nét 3',
    nameVi: 'Ngang Gập',
    tenHan: '橫折',
    hanViet: 'Hoành chiết (日)',
    symbol: '𠃍',
    exampleChar: '日',
    technique: 'Kéo nét ngang sang phải → nhấn nhẹ góc vuông 90° → gập thẳng xuống dưới (khung ngoài 日, 曰, 月).',
    postureNote: 'Góc gập phải dừng bút nhấn khẽ (đốn bút) trước khi chuyển hướng thẳng đứng.',
  },
  {
    id: 'ngang-phay',
    order: 'Nét 4',
    nameVi: 'Ngang Phẩy',
    tenHan: '橫撇',
    hanViet: 'Hoành phiệt (又)',
    symbol: '㇇',
    exampleChar: '又',
    technique: 'Kéo ngang hơi chếch nhẹ → gập góc nhọn kéo phẩy xiên trái xuống gọn (chữ Hữu 又, góc trái Đăng 登).',
    postureNote: 'Một nhịp liền tay ngang rồi phẩy, không nhấc bút giữa chừng.',
  },
  {
    id: 'ngang-moc',
    order: 'Nét 5',
    nameVi: 'Ngang Móc',
    tenHan: '橫鉤',
    hanViet: 'Hoành câu (冖)',
    symbol: '乛',
    exampleChar: '冖',
    technique: 'Kéo ngang đủ rộng mái → dừng ấn mũi bút góc phải rồi hất móc nhọn xéo xuống vào trong (冖, 宀, 冥).',
    postureNote: 'Móc ngắn gọn dứt khoát như mái hiên che chở vạn vật bên dưới.',
  },
  {
    id: 'so-gap',
    order: 'Nét 6',
    nameVi: 'Sổ Gập',
    tenHan: '豎折',
    hanViet: 'Thụ chiết (母)',
    symbol: '㇗',
    exampleChar: '母',
    technique: 'Kéo sổ thẳng (hoặc hơi nghiêng ôm vào lòng chữ) → bẻ góc gập ngang sang phải (chữ Mẫu 母 — mẹ ôm con).',
    postureNote: 'Thế chữ vững vàng mở lòng ôm ấp như người Mẹ khuôn mẫu (母儀天下).',
  },
  {
    id: 'so-moc',
    order: 'Nét 8',
    nameVi: 'Sổ Móc',
    tenHan: '豎鉤',
    hanViet: 'Thụ câu (小 · 水)',
    symbol: '亅',
    exampleChar: '小',
    technique: 'Sổ thẳng lưng như cột đứng, xuống đáy hơi nhấn nhẹ sang trái rồi bật mũi bút móc nhọn hướng lên trên.',
    postureNote: 'Thân thẳng tuyệt đối — khác hoàn toàn với nét Cong móc có lưng uốn cong!',
  },
  {
    id: 'cong-moc',
    order: 'Nét 9',
    nameVi: 'Cong Móc',
    tenHan: '彎鉤',
    hanViet: 'Loan câu (犬 · 犭)',
    symbol: '㇁',
    exampleChar: '犭',
    technique: 'Lưng uốn cong mềm hình cánh cung từ trên chếch phải rồi cong nhẹ về trục tâm trước khi móc (手, 犬, 犭).',
    postureNote: 'Chữ Khuyển (犭) chuyên dùng cho loài thú — phân biệt rõ với bộ Hổ (虍 trong 虎).',
  },
  {
    id: 'xien-moc-dong-ho',
    order: 'Nét 10',
    nameVi: 'Mặt Đồng Hồ Xiên Móc',
    tenHan: '斜鉤',
    hanViet: 'Tà câu (我 · 戈)',
    symbol: '㇂',
    exampleChar: '我',
    technique: 'Đặt bút ở vị trí 11 giờ trên mặt đồng hồ → kéo chéo vươn dài xuống góc 4–5 giờ → bật móc nhọn hất thẳng lên trên!',
    postureNote: 'Phương pháp Mặt Đồng Hồ giúp xác định chính xác độ nghiêng chéo đầy kiêu hãnh của chữ Ngã (我) & Qua (戈).',
  },
];

/** Khung mô phỏng kỹ thuật bút lông: Vĩnh Tự Bát Pháp + 7 Nét Phức Hợp Lớp Học (gồm Đồng hồ Xiên móc 我) */
function BrushPracticeCanvas() {
  const [selectedId, setSelectedId] = useState<string>('lac-ngang');
  const [animStep, setAnimStep] = useState<number>(3);

  const selectedVinhTu = VINH_TU_BAT_PHAP.find((s) => s.id === selectedId);
  const selectedComplex = COMPLEX_CLASSROOM_STROKES.find((s) => s.id === selectedId);
  const activeGuide = selectedVinhTu || selectedComplex || VINH_TU_BAT_PHAP[1];

  useEffect(() => {
    setAnimStep(1);
    const t1 = setTimeout(() => setAnimStep(2), 450);
    const t2 = setTimeout(() => setAnimStep(3), 950);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [selectedId]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Khung Mễ Tự Cách mô phỏng nét bút lông */}
        <div className="lg:col-span-5 p-5 rounded-2xl bg-[#FAF8F3] border border-[#1A1613]/12 flex flex-col items-center justify-between gap-3">
          <div className="w-full flex items-center justify-between text-xs">
            <span className="font-bold text-[#9E2A2B] uppercase tracking-wider">
              {selectedComplex ? 'Khung Điền Tự · Nét Phức Hợp' : 'Khung Điền Tự · Hổ Quyền (虎拳)'}
            </span>
            <button
              type="button"
              onClick={() => {
                setAnimStep(1);
                setTimeout(() => setAnimStep(2), 450);
                setTimeout(() => setAnimStep(3), 950);
              }}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-[#9E2A2B] hover:underline cursor-pointer"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>Mô phỏng lại</span>
            </button>
          </div>

          <div className="relative w-56 h-56 rounded-2xl bg-white border border-[#9E2A2B]/25 shadow-inner flex items-center justify-center overflow-hidden">
            {/* Mễ tự cách (lưới 8 góc + chữ thập) */}
            <svg viewBox="0 0 200 200" className="w-full h-full">
              <rect x="6" y="6" width="188" height="188" fill="none" stroke="#9E2A2B" strokeOpacity="0.22" strokeWidth="1" />
              <line x1="100" y1="6" x2="100" y2="194" stroke="#9E2A2B" strokeOpacity="0.22" strokeDasharray="4 4" strokeWidth="1" />
              <line x1="6" y1="100" x2="194" y2="100" stroke="#9E2A2B" strokeOpacity="0.22" strokeDasharray="4 4" strokeWidth="1" />
              <line x1="6" y1="6" x2="194" y2="194" stroke="#9E2A2B" strokeOpacity="0.14" strokeDasharray="3 5" strokeWidth="0.9" />
              <line x1="194" y1="6" x2="6" y2="194" stroke="#9E2A2B" strokeOpacity="0.14" strokeDasharray="3 5" strokeWidth="0.9" />

              {/* Nét Ngang chấm 2 đầu (一 Lặc) */}
              {activeGuide.id === 'lac-ngang' && (
                <g>
                  {/* Dạng mực chuẩn của nét ngang tàng phong 2 đầu */}
                  <path
                    d="M 28 106 Q 36 93 48 99 L 154 92 Q 168 86 174 96 Q 170 109 156 104 L 46 111 Q 32 117 28 106 Z"
                    fill="#1A1613"
                    fillOpacity={animStep >= 2 ? 0.92 : 0.14}
                    className="transition-all duration-500"
                  />
                  {/* Chấm đầu 1: Nghịch phong nhập bút */}
                  <circle
                    cx="38"
                    cy="104"
                    r={animStep >= 1 ? 11 : 4}
                    fill="#9E2A2B"
                    fillOpacity={animStep >= 1 ? 0.85 : 0.2}
                    className="transition-all duration-300"
                  />
                  {/* Đường trục tâm hơi chếch 2 độ */}
                  {animStep >= 2 && (
                    <line
                      x1="44"
                      y1="104"
                      x2="158"
                      y2="96"
                      stroke="#D4A030"
                      strokeWidth="2.5"
                      strokeDasharray="4 3"
                    />
                  )}
                  {/* Chấm đầu 2: Hồi phong thu bút */}
                  <circle
                    cx="164"
                    cy="96"
                    r={animStep >= 3 ? 12 : 3}
                    fill="#9E2A2B"
                    fillOpacity={animStep >= 3 ? 0.9 : 0}
                    className="transition-all duration-300"
                  />
                  {/* Nhãn 3 bước trực quan */}
                  <text x="16" y="136" fontSize="9" fill="#9E2A2B" fontWeight="bold">
                    ① Chấm đầu 1
                  </text>
                  <text x="78" y="82" fontSize="9" fill="#7A5928" fontWeight="bold">
                    ② Kéo hơi chếch 2°
                  </text>
                  <text x="122" y="136" fontSize="9" fill="#9E2A2B" fontWeight="bold">
                    ③ Hồi bút chấm đầu 2
                  </text>
                </g>
              )}

              {/* Nét Hất (策 / 提 Đòn xóc) */}
              {activeGuide.id === 'sach-hat' && (
                <g>
                  <path
                    d="M 42 142 Q 46 130 58 134 L 154 66 Q 160 63 156 70 L 62 150 Q 46 156 42 142 Z"
                    fill="#1A1613"
                    fillOpacity={animStep >= 2 ? 0.92 : 0.15}
                    className="transition-all duration-500"
                  />
                  <circle cx="52" cy="142" r="11" fill="#9E2A2B" fillOpacity="0.85" />
                  <path d="M 142 75 L 158 64 L 147 81" fill="none" stroke="#D4A030" strokeWidth="2.5" />
                  <text x="20" y="172" fontSize="9" fill="#9E2A2B" fontWeight="bold">
                    ① Nhấn đầm trái dưới → ② Vút nhọn như mũi đòn xóc
                  </text>
                </g>
              )}

              {/* Nét Sổ thẳng (努) */}
              {activeGuide.id === 'no-so' && (
                <g>
                  <path
                    d="M 94 34 Q 102 26 110 35 L 106 168 Q 100 176 95 168 Z"
                    fill="#1A1613"
                    fillOpacity="0.9"
                  />
                  <circle cx="102" cy="36" r="10" fill="#9E2A2B" fillOpacity="0.85" />
                  <text x="48" y="188" fontSize="9" fill="#7A5928" fontWeight="bold">
                    Ngang bằng – Sổ thẳng như cột cái ngôi chùa
                  </text>
                </g>
              )}

              {/* Nét 3: Ngang Gập (橫折 — 日) */}
              {activeGuide.id === 'ngang-gap' && (
                <g>
                  <path
                    d="M 48 56 L 148 52 L 148 148"
                    fill="none"
                    stroke="#1A1613"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeLinejoin="miter"
                    strokeOpacity={animStep >= 2 ? 0.9 : 0.18}
                    className="transition-all duration-500"
                  />
                  <circle cx="48" cy="56" r={animStep >= 1 ? 8 : 3} fill="#9E2A2B" />
                  {animStep >= 2 && <circle cx="148" cy="52" r="9" fill="#D4A030" fillOpacity="0.9" />}
                  <text x="115" y="38" fontSize="9" fill="#9E2A2B" fontWeight="bold">
                    ② Nhấn góc 90° gập xuống
                  </text>
                  <text x="58" y="128" fontSize="24" className="font-fzkai" fill="#1A1613" fillOpacity="0.18">
                    日 · 曰
                  </text>
                </g>
              )}

              {/* Nét 4: Ngang Phẩy (橫撇 — 又) */}
              {activeGuide.id === 'ngang-phay' && (
                <g>
                  <path
                    d="M 50 56 L 144 50 Q 112 108 46 154"
                    fill="none"
                    stroke="#1A1613"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeOpacity={animStep >= 2 ? 0.9 : 0.18}
                    className="transition-all duration-500"
                  />
                  <circle cx="50" cy="56" r="8" fill="#9E2A2B" />
                  {animStep >= 2 && <circle cx="144" cy="50" r="8" fill="#D4A030" />}
                  <text x="34" y="176" fontSize="9" fill="#9E2A2B" fontWeight="bold">
                    ① Ngang chếch → ② Gập phẩy nhọn sang trái (又 · 登)
                  </text>
                </g>
              )}

              {/* Nét 5: Ngang Móc (橫鉤 — 冖) */}
              {activeGuide.id === 'ngang-moc' && (
                <g>
                  <path
                    d="M 42 74 L 160 68 L 138 98"
                    fill="none"
                    stroke="#1A1613"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeOpacity={animStep >= 2 ? 0.9 : 0.18}
                    className="transition-all duration-500"
                  />
                  <circle cx="42" cy="74" r="8" fill="#9E2A2B" />
                  {animStep >= 3 && <circle cx="160" cy="68" r="9" fill="#D4A030" />}
                  <text x="38" y="150" fontSize="9" fill="#9E2A2B" fontWeight="bold">
                    ① Kéo ngang che mái → ② Móc nhọn xuống trong (冖 · 宀 · 冥)
                  </text>
                </g>
              )}

              {/* Nét 6: Sổ Gập (豎折 — 母) */}
              {activeGuide.id === 'so-gap' && (
                <g>
                  <path
                    d="M 68 46 L 60 144 L 154 140"
                    fill="none"
                    stroke="#1A1613"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeOpacity={animStep >= 2 ? 0.9 : 0.18}
                    className="transition-all duration-500"
                  />
                  <circle cx="68" cy="46" r="8" fill="#9E2A2B" />
                  {animStep >= 2 && <circle cx="60" cy="144" r="8" fill="#D4A030" />}
                  <text x="108" y="114" fontSize="42" className="font-fzkai" fill="#1A1613" fillOpacity="0.16">
                    母
                  </text>
                  <text x="36" y="176" fontSize="9" fill="#9E2A2B" fontWeight="bold">
                    ① Kéo sổ xuống → ② Gập ngang ôm lòng chữ Mẫu (母)
                  </text>
                </g>
              )}

              {/* Nét 8: Sổ Móc (豎鉤 — 小 · 水) */}
              {activeGuide.id === 'so-moc' && (
                <g>
                  <path
                    d="M 104 36 L 104 156 L 80 138"
                    fill="none"
                    stroke="#1A1613"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeOpacity={animStep >= 2 ? 0.9 : 0.18}
                    className="transition-all duration-500"
                  />
                  <circle cx="104" cy="36" r="8" fill="#9E2A2B" />
                  {animStep >= 3 && <circle cx="104" cy="156" r="8" fill="#D4A030" />}
                  <text x="38" y="182" fontSize="9" fill="#9E2A2B" fontWeight="bold">
                    Lưng sổ thẳng tuyệt đối rồi bật móc lên (小 · 水)
                  </text>
                </g>
              )}

              {/* Nét 9: Cong Móc (彎鉤 — 犬 · 犭) */}
              {activeGuide.id === 'cong-moc' && (
                <g>
                  <path
                    d="M 88 40 Q 124 98 100 162 L 76 142"
                    fill="none"
                    stroke="#1A1613"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeOpacity={animStep >= 2 ? 0.9 : 0.18}
                    className="transition-all duration-500"
                  />
                  <circle cx="88" cy="40" r="8" fill="#9E2A2B" />
                  {animStep >= 3 && <circle cx="100" cy="162" r="8" fill="#D4A030" />}
                  <text x="26" y="184" fontSize="9" fill="#9E2A2B" fontWeight="bold">
                    Lưng uốn cong hình cánh cung rồi thu móc (手 · 犬 · 犭)
                  </text>
                </g>
              )}

              {/* Nét 10: Đồng Hồ Xiên Móc (斜鉤 — 我 · 戈): 11 giờ → 4–5 giờ */}
              {activeGuide.id === 'xien-moc-dong-ho' && (
                <g>
                  {/* Vòng tròn mặt đồng hồ kim */}
                  <circle cx="100" cy="100" r="76" fill="none" stroke="#D4A030" strokeWidth="1.5" strokeDasharray="3 3" />
                  <text x="95" y="21" fontSize="9" fill="#7A5928" fontWeight="bold">12</text>
                  <text x="58" y="34" fontSize="10" fill="#9E2A2B" fontWeight="bold">11h</text>
                  <text x="177" y="104" fontSize="9" fill="#7A5928" fontWeight="bold">3</text>
                  <text x="150" y="166" fontSize="10" fill="#9E2A2B" fontWeight="bold">4–5h</text>
                  <text x="96" y="188" fontSize="9" fill="#7A5928" fontWeight="bold">6</text>
                  <text x="17" y="104" fontSize="9" fill="#7A5928" fontWeight="bold">9</text>
                  {/* Chữ Ngã mờ làm nền đối chiếu vị trí */}
                  <text x="92" y="132" textAnchor="middle" fontSize="96" className="font-fzkai" fill="#1A1613" fillOpacity="0.14">
                    我
                  </text>
                  {/* Nét Xiên móc đi từ góc 11h qua tâm xuống 4–5h rồi móc vút lên */}
                  <path
                    d="M 68 38 Q 92 106 146 154 L 158 130"
                    fill="none"
                    stroke="#9E2A2B"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeOpacity={animStep >= 2 ? 0.92 : 0.2}
                    className="transition-all duration-500"
                  />
                  <circle cx="68" cy="38" r={animStep >= 1 ? 8 : 4} fill="#9E2A2B" />
                  {animStep >= 3 && <circle cx="146" cy="154" r="8" fill="#D4A030" />}
                  <text x="20" y="196" fontSize="8.5" fill="#9E2A2B" fontWeight="bold">
                    ① 11 giờ nhấn bút → ② Kéo xiên tới 4–5h → ③ Bật móc (我)
                  </text>
                </g>
              )}

              {/* Các nét Vĩnh Tự Bát Pháp còn lại hiển thị lớn trên lưới */}
              {!['lac-ngang', 'sach-hat', 'no-so', 'ngang-gap', 'ngang-phay', 'ngang-moc', 'so-gap', 'so-moc', 'cong-moc', 'xien-moc-dong-ho'].includes(
                activeGuide.id
              ) && (
                <g>
                  <text
                    x="100"
                    y="134"
                    textAnchor="middle"
                    fontSize="126"
                    className="font-fzkai"
                    fill="#1A1613"
                  >
                    {activeGuide.symbol}
                  </text>
                </g>
              )}
            </svg>
          </div>

          <div className="text-center space-y-1">
            <div className="flex items-center justify-center gap-2">
              <span className="font-fzkai text-2xl text-[#9E2A2B]">{activeGuide.tenHan}</span>
              <span className="text-sm font-bold text-[#1A1613]">
                {activeGuide.hanViet} · {activeGuide.nameVi}
              </span>
            </div>
            <p className="text-xs text-[#1A1613]/80 leading-relaxed">{renderWithLargeHanzi(activeGuide.technique)}</p>
            <p className="text-[11px] text-[#7A5928] italic">{renderWithLargeHanzi(activeGuide.postureNote)}</p>
          </div>
        </div>

        {/* Bên phải: Vĩnh Tự Bát Pháp (8 nét) + 7 Nét Phức Hợp Lớp Học (gồm Đồng hồ Xiên móc 我) */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-3">
          <div className="p-4 rounded-2xl bg-[#FCF9F0] border border-[#D4A030]/35 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-bold text-[#9E2A2B] uppercase tracking-wider">
                Vĩnh Tự Bát Pháp (永字八法) — 8 Nét Cơ Bản Trong Chữ Vĩnh (永)
              </div>
              <span className="font-fzkai text-2xl text-[#9E2A2B]">永</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {VINH_TU_BAT_PHAP.map((step) => {
                const isActive = step.id === selectedId;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setSelectedId(step.id)}
                    className={`text-left p-2.5 rounded-xl border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#9E2A2B] text-white border-[#9E2A2B] shadow-sm'
                        : 'bg-white border-[#1A1613]/10 text-[#1A1613] hover:border-[#9E2A2B]/50'
                    }`}
                  >
                    <div className="flex items-baseline justify-between">
                      <span className={`font-fzkai text-2xl ${isActive ? 'text-[#FFE5A3]' : 'text-[#9E2A2B]'}`}>
                        {step.symbol}
                      </span>
                      <span className={`text-[10px] font-bold ${isActive ? 'text-white/80' : 'text-[#1A1613]/45'}`}>
                        0{step.order} · {step.tenHan}
                      </span>
                    </div>
                    <div className="text-xs font-bold mt-0.5">{step.hanViet}</div>
                    <div className={`text-[10px] line-clamp-1 ${isActive ? 'text-white/85' : 'text-[#1A1613]/65'}`}>
                      {step.nameVi}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* 7 Nét Phức Hợp Lớp Học & Đồng Hồ Xiên Móc */}
            <div className="pt-2 border-t border-[#D4A030]/25 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="text-[11px] font-bold text-[#7A5928] uppercase tracking-wider">
                  Nét Gập · Nét Phẩy · Nét Móc &amp; Mặt Đồng Hồ Xiên Móc (我 · 11h→4–5h)
                </div>
                <span className="font-fzkai text-xl text-[#9E2A2B]">日又冖母小犬我</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {COMPLEX_CLASSROOM_STROKES.map((step) => {
                  const isActive = step.id === selectedId;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setSelectedId(step.id)}
                      className={`text-left p-2 rounded-xl border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#7A5928] text-white border-[#7A5928] shadow-sm'
                          : 'bg-white border-[#1A1613]/10 text-[#1A1613] hover:border-[#D4A030]'
                      }`}
                    >
                      <div className="flex items-baseline justify-between">
                        <span className={`font-fzkai text-xl ${isActive ? 'text-[#FFE5A3]' : 'text-[#9E2A2B]'}`}>
                          {step.symbol} <span className="text-base opacity-70">{step.exampleChar}</span>
                        </span>
                        <span className={`text-[10px] font-bold ${isActive ? 'text-white/80' : 'text-[#1A1613]/45'}`}>
                          {step.order}
                        </span>
                      </div>
                      <div className="text-[11px] font-bold mt-0.5 line-clamp-1">{step.nameVi}</div>
                      <div className={`text-[10px] line-clamp-1 ${isActive ? 'text-white/85' : 'text-[#1A1613]/60'}`}>
                        {step.tenHan} · {step.hanViet}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs leading-relaxed">
            <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#1A1613]/10 space-y-1.5">
              <div className="font-bold text-[#9E2A2B]">Thế Cầm Bút &amp; Quy Tắc Oai Nghi</div>
              <p className="text-[#1A1613]/85">
                {renderWithLargeHanzi(
                  'Cầm bút thế Hổ quyền (虎拳) — Chỉ thực chưởng hư (指實掌虛): đầu ngón giữ chắc ống bút tre, lòng bàn tay để rỗng thoáng. Hạ bút giữ khung "Ngang bằng sổ thẳng", nhớ câu: "Xấu đều hơn tốt lỏi" — đều nét an tâm là quý.'
                )}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#1A1613]/10 space-y-1.5">
              <div className="font-bold text-[#9E2A2B]">Chữ Vuông Biểu Ý vs. Latinh Ghi Âm</div>
              <p className="text-[#1A1613]/85">
                {renderWithLargeHanzi(
                  'Khối chữ vuông (漢字) biểu đạt ý nghĩa qua từng bộ thủ và nét hất (như bộ 冫 Băng, 氵 Thủy, 扌 Tài gảy vút nhọn như cây đòn xóc, nhắc răn tránh thói "Lưỡng thiệt" 兩舌); còn chữ Latinh lấy ghi âm làm trọng.'
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HocChuHanZenDemo() {
  const [lessonIdx, setLessonIdx] = useState<number>(0);
  const [stageIdx, setStageIdx] = useState<number>(0);
  const [revealedCount, setRevealedCount] = useState<number>(0);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'chiet-tu' | 'tich-truyen' | 'ghi-nho'>('chiet-tu');
  const [masteredIds, setMasteredIds] = useState<string[]>([]);
  const [recallFeedback, setRecallFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [pickedOption, setPickedOption] = useState<number | null>(null);

  // Stage 03 sub-tab: Brush practice | 7 Stroke rules | Confusable pairs
  const [stage3Tab, setStage3Tab] = useState<'but-long' | 'but-thuan' | 'doi-sanh'>('but-long');

  // Modals: 214 Bộ Thủ Poem modal & Mục lục 16 bài
  const [showPoemModal, setShowPoemModal] = useState<boolean>(false);
  const [showLessonMenu, setShowLessonMenu] = useState<boolean>(false);

  // Thiều Chửu batch sense cache for lesson chars
  const [thieuChuuMap, setThieuChuuMap] = useState<Record<string, ThieuChuuEntry>>({});

  // Stage 05: Live Thiều Chửu 1942 Dictionary Search
  const [dictMode, setDictMode] = useState<'text' | 'radical'>('text');
  const [dictQuery, setDictQuery] = useState<string>('');
  const [dictRadNum, setDictRadNum] = useState<number>(181);
  const [dictResStrokes, setDictResStrokes] = useState<string>('');
  const [dictAvailableRes, setDictAvailableRes] = useState<number[]>([]);
  const [dictResults, setDictResults] = useState<ThieuChuuEntry[]>([]);
  const [dictSelectedChar, setDictSelectedChar] = useState<ThieuChuuEntry | null>(null);
  const [dictLoading, setDictLoading] = useState<boolean>(false);
  const [dictTotalEntries, setDictTotalEntries] = useState<number>(9897);

  const revealTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hoverCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wheelLockRef = useRef<number>(0);
  const touchStartYRef = useRef<number | null>(null);

  const currentLesson: NhapMonLesson = NHAP_MON_LESSONS[lessonIdx] || NHAP_MON_LESSONS[0];
  const lessonChars = currentLesson.chars;

  const activeId = pinnedId || hoveredId;
  const activeItem: HanziLessonItem | null = activeId
    ? lessonChars.find((c) => c.id === activeId) || null
    : null;

  // Fetch Thiều Chửu dictionary senses for characters in current lesson
  useEffect(() => {
    let cancelled = false;
    const charsStr = lessonChars.map((c) => c.char).join('');
    fetch(`/api/tu-dien-thieu-chuu?chars=${encodeURIComponent(charsStr)}`)
      .then((r) => r.json())
      .then((res) => {
        if (!cancelled && res?.success && res?.data?.itemsByChar) {
          setThieuChuuMap((prev) => ({ ...prev, ...res.data.itemsByChar }));
        }
      })
      .catch(() => {
        // Silent fallback to built-in lesson annotations
      });
    return () => {
      cancelled = true;
    };
  }, [lessonChars]);

  // Fetch Stage 05 live dictionary results
  useEffect(() => {
    if (stageIdx !== 4) return;
    let cancelled = false;
    setDictLoading(true);

    const url =
      dictMode === 'radical'
        ? `/api/tu-dien-thieu-chuu?rad=${dictRadNum}${dictResStrokes !== '' ? `&res=${encodeURIComponent(dictResStrokes)}` : ''}&limit=60`
        : `/api/tu-dien-thieu-chuu?q=${encodeURIComponent(dictQuery)}&limit=50`;

    fetch(url)
      .then((r) => r.json())
      .then((res) => {
        if (cancelled || !res?.success || !res?.data) return;
        setDictTotalEntries(res.data.totalDictEntries || 9897);
        const list = (res.data.results || []) as ThieuChuuEntry[];
        setDictResults(list);
        if (Array.isArray(res.data.availableRes)) {
          setDictAvailableRes(res.data.availableRes);
        }
        if (list.length > 0 && (!dictSelectedChar || !list.some((x) => x.c === dictSelectedChar.c))) {
          setDictSelectedChar(list[0]);
        }
      })
      .catch(() => {
        // Ignore transient network errors
      })
      .finally(() => {
        if (!cancelled) setDictLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [stageIdx, dictMode, dictQuery, dictRadNum, dictResStrokes]);

  const goToStage = useCallback((next: number) => {
    const clamped = Math.max(0, Math.min(STAGES.length - 1, next));
    setStageIdx(clamped);
    if (clamped !== 0) {
      setHoveredId(null);
      setPinnedId(null);
    }
  }, []);

  const startRevealSequence = useCallback((countTarget: number) => {
    if (revealTimerRef.current) clearInterval(revealTimerRef.current);
    setRevealedCount(0);
    let step = 0;
    revealTimerRef.current = setInterval(() => {
      step += 1;
      setRevealedCount(step);
      if (step >= countTarget && revealTimerRef.current) {
        clearInterval(revealTimerRef.current);
      }
    }, 240);
  }, []);

  const selectLesson = useCallback(
    (idx: number, targetCharId?: string) => {
      const clamped = Math.max(0, Math.min(NHAP_MON_LESSONS.length - 1, idx));
      setLessonIdx(clamped);
      setStageIdx(0);
      setActiveTab('chiet-tu');
      setRecallFeedback('idle');
      setPickedOption(null);
      if (targetCharId) {
        setPinnedId(targetCharId);
        setHoveredId(targetCharId);
        setRevealedCount(NHAP_MON_LESSONS[clamped].chars.length);
      } else {
        setPinnedId(null);
        setHoveredId(null);
      }
    },
    []
  );

  const jumpToChar = useCallback(
    (hanziChar: string) => {
      for (let i = 0; i < NHAP_MON_LESSONS.length; i++) {
        const hit = NHAP_MON_LESSONS[i].chars.find((c) => c.char === hanziChar);
        if (hit) {
          selectLesson(i, hit.id);
          return;
        }
      }
      // Fallback: open Stage 05 Thiều Chửu Dictionary straight to this char
      setDictMode('text');
      setDictQuery(hanziChar);
      setStageIdx(4);
    },
    [selectLesson]
  );

  useEffect(() => {
    startRevealSequence(lessonChars.length);
    return () => {
      if (revealTimerRef.current) clearInterval(revealTimerRef.current);
      if (hoverCloseTimerRef.current) clearTimeout(hoverCloseTimerRef.current);
    };
  }, [lessonIdx, lessonChars.length, startRevealSequence]);

  // Chế độ lăn chuột / phím mũi tên chuyển cảnh ngay trên 1 trang
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (showPoemModal || showLessonMenu) return;
      const target = e.target as HTMLElement | null;
      const scrollable = target?.closest('[data-inner-scroll="true"]') as HTMLElement | null;
      if (scrollable && scrollable.scrollHeight > scrollable.clientHeight + 4) {
        const atTop = scrollable.scrollTop <= 2;
        const atBottom = scrollable.scrollTop + scrollable.clientHeight >= scrollable.scrollHeight - 2;
        if ((e.deltaY < 0 && !atTop) || (e.deltaY > 0 && !atBottom)) {
          return;
        }
      }

      if (Math.abs(e.deltaY) < 24) return;
      const now = Date.now();
      if (now - wheelLockRef.current < 680) return;

      wheelLockRef.current = now;
      if (e.deltaY > 0) {
        goToStage(stageIdx + 1);
      } else {
        goToStage(stageIdx - 1);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (showPoemModal || showLessonMenu) {
        if (e.key === 'Escape') {
          setShowPoemModal(false);
          setShowLessonMenu(false);
        }
        return;
      }
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        goToStage(stageIdx + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        goToStage(stageIdx - 1);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [goToStage, stageIdx, showPoemModal, showLessonMenu]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartYRef.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartYRef.current === null || showPoemModal || showLessonMenu) return;
    const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
    const delta = touchStartYRef.current - endY;
    touchStartYRef.current = null;
    if (Math.abs(delta) < 55) return;
    if (delta > 0) {
      goToStage(stageIdx + 1);
    } else {
      goToStage(stageIdx - 1);
    }
  };

  const handleCharMouseEnter = (id: string) => {
    if (hoverCloseTimerRef.current) clearTimeout(hoverCloseTimerRef.current);
    if (!pinnedId) {
      setHoveredId(id);
      setActiveTab('chiet-tu');
      setRecallFeedback('idle');
      setPickedOption(null);
    }
  };

  const handleCharMouseLeave = () => {
    if (pinnedId) return;
    hoverCloseTimerRef.current = setTimeout(() => {
      setHoveredId(null);
    }, 260);
  };

  const handlePanelMouseEnter = () => {
    if (hoverCloseTimerRef.current) clearTimeout(hoverCloseTimerRef.current);
  };

  const handlePanelMouseLeave = () => {
    if (pinnedId) return;
    hoverCloseTimerRef.current = setTimeout(() => {
      setHoveredId(null);
    }, 220);
  };

  const handleCharClick = (id: string) => {
    if (pinnedId === id) {
      setPinnedId(null);
    } else {
      setPinnedId(id);
      setHoveredId(id);
      setActiveTab('chiet-tu');
      setRecallFeedback('idle');
      setPickedOption(null);
    }
  };

  const handleSpeak = (text: string) => {
    try {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'zh-TW';
      utter.rate = 0.72;
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore speech error
    }
  };

  const handleAnswerRecall = (idx: number) => {
    if (!activeItem) return;
    setPickedOption(idx);
    if (idx === activeItem.recallCorrectIdx) {
      setRecallFeedback('correct');
      if (!masteredIds.includes(activeItem.id)) {
        setMasteredIds((prev) => [...prev, activeItem.id]);
      }
    } else {
      setRecallFeedback('wrong');
    }
  };

  const columns = useMemo(
    () => [0, 1].map((colIndex) => lessonChars.filter((c) => c.streamCol === colIndex)),
    [lessonChars]
  );

  const activeThieuChuu = activeItem ? thieuChuuMap[activeItem.char] : undefined;

  // Hỗ trợ deep-link ?bai=<lessonId>&char=<char> từ Mộc Bản Cảnh Sách / Sơ Đẳng Phật Học
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const reqLesson = params.get('bai');
    const reqChar = params.get('char');
    if (reqLesson) {
      const idx = NHAP_MON_LESSONS.findIndex((l) => l.id === reqLesson);
      if (idx >= 0) {
        const hit = reqChar ? NHAP_MON_LESSONS[idx].chars.find((c) => c.char.includes(reqChar)) : undefined;
        selectLesson(idx, hit?.id);
        return;
      }
    }
    if (reqChar) {
      jumpToChar(reqChar);
    }
  }, [selectLesson, jumpToChar]);

  // Liên thông đối ứng với Mộc Bản Cảnh Sách & Sơ Đẳng Phật Học cho từng chữ trong bài
  const lessonCrossRefs = useMemo(() => {
    const map: Record<
      string,
      {
        primaryChar: string;
        mocBan: ReturnType<typeof getMocBanOccurrencesForChar>;
        soDang: ReturnType<typeof getSoDangOccurrencesForChar>;
        soDangVocab: ReturnType<typeof getSoDangVocabForChar>;
      }
    > = {};

    for (const item of lessonChars) {
      const hanChars = Array.from(item.char).filter((ch) => /[\u3400-\u9FFF\uF900-\uFAFF]/.test(ch));
      const primaryChar = hanChars[0] || item.char;
      let mocBan = getMocBanOccurrencesForChar(primaryChar, 3);
      let soDang = getSoDangOccurrencesForChar(primaryChar, 3);
      let soDangVocab = getSoDangVocabForChar(primaryChar);

      // Nếu mục gồm nhiều chữ (vd. 景/盛), thử tìm chữ đầu tiên có xuất hiện nếu chữ 1 chưa có
      if (mocBan.totalSentenceCount === 0 && soDang.totalSentenceCount === 0 && hanChars.length > 1) {
        for (const alt of hanChars.slice(1)) {
          const mb = getMocBanOccurrencesForChar(alt, 3);
          const sd = getSoDangOccurrencesForChar(alt, 3);
          if (mb.totalSentenceCount > 0 || sd.totalSentenceCount > 0) {
            mocBan = mb;
            soDang = sd;
            soDangVocab = getSoDangVocabForChar(alt);
            break;
          }
        }
      }

      map[item.id] = { primaryChar, mocBan, soDang, soDangVocab };
    }
    return map;
  }, [lessonChars]);

  const activeCrossRef = activeItem ? lessonCrossRefs[activeItem.id] : undefined;

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-[200] h-screen w-screen overflow-hidden bg-white text-[#1A1613] selection:bg-[#9E2A2B] selection:text-white flex flex-col justify-between"
      style={{ fontFamily: "'UTM Avo', sans-serif" }}
    >
      {/* Font Khải thư Phồn thể chuẩn */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=LXGW+WenKai+TC:wght@400;700&display=swap"
      />
      <style>{`
        .font-fzkai {
          font-family: 'FZKai-Z03', 'FZKai', 'DFKai-SB', 'BiauKai', 'LXGW WenKai TC', 'STKaiti', 'KaiTi', serif;
        }
        @keyframes zenGoldGlow {
          0%, 100% {
            text-shadow: 0 0 8px rgba(196, 138, 36, 0.42), 0 0 20px rgba(196, 138, 36, 0.16);
          }
          50% {
            text-shadow: 0 0 15px rgba(196, 138, 36, 0.88), 0 0 32px rgba(158, 42, 43, 0.28);
          }
        }
        .hanzi-glow-free {
          animation: zenGoldGlow 3.6s ease-in-out infinite;
        }
        @keyframes drawStrokePath {
          from { stroke-dashoffset: 1600; }
          to { stroke-dashoffset: 0; }
        }
        .hanzi-stroke-draw {
          stroke-dasharray: 1600;
          stroke-dashoffset: 1600;
          animation: drawStrokePath 0.45s ease-out forwards;
        }
        @keyframes stageReveal {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .stage-enter {
          animation: stageReveal 0.48s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      {/* ── MÁI CHÙA CỠ LỚN Ở GÓC PHẢI TRÊN (HẠ NHẸ XUỐNG DƯỚI MENU ĐỂ KHÔNG CHE KHUẤT MENU & KHÔNG ĐẨY CHỮ XUỐNG ĐÁY) ── */}
      <div
        className={`pointer-events-none select-none fixed top-14 sm:top-16 right-0 z-10 transition-all duration-700 ease-out ${
          stageIdx === 0
            ? 'w-[86vw] sm:w-[66vw] lg:w-[54vw] xl:w-[48vw] max-w-[780px] opacity-90 scale-100'
            : 'w-[70vw] sm:w-[50vw] lg:w-[40vw] max-w-[600px] opacity-15 scale-95'
        }`}
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 50%, rgba(0,0,0,0.4) 72%, rgba(0,0,0,0) 94%)',
          maskImage:
            'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 50%, rgba(0,0,0,0.4) 72%, rgba(0,0,0,0) 94%)',
        }}
      >
        <img
          src="/assets/mai-chua-chay-chu-han.webp"
          alt="Mái chùa Tùng Lâm Hòa Phúc"
          className="w-full h-auto object-contain object-right-top block"
        />
      </div>

      {/* ── KHỐI MENU TRÊN THỐNG NHẤT: NỀN TRẮNG MỜ GỌN GÀNG, KHÔNG BỊ CHE & LUÔN THẤY TRỌN 16 BÀI ── */}
      <div className="relative z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#1A1613]/8 shrink-0">
        <header className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-2.5 pb-1.5 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <Link
              href="/tri-tue-phat-phap"
              className="inline-flex items-center gap-1.5 text-xs text-[#1A1613]/65 hover:text-[#9E2A2B] transition-colors shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline font-medium">Trí Tuệ Phật Pháp</span>
            </Link>

            <span className="text-[#1A1613]/20 hidden md:inline">|</span>

            <div className="hidden md:flex items-center gap-1.5 text-[11px]">
              <Link
                href="/tri-tue-phat-phap/nhung-dieu-can-ban-danh-cho-nguoi-moi-xuat-gia"
                className="px-2.5 py-0.5 rounded-full bg-[#FAF8F3] border border-[#D4A030]/35 text-[#7A5928] font-semibold hover:bg-[#9E2A2B] hover:text-white hover:border-[#9E2A2B] transition-colors whitespace-nowrap"
              >
                Mộc Bản Cảnh Sách
              </Link>
              <Link
                href="/tri-tue-phat-phap/so-dang-phat-hoc-giao-khoa-thu"
                className="px-2.5 py-0.5 rounded-full bg-[#FAF8F3] border border-[#D4A030]/35 text-[#7A5928] font-semibold hover:bg-[#9E2A2B] hover:text-white hover:border-[#9E2A2B] transition-colors whitespace-nowrap"
              >
                Sơ Đẳng Phật Học
              </Link>
            </div>
          </div>

          {/* Bộ chọn bài chính + Nút mở Mục Lục Toàn Khóa 16 Bài */}
          <div className="flex items-center gap-1 bg-[#FAF8F3] border border-[#1A1613]/12 rounded-full px-1.5 py-0.5 shadow-xs min-w-0">
            <button
              type="button"
              onClick={() => selectLesson(lessonIdx - 1)}
              disabled={lessonIdx === 0}
              className="p-1 rounded-full text-[#1A1613]/60 hover:text-[#9E2A2B] disabled:opacity-25 cursor-pointer shrink-0"
              aria-label="Bài trước"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setShowLessonMenu((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] sm:text-xs font-bold text-[#9E2A2B] hover:bg-white transition-colors cursor-pointer min-w-0"
              title="Mở mục lục toàn khóa 16 bài"
            >
              <LayoutGrid className="w-3 h-3 shrink-0" />
              <span className="truncate max-w-[155px] sm:max-w-[270px]">
                {currentLesson.code}/{NHAP_MON_LESSONS.length}: {currentLesson.shortTitle}
              </span>
              <ChevronDown className="w-3 h-3 shrink-0 opacity-70" />
            </button>
            <button
              type="button"
              onClick={() => selectLesson(lessonIdx + 1)}
              disabled={lessonIdx === NHAP_MON_LESSONS.length - 1}
              className="p-1 rounded-full text-[#1A1613]/60 hover:text-[#9E2A2B] disabled:opacity-25 cursor-pointer shrink-0"
              aria-label="Bài tiếp"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowLessonMenu(true)}
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF8F3] border border-[#1A1613]/12 text-[11px] font-semibold text-[#1A1613]/80 hover:border-[#9E2A2B]/40 hover:text-[#9E2A2B] transition-colors cursor-pointer"
              title="Xem mục lục toàn bộ 16 bài học"
            >
              <LayoutGrid className="w-3 h-3" />
              <span className="hidden xl:inline">Mục lục ({NHAP_MON_LESSONS.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setShowPoemModal(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF8F3] border border-[#1A1613]/12 text-[11px] font-semibold text-[#7A5928] hover:border-[#9E2A2B]/40 hover:text-[#9E2A2B] transition-colors cursor-pointer"
              title="Bài ca 214 Bộ thủ"
            >
              <BookOpen className="w-3 h-3" />
              <span className="hidden lg:inline">214 Bộ Thủ</span>
            </button>

            <button
              type="button"
              onClick={() => goToStage(4)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[11px] font-semibold transition-colors cursor-pointer ${
                stageIdx === 4
                  ? 'bg-[#9E2A2B] text-white border-[#9E2A2B]'
                  : 'bg-[#FCF9F0] border-[#D4A030]/40 text-[#7A5928] hover:border-[#9E2A2B]'
              }`}
              title="Tra Từ Điển Thiều Chửu 1942 (9.897 chữ)"
            >
              <Search className="w-3 h-3" />
              <span className="hidden sm:inline">Thiều Chửu</span>
            </button>

            {stageIdx === 0 && (
              <button
                type="button"
                onClick={() => startRevealSequence(lessonChars.length)}
                className="p-1 text-[#1A1613]/45 hover:text-[#9E2A2B] transition-colors cursor-pointer"
                title="Thả chữ lại từ trên xuống"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
            <span className="text-[11px] tracking-[0.15em] text-[#1A1613]/50 font-semibold pl-0.5">
              {STAGES[stageIdx].code}/0{STAGES.length}
            </span>
          </div>
        </header>

        {/* Thanh 16 bài hiển thị trọn vẹn căn giữa (wrap gọn gàng trên 1 hàng, không bị cắt mất ngoài mép) */}
        <nav
          aria-label="Chọn nhanh 16 bài Nhập Môn Hán Nôm"
          className="w-full max-w-7xl mx-auto px-4 sm:px-8 pb-2 pt-0.5 flex flex-wrap items-center justify-center gap-1"
        >
          {NHAP_MON_LESSONS.map((ls, idx) => {
            const isCur = idx === lessonIdx;
            const numLabel = String(idx + 1).padStart(2, '0');
            return (
              <button
                key={ls.id}
                type="button"
                onClick={() => selectLesson(idx)}
                title={`${ls.code}: ${ls.shortTitle}`}
                className={`px-2 py-0.5 rounded-full text-[11px] transition-all cursor-pointer border ${
                  isCur
                    ? 'bg-[#9E2A2B] text-white border-[#9E2A2B] font-bold shadow-xs'
                    : 'bg-white border-[#1A1613]/10 text-[#1A1613]/70 hover:border-[#9E2A2B]/45 hover:text-[#9E2A2B]'
                }`}
              >
                {isCur ? `${ls.code} · ${ls.shortTitle}` : numLabel}
              </button>
            );
          })}
        </nav>
      </div>

      {/* ── VÙNG SÂN KHẤU CHÍNH ── */}
      <main className="relative z-20 flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-2 flex items-center justify-center overflow-hidden">
        {/* ═══════════════ CẢNH 01: CHÚ THÍCH LỆCH TRÁI | CHỮ HÁN RỦ DƯỚI MÁI CHÙA ═══════════════ */}
        {stageIdx === 0 && (
          <div
            key={`stage-0-${currentLesson.id}`}
            className="stage-enter w-full h-full grid grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-6"
          >
            {/* BÊN TRÁI: THẺ CHIẾT TỰ & TÍCH TRUYỆN KHI RÊ / GHIM CHỮ */}
            <div className="lg:col-span-7 order-2 lg:order-1 flex items-center justify-center lg:justify-start pl-1 sm:pl-3 lg:pl-4 xl:pl-6 max-h-[calc(100vh-175px)] overflow-y-auto no-scrollbar">
              {!activeItem ? (
                <div className="max-w-[520px] bg-white/90 backdrop-blur-sm border border-[#1A1613]/10 rounded-2xl p-5 sm:p-6 shadow-[0_12px_40px_rgba(26,22,19,0.05)] space-y-3">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-[#9E2A2B] font-bold">
                    {currentLesson.code} · Nhập Môn Hán Nôm &amp; Chiết Tự
                  </div>
                  <h1 className="text-lg sm:text-xl font-bold text-[#1A1613] leading-snug">{currentLesson.title}</h1>
                  <p className="font-fzkai text-2xl sm:text-3xl text-[#9E2A2B] tracking-[0.14em]">
                    {currentLesson.headerCalligraphy}
                  </p>
                  <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#1A1613]/80 text-justify [text-align-last:left]">
                    {renderWithLargeHanzi(currentLesson.overviewLead)}
                  </p>
                  <div className="pt-1 flex flex-wrap items-center gap-2 text-[11px] text-[#7A5928]">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FCF9F0] border border-[#D4A030]/35 font-semibold">
                      <Sparkles className="w-3 h-3 text-[#9E2A2B]" />
                      Rê chuột hoặc chạm vào từng chữ Hán bên phải để xem nét viết, biến thể &amp; liên kết Mộc Bản / Sơ Đẳng
                    </span>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#FAF8F3] border border-[#1A1613]/12 text-[10.5px] text-[#1A1613]/65 italic">
                      Bản học tập đang chờ hiệu đính chuyên môn
                    </span>
                  </div>
                </div>
              ) : (
                <div
                  onMouseEnter={handlePanelMouseEnter}
                  onMouseLeave={handlePanelMouseLeave}
                  className="w-full max-w-[540px] transition-all duration-300"
                >
                  <div
                    data-inner-scroll="true"
                    className="max-h-[68vh] overflow-y-auto bg-white/95 backdrop-blur-md border border-[#1A1613]/12 rounded-2xl p-5 sm:p-6 shadow-[0_18px_50px_rgba(26,22,19,0.09)] space-y-4"
                  >
                    <div className="flex items-start gap-4 border-b border-[#1A1613]/8 pb-4">
                      <HanziStrokeAnimator char={activeItem.char} />

                      <div className="flex-1 min-w-0 space-y-1.5 pt-0.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-baseline gap-2 flex-wrap">
                            <h2 className="text-xl sm:text-2xl font-bold text-[#1A1613]">{activeItem.hanViet}</h2>
                            <span className="text-xs text-[#1A1613]/50 font-mono">/{activeItem.pinyin}/</span>
                            {activeThieuChuu?.rad && (
                              <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#FAF8F3] border border-[#1A1613]/10 text-[#7A5928]">
                                Bộ {activeThieuChuu.rad}
                                {typeof activeThieuChuu.res === 'number' ? `+${activeThieuChuu.res} nét` : ''}
                                {activeThieuChuu.st ? ` (${activeThieuChuu.st}n)` : ''}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleSpeak(activeItem.char)}
                              className="p-1.5 rounded-full text-[#1A1613]/55 hover:text-[#9E2A2B] hover:bg-[#1A1613]/5 transition-colors cursor-pointer"
                              title="Nghe phát âm"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setPinnedId(pinnedId === activeItem.id ? null : activeItem.id)}
                              className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                                pinnedId === activeItem.id
                                  ? 'text-[#9E2A2B] bg-[#9E2A2B]/10'
                                  : 'text-[#1A1613]/40 hover:text-[#1A1613]'
                              }`}
                              title={pinnedId === activeItem.id ? 'Bỏ ghim khung này' : 'Ghim khung để đọc lâu'}
                            >
                              {pinnedId === activeItem.id ? (
                                <PinOff className="w-3.5 h-3.5" />
                              ) : (
                                <Pin className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        </div>

                        <p className="text-sm font-semibold text-[#7A5928]">
                          {renderWithLargeHanzi(activeItem.shortMeaning)}
                        </p>
                        {activeItem.strokeRule && (
                          <p className="text-[11px] text-[#9E2A2B] font-semibold">
                            Bút thuận: {renderWithLargeHanzi(activeItem.strokeRule)}
                          </p>
                        )}

                        <div className="flex items-center gap-3 pt-1.5 text-xs">
                          {(
                            [
                              ['chiet-tu', 'Chiết tự & Tự điển'],
                              ['tich-truyen', 'Tích truyện & Biến thể'],
                              ['ghi-nho', 'Khắc ghi'],
                            ] as const
                          ).map(([key, label]) => (
                            <button
                              key={key}
                              type="button"
                              onClick={() => {
                                setPinnedId(activeItem.id);
                                setActiveTab(key);
                              }}
                              className={`pb-1 border-b-2 transition-colors cursor-pointer ${
                                activeTab === key
                                  ? 'border-[#9E2A2B] text-[#9E2A2B] font-bold'
                                  : 'border-transparent text-[#1A1613]/50 hover:text-[#1A1613]'
                              }`}
                            >
                              {label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {activeTab === 'chiet-tu' && (
                      <div className="space-y-3 text-xs sm:text-[13.5px] leading-relaxed text-[#1A1613]/85">
                        <div className="flex flex-wrap gap-2">
                          {activeItem.radicals.map((rad, i) => (
                            <span
                              key={i}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FAF8F3] border border-[#1A1613]/10 text-xs"
                            >
                              <span className="font-fzkai text-2xl text-[#9E2A2B] leading-none">{rad.symbol}</span>
                              <span className="font-semibold text-[#1A1613]">{rad.name}:</span>
                              <span className="text-[#1A1613]/75">{renderWithLargeHanzi(rad.meaning)}</span>
                            </span>
                          ))}
                        </div>

                        <p className="text-[#5E4520] bg-[#FCF9F0] px-3 py-2.5 rounded-xl border border-[#D4A030]/28">
                          <strong>Mẹo nhớ &amp; Chiết tự:</strong> {renderWithLargeHanzi(activeItem.etymologyHook)}
                        </p>

                        {activeItem.compounds && activeItem.compounds.length > 0 && (
                          <div className="space-y-1.5">
                            <div className="text-[11px] font-bold uppercase tracking-wider text-[#9E2A2B]">
                              Cụm từ ngữ cảnh (học chữ theo chùm từ)
                            </div>
                            <div className="grid grid-cols-1 gap-1.5">
                              {activeItem.compounds.map((cp, idx) => (
                                <div
                                  key={idx}
                                  className="px-3 py-1.5 rounded-lg bg-[#FAF8F3]/80 border border-[#1A1613]/8 flex flex-wrap items-baseline gap-2"
                                >
                                  <span className="font-fzkai text-xl text-[#9E2A2B]">{cp.word}</span>
                                  <span className="font-bold text-[#1A1613]">{cp.hanViet}:</span>
                                  <span className="text-[#1A1613]/80">{renderWithLargeHanzi(cp.meaning)}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        <p>{renderWithLargeHanzi(activeItem.dharmaNote)}</p>

                        {activeThieuChuu && activeThieuChuu.s.length > 0 && (
                          <div className="p-3 rounded-xl bg-[#FAF8F3] border border-[#1A1613]/10 space-y-1">
                            <div className="flex items-center justify-between text-[11px] font-bold text-[#7A5928]">
                              <span>Hán Việt Tự Điển Thiều Chửu (1942)</span>
                              <span className="text-[#9E2A2B]">Âm: {activeThieuChuu.r.join(' / ')}</span>
                            </div>
                            <ul className="space-y-0.5 text-xs text-[#1A1613]/80">
                              {activeThieuChuu.s.slice(0, 3).map((sense, i) => (
                                <li key={i}>{renderWithLargeHanzi(sense)}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Liên thông trực tiếp sang Mộc Bản Cảnh Sách & Sơ Đẳng Phật Học */}
                        {activeCrossRef &&
                          (activeCrossRef.mocBan.totalSentenceCount > 0 ||
                            activeCrossRef.soDang.totalSentenceCount > 0 ||
                            activeCrossRef.soDang.titleMatches.length > 0 ||
                            activeCrossRef.soDangVocab.vocabEntries.length > 0 ||
                            activeCrossRef.soDangVocab.grammarPoints.length > 0) && (
                            <div className="p-3.5 rounded-xl bg-[#FCF9F0] border border-[#D4A030]/45 space-y-2.5">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[11px] font-bold uppercase tracking-wider text-[#9E2A2B]">
                                  Liên Thông Mộc Bản &amp; Sơ Đẳng (Chữ{' '}
                                  <span className="font-fzkai text-base font-normal">{activeCrossRef.primaryChar}</span>)
                                </span>
                                <span className="text-[10px] font-semibold text-[#7A5928]">Bấm để ôn tại chỗ</span>
                              </div>

                              {activeCrossRef.soDangVocab.vocabEntries.slice(0, 2).map((v) => (
                                <Link
                                  key={v.id}
                                  href={`/tri-tue-phat-phap/so-dang-phat-hoc-giao-khoa-thu?bai=${encodeURIComponent(
                                    v.lessonId
                                  )}&char=${encodeURIComponent(activeCrossRef.primaryChar)}`}
                                  className="block p-2.5 rounded-lg bg-white border border-[#D4A030]/35 hover:border-[#9E2A2B] transition-colors text-[11.5px] space-y-0.5 group"
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="font-bold text-[#9E2A2B]">
                                      Thuật ngữ Sơ Đẳng: <span className="font-fzkai text-base font-normal">{v.chuHan}</span> ({v.term})
                                    </span>
                                    <span className="text-[10px] font-bold text-[#7A5928] inline-flex items-center gap-0.5 shrink-0 group-hover:text-[#9E2A2B]">
                                      {v.sourceRef} <ExternalLink className="w-2.5 h-2.5" />
                                    </span>
                                  </div>
                                  <div className="font-semibold text-[#1A1613]">{v.coreMeaning}</div>
                                  {v.originalQuote && (
                                    <div className="font-fzkai text-base text-[#1A1613]/85">{v.originalQuote}</div>
                                  )}
                                </Link>
                              ))}

                              {activeCrossRef.soDangVocab.grammarPoints.slice(0, 2).map((gp) => (
                                <div key={gp.id} className="p-2 rounded-lg bg-white border border-[#1A1613]/10 text-[11px] space-y-0.5">
                                  <div className="font-bold text-[#7A5928]">
                                    Ngữ pháp Sơ Đẳng (<span className="font-fzkai text-base font-normal text-[#9E2A2B]">{gp.chuHan}</span> · {gp.category} · {gp.lessonRef}):
                                  </div>
                                  <div className="text-[#1A1613]/80">{renderWithLargeHanzi(gp.explanation)}</div>
                                </div>
                              ))}

                              {activeCrossRef.mocBan.sentenceMatches.length > 0 && (
                                <div className="space-y-1.5">
                                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#7A5928]">
                                    Mộc Bản Cảnh Sách ({activeCrossRef.mocBan.totalSentenceCount} câu xuất hiện)
                                  </div>
                                  {activeCrossRef.mocBan.sentenceMatches.map((occ, oi) => (
                                    <Link
                                      key={oi}
                                      href={`/tri-tue-phat-phap/nhung-dieu-can-ban-danh-cho-nguoi-moi-xuat-gia?bai=${encodeURIComponent(
                                        occ.lessonId
                                      )}&seg=${occ.segmentNumber}&char=${encodeURIComponent(activeCrossRef.primaryChar)}`}
                                      className="block p-2 rounded-lg bg-white border border-[#1A1613]/10 hover:border-[#9E2A2B] transition-colors group"
                                    >
                                      <div className="flex items-center justify-between gap-2 text-[10.5px] font-bold text-[#9E2A2B]">
                                        <span className="truncate">
                                          {occ.lessonTitle} · {occ.segmentLabel}
                                        </span>
                                        <span className="inline-flex items-center gap-0.5 shrink-0 group-hover:underline">
                                          Ôn ngay <ExternalLink className="w-2.5 h-2.5" />
                                        </span>
                                      </div>
                                      <p className="font-fzkai text-lg text-[#1A1613] leading-snug mt-0.5">
                                        {occ.chuHanLine}
                                      </p>
                                      <p className="text-[11px] text-[#7A5928] italic">{occ.hanVietLine}</p>
                                    </Link>
                                  ))}
                                </div>
                              )}

                              {(activeCrossRef.soDang.sentenceMatches.length > 0 ||
                                activeCrossRef.soDang.titleMatches.length > 0) && (
                                <div className="space-y-1.5">
                                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#7A5928]">
                                    Sơ Đẳng Phật Học Giáo Khoa Thư (
                                    {activeCrossRef.soDang.totalSentenceCount + activeCrossRef.soDang.titleMatches.length}{' '}
                                    bài/câu)
                                  </div>
                                  {activeCrossRef.soDang.sentenceMatches.map((occ, oi) => (
                                    <Link
                                      key={`sd-s-${oi}`}
                                      href={`/tri-tue-phat-phap/so-dang-phat-hoc-giao-khoa-thu?bai=${encodeURIComponent(
                                        occ.lessonId
                                      )}&seg=${occ.segmentNumber}&char=${encodeURIComponent(activeCrossRef.primaryChar)}`}
                                      className="block p-2 rounded-lg bg-white border border-[#1A1613]/10 hover:border-[#9E2A2B] transition-colors group"
                                    >
                                      <div className="flex items-center justify-between gap-2 text-[10.5px] font-bold text-[#9E2A2B]">
                                        <span className="truncate">
                                          {occ.partLabel} · {occ.lessonTitle}
                                        </span>
                                        <span className="inline-flex items-center gap-0.5 shrink-0 group-hover:underline">
                                          Học ngay <ExternalLink className="w-2.5 h-2.5" />
                                        </span>
                                      </div>
                                      <p className="font-fzkai text-lg text-[#1A1613] leading-snug mt-0.5">
                                        {occ.chuHanLine}
                                      </p>
                                      <p className="text-[11px] text-[#7A5928] italic">{occ.hanVietLine}</p>
                                    </Link>
                                  ))}
                                  {activeCrossRef.soDang.sentenceMatches.length === 0 &&
                                    activeCrossRef.soDang.titleMatches.map((tm, ti) => (
                                      <Link
                                        key={`sd-t-${ti}`}
                                        href={`/tri-tue-phat-phap/so-dang-phat-hoc-giao-khoa-thu?bai=${encodeURIComponent(
                                          tm.lessonId
                                        )}`}
                                        className="block p-2 rounded-lg bg-white border border-[#1A1613]/10 hover:border-[#9E2A2B] transition-colors group"
                                      >
                                        <div className="flex items-center justify-between gap-2 text-[10.5px] font-bold text-[#9E2A2B]">
                                          <span className="truncate">
                                            {tm.partLabel} · {tm.lessonTitle}
                                          </span>
                                          <span className="inline-flex items-center gap-0.5 shrink-0 group-hover:underline">
                                            Mở bài <ExternalLink className="w-2.5 h-2.5" />
                                          </span>
                                        </div>
                                        <p className="font-fzkai text-lg text-[#1A1613] leading-snug mt-0.5">
                                          {tm.chuHanTitle}
                                        </p>
                                      </Link>
                                    ))}
                                </div>
                              )}
                            </div>
                          )}
                      </div>
                    )}

                    {activeTab === 'tich-truyen' && (
                      <div className="space-y-3 text-xs sm:text-[13.5px] leading-relaxed text-[#1A1613]/85">
                        <div className="font-bold text-[#9E2A2B] text-sm">
                          {renderWithLargeHanzi(activeItem.storyTitle)}
                        </div>

                        {activeItem.variants && activeItem.variants.length > 0 && (
                          <div className="space-y-2 p-3 rounded-xl bg-[#FCF9F0] border border-[#D4A030]/35">
                            <div className="text-[11px] font-bold uppercase tracking-wider text-[#7A5928]">
                              Các biến thể chữ viết (Cổ văn · Chính thể · Tục tự · Giản thể)
                            </div>
                            <div className="space-y-2">
                              {activeItem.variants.map((vr, i) => (
                                <div
                                  key={i}
                                  className="flex items-start gap-3 p-2 rounded-lg bg-white border border-[#1A1613]/8"
                                >
                                  <span className="font-fzkai text-3xl text-[#9E2A2B] leading-none shrink-0 min-w-[2.2rem] text-center">
                                    {vr.glyph}
                                  </span>
                                  <div className="space-y-0.5 min-w-0">
                                    <div className="text-xs font-bold text-[#1A1613]">
                                      {renderWithLargeHanzi(vr.label)}
                                    </div>
                                    <div className="text-[11px] text-[#7A5928]">
                                      {renderWithLargeHanzi(vr.structure)}
                                    </div>
                                    <div className="text-[11px] text-[#1A1613]/75">
                                      {renderWithLargeHanzi(vr.note)}
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        <p className="whitespace-pre-line text-justify [text-align-last:left]">
                          {renderWithLargeHanzi(activeItem.storyBody)}
                        </p>
                      </div>
                    )}

                    {activeTab === 'ghi-nho' && (
                      <div className="space-y-2.5 text-xs sm:text-[13px]">
                        <p className="font-semibold text-[#1A1613] leading-relaxed">
                          {renderWithLargeHanzi(activeItem.recallQuestion)}
                        </p>
                        <div className="space-y-1.5">
                          {activeItem.recallOptions.map((opt, idx) => {
                            const isPicked = pickedOption === idx;
                            const isRight = idx === activeItem.recallCorrectIdx;
                            let cls = 'border-[#1A1613]/12 hover:border-[#1A1613]/40 text-[#1A1613]/85';
                            if (isPicked && recallFeedback === 'correct' && isRight) {
                              cls = 'border-[#2E7D32] bg-[#2E7D32]/10 text-[#1B5E20] font-bold';
                            } else if (isPicked && recallFeedback === 'wrong') {
                              cls = 'border-[#9E2A2B] bg-[#9E2A2B]/8 text-[#9E2A2B]';
                            }
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => {
                                  setPinnedId(activeItem.id);
                                  handleAnswerRecall(idx);
                                }}
                                className={`w-full text-left px-3 py-2 rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-2 ${cls}`}
                              >
                                <span>{renderWithLargeHanzi(opt)}</span>
                                {isPicked && recallFeedback === 'correct' && isRight && (
                                  <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* BÊN PHẢI: CHỮ HÁN RỦ GỌN GÀNG DƯỚI MÁI CHÙA (KHÔNG CHẠM MÉP DƯỚI MÀN HÌNH) */}
            <div className="lg:col-span-5 order-1 lg:order-2 flex items-center justify-center lg:justify-end lg:pr-10 xl:pr-16 pt-8 sm:pt-12 lg:pt-[14vh] pb-5 max-h-full overflow-y-auto no-scrollbar">
              <div className="flex items-start gap-7 sm:gap-11">
                {columns.map((colItems, colIdx) => (
                  <div
                    key={colIdx}
                    className={`flex flex-col items-center gap-2 sm:gap-2.5 ${colIdx === 1 ? 'mt-4 sm:mt-6' : ''}`}
                  >
                    {colItems.map((item) => {
                      const isVisible = item.orderIndex < revealedCount;
                      const isActive = activeId === item.id;
                      const isMastered = masteredIds.includes(item.id);
                      const cref = lessonCrossRefs[item.id];
                      const hasMocBan = (cref?.mocBan.totalSentenceCount || 0) > 0;
                      const hasSoDang =
                        (cref?.soDang.totalSentenceCount || 0) + (cref?.soDang.titleMatches.length || 0) > 0;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => handleCharMouseEnter(item.id)}
                          onMouseLeave={handleCharMouseLeave}
                          onClick={() => handleCharClick(item.id)}
                          className={`relative bg-transparent border-0 p-1 outline-none cursor-pointer transition-all duration-700 ease-out ${
                            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
                          } ${isActive ? 'scale-120' : 'hover:scale-110'}`}
                          aria-label={`${item.char} (${item.hanViet})`}
                        >
                          <span
                            className={`font-fzkai block text-[36px] sm:text-[42px] lg:text-[44px] xl:text-[48px] leading-none transition-colors duration-300 ${
                              isActive
                                ? 'text-[#9E2A2B]'
                                : item.isKey
                                ? 'text-[#8C5B0A] hanzi-glow-free'
                                : 'text-[#1A1613]/88 hover:text-[#1A1613]'
                            }`}
                          >
                            {item.char}
                          </span>
                          <span
                            className={`block text-[10px] font-semibold mt-0.5 transition-opacity ${
                              isActive ? 'text-[#9E2A2B] opacity-100' : 'text-[#1A1613]/55 opacity-85'
                            }`}
                          >
                            {item.hanViet}
                          </span>
                          {(hasMocBan || hasSoDang) && (
                            <span className="mt-0.5 inline-flex items-center justify-center gap-0.5">
                              {hasMocBan && (
                                <span
                                  className="px-1 py-0 rounded bg-[#FCF9F0] border border-[#D4A030]/50 text-[8.5px] font-bold text-[#7A5928]"
                                  title="Xuất hiện trong Mộc Bản Cảnh Sách"
                                >
                                  Mộc
                                </span>
                              )}
                              {hasSoDang && (
                                <span
                                  className="px-1 py-0 rounded bg-[#9E2A2B]/8 border border-[#9E2A2B]/25 text-[8.5px] font-bold text-[#9E2A2B]"
                                  title="Xuất hiện trong Sơ Đẳng Phật Học"
                                >
                                  Sơ
                                </span>
                              )}
                            </span>
                          )}
                          {isMastered && (
                            <span className="absolute -right-2 top-0 text-[9px] font-fzkai text-[#9E2A2B]">●</span>
                          )}
                        </button>
                      );
                    })}

                    {/* Dấu triện nhỏ ở chân cột chữ */}
                    <span
                      className={`mt-0.5 w-4 h-4 font-fzkai text-[9px] flex items-center justify-center rounded-[2px] transition-opacity duration-700 select-none ${
                        colIdx === 0
                          ? `border border-[#9E2A2B]/70 text-[#9E2A2B] ${revealedCount >= 3 ? 'opacity-85' : 'opacity-0'}`
                          : `bg-[#9E2A2B] text-white ${revealedCount >= lessonChars.length ? 'opacity-90' : 'opacity-0'}`
                      }`}
                    >
                      {colIdx === 0 ? currentLesson.sealLeft : currentLesson.sealRight}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ═══════════════ CẢNH 02: ĐẠI Ý, HỆ KHÁI NIỆM & TRÍCH DẪN CỔ THƯ ═══════════════ */}
        {stageIdx === 1 && (
          <div
            key={`stage-1-${currentLesson.id}`}
            data-inner-scroll="true"
            className="stage-enter w-full max-w-4xl max-h-[75vh] overflow-y-auto px-2 py-4 space-y-6"
          >
            <div className="space-y-2 text-center">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#9E2A2B] font-bold">
                {currentLesson.code} · {currentLesson.subtitle}
              </p>
              <h2 className="font-fzkai text-3xl sm:text-4xl text-[#1A1613] tracking-[0.14em]">
                {currentLesson.headerCalligraphy}
              </h2>
              <p className="text-sm text-[#7A5928] font-semibold tracking-wider">{currentLesson.headerHanViet}</p>
              <div className="w-12 h-[1px] bg-[#9E2A2B]/40 mx-auto" />
            </div>

            <div className="space-y-3 text-sm sm:text-[15px] leading-[1.85] text-[#1A1613]/85 text-justify [text-align-last:left] bg-[#FAF8F3]/75 border border-[#1A1613]/8 rounded-2xl p-5">
              {currentLesson.overviewParagraphs.map((para, idx) => (
                <p key={idx} className={idx > 0 ? 'indent-6 sm:indent-8' : ''}>
                  {renderWithLargeHanzi(para)}
                </p>
              ))}
            </div>

            {/* Thẻ khái niệm chuyên sâu */}
            <div className="grid grid-cols-1 gap-4">
              {currentLesson.conceptCards.map((card, i) => (
                <div key={i} className="p-5 rounded-2xl bg-white border border-[#1A1613]/10 shadow-xs space-y-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#1A1613]/8 pb-2">
                    <h3 className="text-sm sm:text-base font-bold text-[#1A1613]">{renderWithLargeHanzi(card.title)}</h3>
                    <span className="font-fzkai text-xl text-[#9E2A2B] tracking-wider">{card.hanziBadge}</span>
                  </div>
                  <p className="text-xs text-[#7A5928] font-semibold">{renderWithLargeHanzi(card.summary)}</p>
                  <ul className="space-y-1.5 text-xs sm:text-[13.5px] leading-relaxed text-[#1A1613]/85">
                    {card.bullets.map((b, bi) => (
                      <li key={bi} className="flex items-start gap-2">
                        <span className="text-[#9E2A2B] font-bold mt-0.5">•</span>
                        <span>{renderWithLargeHanzi(b)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Trích dẫn kinh điển kèm chữ Hán & Hán-Việt */}
            {currentLesson.quotes.length > 0 && (
              <div className="space-y-3">
                {currentLesson.quotes.map((q, qi) => (
                  <div key={qi} className="p-5 rounded-2xl bg-[#FCF9F0] border border-[#D4A030]/35 space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#9E2A2B]">{q.source}</div>
                    <p className="font-fzkai text-2xl sm:text-[26px] text-[#1A1613] leading-relaxed tracking-wide">
                      {q.chuHan}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold italic text-[#7A5928]">{q.phienAm}</p>
                    <p className="text-xs sm:text-[13.5px] text-[#1A1613]/85 leading-relaxed">
                      <strong>Nghĩa:</strong> {renderWithLargeHanzi(q.dichNghia)}
                    </p>
                    <p className="text-xs text-[#5E4520]">
                      <strong>Ý then chốt:</strong> {renderWithLargeHanzi(q.teachingPoint)}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Bảng tổng hợp từ trong bài xuất hiện bên Mộc Bản Cảnh Sách & Sơ Đẳng Phật Học */}
            {lessonChars.some(
              (item) =>
                (lessonCrossRefs[item.id]?.mocBan.totalSentenceCount || 0) > 0 ||
                (lessonCrossRefs[item.id]?.soDang.totalSentenceCount || 0) > 0 ||
                (lessonCrossRefs[item.id]?.soDang.titleMatches.length || 0) > 0
            ) && (
              <div className="p-5 rounded-2xl bg-white border border-[#D4A030]/40 shadow-xs space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1A1613]/8 pb-2">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#9E2A2B]">
                      Liên Thông Ôn Tập: Mộc Bản Cảnh Sách &amp; Sơ Đẳng Phật Học
                    </div>
                    <p className="text-xs text-[#1A1613]/70">
                      Những chữ Hán trong {currentLesson.code} đồng thời xuất hiện trong hai bộ giáo trình cổ — bấm vào từng chữ để sang ôn trực tiếp tại đoạn văn gốc.
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {lessonChars.map((item) => {
                    const cref = lessonCrossRefs[item.id];
                    if (!cref) return null;
                    const firstMb = cref.mocBan.sentenceMatches[0];
                    const firstSd = cref.soDang.sentenceMatches[0];
                    const firstSdTitle = cref.soDang.titleMatches[0];
                    if (!firstMb && !firstSd && !firstSdTitle) return null;
                    return (
                      <div key={item.id} className="p-3 rounded-xl bg-[#FAF8F3] border border-[#1A1613]/10 space-y-2">
                        <div className="flex items-baseline justify-between gap-2">
                          <div className="flex items-baseline gap-2">
                            <span className="font-fzkai text-2xl text-[#9E2A2B]">{cref.primaryChar}</span>
                            <span className="text-xs font-bold text-[#1A1613]">{item.hanViet}</span>
                          </div>
                          <div className="flex items-center gap-1 text-[10px] font-bold">
                            {cref.mocBan.totalSentenceCount > 0 && (
                              <span className="px-1.5 py-0.5 rounded bg-white border border-[#D4A030]/40 text-[#7A5928]">
                                {cref.mocBan.totalSentenceCount} câu Mộc Bản
                              </span>
                            )}
                            {cref.soDang.totalSentenceCount + cref.soDang.titleMatches.length > 0 && (
                              <span className="px-1.5 py-0.5 rounded bg-white border border-[#9E2A2B]/30 text-[#9E2A2B]">
                                {cref.soDang.totalSentenceCount + cref.soDang.titleMatches.length} mục Sơ Đẳng
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1.5 text-[11px]">
                          {firstMb && (
                            <Link
                              href={`/tri-tue-phat-phap/nhung-dieu-can-ban-danh-cho-nguoi-moi-xuat-gia?bai=${encodeURIComponent(
                                firstMb.lessonId
                              )}&seg=${firstMb.segmentNumber}&char=${encodeURIComponent(cref.primaryChar)}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#D4A030]/40 text-[#7A5928] font-semibold hover:bg-[#9E2A2B] hover:text-white hover:border-[#9E2A2B] transition-colors"
                            >
                              <span>Ôn Mộc Bản: {firstMb.lessonTitle}</span>
                              <ExternalLink className="w-3 h-3" />
                            </Link>
                          )}
                          {firstSd ? (
                            <Link
                              href={`/tri-tue-phat-phap/so-dang-phat-hoc-giao-khoa-thu?bai=${encodeURIComponent(
                                firstSd.lessonId
                              )}&seg=${firstSd.segmentNumber}&char=${encodeURIComponent(cref.primaryChar)}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#9E2A2B]/30 text-[#9E2A2B] font-semibold hover:bg-[#9E2A2B] hover:text-white transition-colors"
                            >
                              <span>Học Sơ Đẳng: {firstSd.lessonTitle}</span>
                              <ExternalLink className="w-3 h-3" />
                            </Link>
                          ) : (
                            firstSdTitle && (
                              <Link
                                href={`/tri-tue-phat-phap/so-dang-phat-hoc-giao-khoa-thu?bai=${encodeURIComponent(
                                  firstSdTitle.lessonId
                                )}`}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#9E2A2B]/30 text-[#9E2A2B] font-semibold hover:bg-[#9E2A2B] hover:text-white transition-colors"
                              >
                                <span>Học Sơ Đẳng: {firstSdTitle.lessonTitle}</span>
                                <ExternalLink className="w-3 h-3" />
                              </Link>
                            )
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ═══════════════ CẢNH 03: BÚT LÔNG · 7 BÚT THUẬN · ĐỐI SÁNH CHỮ DỄ NHẦM ═══════════════ */}
        {stageIdx === 2 && (
          <div
            key="stage-2"
            data-inner-scroll="true"
            className="stage-enter w-full max-w-5xl max-h-[75vh] overflow-y-auto px-2 py-4 space-y-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#1A1613]/10 pb-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#9E2A2B] font-bold">
                  Pháp Tập Viết &amp; Phân Định Mặt Chữ
                </p>
                <h2 className="text-lg sm:text-xl font-bold text-[#1A1613]">
                  Kỹ Thuật Bút Lông, 7 Nguyên Tắc Bút Thuận &amp; Các Chữ Dễ Nhầm
                </h2>
              </div>

              <div className="flex items-center gap-1.5 bg-[#FAF8F3] p-1 rounded-full border border-[#1A1613]/10 self-start">
                {(
                  [
                    ['but-long', 'Khung Bút Lông · Bát Pháp', PenTool],
                    ['but-thuan', '7 Quy Tắc Bút Thuận', BookOpen],
                    ['doi-sanh', 'Chữ Dễ Nhầm (辨似字)', AlertTriangle],
                  ] as const
                ).map(([key, label, Icon]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setStage3Tab(key)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs transition-all cursor-pointer ${
                      stage3Tab === key
                        ? 'bg-[#9E2A2B] text-white font-bold shadow-xs'
                        : 'text-[#1A1613]/70 hover:text-[#9E2A2B]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {stage3Tab === 'but-long' && <BrushPracticeCanvas />}

            {stage3Tab === 'but-thuan' && (
              <div className="space-y-3">
                {SEVEN_STROKE_RULES.map((rule) => (
                  <div
                    key={rule.order}
                    className="p-4 rounded-2xl bg-[#FAF8F3]/90 border border-[#1A1613]/10 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="px-2 py-0.5 rounded-full bg-[#9E2A2B] text-white text-[11px] font-bold">
                          0{rule.order}
                        </span>
                        <span className="text-sm sm:text-base font-bold text-[#1A1613]">{rule.nameVi}</span>
                        <span className="text-xs font-semibold text-[#7A5928]">({rule.hanViet})</span>
                      </div>
                      <span className="font-fzkai text-2xl text-[#9E2A2B]">{rule.chuHan}</span>
                    </div>
                    <p className="text-xs text-[#1A1613]/80">{rule.handMechanics}</p>
                    <div className="flex flex-wrap gap-2">
                      {rule.examples.map((ex) => (
                        <button
                          key={ex.char}
                          type="button"
                          onClick={() => jumpToChar(ex.char)}
                          className="text-left px-3 py-1.5 rounded-xl bg-white border border-[#1A1613]/10 hover:border-[#9E2A2B]/50 transition-all cursor-pointer flex items-center gap-2"
                          title={`Bấm xem nét viết chữ ${ex.char}`}
                        >
                          <span className="font-fzkai text-2xl text-[#9E2A2B] leading-none">{ex.char}</span>
                          <div>
                            <div className="text-xs font-bold text-[#1A1613]">
                              {ex.hanViet} · <span className="font-normal text-[#1A1613]/75">{ex.meaning}</span>
                            </div>
                            <div className="text-[10px] text-[#7A5928]">{renderWithLargeHanzi(ex.note)}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {stage3Tab === 'doi-sanh' && (
              <div className="space-y-4">
                {CONFUSABLE_GROUPS.map((grp) => (
                  <div key={grp.id} className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#1A1613]/10 space-y-2.5">
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-[#9E2A2B]">
                        {renderWithLargeHanzi(grp.title)}
                      </h3>
                      <p className="text-xs text-[#1A1613]/70">{renderWithLargeHanzi(grp.subtitle)}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {grp.items.map((item, ii) => (
                        <button
                          key={ii}
                          type="button"
                          onClick={() => jumpToChar(item.char)}
                          className="text-left p-3.5 rounded-xl bg-white border border-[#1A1613]/10 hover:border-[#9E2A2B]/50 transition-all cursor-pointer space-y-1.5"
                        >
                          <div className="flex items-baseline gap-2.5">
                            <span className="font-fzkai text-4xl text-[#9E2A2B] leading-none">{item.char}</span>
                            <div>
                              <div className="text-sm font-bold text-[#1A1613]">{item.hanViet}</div>
                              <div className="text-[11px] font-mono text-[#1A1613]/50">/{item.pinyin}/</div>
                            </div>
                          </div>
                          <div className="text-xs font-semibold text-[#7A5928]">{renderWithLargeHanzi(item.meaning)}</div>
                          <div className="text-[11px] text-[#1A1613]/80">{renderWithLargeHanzi(item.structure)}</div>
                          <div className="text-[11px] text-[#1A1613]/65">VD: {renderWithLargeHanzi(item.example)}</div>
                          {item.caution && (
                            <div className="text-[11px] text-[#9E2A2B] bg-[#9E2A2B]/6 px-2 py-1 rounded-lg font-medium">
                              {renderWithLargeHanzi(item.caution)}
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ═══════════════ CẢNH 04: CHUẨN SƠ CẤP, THIỀU CHỬU & ÔN CHỮ BÀI HỌC ═══════════════ */}
        {stageIdx === 3 && (
          <div
            key={`stage-3-${currentLesson.id}`}
            data-inner-scroll="true"
            className="stage-enter w-full max-w-5xl max-h-[75vh] overflow-y-auto px-2 py-4 space-y-6"
          >
            {/* Phần 1: Chuẩn Đầu Ra Sơ Cấp & Hồ sơ Cụ Thiều Chửu Nguyễn Hữu Kha */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-5 p-5 rounded-2xl bg-[#FAF8F3] border border-[#1A1613]/10 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9E2A2B]">
                  <Award className="w-4 h-4" />
                  <span>Mục Tiêu Tốt Nghiệp Sơ Cấp Phật Học</span>
                </div>
                <div className="space-y-2.5">
                  {SO_CAP_GRADUATION_AND_THIEU_CHUU.graduationGoals.map((goal) => (
                    <div key={goal.code} className="p-3 rounded-xl bg-white border border-[#1A1613]/8 space-y-1">
                      <div className="text-xs font-bold text-[#1A1613]">
                        <span className="text-[#9E2A2B] mr-1.5">{goal.code}.</span>
                        {renderWithLargeHanzi(goal.title)}
                      </div>
                      <p className="text-[11.5px] text-[#1A1613]/80 leading-relaxed">
                        {renderWithLargeHanzi(goal.detail)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 p-5 rounded-2xl bg-[#FCF9F0] border border-[#D4A030]/35 space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D4A030]/30 pb-2">
                  <h3 className="text-sm sm:text-base font-bold text-[#9E2A2B]">
                    {SO_CAP_GRADUATION_AND_THIEU_CHUU.thieuChuuProfile.name}
                  </h3>
                  <span className="font-fzkai text-xl text-[#1A1613]">
                    {SO_CAP_GRADUATION_AND_THIEU_CHUU.thieuChuuProfile.chuHan}
                  </span>
                </div>
                <p className="text-xs font-bold text-[#7A5928]">
                  {renderWithLargeHanzi(SO_CAP_GRADUATION_AND_THIEU_CHUU.thieuChuuProfile.dictionaryTitle)}
                </p>
                <p className="text-xs text-[#1A1613]/85 leading-relaxed">
                  <strong>Quê quán:</strong>{' '}
                  {renderWithLargeHanzi(SO_CAP_GRADUATION_AND_THIEU_CHUU.thieuChuuProfile.homeland)}
                </p>
                <p className="text-xs text-[#5E4520] italic leading-relaxed">
                  {renderWithLargeHanzi(SO_CAP_GRADUATION_AND_THIEU_CHUU.thieuChuuProfile.penNameMeaning)}
                </p>
                <ul className="space-y-1 text-xs text-[#1A1613]/85 leading-relaxed">
                  {SO_CAP_GRADUATION_AND_THIEU_CHUU.thieuChuuProfile.highlights.map((hl, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-[#9E2A2B] font-bold">•</span>
                      <span>{renderWithLargeHanzi(hl)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Phần 2: Chữ cốt lõi của bài học hiện tại */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm sm:text-base font-bold text-[#1A1613]">
                  Ôn Chữ Trọng Tâm · {currentLesson.code} ({currentLesson.shortTitle})
                </h3>
                <span className="text-[11px] text-[#7A5928]">Bấm từng chữ để mở nét viết trên Cảnh 01</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {lessonChars.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setStageIdx(0);
                      setPinnedId(item.id);
                      setHoveredId(item.id);
                      setActiveTab('chiet-tu');
                    }}
                    className="text-left p-3.5 rounded-2xl bg-[#FAF8F3]/90 border border-[#1A1613]/10 hover:border-[#9E2A2B]/45 hover:bg-white transition-all cursor-pointer group space-y-1"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="font-fzkai text-3xl text-[#1A1613] group-hover:text-[#9E2A2B] transition-colors">
                          {item.char}
                        </span>
                        <span className="text-sm font-bold text-[#1A1613]">{item.hanViet}</span>
                      </div>
                      <span className="text-[10px] text-[#1A1613]/45 font-mono">/{item.pinyin}/</span>
                    </div>
                    <p className="text-[11.5px] text-[#1A1613]/75 line-clamp-2 leading-relaxed">
                      {renderWithLargeHanzi(item.shortMeaning)}
                    </p>
                  </button>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-[#FCF9F0] border border-[#D4A030]/35 text-xs sm:text-[13.5px] leading-relaxed text-[#1A1613]/85">
                <strong className="text-[#7A5928]">Thực hành sau buổi học:</strong>{' '}
                {renderWithLargeHanzi(currentLesson.practiceTip)}
              </div>
            </div>
          </div>
        )}

        {/* ═══════════════ CẢNH 05: KHO TỪ ĐIỂN THIỀU CHỬU (9.897 CHỮ HÁN 1942) ═══════════════ */}
        {stageIdx === 4 && (
          <div
            key="stage-4-dict"
            className="stage-enter w-full max-w-5xl h-[75vh] flex flex-col gap-3 py-2"
          >
            {/* Header & Thanh tìm kiếm */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1A1613]/10 pb-3 shrink-0">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#9E2A2B] font-bold">
                  Hán Việt Tự Điển · Cụ Thiều Chửu Nguyễn Hữu Kha (1942)
                </p>
                <h2 className="text-base sm:text-lg font-bold text-[#1A1613]">
                  Tra Cứu {dictTotalEntries.toLocaleString('vi-VN')} Chữ Hán Theo Âm – Hình – Bộ Thủ
                </h2>
              </div>

              <div className="flex items-center gap-1.5 bg-[#FAF8F3] p-1 rounded-full border border-[#1A1613]/10 self-start">
                <button
                  type="button"
                  onClick={() => setDictMode('text')}
                  className={`px-3 py-1 rounded-full text-xs cursor-pointer transition-all ${
                    dictMode === 'text' ? 'bg-[#9E2A2B] text-white font-bold' : 'text-[#1A1613]/70'
                  }`}
                >
                  Tìm Chữ / Âm / Nghĩa
                </button>
                <button
                  type="button"
                  onClick={() => setDictMode('radical')}
                  className={`px-3 py-1 rounded-full text-xs cursor-pointer transition-all ${
                    dictMode === 'radical' ? 'bg-[#9E2A2B] text-white font-bold' : 'text-[#1A1613]/70'
                  }`}
                >
                  Tra Theo 214 Bộ Thủ
                </button>
              </div>
            </div>

            {/* Ô nhập tìm kiếm hoặc lưới chọn Bộ Thủ */}
            <div className="shrink-0 space-y-2">
              {dictMode === 'text' ? (
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative flex-1 min-w-[220px]">
                    <Search className="w-4 h-4 text-[#1A1613]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={dictQuery}
                      onChange={(e) => setDictQuery(e.target.value)}
                      placeholder="Nhập chữ Hán (漢), âm Hán-Việt (thuan, bút, quốc) hoặc nghĩa tiếng Việt (gấu, đòn xóc)..."
                      className="w-full pl-9 pr-8 py-2 rounded-xl bg-[#FAF8F3] border border-[#1A1613]/15 text-xs sm:text-sm focus:outline-none focus:border-[#9E2A2B]"
                    />
                    {dictQuery && (
                      <button
                        type="button"
                        onClick={() => setDictQuery('')}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#1A1613]/40 hover:text-[#9E2A2B] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5 text-[11px]">
                    {['漢', '儒', '喃', '筆順', '國', '永', '風', '烏', '孝', '將'].map((quick) => (
                      <button
                        key={quick}
                        type="button"
                        onClick={() => setDictQuery(quick)}
                        className="px-2.5 py-1 rounded-lg bg-[#FAF8F3] border border-[#1A1613]/10 font-fzkai text-base text-[#9E2A2B] hover:border-[#9E2A2B] cursor-pointer"
                      >
                        {quick}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                    {POPULAR_KANGXI_RADICALS.map((r) => (
                      <button
                        key={r.rad}
                        type="button"
                        onClick={() => {
                          setDictRadNum(r.rad);
                          setDictResStrokes('');
                        }}
                        className={`px-2.5 py-1 rounded-xl border text-[11px] whitespace-nowrap cursor-pointer transition-all flex items-center gap-1 ${
                          dictRadNum === r.rad
                            ? 'bg-[#9E2A2B] text-white border-[#9E2A2B] font-bold'
                            : 'bg-[#FAF8F3] border-[#1A1613]/10 text-[#1A1613] hover:border-[#9E2A2B]/40'
                        }`}
                      >
                        <span className="font-fzkai text-base leading-none">{r.symbol}</span>
                        <span>
                          {r.rad}.{r.hanViet}
                        </span>
                      </button>
                    ))}
                  </div>
                  {dictAvailableRes.length > 0 && (
                    <div className="flex items-center gap-1.5 overflow-x-auto text-[11px]">
                      <span className="text-[#7A5928] font-bold shrink-0">Số nét phụ:</span>
                      <button
                        type="button"
                        onClick={() => setDictResStrokes('')}
                        className={`px-2 py-0.5 rounded-full border cursor-pointer ${
                          dictResStrokes === ''
                            ? 'bg-[#7A5928] text-white border-[#7A5928] font-bold'
                            : 'bg-white border-[#1A1613]/15'
                        }`}
                      >
                        Tất cả
                      </button>
                      {dictAvailableRes.slice(0, 18).map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setDictResStrokes(String(n))}
                          className={`px-2 py-0.5 rounded-full border cursor-pointer ${
                            dictResStrokes === String(n)
                              ? 'bg-[#9E2A2B] text-white border-[#9E2A2B] font-bold'
                              : 'bg-white border-[#1A1613]/15 hover:border-[#9E2A2B]'
                          }`}
                        >
                          +{n}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Khu vực Kết quả + Chi tiết chữ Hán */}
            <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-4">
              <div
                data-inner-scroll="true"
                className="md:col-span-5 overflow-y-auto pr-1 space-y-1.5 border border-[#1A1613]/10 rounded-2xl p-2.5 bg-[#FAF8F3]/60"
              >
                {dictLoading ? (
                  <p className="text-xs text-[#1A1613]/50 p-4 text-center">Đang tra từ điển Thiều Chửu...</p>
                ) : dictResults.length === 0 ? (
                  <p className="text-xs text-[#1A1613]/60 p-4 text-center">
                    Chưa tìm thấy mục từ phù hợp. Hãy thử nhập chữ Hán, âm Hán-Việt khác hoặc chuyển tab Bộ thủ.
                  </p>
                ) : (
                  dictResults.map((entry) => {
                    const isPicked = dictSelectedChar?.c === entry.c;
                    return (
                      <button
                        key={entry.c}
                        type="button"
                        onClick={() => setDictSelectedChar(entry)}
                        className={`w-full text-left px-3 py-2 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                          isPicked
                            ? 'bg-white border-[#9E2A2B] shadow-xs'
                            : 'bg-white/75 border-transparent hover:border-[#1A1613]/15'
                        }`}
                      >
                        <span className="font-fzkai text-3xl text-[#9E2A2B] leading-none shrink-0 pt-0.5">
                          {entry.c}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-xs font-bold text-[#1A1613] uppercase">
                              {entry.r.join(' · ')}
                            </span>
                            {typeof entry.rad === 'number' && (
                              <span className="text-[10px] text-[#7A5928]">
                                Bộ {entry.rad}
                                {typeof entry.res === 'number' ? `+${entry.res}` : ''}
                              </span>
                            )}
                          </div>
                          <p className="text-[11.5px] text-[#1A1613]/75 line-clamp-1">
                            {entry.s[0] || ''}
                          </p>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>

              <div
                data-inner-scroll="true"
                className="md:col-span-7 overflow-y-auto border border-[#1A1613]/12 rounded-2xl p-4 sm:p-5 bg-white shadow-xs"
              >
                {dictSelectedChar ? (
                  <div className="space-y-4">
                    <div className="flex items-start gap-4 border-b border-[#1A1613]/10 pb-4">
                      <HanziStrokeAnimator char={dictSelectedChar.c} sizeClass="w-24 h-24" />
                      <div className="flex-1 space-y-1.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <div className="flex items-baseline gap-2.5 flex-wrap">
                            <h3 className="text-xl sm:text-2xl font-bold text-[#1A1613] uppercase">
                              {dictSelectedChar.r.join(' | ')}
                            </h3>
                            {dictSelectedChar.p && (
                              <span className="text-xs font-mono text-[#1A1613]/50">/{dictSelectedChar.p}/</span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => handleSpeak(dictSelectedChar.c)}
                            className="p-1.5 rounded-full text-[#1A1613]/55 hover:text-[#9E2A2B] hover:bg-[#1A1613]/5 cursor-pointer"
                            title="Nghe phát âm"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-2 text-[11px] text-[#7A5928]">
                          {typeof dictSelectedChar.rad === 'number' && (
                            <span className="px-2.5 py-0.5 rounded-full bg-[#FAF8F3] border border-[#1A1613]/10 font-semibold">
                              Bộ {dictSelectedChar.rad} (Khang Hi)
                              {typeof dictSelectedChar.res === 'number' ? ` + ${dictSelectedChar.res} nét phụ` : ''}
                            </span>
                          )}
                          {dictSelectedChar.st && (
                            <span className="px-2.5 py-0.5 rounded-full bg-[#FAF8F3] border border-[#1A1613]/10">
                              Tổng {dictSelectedChar.st} nét
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#9E2A2B]">
                        Toàn Văn Giảng Nghĩa (Thiều Chửu 1942)
                      </div>
                      <ul className="space-y-2 text-xs sm:text-[13.5px] leading-relaxed text-[#1A1613]/85">
                        {dictSelectedChar.s.map((sense, si) => (
                          <li key={si} className="p-2.5 rounded-xl bg-[#FAF8F3]/75 border border-[#1A1613]/8">
                            {renderWithLargeHanzi(sense)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-[#1A1613]/50 text-center py-10">Chọn một chữ bên trái để xem chi tiết.</p>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ── THANH CHẤM DỌC BÊN PHẢI ── */}
      <aside className="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 flex flex-col items-end gap-2.5">
        {STAGES.map((st, idx) => {
          const isCurrent = idx === stageIdx;
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => goToStage(idx)}
              className="group flex items-center gap-2 py-0.5 cursor-pointer outline-none"
              aria-label={`Chuyển đến ${st.label}`}
            >
              <span
                className={`text-[10px] tracking-wider transition-all duration-300 hidden sm:inline ${
                  isCurrent
                    ? 'text-[#9E2A2B] font-bold opacity-100'
                    : 'text-[#1A1613]/45 opacity-0 group-hover:opacity-100'
                }`}
              >
                {st.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isCurrent
                    ? 'w-2 h-6 bg-[#9E2A2B]'
                    : 'w-1.5 h-1.5 bg-[#1A1613]/25 group-hover:bg-[#1A1613]/60'
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* ── CHÂN TRANG SIÊU GỌN ── */}
      <footer className="relative z-30 pb-3 pt-1 flex items-center justify-center gap-4 shrink-0">
        {stageIdx > 0 && (
          <button
            type="button"
            onClick={() => goToStage(stageIdx - 1)}
            className="p-1 text-[#1A1613]/35 hover:text-[#9E2A2B] transition-colors cursor-pointer"
            aria-label="Mục trước"
          >
            <ChevronUp className="w-4 h-4" />
          </button>
        )}
        <span className="text-[11px] text-[#1A1613]/45 tracking-wider">
          {STAGES[stageIdx].label}{' '}
          <span className="hidden sm:inline text-[#7A5928]/75">· Bản học tập đang chờ hiệu đính chuyên môn</span>
        </span>
        {stageIdx < STAGES.length - 1 && (
          <button
            type="button"
            onClick={() => goToStage(stageIdx + 1)}
            className="p-1 text-[#1A1613]/35 hover:text-[#9E2A2B] transition-colors cursor-pointer"
            aria-label="Mục tiếp theo"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        )}
      </footer>

      {/* ── MODAL MỤC LỤC TOÀN KHÓA 16 BÀI (KHÔNG BAO GIỜ BỊ MẤT MENU) ── */}
      {showLessonMenu && (
        <div
          className="fixed inset-0 z-[260] bg-[#1A1613]/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowLessonMenu(false)}
        >
          <div
            className="w-full max-w-4xl max-h-[85vh] bg-white rounded-2xl border border-[#1A1613]/15 shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-[#1A1613]/10 flex items-center justify-between bg-[#FAF8F3]">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#9E2A2B]">
                  Mục Lục Toàn Khóa ({NHAP_MON_LESSONS.length} Bài Nhập Môn Hán Nôm &amp; Chiết Tự)
                </h3>
                <p className="text-xs text-[#1A1613]/65">
                  Chọn nhanh bất kỳ bài học nào — mỗi chữ đều tự động nối với Mộc Bản Cảnh Sách &amp; Sơ Đẳng Phật Học
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowLessonMenu(false)}
                className="p-1.5 rounded-full hover:bg-[#1A1613]/10 text-[#1A1613]/60 cursor-pointer"
                aria-label="Đóng mục lục"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 sm:p-5 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {NHAP_MON_LESSONS.map((ls, idx) => {
                const isCur = idx === lessonIdx;
                return (
                  <button
                    key={ls.id}
                    type="button"
                    onClick={() => {
                      selectLesson(idx);
                      setShowLessonMenu(false);
                    }}
                    className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer space-y-1 ${
                      isCur
                        ? 'bg-[#9E2A2B] text-white border-[#9E2A2B] shadow-md'
                        : 'bg-[#FAF8F3]/70 border-[#1A1613]/10 text-[#1A1613] hover:border-[#9E2A2B]/50 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[11px] font-bold uppercase tracking-wider ${isCur ? 'text-[#FFE5A3]' : 'text-[#9E2A2B]'}`}>
                        {ls.code} · {ls.chars.length} mục chữ
                      </span>
                      <span className={`font-fzkai text-lg leading-none ${isCur ? 'text-white' : 'text-[#7A5928]'}`}>
                        {ls.sealLeft}{ls.sealRight}
                      </span>
                    </div>
                    <div className="text-xs sm:text-[13px] font-bold line-clamp-1">{ls.shortTitle}</div>
                    <div className={`font-fzkai text-sm truncate ${isCur ? 'text-white/90' : 'text-[#9E2A2B]/85'}`}>
                      {ls.headerCalligraphy}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL BÀI CA 214 BỘ THỦ ── */}
      {showPoemModal && (
        <div
          className="fixed inset-0 z-[260] bg-[#1A1613]/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowPoemModal(false)}
        >
          <div
            className="w-full max-w-3xl max-h-[82vh] bg-white rounded-2xl border border-[#1A1613]/15 shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-[#1A1613]/10 flex items-center justify-between bg-[#FAF8F3]">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#9E2A2B]">Bài Ca 214 Bộ Thủ Chữ Hán (Lục Bát Dễ Thuộc)</h3>
                <p className="text-xs text-[#1A1613]/65">
                  Nền tảng nhận diện mặt chữ &amp; tra Từ điển Thiều Chửu cho học viên Sơ cấp
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPoemModal(false)}
                className="p-1.5 rounded-full hover:bg-[#1A1613]/10 text-[#1A1613]/60 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto space-y-5">
              {POEM_214_STANZAS.map((stanza) => (
                <div key={stanza.index} className="space-y-2 border-b border-[#1A1613]/8 pb-4 last:border-0">
                  <h4 className="text-xs sm:text-sm font-bold text-[#7A5928] uppercase tracking-wider">
                    {stanza.title}
                  </h4>
                  <div className="space-y-1 text-xs sm:text-[14px] text-[#1A1613]/88 leading-loose">
                    {stanza.lines.map((ln) => (
                      <p key={ln.lineNumber}>{renderWithLargeHanzi(ln.text)}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
