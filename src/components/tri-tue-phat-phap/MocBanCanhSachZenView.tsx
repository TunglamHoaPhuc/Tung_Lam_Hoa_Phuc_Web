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
  Eye,
  EyeOff,
  X,
  Sparkles,
} from 'lucide-react';
import {
  MOC_BAN_LESSONS,
  MOC_BAN_FOUNDATION,
  HANZI_BEGINNER_DICT,
  type CanhSachLesson,
  type HanziBeginnerEntry,
} from '@/data/moc-ban-canh-sach-data';
import { HANZI_HVDIC_META, type HanziStructuralMeta } from '@/data/hanzi-hvdic-meta';
import { HANZI_COMPONENT_DICT, type HanziComponentDetail } from '@/data/hanzi-components-data';
import { getSoDangVocabForChar } from '@/data/so-dang-phat-hoc-data';
import { getSoDangOccurrencesForChar } from '@/data/cross-text-concordance';
import { POEM_214_STANZAS, getRadicalPoemRef } from '@/data/bo-thu-214-data';

interface StrokeData {
  strokes: string[];
  medians: number[][][];
}

const strokeCache = new Map<string, StrokeData>();

const STAGES = [
  { id: 'thu-phap', code: '01', label: 'Thư Pháp & Học Chữ' },
  { id: 'doi-chieu', code: '02', label: 'Đối Chiếu Hán – Nôm' },
  { id: 'doc-hieu', code: '03', label: 'Đọc Hiểu & Đại Ý' },
  { id: 'thuc-hanh', code: '04', label: 'Thực Hành Mộc Bản' },
  { id: 'on-tap', code: '05', label: 'Bài Học & Ôn Chữ' },
] as const;

const CJK_REGEX = /[\u3400-\u9FFF\uF900-\uFAFF]/;
const INLINE_CJK_SPLIT = /([\u2E80-\u2FDF\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]+)/g;
const INLINE_CJK_TEST = /[\u2E80-\u2FDF\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]/;

/** Tự động phóng to & chuyển sang font Khải thư sắc nét cho mọi chữ Hán / bộ thủ nằm xen trong câu chú thích tiếng Việt */
function renderWithLargeHanzi(
  text?: string,
  hanziCls = 'font-fzkai text-[19px] sm:text-[21px] text-[#9E2A2B] font-normal mx-[1px] leading-snug align-[-0.06em]'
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

const IDS_LAYOUT_LABELS: Record<string, string> = {
  '⿰': 'Trái – Phải',
  '⿱': 'Trên – Dưới',
  '⿲': 'Trái – Giữa – Phải',
  '⿳': 'Trên – Giữa – Dưới',
  '⿴': 'Bao quanh 4 phía',
  '⿵': 'Bao trên & 2 bên',
  '⿶': 'Bao dưới & 2 bên',
  '⿷': 'Bao trái, trên & dưới',
  '⿸': 'Bao trên – trái',
  '⿹': 'Bao trên – phải',
  '⿺': 'Bao trái – dưới',
  '⿻': 'Xuyên chéo nhau',
};

/** Chuyển chuỗi IDS (vd: "⿱⿰丯刀大", "⿰皀旡") thành nhãn bố cục tiếng Việt + công thức ghép sạch, không bao giờ hiện ô vuông lỗi font */
function formatIdsDisplay(ids?: string): { layout: string; formula: string } | null {
  if (!ids) return null;
  const tokens = Array.from(ids);
  const firstOp = tokens.find((t) => IDS_LAYOUT_LABELS[t]);
  const layout = firstOp ? IDS_LAYOUT_LABELS[firstOp] : 'Ghép bộ phận';

  // Đệ quy chuyển cây IDS thành biểu thức ngoặc gọn đẹp (vd: "(丯 + 刀) + 大")
  let pos = 0;
  function parseNode(): string {
    if (pos >= tokens.length) return '';
    const t = tokens[pos++];
    if (t === '⿲' || t === '⿳') {
      const a = parseNode();
      const b = parseNode();
      const c = parseNode();
      return [a, b, c].filter(Boolean).join(' + ');
    }
    if (IDS_LAYOUT_LABELS[t]) {
      const a = parseNode();
      const b = parseNode();
      if (!a) return b;
      if (!b) return a;
      const left = a.includes(' + ') ? `(${a})` : a;
      const right = b.includes(' + ') ? `(${b})` : b;
      return `${left} + ${right}`;
    }
    return t;
  }

  const parsed = parseNode();
  const fallbackParts = tokens.filter((t) => !IDS_LAYOUT_LABELS[t] && !/[？?①-⑨]/.test(t));
  const formula = parsed || fallbackParts.join(' + ');
  if (!formula) return null;
  return { layout, formula };
}

function medianToPath(points: number[][]): string {
  if (!points || points.length === 0) return '';
  return points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ');
}

function HanziStrokeAnimator({ char }: { char: string }) {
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
        if (!res.ok) throw new Error('Stroke data unavailable');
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
    }, 520);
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
      <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-[#FAF8F3] border border-[#1A1613]/10 overflow-hidden flex items-center justify-center">
        {/* Khung điền tự cách mờ chuẩn luyện viết */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none opacity-25">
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
                const clipId = `mbclip-${char.codePointAt(0)}-${playKey}-${i}`;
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
        <div className="flex items-center gap-2 text-[10px] text-[#1A1613]/55">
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

/** Tách các câu chữ Hán của đoạn hiện tại thành tối đa 5 cột dọc thanh thoát (mỗi cột tối đa ~10–11 chữ Hán) */
function buildVerticalColumns(lines: string[]): { char: string; globalIdx: number; lineText: string }[][] {
  // Gom toàn bộ câu thành các nhóm cột tự nhiên theo từng câu ngắn, tự ngắt cân đối nếu câu quá dài
  const cols: { char: string; globalIdx: number; lineText: string }[][] = [];
  let runningIdx = 0;

  for (const rawLine of lines) {
    // Tách theo dấu câu lớn (。 ， ：) để mỗi cột dọc ngắn gọn như rèm chữ dưới mái chùa
    const clauses = rawLine
      .split(/(?<=[。，：；！？])/)
      .map((s) => s.trim())
      .filter(Boolean);

    for (const clause of clauses) {
      const chars = Array.from(clause).filter((ch) => CJK_REGEX.test(ch));
      if (chars.length === 0) continue;

      // Nếu cột trước còn ngắn (<=4 chữ) và ghép vào <=9 chữ thì gộp cho đẹp dáng cột
      const lastCol = cols[cols.length - 1];
      if (lastCol && lastCol.length <= 4 && lastCol.length + chars.length <= 9) {
        for (const ch of chars) {
          lastCol.push({ char: ch, globalIdx: runningIdx++, lineText: rawLine });
        }
      } else if (chars.length <= 11) {
        // Câu tới 10–11 chữ (như 南無常精進菩薩摩訶薩) giữ nguyên trọn 1 cột dọc, không cắt lẻ chữ cuối
        cols.push(chars.map((ch) => ({ char: ch, globalIdx: runningIdx++, lineText: rawLine })));
      } else {
        const numChunks = Math.ceil(chars.length / 9);
        const chunkSize = Math.ceil(chars.length / numChunks);
        for (let start = 0; start < chars.length; start += chunkSize) {
          const slice = chars.slice(start, start + chunkSize);
          cols.push(slice.map((ch) => ({ char: ch, globalIdx: runningIdx++, lineText: rawLine })));
        }
      }
    }
  }

  return cols;
}

export function MocBanCanhSachZenView() {
  const [lessonId, setLessonId] = useState<string>(MOC_BAN_LESSONS[0].id);
  const [segmentIdx, setSegmentIdx] = useState<number>(0);
  const [stageIdx, setStageIdx] = useState<number>(0);
  const [revealedCount, setRevealedCount] = useState<number>(0);

  // Chữ đang rê chuột hoặc ghim
  const [hoveredChar, setHoveredChar] = useState<{ char: string; lineText: string } | null>(null);
  const [pinnedChar, setPinnedChar] = useState<{ char: string; lineText: string } | null>(null);
  const [activeCardTab, setActiveCardTab] = useState<'chiet-tu' | 'ghi-nho'>('chiet-tu');
  const [masteredChars, setMasteredChars] = useState<string[]>([]);
  const [recallFeedback, setRecallFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [pickedOption, setPickedOption] = useState<number | null>(null);

  // Chế độ Ngày Trai (Hán) vs Ngày Thường (Nôm) vs Song Hành + Tự Ôn (ẩn phiên âm)
  const [compareMode, setCompareMode] = useState<'song-hanh' | 'ngay-trai' | 'ngay-thuong'>('song-hanh');
  const [isSelfTestBlind, setIsSelfTestBlind] = useState<boolean>(false);
  const [revealedBlindIds, setRevealedBlindIds] = useState<string[]>([]);

  // Dropdown mục lục bài, Modal Bài thơ 214 bộ thủ & Hộp học Thành phần nội bộ (hỗ trợ đào sâu nhiều tầng)
  const [isLessonMenuOpen, setIsLessonMenuOpen] = useState<boolean>(false);
  const [poemModalStanza, setPoemModalStanza] = useState<{ stanzaIndex: number; highlightLine?: number } | null>(null);
  const [componentModalStack, setComponentModalStack] = useState<string[]>([]);

  const activeComponentSymbol =
    componentModalStack.length > 0 ? componentModalStack[componentModalStack.length - 1] : null;
  const activeComponentDetail: HanziComponentDetail | null = activeComponentSymbol
    ? HANZI_COMPONENT_DICT[activeComponentSymbol] || null
    : null;

  const openComponentModal = (symbol: string) => {
    if (activeTarget) setPinnedChar(activeTarget);
    setComponentModalStack((prev) => (prev[prev.length - 1] === symbol ? prev : [...prev, symbol]));
  };

  const jumpToLessonChar = (targetChar: string) => {
    for (const l of MOC_BAN_LESSONS) {
      const segIndex = l.segments.findIndex((s) => s.chuHan.some((ln) => ln.includes(targetChar)));
      if (segIndex >= 0) {
        const matchedLine = l.segments[segIndex].chuHan.find((ln) => ln.includes(targetChar)) || targetChar;
        setLessonId(l.id);
        setSegmentIdx(segIndex);
        setColPage(0);
        setStageIdx(0);
        setPinnedChar({ char: targetChar, lineText: matchedLine });
        setHoveredChar({ char: targetChar, lineText: matchedLine });
        setActiveCardTab('chiet-tu');
        setComponentModalStack([]);
        return;
      }
    }
    setComponentModalStack([]);
  };

  const revealTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hoverCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wheelLockRef = useRef<number>(0);
  const touchStartYRef = useRef<number | null>(null);

  const lesson: CanhSachLesson = useMemo(
    () => MOC_BAN_LESSONS.find((l) => l.id === lessonId) || MOC_BAN_LESSONS[0],
    [lessonId]
  );

  const currentSegment = lesson.segments[segmentIdx] || lesson.segments[0];

  // Các cột chữ Hán của đoạn hiện tại (giới hạn hiển thị theo trang cột nếu đoạn rất dài, tối đa 5 cột/màn cho luôn thoáng)
  const allCols = useMemo(() => buildVerticalColumns(currentSegment.chuHan), [currentSegment]);
  const [colPage, setColPage] = useState<number>(0);
  const COLS_PER_VIEW = 5;
  const totalColPages = Math.max(1, Math.ceil(allCols.length / COLS_PER_VIEW));
  const visibleCols = useMemo(
    () => allCols.slice(colPage * COLS_PER_VIEW, colPage * COLS_PER_VIEW + COLS_PER_VIEW),
    [allCols, colPage]
  );

  const totalVisibleChars = useMemo(
    () => visibleCols.reduce((sum, col) => sum + col.length, 0),
    [visibleCols]
  );

  const activeTarget = pinnedChar || hoveredChar;
  const activeEntry: HanziBeginnerEntry | null = activeTarget
    ? HANZI_BEGINNER_DICT[activeTarget.char] || null
    : null;
  const activeStructMeta: HanziStructuralMeta | null = activeTarget
    ? HANZI_HVDIC_META[activeTarget.char] || null
    : null;
  const activeSoDangVocab = useMemo(
    () => (activeTarget ? getSoDangVocabForChar(activeTarget.char) : null),
    [activeTarget]
  );
  const activeSoDangOccurrences = useMemo(
    () => (activeTarget ? getSoDangOccurrencesForChar(activeTarget.char, 4) : null),
    [activeTarget]
  );

  // Hỗ trợ liên kết ngược từ Sơ Đẳng & Nhập Môn Hán Nôm (?bai=chung-chuc-canh-sach&seg=1&char=心)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const reqLesson = params.get('bai');
    const reqSeg = params.get('seg');
    const reqChar = params.get('char');

    const targetLesson = reqLesson ? MOC_BAN_LESSONS.find((l) => l.id === reqLesson) : undefined;
    if (targetLesson) {
      setLessonId(targetLesson.id);
      const segNum = reqSeg ? Math.max(0, Math.min(targetLesson.segments.length - 1, parseInt(reqSeg, 10) - 1)) : 0;
      const validSegIdx = Number.isNaN(segNum) ? 0 : segNum;
      setSegmentIdx(validSegIdx);
      setColPage(0);
      if (reqChar) {
        const segLines = targetLesson.segments[validSegIdx]?.chuHan || [];
        const matchedLine = segLines.find((ln) => ln.includes(reqChar)) || reqChar;
        setPinnedChar({ char: reqChar, lineText: matchedLine });
        setHoveredChar({ char: reqChar, lineText: matchedLine });
        setActiveCardTab('chiet-tu');
      }
    }
  }, []);

  // Các chữ có trong từ điển chiết tự thuộc bài hiện tại (cho Cảnh 05 ôn tập)
  const lessonKeyEntries = useMemo(() => {
    const found: HanziBeginnerEntry[] = [];
    const seen = new Set<string>();
    for (const seg of lesson.segments) {
      for (const line of seg.chuHan) {
        for (const ch of Array.from(line)) {
          if (HANZI_BEGINNER_DICT[ch] && !seen.has(ch)) {
            seen.add(ch);
            found.push(HANZI_BEGINNER_DICT[ch]);
          }
        }
      }
    }
    return found;
  }, [lesson]);

  const startRevealSequence = useCallback((count: number) => {
    if (revealTimerRef.current) clearInterval(revealTimerRef.current);
    setRevealedCount(0);
    if (count <= 0) return;
    let step = 0;
    const intervalMs = count > 24 ? 90 : count > 14 ? 140 : 220;
    revealTimerRef.current = setInterval(() => {
      step += 1;
      setRevealedCount(step);
      if (step >= count && revealTimerRef.current) {
        clearInterval(revealTimerRef.current);
      }
    }, intervalMs);
  }, []);

  useEffect(() => {
    startRevealSequence(totalVisibleChars);
    return () => {
      if (revealTimerRef.current) clearInterval(revealTimerRef.current);
    };
  }, [totalVisibleChars, lessonId, segmentIdx, colPage, startRevealSequence]);

  useEffect(() => {
    return () => {
      if (hoverCloseTimerRef.current) clearTimeout(hoverCloseTimerRef.current);
    };
  }, []);

  const goToStage = useCallback((next: number) => {
    const clamped = Math.max(0, Math.min(STAGES.length - 1, next));
    setStageIdx(clamped);
    if (clamped !== 0) {
      setHoveredChar(null);
      setPinnedChar(null);
    }
  }, []);

  const handleSelectLesson = (id: string) => {
    setLessonId(id);
    setSegmentIdx(0);
    setColPage(0);
    setHoveredChar(null);
    setPinnedChar(null);
    setRevealedBlindIds([]);
    setIsLessonMenuOpen(false);
  };

  // Lăn chuột / phím mũi tên chuyển cảnh ngay trên 1 trang
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (poemModalStanza || isLessonMenuOpen || componentModalStack.length > 0) return;

      const target = e.target as HTMLElement | null;
      const scrollable = target?.closest('[data-inner-scroll="true"]') as HTMLElement | null;
      if (scrollable && scrollable.scrollHeight > scrollable.clientHeight + 4) {
        const atTop = scrollable.scrollTop <= 2;
        const atBottom = scrollable.scrollTop + scrollable.clientHeight >= scrollable.scrollHeight - 2;
        if ((e.deltaY < 0 && !atTop) || (e.deltaY > 0 && !atBottom)) {
          return;
        }
      }

      if (Math.abs(e.deltaY) < 22) return;
      const now = Date.now();
      if (now - wheelLockRef.current < 680) return;

      wheelLockRef.current = now;
      if (e.deltaY > 0) {
        setStageIdx((prev) => {
          const next = Math.min(STAGES.length - 1, prev + 1);
          if (next !== 0) {
            setHoveredChar(null);
            setPinnedChar(null);
          }
          return next;
        });
      } else {
        setStageIdx((prev) => Math.max(0, prev - 1));
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (poemModalStanza) {
        if (e.key === 'Escape') setPoemModalStanza(null);
        return;
      }
      if (componentModalStack.length > 0) {
        if (e.key === 'Escape') setComponentModalStack((prev) => prev.slice(0, -1));
        return;
      }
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
  }, [goToStage, stageIdx, poemModalStanza, isLessonMenuOpen, componentModalStack.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartYRef.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartYRef.current === null || poemModalStanza) return;
    const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
    const delta = touchStartYRef.current - endY;
    touchStartYRef.current = null;
    if (Math.abs(delta) < 55) return;
    if (delta > 0) goToStage(stageIdx + 1);
    else goToStage(stageIdx - 1);
  };

  const handleCharMouseEnter = (char: string, lineText: string) => {
    if (hoverCloseTimerRef.current) clearTimeout(hoverCloseTimerRef.current);
    if (!pinnedChar) {
      setHoveredChar({ char, lineText });
      setActiveCardTab('chiet-tu');
      setRecallFeedback('idle');
      setPickedOption(null);
    }
  };

  const handleCharMouseLeave = () => {
    if (pinnedChar) return;
    hoverCloseTimerRef.current = setTimeout(() => {
      setHoveredChar(null);
    }, 260);
  };

  const handlePanelMouseEnter = () => {
    if (hoverCloseTimerRef.current) clearTimeout(hoverCloseTimerRef.current);
  };

  const handlePanelMouseLeave = () => {
    if (pinnedChar) return;
    hoverCloseTimerRef.current = setTimeout(() => {
      setHoveredChar(null);
    }, 220);
  };

  const handleCharClick = (char: string, lineText: string) => {
    if (pinnedChar?.char === char) {
      setPinnedChar(null);
    } else {
      setPinnedChar({ char, lineText });
      setHoveredChar({ char, lineText });
      setActiveCardTab('chiet-tu');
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
    if (!activeEntry || activeEntry.recallCorrectIdx === undefined) return;
    setPickedOption(idx);
    if (idx === activeEntry.recallCorrectIdx) {
      setRecallFeedback('correct');
      if (!masteredChars.includes(activeEntry.char)) {
        setMasteredChars((prev) => [...prev, activeEntry.char]);
      }
    } else {
      setRecallFeedback('wrong');
    }
  };

  // Tính chỉ số hiển thị cục bộ trong trang cột hiện tại để chạy hiệu ứng rơi tuần tự
  let localCounter = 0;

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-[200] h-screen w-screen overflow-hidden bg-white text-[#1A1613] selection:bg-[#9E2A2B] selection:text-white flex flex-col justify-between"
      style={{ fontFamily: "'UTM Avo', sans-serif" }}
    >
      {/* Font Khải thư Phồn thể chuẩn cho người học chữ Hán */}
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
            text-shadow: 0 0 15px rgba(196, 138, 36, 0.88), 0 0 30px rgba(158, 42, 43, 0.28);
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
          animation: drawStrokePath 0.48s ease-out forwards;
        }
        @keyframes stageReveal {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .stage-enter {
          animation: stageReveal 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      {/* ── MÁI CHÙA BỀ THẾ GÓC PHẢI TRÊN & TAN MỜ DẦN VÀO NỀN TRẮNG ── */}
      <div
        className={`pointer-events-none select-none fixed -top-2 sm:-top-4 right-0 z-10 transition-all duration-700 ease-out ${
          stageIdx === 0
            ? 'w-[100vw] sm:w-[84vw] lg:w-[74vw] xl:w-[66vw] max-w-[1080px] opacity-95 scale-100'
            : 'w-[82vw] sm:w-[62vw] lg:w-[50vw] max-w-[740px] opacity-22 scale-95'
        }`}
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 50%, rgba(0,0,0,0.4) 72%, rgba(0,0,0,0) 93%)',
          maskImage:
            'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 50%, rgba(0,0,0,0.4) 72%, rgba(0,0,0,0) 93%)',
        }}
      >
        <img
          src="/assets/mai-chua-chay-chu-han.webp"
          alt="Mái chùa Tùng Lâm Hòa Phúc"
          className="w-full h-auto object-contain object-right-top block"
        />
      </div>

      {/* ── THANH TRÊN TỐI GIẢN: QUAY LẠI · CHỌN BÀI TRONG CUỐN SÁCH · THƠ 214 BỘ THỦ ── */}
      <header className="relative z-40 w-full max-w-7xl mx-auto px-4 sm:px-8 pt-4 pb-2 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/tri-tue-phat-phap"
            className="inline-flex items-center gap-1.5 text-xs text-[#1A1613]/50 hover:text-[#9E2A2B] transition-colors shrink-0"
            title="Quay lại Trí Tuệ Phật Pháp"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Trí Tuệ Phật Pháp</span>
          </Link>

          <span className="text-[#1A1613]/20 hidden md:inline">/</span>

          {/* Bộ chọn 8 bài Mộc Bản – Cảnh Sách gọn gàng */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsLessonMenuOpen((v) => !v)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/85 backdrop-blur-sm border border-[#1A1613]/12 hover:border-[#9E2A2B]/45 text-xs font-semibold text-[#1A1613] transition-colors cursor-pointer max-w-[230px] sm:max-w-[360px]"
            >
              <span className="font-fzkai text-base sm:text-lg text-[#9E2A2B] shrink-0">{lesson.chuHanTitle.split('・')[0]}</span>
              <span className="truncate">{lesson.title}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#1A1613]/50 shrink-0 transition-transform ${
                  isLessonMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isLessonMenuOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsLessonMenuOpen(false)} />
                <div
                  data-inner-scroll="true"
                  className="absolute left-0 top-full mt-2 z-50 w-[300px] sm:w-[370px] max-h-[72vh] overflow-y-auto bg-white/98 backdrop-blur-md border border-[#1A1613]/12 rounded-2xl shadow-[0_20px_50px_rgba(26,22,19,0.14)] p-2.5 space-y-2"
                >
                  <div className="px-2.5 pt-1 pb-1.5 border-b border-[#1A1613]/8">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#9E2A2B] font-bold">
                      Những Điều Căn Bản Người Mới Xuất Gia
                    </p>
                    <p className="text-[11px] text-[#1A1613]/55">
                      Phần III · Mộc Bản – Cảnh Sách (Sách trang 64–88)
                    </p>
                  </div>

                  {(['sang', 'chieu', 'phap-khi'] as const).map((group) => {
                    const groupItems = MOC_BAN_LESSONS.filter((l) => l.session === group);
                    const groupLabel =
                      group === 'sang'
                        ? 'I. Buổi Sáng (Ngày Thường & Ngày Trai)'
                        : group === 'chieu'
                        ? 'II. Buổi Chiều (Ngày Thường & Ngày Trai)'
                        : 'III. Pháp Khí & Kệ Kích Kiền Chùy';
                    return (
                      <div key={group} className="space-y-1">
                        <div className="px-2.5 pt-1 text-[10px] font-bold uppercase tracking-wider text-[#7A5928]">
                          {groupLabel}
                        </div>
                        {groupItems.map((l) => {
                          const active = l.id === lesson.id;
                          return (
                            <button
                              key={l.id}
                              type="button"
                              onClick={() => handleSelectLesson(l.id)}
                              className={`w-full text-left px-3 py-2 rounded-xl transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                                active
                                  ? 'bg-[#1A1613] text-white'
                                  : 'hover:bg-[#FAF8F3] text-[#1A1613]/85'
                              }`}
                            >
                              <div className="min-w-0">
                                <div className="text-xs font-bold truncate">{l.title}</div>
                                {l.author && (
                                  <div
                                    className={`text-[10px] truncate ${
                                      active ? 'text-[#F7E3A3]/90' : 'text-[#7A5928]'
                                    }`}
                                  >
                                    {l.author}
                                  </div>
                                )}
                                <div className={`text-[10px] ${active ? 'text-white/60' : 'text-[#1A1613]/45'}`}>
                                  {l.bookPages.ngayTrai ? `Ngày trai: ${l.bookPages.ngayTrai}` : ''}
                                  {l.bookPages.ngayThuong && l.bookPages.ngayTrai ? ' · ' : ''}
                                  {l.bookPages.ngayThuong ? `${l.bookPages.ngayThuong}` : ''}
                                </div>
                              </div>
                              <span
                                className={`font-fzkai text-base sm:text-lg shrink-0 ${
                                  active ? 'text-[#F7E3A3]' : 'text-[#9E2A2B]'
                                }`}
                              >
                                {l.chuHanTitle.slice(0, 4)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          {lesson.author && (
            <span
              className="hidden xl:inline-block text-[11px] text-[#7A5928] bg-white/80 backdrop-blur-xs border border-[#D4A030]/25 rounded-full px-2.5 py-1 truncate max-w-[360px]"
              title={`Tác giả: ${lesson.author}`}
            >
              Tác giả: <strong className="font-semibold text-[#5A421D]">{lesson.author}</strong>
            </span>
          )}
          <span className="hidden md:inline-block text-[10.5px] italic text-[#7A5928] bg-[#FCF9F0]/90 border border-[#D4A030]/35 rounded-full px-2.5 py-0.5 whitespace-nowrap">
            Bản học tập đang chờ hiệu đính chuyên môn
          </span>
        </div>

        {/* Bên phải thanh trên */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setPoemModalStanza({ stanzaIndex: 1 })}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/80 border border-[#1A1613]/12 hover:border-[#9E2A2B]/45 text-[11px] font-semibold text-[#1A1613]/75 hover:text-[#9E2A2B] transition-colors cursor-pointer"
            title="Mở nhanh Bài ca 214 bộ thủ"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Thơ 214 bộ</span>
          </button>

          {stageIdx === 0 && (
            <button
              type="button"
              onClick={() => startRevealSequence(totalVisibleChars)}
              className="inline-flex items-center gap-1 text-xs text-[#1A1613]/45 hover:text-[#1A1613] transition-colors cursor-pointer"
              title="Thả chữ lại từ trên xuống"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}

          <span className="text-[11px] tracking-[0.18em] text-[#1A1613]/45 font-semibold">
            {STAGES[stageIdx].code} / 0{STAGES.length}
          </span>
        </div>
      </header>

      {/* ── SÂN KHẤU CHÍNH 1 MÀN HÌNH (LĂN CHUỘT ĐỔI CẢNH TẠI CHỖ) ── */}
      <main className="relative z-20 flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-center overflow-hidden">
        {/* ═══════════════ CẢNH 01: THƯ PHÁP CHỮ HÁN DƯỚI MÁI CHÙA + CHÚ THÍCH LỆCH TRÁI ═══════════════ */}
        {stageIdx === 0 && (
          <div
            key={`stage-0-${lesson.id}-${segmentIdx}-${colPage}`}
            className="stage-enter w-full h-full grid grid-cols-1 lg:grid-cols-12 items-stretch gap-4 lg:gap-6"
          >
            {/* NỬA TRÁI: TRỐNG HOÀN TOÀN — CHỈ HIỆN KHUNG HỌC CHỮ CHO NGƯỜI MỚI KHI RÊ / CHẠM CHỮ HÁN */}
            <div className="lg:col-span-6 order-2 lg:order-1 flex items-center justify-center lg:justify-start lg:pl-4 xl:pl-8 pb-4 lg:pb-0">
              <div
                onMouseEnter={handlePanelMouseEnter}
                onMouseLeave={handlePanelMouseLeave}
                className={`w-full max-w-[530px] transition-all duration-300 ${
                  activeTarget
                    ? 'opacity-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 translate-y-2 pointer-events-none'
                }`}
              >
                {activeTarget && (
                  <div
                    data-inner-scroll="true"
                    className="max-h-[72vh] overflow-y-auto bg-white/96 backdrop-blur-md border border-[#1A1613]/12 rounded-2xl p-5 shadow-[0_18px_50px_rgba(26,22,19,0.09)] space-y-4"
                  >
                    {/* Đầu thẻ: Viết từng nét một + Âm Hán Việt + Nút nghe & ghim */}
                    <div className="flex items-start gap-4 border-b border-[#1A1613]/8 pb-4">
                      <HanziStrokeAnimator char={activeTarget.char} />

                      <div className="flex-1 min-w-0 space-y-1.5 pt-0.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-baseline gap-2 flex-wrap">
                            <span className="font-fzkai text-2xl sm:text-[28px] text-[#9E2A2B] leading-none">
                              {activeTarget.char}
                            </span>
                            <h2 className="text-xl font-bold text-[#1A1613]">
                              {activeEntry ? activeEntry.hanViet : `Chữ ${activeTarget.char}`}
                            </h2>
                            {activeEntry && (
                              <span className="text-xs text-[#1A1613]/45 font-mono">/{activeEntry.pinyin}/</span>
                            )}
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleSpeak(activeTarget.char)}
                              className="p-1.5 rounded-full text-[#1A1613]/55 hover:text-[#9E2A2B] hover:bg-[#1A1613]/5 transition-colors cursor-pointer"
                              title="Nghe phát âm tiếng Hoa"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setPinnedChar(
                                  pinnedChar?.char === activeTarget.char ? null : activeTarget
                                )
                              }
                              className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                                pinnedChar?.char === activeTarget.char
                                  ? 'text-[#9E2A2B] bg-[#9E2A2B]/10'
                                  : 'text-[#1A1613]/40 hover:text-[#1A1613]'
                              }`}
                              title={pinnedChar?.char === activeTarget.char ? 'Bỏ ghim' : 'Ghim lại để đọc lâu'}
                            >
                              {pinnedChar?.char === activeTarget.char ? (
                                <PinOff className="w-3.5 h-3.5" />
                              ) : (
                                <Pin className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        </div>

                        <p className="text-sm font-semibold text-[#7A5928]">
                          {activeEntry
                            ? activeEntry.shortMeaning
                            : 'Xem thứ tự viết từng nét & nghe phát âm chuẩn'}
                        </p>

                        {/* Nhãn chuẩn hvdic: Bộ thủ chính · Tổng nét · Lục thư */}
                        {activeStructMeta && (
                          <div className="flex flex-wrap items-center gap-1.5 pt-0.5 text-[11px]">
                            {(() => {
                              const mainRef = getRadicalPoemRef(activeStructMeta.mainRadical);
                              return (
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (!mainRef) return;
                                    setPinnedChar(activeTarget);
                                    setPoemModalStanza({
                                      stanzaIndex: mainRef.stanzaIndex,
                                      highlightLine: mainRef.lineNumber,
                                    });
                                  }}
                                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#9E2A2B]/8 border border-[#9E2A2B]/25 text-[#9E2A2B] font-bold hover:bg-[#9E2A2B]/15 transition-colors cursor-pointer"
                                  title={
                                    mainRef
                                      ? `Bộ thủ chính — Khổ ${mainRef.stanzaIndex} · Câu ${mainRef.lineNumber}`
                                      : 'Bộ thủ chính'
                                  }
                                >
                                  <span>Bộ chính:</span>
                                  <span className="font-fzkai text-lg sm:text-[19px] leading-none">{activeStructMeta.mainRadical}</span>
                                  {mainRef && <span>({mainRef.hanViet})</span>}
                                </button>
                              );
                            })()}
                            {activeStructMeta.totalStrokes && (
                              <span className="px-2 py-0.5 rounded-full bg-[#FAF8F3] border border-[#1A1613]/10 text-[#1A1613]/75 font-semibold">
                                {activeStructMeta.totalStrokes} nét
                              </span>
                            )}
                            {activeStructMeta.lucThu && (
                              <span className="px-2 py-0.5 rounded-full bg-[#FAF8F3] border border-[#1A1613]/10 text-[#1A1613]/75">
                                {activeStructMeta.lucThu}
                              </span>
                            )}
                          </div>
                        )}

                        {activeEntry?.recallQuestion && (
                          <div className="flex items-center gap-4 pt-1.5 text-xs">
                            <button
                              type="button"
                              onClick={() => {
                                setPinnedChar(activeTarget);
                                setActiveCardTab('chiet-tu');
                              }}
                              className={`pb-1 border-b-2 transition-colors cursor-pointer ${
                                activeCardTab === 'chiet-tu'
                                  ? 'border-[#9E2A2B] text-[#9E2A2B] font-bold'
                                  : 'border-transparent text-[#1A1613]/50 hover:text-[#1A1613]'
                              }`}
                            >
                              Bộ thủ &amp; Mẹo nhớ
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setPinnedChar(activeTarget);
                                setActiveCardTab('ghi-nho');
                              }}
                              className={`pb-1 border-b-2 transition-colors cursor-pointer ${
                                activeCardTab === 'ghi-nho'
                                  ? 'border-[#9E2A2B] text-[#9E2A2B] font-bold'
                                  : 'border-transparent text-[#1A1613]/50 hover:text-[#1A1613]'
                              }`}
                            >
                              Ôn nhớ nhanh
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Thân thẻ: Chiết tự chuẩn hvdic.thivien.net + Bài Ca 214 Bộ Thủ */}
                    {activeEntry ? (
                      activeCardTab === 'chiet-tu' ? (
                        <div className="space-y-3.5 text-[12.5px] sm:text-[13.5px] leading-relaxed text-[#1A1613]/88">
                          {/* Cấu tạo hình thái chuẩn (hvdic / IDS) phân biệt rõ Bộ thủ 214 vs Chữ thành phần */}
                          {activeStructMeta && activeStructMeta.components.length > 0 ? (
                            <div className="space-y-2">
                              {(activeStructMeta.ids || activeStructMeta.semantic || activeStructMeta.phonetic) && (() => {
                                const idsInfo = formatIdsDisplay(activeStructMeta.ids);
                                return (
                                  <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#FAF8F3]/75 border border-[#1A1613]/8 text-xs text-[#1A1613]/75">
                                    {idsInfo && (
                                      <div className="flex items-center gap-2 flex-wrap">
                                        <span className="font-semibold text-[#1A1613]/60">Cấu trúc:</span>
                                        <span className="px-1.5 py-0.5 rounded bg-white border border-[#1A1613]/10 text-[11px] font-semibold text-[#7A5928]">
                                          {idsInfo.layout}
                                        </span>
                                        <span className="font-fzkai text-xl sm:text-[22px] text-[#1A1613] tracking-wide leading-snug">
                                          {idsInfo.formula}
                                        </span>
                                      </div>
                                    )}
                                    {(activeStructMeta.semantic || activeStructMeta.phonetic) && (
                                      <div className="flex items-center gap-2.5 text-xs">
                                        {activeStructMeta.semantic && (
                                          <span>
                                            Ý: <strong className="font-fzkai text-lg sm:text-[19px] text-[#9E2A2B]">{activeStructMeta.semantic}</strong>
                                          </span>
                                        )}
                                        {activeStructMeta.phonetic && (
                                          <span>
                                            Âm: <strong className="font-fzkai text-lg sm:text-[19px] text-[#7A5928]">{activeStructMeta.phonetic}</strong>
                                          </span>
                                        )}
                                      </div>
                                    )}
                                  </div>
                                );
                              })()}

                              {/* Từng bộ phận cấu tạo thật của chữ — luôn đưa Bộ thủ chính lên đầu & gắn nhãn ★ nổi bật */}
                              {(() => {
                                const items = [...activeStructMeta.components];
                                const mainPoemRef = getRadicalPoemRef(activeStructMeta.mainRadical);
                                const isMainMatch = (c: { symbol: string; isRadical: boolean }) => {
                                  if (c.symbol === activeStructMeta.mainRadical) return true;
                                  if (!c.isRadical) return false;
                                  const cRef = getRadicalPoemRef(c.symbol);
                                  return Boolean(cRef && mainPoemRef && cRef.symbol === mainPoemRef.symbol);
                                };
                                const hasMainInComps = items.some(isMainMatch);
                                if (!hasMainInComps && mainPoemRef) {
                                  items.unshift({
                                    symbol: activeStructMeta.mainRadical,
                                    hanViet: mainPoemRef.hanViet,
                                    meaning: mainPoemRef.meaning,
                                    isRadical: true,
                                  });
                                }

                                // Sắp xếp: Bộ thủ chính lên đầu tiên, kế đến các bộ thủ phụ (214 bộ), cuối cùng là chữ thành phần
                                const sortedItems = [...items].sort((a, b) => {
                                  const aMain = isMainMatch(a) ? 0 : a.isRadical ? 1 : 2;
                                  const bMain = isMainMatch(b) ? 0 : b.isRadical ? 1 : 2;
                                  return aMain - bMain;
                                });

                                const hasMultipleParts = sortedItems.length > 1;

                                return sortedItems.map((comp, i) => {
                                  const poemRef = comp.isRadical ? getRadicalPoemRef(comp.symbol) : null;
                                  const isMainRad = isMainMatch(comp);
                                  return (
                                    <div
                                      key={`${comp.symbol}-${i}`}
                                      className={`p-3 rounded-xl border space-y-1.5 transition-colors ${
                                        isMainRad
                                          ? 'bg-[#FCF8ED] border-[#9E2A2B]/40 ring-1 ring-[#9E2A2B]/12'
                                          : 'bg-[#FAF8F3] border-[#1A1613]/8'
                                      }`}
                                    >
                                      <div className="flex items-start justify-between gap-2">
                                        <div className="flex items-start gap-2.5 min-w-0">
                                          <span
                                            className={`font-fzkai text-[28px] sm:text-[32px] w-9 text-center shrink-0 leading-none pt-0.5 ${
                                              isMainRad ? 'text-[#9E2A2B] font-bold' : 'text-[#9E2A2B]/85'
                                            }`}
                                          >
                                            {comp.symbol}
                                          </span>
                                          <div className="min-w-0 leading-snug">
                                            <div className="flex items-center gap-1.5 flex-wrap">
                                              <span className="font-bold text-[#1A1613]">
                                                {comp.isRadical ? `Bộ ${comp.hanViet}` : `Chữ ${comp.hanViet}`}
                                              </span>
                                              {isMainRad ? (
                                                <span className="inline-flex items-center px-1.5 py-0.5 rounded-full bg-[#9E2A2B] text-white text-[9.5px] font-bold tracking-wide">
                                                  ★ Bộ thủ chính
                                                </span>
                                              ) : comp.isRadical && hasMultipleParts ? (
                                                <span className="inline-flex items-center px-1.5 py-0.5 rounded-full bg-[#1A1613]/8 text-[#1A1613]/60 text-[9.5px] font-semibold">
                                                  Bộ phụ
                                                </span>
                                              ) : null}
                                            </div>
                                            <p className="text-xs text-[#1A1613]/70 mt-0.5">{renderWithLargeHanzi(comp.meaning)}</p>
                                          </div>
                                        </div>

                                        <div className="flex flex-col items-end gap-1 shrink-0 pt-0.5">
                                          {poemRef && (
                                            <button
                                              type="button"
                                              onClick={() => {
                                                setPinnedChar(activeTarget);
                                                setPoemModalStanza({
                                                  stanzaIndex: poemRef.stanzaIndex,
                                                  highlightLine: poemRef.lineNumber,
                                                });
                                              }}
                                              className="text-[11px] text-[#9E2A2B] hover:underline font-semibold cursor-pointer"
                                              title="Xem nguyên khổ thơ 214 bộ thủ"
                                            >
                                              Khổ {poemRef.stanzaIndex} · Câu {poemRef.lineNumber}
                                            </button>
                                          )}
                                          {HANZI_COMPONENT_DICT[comp.symbol] && (
                                            <button
                                              type="button"
                                              onClick={() => openComponentModal(comp.symbol)}
                                              className={`text-[11px] font-semibold cursor-pointer transition-colors ${
                                                poemRef
                                                  ? 'text-[#1A1613]/55 hover:text-[#9E2A2B]'
                                                  : 'px-2.5 py-0.5 rounded-full bg-[#FCF9F0] border border-[#D4A030]/40 text-[#8C5B0A] hover:bg-[#9E2A2B] hover:text-white hover:border-[#9E2A2B]'
                                              }`}
                                              title={`Học chi tiết thành phần ${comp.symbol} (${comp.hanViet}) ngay trong trang`}
                                            >
                                              {poemRef ? 'Học bộ này →' : 'Học thành phần →'}
                                            </button>
                                          )}
                                        </div>
                                      </div>

                                      {poemRef && (
                                        <div className="pl-11 space-y-1">
                                          <p className="text-xs text-[#7A5928] italic leading-relaxed">
                                            “{renderWithLargeHanzi(poemRef.verseLine)}”
                                          </p>
                                          <p className="text-xs text-[#5A421D] leading-relaxed">
                                            <strong className="text-[#8C5B0A]">Gợi nghĩa trong chữ: </strong>
                                            {renderWithLargeHanzi(poemRef.semanticRole)}
                                          </p>
                                        </div>
                                      )}
                                    </div>
                                  );
                                });
                              })()}
                            </div>
                          ) : (
                            /* Dự phòng nếu chữ ngoài bảng cấu tạo */
                            <div className="space-y-2">
                              {activeEntry.radicals.map((rad, i) => {
                                const poemRef = getRadicalPoemRef(rad.symbol);
                                return (
                                  <div
                                    key={i}
                                    className="p-3 rounded-xl bg-[#FAF8F3] border border-[#1A1613]/8 space-y-1.5"
                                  >
                                    <div className="flex items-center justify-between gap-2">
                                      <div className="flex items-center gap-2.5">
                                        <span className="font-fzkai text-[28px] sm:text-[30px] text-[#9E2A2B] w-9 text-center leading-none">
                                          {rad.symbol}
                                        </span>
                                        <span className="font-bold text-[#1A1613]">Bộ {rad.name}</span>
                                        <span className="text-[#1A1613]/70">({renderWithLargeHanzi(rad.meaning)})</span>
                                      </div>
                                      {poemRef && (
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setPinnedChar(activeTarget);
                                            setPoemModalStanza({
                                              stanzaIndex: poemRef.stanzaIndex,
                                              highlightLine: poemRef.lineNumber,
                                            });
                                          }}
                                          className="text-[11px] text-[#9E2A2B] hover:underline font-semibold shrink-0 cursor-pointer"
                                          title="Xem nguyên khổ thơ 214 bộ thủ"
                                        >
                                          Khổ {poemRef.stanzaIndex} · Câu {poemRef.lineNumber}
                                        </button>
                                      )}
                                    </div>
                                    {poemRef && (
                                      <p className="text-xs text-[#7A5928] italic pl-11 leading-relaxed">
                                        “{renderWithLargeHanzi(poemRef.verseLine)}”
                                      </p>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          )}

                          {/* Mẹo nhớ cho người mới bắt đầu */}
                          <div className="p-3.5 rounded-xl bg-[#FCF9F0] border border-[#D4A030]/30 text-[#5A421D] leading-[1.85]">
                            <strong className="text-[#8C5B0A]">Cách nhớ nhanh: </strong>
                            {renderWithLargeHanzi(activeEntry.memoryFormula)}
                          </div>

                          {/* Nghĩa Phật học */}
                          <p className="leading-[1.85]">{renderWithLargeHanzi(activeEntry.dharmaNote)}</p>

                          {/* Giải nghĩa từ vựng & Ngữ cảnh câu chữ xuất hiện trong Sơ Đẳng Phật Học Giáo Khoa Thư */}
                          {((activeSoDangVocab &&
                            (activeSoDangVocab.vocabEntries.length > 0 ||
                              activeSoDangVocab.grammarPoints.length > 0)) ||
                            (activeSoDangOccurrences &&
                              (activeSoDangOccurrences.sentenceMatches.length > 0 ||
                                activeSoDangOccurrences.titleMatches.length > 0))) && (
                            <div className="p-3.5 rounded-xl bg-[#F7F4EC] border border-[#D4A030]/35 space-y-3">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[10.5px] uppercase tracking-[0.16em] font-bold text-[#9E2A2B]">
                                  Từ vựng &amp; Câu đối ứng · Sơ Đẳng Phật Học
                                </span>
                                {activeSoDangOccurrences && activeSoDangOccurrences.totalSentenceCount > 0 && (
                                  <span className="text-[11px] font-semibold text-[#7A5928]">
                                    Gặp trong {activeSoDangOccurrences.totalSentenceCount} câu
                                  </span>
                                )}
                              </div>

                              {/* 1. Giải nghĩa thuật ngữ chuyên sâu (nếu chữ nằm trong mục từ cốt lõi) */}
                              {activeSoDangVocab?.vocabEntries.map((v) => (
                                <div
                                  key={v.id}
                                  className="p-3 rounded-lg bg-white/95 border border-[#D4A030]/30 text-xs space-y-2"
                                >
                                  <div className="flex items-baseline justify-between gap-2 flex-wrap">
                                    <div className="flex items-baseline gap-2 flex-wrap">
                                      <span className="font-bold text-[13px] text-[#1A1613]">{v.term}</span>
                                      <span className="font-fzkai text-xl sm:text-[22px] text-[#9E2A2B] leading-none">
                                        {v.chuHan}
                                      </span>
                                    </div>
                                    <span className="text-[11.5px] font-semibold text-[#8C5B0A]">
                                      {renderWithLargeHanzi(v.coreMeaning)}
                                    </span>
                                  </div>

                                  <p className="text-[#1A1613]/85 leading-[1.8]">
                                    {renderWithLargeHanzi(v.explanation)}
                                  </p>

                                  {v.originalQuote && (
                                    <div className="px-3 py-2 rounded-md bg-[#FCF9F0] border-l-2 border-[#9E2A2B]/60 space-y-1">
                                      <p className="font-fzkai text-[19px] sm:text-[21px] text-[#1A1613] leading-[1.8] tracking-wide">
                                        “{v.originalQuote}”
                                      </p>
                                      {v.quoteTranslation && (
                                        <p className="text-[11.5px] italic text-[#5A421D] leading-relaxed">
                                          {v.quoteTranslation}
                                        </p>
                                      )}
                                    </div>
                                  )}

                                  <p className="text-[10.5px] text-[#1A1613]/55">
                                    Nguồn: Sơ Đẳng Phật Học Giáo Khoa Thư · {renderWithLargeHanzi(v.sourceRef, 'font-fzkai text-[16px] text-[#9E2A2B] mx-0.5')}
                                  </p>
                                </div>
                              ))}

                              {/* 2. Chữ này xuất hiện ở bài nào, đoạn mấy và ý nghĩa câu đó trong Sơ Đẳng Phật Học */}
                              {activeSoDangOccurrences && activeSoDangOccurrences.sentenceMatches.length > 0 && (
                                <div className="space-y-2">
                                  <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#5A421D]">
                                    Xuất hiện trong bài học Sơ Đẳng Phật Học:
                                  </div>
                                  {activeSoDangOccurrences.sentenceMatches.map((occ, idx) => (
                                    <div
                                      key={`${occ.lessonId}-${occ.segmentNumber}-${idx}`}
                                      className="p-3 rounded-lg bg-white/95 border border-[#1A1613]/10 text-xs space-y-1.5"
                                    >
                                      <div className="flex items-center justify-between gap-2 flex-wrap">
                                        <span className="font-bold text-[#1A1613]">
                                          {occ.partLabel} · {occ.lessonTitle}
                                        </span>
                                        <span className="px-2 py-0.5 rounded bg-[#FCF9F0] border border-[#D4A030]/35 text-[10.5px] font-semibold text-[#8C5B0A]">
                                          Đoạn {occ.segmentNumber}: {occ.segmentLabel} · tr.{occ.bookPage}
                                        </span>
                                      </div>

                                      <p className="font-fzkai text-[19px] sm:text-[21px] text-[#1A1613] leading-[1.8] tracking-wide">
                                        {Array.from(occ.chuHanLine).map((c, ci) =>
                                          c === activeTarget.char ? (
                                            <strong key={ci} className="text-[#9E2A2B] font-bold underline decoration-[#9E2A2B]/55 underline-offset-4">
                                              {c}
                                            </strong>
                                          ) : (
                                            <span key={ci}>{c}</span>
                                          )
                                        )}
                                      </p>

                                      {occ.hanVietLine && (
                                        <p className="text-xs font-semibold text-[#5A421D] leading-relaxed">
                                          {occ.hanVietLine}
                                        </p>
                                      )}

                                      {occ.meaningLine && (
                                        <p className="text-xs text-[#1A1613]/82 leading-relaxed">
                                          <strong className="text-[#7A5928]">Ý nghĩa câu: </strong>
                                          {occ.meaningLine}
                                        </p>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              )}

                              {/* 3. Ghi nhận thêm nếu chữ còn nằm trên đầu đề các bài khác trong mục lục 122 bài */}
                              {activeSoDangOccurrences && activeSoDangOccurrences.titleMatches.length > 0 && (
                                <div className="p-2.5 rounded-lg bg-white/85 border border-dashed border-[#D4A030]/45 text-xs text-[#5A421D] space-y-1">
                                  <div className="font-bold text-[#8C5B0A]">
                                    Còn gặp trên nhan đề bài học Sơ Đẳng:
                                  </div>
                                  {activeSoDangOccurrences.titleMatches.map((tm) => (
                                    <div key={tm.lessonId} className="flex items-baseline justify-between gap-2">
                                      <span>
                                        {tm.partLabel} · {tm.lessonTitle}{' '}
                                        <span className="font-fzkai text-lg sm:text-[19px] text-[#9E2A2B]">({tm.chuHanTitle})</span>
                                      </span>
                                      <span className="text-[11px] text-[#1A1613]/50 shrink-0">tr.{tm.bookPage}</span>
                                    </div>
                                  ))}
                                </div>
                              )}

                              {/* 4. Ngữ pháp Hán cổ (nếu là hư từ trong 36 điểm ngữ pháp) */}
                              {activeSoDangVocab?.grammarPoints.map((gp) => (
                                <div
                                  key={gp.id}
                                  className="p-2.5 rounded-lg bg-white/90 border border-[#1A1613]/8 text-xs space-y-1"
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="font-bold text-[#1A1613] flex items-baseline gap-1.5 flex-wrap">
                                      <span>Ngữ pháp Hán cổ:</span>
                                      <span className="font-fzkai text-xl sm:text-[22px] text-[#9E2A2B] leading-none">{gp.chuHan}</span>
                                      <span className="font-normal text-[#7A5928]">({gp.category})</span>
                                    </span>
                                    <span className="text-[10.5px] text-[#1A1613]/55 shrink-0">{gp.lessonRef}</span>
                                  </div>
                                  <p className="text-[#1A1613]/80 leading-[1.75]">
                                    {renderWithLargeHanzi(gp.explanation)}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Ghi chú dị bản sách giáo khoa (nếu có) */}
                          {activeEntry.variantNote && (
                            <p className="text-xs text-[#1A1613]/70 bg-[#FAF8F3] px-3 py-2.5 rounded-lg border-l-2 border-[#9E2A2B]/60 leading-[1.8]">
                              <strong>Đối chiếu dị bản:</strong> {renderWithLargeHanzi(activeEntry.variantNote)}
                            </p>
                          )}

                          {/* Ảnh minh họa tùy chọn nếu sau này bổ sung */}
                          {activeEntry.illustrationUrl && (
                            <figure className="overflow-hidden rounded-xl border border-[#1A1613]/10">
                              <img
                                src={activeEntry.illustrationUrl}
                                alt={activeEntry.illustrationCaption || activeEntry.hanViet}
                                className="w-full max-h-40 object-cover"
                              />
                              {activeEntry.illustrationCaption && (
                                <figcaption className="px-3 py-1 text-[11px] text-[#1A1613]/55 italic">
                                  {activeEntry.illustrationCaption}
                                </figcaption>
                              )}
                            </figure>
                          )}
                        </div>
                      ) : (
                        <div className="space-y-2.5 text-xs sm:text-[13px]">
                          <p className="font-semibold text-[#1A1613]">{activeEntry.recallQuestion}</p>
                          <div className="space-y-1.5">
                            {(activeEntry.recallOptions || []).map((opt, idx) => {
                              const isPicked = pickedOption === idx;
                              const isRight = idx === activeEntry.recallCorrectIdx;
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
                                    setPinnedChar(activeTarget);
                                    handleAnswerRecall(idx);
                                  }}
                                  className={`w-full text-left px-3 py-2 rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-2 ${cls}`}
                                >
                                  <span>{opt}</span>
                                  {isPicked && recallFeedback === 'correct' && isRight && (
                                    <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )
                    ) : (
                      /* Chữ Hán phổ thông chưa có chiết tự dài: vẫn hiển thị bộ thủ nếu tự nó là 1 bộ trong 214 bộ + câu chứa chữ */
                      <div className="space-y-2.5 text-xs sm:text-[13px] text-[#1A1613]/80 leading-relaxed">
                        {(() => {
                          const directPoem = getRadicalPoemRef(activeTarget.char);
                          return directPoem ? (
                            <div className="p-2.5 rounded-xl bg-[#FCF9F0] border border-[#D4A030]/30 space-y-1">
                              <div className="font-bold text-[#8C5B0A]">
                                Chính là bộ {directPoem.hanViet} ({directPoem.meaning}) — Khổ {directPoem.stanzaIndex} · Câu {directPoem.lineNumber}
                              </div>
                              <p className="italic text-[#7A5928] leading-relaxed">“{renderWithLargeHanzi(directPoem.verseLine)}”</p>
                            </div>
                          ) : null;
                        })()}
                        <div className="p-3 rounded-xl bg-[#FAF8F3] border border-[#1A1613]/8 space-y-1">
                          <div className="text-[10px] uppercase tracking-wider text-[#1A1613]/45 font-bold">
                            Trong câu nguyên văn
                          </div>
                          <p className="font-fzkai text-2xl text-[#1A1613] leading-relaxed">{activeTarget.lineText}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => goToStage(1)}
                          className="text-xs font-bold text-[#9E2A2B] hover:underline cursor-pointer"
                        >
                          Xem đối chiếu Hán-Việt &amp; Diễn Nôm toàn đoạn →
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* NỬA PHẢI: CHỮ HÁN RỦ TỰ DO NGAY DƯỚI MÁI CHÙA (KHÔNG KHUNG, NẰM TRONG VÙNG TRẮNG SẠCH) */}
            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-center lg:items-end justify-start lg:pr-8 xl:pr-14 pt-16 sm:pt-24 lg:pt-[23vh] xl:pt-[25vh] pb-4 overflow-y-auto" data-inner-scroll="true">
              {/* Các cột chữ Hán thả rơi từ trên xuống (tối đa 5 cột thoáng mắt) */}
              <div className="flex items-start gap-4 sm:gap-7 lg:gap-8">
                {visibleCols.map((col, cIdx) => {
                  const charSizeCls =
                    col.length >= 10
                      ? 'text-[22px] sm:text-[27px] lg:text-[30px]'
                      : col.length >= 8
                      ? 'text-[26px] sm:text-[31px] lg:text-[35px]'
                      : col.length >= 6
                      ? 'text-[31px] sm:text-[36px] lg:text-[40px]'
                      : 'text-[38px] sm:text-[44px] lg:text-[48px]';

                  return (
                    <div
                      key={`${segmentIdx}-${colPage}-${cIdx}`}
                      className={`flex flex-col items-center gap-1 sm:gap-1.5 ${cIdx % 2 === 1 ? 'mt-4 sm:mt-6' : ''}`}
                    >
                      {col.map((cell, rIdx) => {
                        const seq = localCounter++;
                        const isVisible = seq < revealedCount;
                        const entry = HANZI_BEGINNER_DICT[cell.char];
                        const isKey = Boolean(entry?.isKey);
                        const isActive = activeTarget?.char === cell.char;
                        const isMastered = masteredChars.includes(cell.char);

                        return (
                          <button
                            key={`${cIdx}-${rIdx}-${cell.char}`}
                            type="button"
                            onMouseEnter={() => handleCharMouseEnter(cell.char, cell.lineText)}
                            onMouseLeave={handleCharMouseLeave}
                            onClick={() => handleCharClick(cell.char, cell.lineText)}
                            className={`relative bg-transparent border-0 p-0.5 outline-none cursor-pointer transition-all duration-500 ease-out ${
                              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3 pointer-events-none'
                            } ${isActive ? 'scale-125' : 'hover:scale-115'}`}
                            aria-label={entry ? `${cell.char} (${entry.hanViet})` : cell.char}
                          >
                            <span
                              className={`font-fzkai block leading-none transition-colors duration-300 ${charSizeCls} ${
                                isActive
                                  ? 'text-[#9E2A2B]'
                                  : isKey
                                  ? 'text-[#8C5B0A] hanzi-glow-free'
                                  : 'text-[#1A1613]/88 hover:text-[#1A1613]'
                              }`}
                            >
                              {cell.char}
                            </span>
                            {isMastered && (
                              <span className="absolute -right-2 top-0 text-[8px] text-[#9E2A2B]">●</span>
                            )}
                          </button>
                        );
                      })}

                      {/* Dấu triện nhỏ ở chân cột cuối */}
                      {cIdx === visibleCols.length - 1 && (
                        <span
                          className={`mt-2 w-4 h-4 bg-[#9E2A2B] text-white font-fzkai text-[9px] flex items-center justify-center rounded-[2px] transition-opacity duration-700 select-none ${
                            revealedCount >= totalVisibleChars ? 'opacity-85' : 'opacity-0'
                          }`}
                        >
                          策
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ═══════════════ CẢNH 02: ĐỐI CHIẾU HÁN (NGÀY TRAI) – HÁN-VIỆT (DẤU ●) – DIỄN NÔM (NGÀY THƯỜNG) ═══════════════ */}
        {stageIdx === 1 && (
          <div
            key={`stage-1-${lesson.id}`}
            data-inner-scroll="true"
            className="stage-enter w-full max-w-4xl max-h-[78vh] overflow-y-auto px-2 sm:px-4 py-3 space-y-5"
          >
            {/* Đầu cảnh + Công tắc Ngày Trai / Ngày Thường / Song hành & Chế độ Tự Ôn */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#1A1613]/10 pb-3.5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E2A2B] font-bold">
                  Đối Chiếu Nguyên Văn Sách Giáo Khoa · Lấy Chữ Hán Làm Gốc
                </p>
                <h1 className="text-lg sm:text-2xl font-bold text-[#1A1613] flex items-baseline gap-2.5 flex-wrap">
                  <span>{lesson.title}</span>
                  <span className="font-fzkai text-xl sm:text-2xl text-[#9E2A2B] font-normal">
                    {lesson.chuHanTitle}
                  </span>
                </h1>
                {lesson.author && (
                  <p className="text-xs text-[#7A5928] mt-1">
                    <strong>Tác giả:</strong> {lesson.author}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <div className="inline-flex rounded-full bg-[#FAF8F3] border border-[#1A1613]/10 p-0.5 text-[11px]">
                  {(
                    [
                      ['song-hanh', 'Song hành'],
                      ['ngay-trai', 'Ngày trai (Hán)'],
                      ['ngay-thuong', 'Ngày thường (Nôm)'],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setCompareMode(key)}
                      className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                        compareMode === key
                          ? 'bg-[#1A1613] text-white font-bold'
                          : 'text-[#1A1613]/65 hover:text-[#1A1613]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setIsSelfTestBlind((v) => !v);
                    setRevealedBlindIds([]);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold border transition-colors cursor-pointer ${
                    isSelfTestBlind
                      ? 'bg-[#9E2A2B] text-white border-[#9E2A2B]'
                      : 'bg-white text-[#1A1613]/75 border-[#1A1613]/15 hover:border-[#9E2A2B]/50'
                  }`}
                  title="Tạm che phiên âm Hán-Việt & Diễn Nôm để bạn nhìn chữ Hán tự nhẩm ôn bài"
                >
                  {isSelfTestBlind ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{isSelfTestBlind ? 'Đang Tự Ôn (Bấm câu để hé lộ)' : 'Chế độ Tự Ôn'}</span>
                </button>
              </div>
            </div>

            {lesson.ritualOpening && (
              <p className="text-xs italic text-[#7A5928] bg-[#FCF9F0] px-4 py-2 rounded-xl border border-[#D4A030]/25">
                <strong>Khởi lễ:</strong> {lesson.ritualOpening}
              </p>
            )}

            {/* Từng đoạn đối chiếu Hán -> Hán-Việt (●) -> Diễn Nôm -> Dịch nghĩa */}
            <div className="space-y-4">
              {lesson.segments.map((seg) => {
                const isRevealed = !isSelfTestBlind || revealedBlindIds.includes(seg.id);
                return (
                  <div
                    key={seg.id}
                    onClick={() => {
                      if (isSelfTestBlind && !revealedBlindIds.includes(seg.id)) {
                        setRevealedBlindIds((prev) => [...prev, seg.id]);
                      }
                    }}
                    className={`p-4 sm:p-5 rounded-2xl bg-[#FAF8F3]/85 border border-[#1A1613]/8 space-y-3 ${
                      isSelfTestBlind && !isRevealed ? 'cursor-pointer hover:border-[#9E2A2B]/40' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] uppercase tracking-wider font-bold text-[#9E2A2B]">
                        {seg.label}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSpeak(seg.chuHan.join(''));
                        }}
                        className="inline-flex items-center gap-1 text-[11px] text-[#1A1613]/55 hover:text-[#9E2A2B] cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Nghe đọc Hán</span>
                      </button>
                    </div>

                    {/* 1. Chữ Hán gốc (Khải thư Phồn thể) */}
                    {compareMode !== 'ngay-thuong' && (
                      <div className="space-y-1">
                        {seg.chuHan.map((line, i) => (
                          <p key={i} className="font-fzkai text-xl sm:text-2xl text-[#1A1613] leading-relaxed tracking-wide">
                            {line}
                          </p>
                        ))}
                      </div>
                    )}

                    {/* 2. Phiên âm Hán-Việt (kèm dấu ngắt hơi ● màu đỏ chu sa) */}
                    {compareMode !== 'ngay-thuong' && (
                      <div
                        className={`space-y-1 text-xs sm:text-[14px] text-[#5A421D] font-semibold leading-relaxed transition-all ${
                          isRevealed ? 'blur-0 opacity-100' : 'blur-[5px] opacity-40 select-none'
                        }`}
                      >
                        {seg.hanViet.map((line, i) => (
                          <p key={i}>
                            {line.split('●').map((part, pIdx, arr) => (
                              <React.Fragment key={pIdx}>
                                {part}
                                {pIdx < arr.length - 1 && (
                                  <span
                                    className="inline-block mx-1 text-[#9E2A2B] font-bold"
                                    title="Dấu ●: nghỉ lấy hơi"
                                  >
                                    ●
                                  </span>
                                )}
                              </React.Fragment>
                            ))}
                          </p>
                        ))}
                      </div>
                    )}

                    {/* 3. Bản Diễn Nôm / Quốc ngữ (Ngày thường) */}
                    {seg.dienNom && compareMode !== 'ngay-trai' && (
                      <div
                        className={`pt-2 border-t border-[#1A1613]/8 space-y-1 text-xs sm:text-[13.5px] text-[#1A1613]/85 leading-relaxed transition-all ${
                          isRevealed || compareMode === 'ngay-thuong'
                            ? 'blur-0 opacity-100'
                            : 'blur-[5px] opacity-40 select-none'
                        }`}
                      >
                        <div className="text-[10px] uppercase tracking-wider text-[#7A5928] font-bold">
                          Bản Diễn Nôm / Ngày thường
                        </div>
                        {seg.dienNom.map((line, i) => (
                          <p key={i}>{line}</p>
                        ))}
                      </div>
                    )}

                    {/* 4. Dịch nghĩa sát văn & ý giảng (nếu có) */}
                    {seg.dichNghia && compareMode !== 'ngay-thuong' && (
                      <div
                        className={`pt-2 border-t border-[#1A1613]/8 space-y-1 text-xs sm:text-[13px] text-[#1A1613]/75 leading-relaxed transition-all ${
                          isRevealed ? 'blur-0 opacity-100' : 'blur-[5px] opacity-35 select-none'
                        }`}
                      >
                        <div className="text-[10px] uppercase tracking-wider text-[#9E2A2B]/80 font-bold">
                          Dịch nghĩa sát văn &amp; ý giảng
                        </div>
                        {seg.dichNghia.map((line, i) => (
                          <p key={i}>{line}</p>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {lesson.ritualClosing && (
              <p className="text-xs italic text-[#1A1613]/65 text-center pt-1">
                <strong>Kết lễ:</strong> {lesson.ritualClosing}
              </p>
            )}
          </div>
        )}

        {/* ═══════════════ CẢNH 03: ĐỌC HIỂU, ĐẠI Ý & THUẬT NGỮ ═══════════════ */}
        {stageIdx === 2 && (
          <div
            key={`stage-2-${lesson.id}`}
            data-inner-scroll="true"
            className="stage-enter w-full max-w-3xl max-h-[76vh] overflow-y-auto px-2 sm:px-4 py-3 space-y-6"
          >
            <div className="text-center space-y-1.5">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#9E2A2B] font-bold">
                Giáo Trình Sơ Cấp Phật Học · Đọc Hiểu &amp; Đại Ý
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1A1613]">{lesson.title}</h2>
              {lesson.author && (
                <p className="text-xs text-[#7A5928]">
                  <strong>Tác giả:</strong> {lesson.author}
                </p>
              )}
            </div>

            {/* Đại ý nổi bật */}
            <div className="p-5 rounded-2xl bg-[#FCF9F0] border border-[#D4A030]/35 space-y-1.5">
              <div className="text-[11px] uppercase tracking-wider font-bold text-[#8C5B0A]">Đại Ý Toàn Bài</div>
              <p className="text-sm sm:text-[15px] leading-[1.85] text-[#1A1613]/88 text-justify [text-align-last:left]">
                {lesson.mainIdea}
              </p>
            </div>

            {/* Phân tích đọc hiểu */}
            <div className="space-y-4">
              {lesson.readingAnalysis.map((block, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-[#FAF8F3]/90 border border-[#1A1613]/8 space-y-2">
                  <h3 className="text-sm font-bold text-[#9E2A2B]">{block.title}</h3>
                  {block.paragraphs.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-xs sm:text-[14px] leading-[1.85] text-[#1A1613]/85 text-justify [text-align-last:left]"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              ))}
            </div>

            {/* Bảng giải thích từ ngữ trong bài */}
            {lesson.glossary.length > 0 && (
              <div className="space-y-2.5">
                <h3 className="text-xs uppercase tracking-[0.18em] font-bold text-[#1A1613]/55">
                  Chú Giải Từ Ngữ Cốt Lõi
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {lesson.glossary.map((g, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-white border border-[#1A1613]/10 space-y-1.5">
                      <div className="flex items-baseline gap-2.5 flex-wrap">
                        <span className="text-xs font-bold text-[#1A1613]">{g.term}</span>
                        {g.chuHan && <span className="font-fzkai text-xl sm:text-[22px] text-[#9E2A2B]">{g.chuHan}</span>}
                      </div>
                      <p className="text-xs text-[#1A1613]/80 leading-[1.8]">{renderWithLargeHanzi(g.meaning)}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ═══════════════ CẢNH 04: ĐẠI CƯƠNG & THỰC HÀNH MỘC BẢN · TIỀN THẤT HẬU BÁT ═══════════════ */}
        {stageIdx === 3 && (
          <div
            key="stage-3"
            data-inner-scroll="true"
            className="stage-enter w-full max-w-4xl max-h-[76vh] overflow-y-auto px-2 sm:px-4 py-3 space-y-5"
          >
            <div className="text-center space-y-1.5">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#9E2A2B] font-bold">
                Quy Củ Thiền Môn · Thực Hành Pháp Khí
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1A1613]">
                Kích Mộc Bản &amp; Nhịp Đọc Cảnh Sách
              </h2>
            </div>

            {/* 16 chữ vàng khắc trên Mộc bản */}
            <div className="p-5 rounded-2xl bg-[#FAF8F3] border border-[#1A1613]/10 text-center space-y-1.5">
              <div className="text-[10px] uppercase tracking-widest text-[#7A5928] font-bold">
                {MOC_BAN_FOUNDATION.inscription.title}
              </div>
              <p className="font-fzkai text-2xl sm:text-3xl text-[#1A1613] tracking-[0.1em]">
                {MOC_BAN_FOUNDATION.inscription.chuHan}
              </p>
              <p className="text-xs sm:text-sm font-semibold text-[#9E2A2B]">
                {MOC_BAN_FOUNDATION.inscription.hanViet}
              </p>
              <p className="text-xs text-[#1A1613]/70 italic">{MOC_BAN_FOUNDATION.inscription.dichNghia}</p>
            </div>

            {/* 2 hình thức Mộc bản + 5 bước thực hành */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2.5">
                <h3 className="text-xs uppercase tracking-wider font-bold text-[#9E2A2B]">
                  5 Quy Tắc Thực Hành Cốt Lõi
                </h3>
                {MOC_BAN_FOUNDATION.practiceSteps.map((st, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-white border border-[#1A1613]/10 space-y-0.5">
                    <div className="text-xs font-bold text-[#1A1613]">{st.title}</div>
                    <p className="text-xs text-[#1A1613]/75 leading-relaxed">{st.detail}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xs uppercase tracking-wider font-bold text-[#7A5928]">
                    Hai Dáng Mộc Bản Thường Gặp
                  </h3>
                  {MOC_BAN_FOUNDATION.shapes.map((sh, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-[#FAF8F3] border border-[#1A1613]/8 space-y-1">
                      <div className="text-xs font-bold text-[#1A1613]">{sh.name}</div>
                      <p className="text-xs text-[#1A1613]/75 leading-relaxed">{sh.description}</p>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-[#FFF6F6] border border-[#9E2A2B]/20 space-y-1.5">
                  <h3 className="text-xs uppercase tracking-wider font-bold text-[#9E2A2B]">
                    Lỗi Thường Gặp Cần Tránh Khi Đọc
                  </h3>
                  <ul className="list-disc pl-4 space-y-1 text-xs text-[#1A1613]/80">
                    {MOC_BAN_FOUNDATION.commonMistakes.map((m, i) => (
                      <li key={i}>{m}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ═══════════════ CẢNH 05: BÀI HỌC RÚT RA & ÔN CHỮ CỐT LÕI (BẤM NHẢY VỀ VIẾT NÉT) ═══════════════ */}
        {stageIdx === 4 && (
          <div
            key={`stage-4-${lesson.id}`}
            data-inner-scroll="true"
            className="stage-enter w-full max-w-4xl max-h-[76vh] overflow-y-auto px-2 sm:px-4 py-3 space-y-6"
          >
            <div className="text-center space-y-1.5">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#9E2A2B] font-bold">
                Tổng Kết &amp; Ôn Tập Chữ Hán Theo Bộ Thủ
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1A1613]">
                Chữ Cốt Lõi &amp; Bài Học Thực Hành
              </h2>
            </div>

            {/* Ôn nhanh chữ Hán cốt lõi trong bài */}
            {lessonKeyEntries.length > 0 && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#7A5928]">
                    Chữ Hán Cốt Lõi Trong Bài ({lessonKeyEntries.length} chữ — bấm để xem viết từng nét)
                  </span>
                  <button
                    type="button"
                    onClick={() => setPoemModalStanza({ stanzaIndex: 1 })}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#9E2A2B] hover:underline cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Mở Bài Ca 214 Bộ Thủ</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {lessonKeyEntries.map((entry) => (
                    <button
                      key={entry.char}
                      type="button"
                      onClick={() => {
                        // Tìm đúng đoạn có chữ đó rồi nhảy về Cảnh 01 ghim luôn hộp viết nét
                        const foundSegIdx = lesson.segments.findIndex((s) =>
                          s.chuHan.some((line) => line.includes(entry.char))
                        );
                        if (foundSegIdx >= 0) {
                          setSegmentIdx(foundSegIdx);
                          setColPage(0);
                        }
                        const matchedLine =
                          lesson.segments[Math.max(0, foundSegIdx)]?.chuHan.find((l) => l.includes(entry.char)) ||
                          entry.char;
                        setStageIdx(0);
                        setPinnedChar({ char: entry.char, lineText: matchedLine });
                        setHoveredChar({ char: entry.char, lineText: matchedLine });
                        setActiveCardTab('chiet-tu');
                      }}
                      className="text-left p-3.5 rounded-2xl bg-[#FAF8F3]/90 border border-[#1A1613]/10 hover:border-[#9E2A2B]/45 hover:bg-white transition-all cursor-pointer group space-y-1.5"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-2">
                          <span className="font-fzkai text-3xl text-[#1A1613] group-hover:text-[#9E2A2B] transition-colors">
                            {entry.char}
                          </span>
                          <span className="text-xs font-bold text-[#1A1613]">{entry.hanViet}</span>
                        </div>
                        <span className="text-[10px] text-[#9E2A2B] opacity-0 group-hover:opacity-100 font-semibold transition-opacity">
                          Viết nét →
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[#7A5928]">{renderWithLargeHanzi(entry.shortMeaning, 'font-fzkai text-[17px] text-[#9E2A2B] mx-0.5')}</p>
                      <p className="text-xs text-[#1A1613]/75 leading-[1.7] line-clamp-2">{renderWithLargeHanzi(entry.memoryFormula, 'font-fzkai text-[17px] text-[#9E2A2B] mx-0.5')}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Bài học rút ra */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {lesson.takeaways.map((tk, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-[#FCF9F0] border border-[#D4A030]/30 space-y-1">
                  <div className="text-xs font-bold text-[#8C5B0A]">{tk.name}</div>
                  <p className="text-xs text-[#1A1613]/80 leading-relaxed">{tk.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* ── THANH CHẤM DỌC BÊN PHẢI (CHUYỂN 5 CẢNH TẠI CHỖ) ── */}
      <aside className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 flex flex-col items-end gap-3">
        {STAGES.map((st, idx) => {
          const isCurrent = idx === stageIdx;
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => goToStage(idx)}
              className="group flex items-center gap-2.5 py-0.5 cursor-pointer outline-none"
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

      {/* ── CHÂN TRANG CỐ ĐỊNH: LUÔN HIỂN THỊ ĐẦY ĐỦ CÁC ĐOẠN (KHÔNG BAO GIỜ BỊ HỤT) + MŨI TÊN CHUYỂN CẢNH ── */}
      <footer className="relative z-40 pb-3 pt-1.5 px-4 flex flex-col items-center justify-center gap-1.5 shrink-0 bg-gradient-to-t from-white via-white/95 to-transparent">
        {stageIdx === 0 && (
          <div className="w-full max-w-5xl flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-[11px]">
            {/* Luôn hiển thị đầy đủ danh sách các Đoạn của bài đang học */}
            <div className="inline-flex flex-wrap items-center justify-center gap-1 bg-white/92 backdrop-blur-sm border border-[#1A1613]/12 rounded-full px-2 py-1 shadow-[0_4px_18px_rgba(26,22,19,0.06)]">
              {lesson.segments.map((seg, sIdx) => {
                const isActiveSeg = sIdx === segmentIdx;
                return (
                  <button
                    key={seg.id}
                    type="button"
                    onClick={() => {
                      setSegmentIdx(sIdx);
                      setColPage(0);
                      setPinnedChar(null);
                      setHoveredChar(null);
                    }}
                    title={seg.label}
                    className={`px-2.5 py-1 rounded-full transition-all cursor-pointer whitespace-nowrap ${
                      isActiveSeg
                        ? 'bg-[#9E2A2B] text-white font-bold shadow-xs'
                        : 'text-[#1A1613]/68 hover:bg-[#1A1613]/8 hover:text-[#1A1613]'
                    }`}
                  >
                    Đoạn {sIdx + 1}
                    {lesson.segments.length === 1 && (
                      <span className="ml-1 font-normal opacity-85 hidden sm:inline">· {seg.label}</span>
                    )}
                  </button>
                );
              })}

              {/* Tên ngắn của đoạn đang chọn (khi bài có nhiều đoạn) */}
              {lesson.segments.length > 1 && (
                <span className="hidden md:inline-block pl-1.5 pr-2 text-[11px] text-[#7A5928] font-medium border-l border-[#1A1613]/10 max-w-[260px] truncate">
                  {currentSegment.label}
                </span>
              )}
            </div>

            {/* Bộ chuyển trang cột khi 1 đoạn có nhiều hơn 4 cột */}
            {totalColPages > 1 && (
              <div className="inline-flex items-center gap-1 bg-white/92 backdrop-blur-sm border border-[#1A1613]/12 rounded-full px-2 py-1 shadow-[0_4px_18px_rgba(26,22,19,0.06)] text-[#1A1613]/75">
                <button
                  type="button"
                  disabled={colPage === 0}
                  onClick={() => setColPage((p) => Math.max(0, p - 1))}
                  className="p-0.5 rounded-full hover:bg-[#1A1613]/8 disabled:opacity-25 cursor-pointer"
                  aria-label="Trang cột trước"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <span className="px-1 font-semibold">
                  Cột {colPage + 1}/{totalColPages}
                </span>
                <button
                  type="button"
                  disabled={colPage >= totalColPages - 1}
                  onClick={() => setColPage((p) => Math.min(totalColPages - 1, p + 1))}
                  className="p-0.5 rounded-full hover:bg-[#1A1613]/8 disabled:opacity-25 cursor-pointer"
                  aria-label="Trang cột tiếp"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        )}

        <div className="flex items-center justify-center gap-4">
          {stageIdx > 0 && (
            <button
              type="button"
              onClick={() => goToStage(stageIdx - 1)}
              className="p-1 text-[#1A1613]/35 hover:text-[#9E2A2B] transition-colors cursor-pointer"
              aria-label="Cảnh trước"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
          )}
          <span className="text-[10.5px] italic text-[#7A5928]/80">
            Bản học tập đang chờ hiệu đính chuyên môn
          </span>
          {stageIdx < STAGES.length - 1 && (
            <button
              type="button"
              onClick={() => goToStage(stageIdx + 1)}
              className="p-1 text-[#1A1613]/35 hover:text-[#9E2A2B] transition-colors cursor-pointer"
              aria-label="Cảnh tiếp theo"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          )}
        </div>
      </footer>

      {/* ── HỘP HỌC THÀNH PHẦN / BỘ THỦ NỘI BỘ (VIẾT NÉT, CHIẾT TỰ SÂU & CHỮ HỌ HÀNG TRONG 8 BÀI) ── */}
      {activeComponentDetail && (
        <div
          className="fixed inset-0 z-[255] bg-[#1A1613]/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setComponentModalStack([])}
        >
          <div
            data-inner-scroll="true"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl max-h-[84vh] overflow-y-auto bg-white rounded-3xl border border-[#1A1613]/12 shadow-2xl p-5 sm:p-6 space-y-4"
          >
            {/* Đầu hộp: nút quay lại tầng trước (nếu đào sâu) + đóng */}
            <div className="flex items-center justify-between gap-2 border-b border-[#1A1613]/10 pb-3">
              <div className="flex items-center gap-2 min-w-0">
                {componentModalStack.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setComponentModalStack((prev) => prev.slice(0, -1))}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#FAF8F3] hover:bg-[#1A1613]/10 text-[11px] font-semibold text-[#1A1613]/75 cursor-pointer"
                  >
                    <ArrowLeft className="w-3 h-3" />
                    <span>Quay lại</span>
                  </button>
                )}
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E2A2B] font-bold truncate">
                  {activeComponentDetail.isRadical ? 'Học Bộ Thủ (214 Bộ Khang Hi)' : 'Học Chữ Thành Phần Trong Trang'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setComponentModalStack([])}
                className="p-1.5 rounded-full hover:bg-[#1A1613]/8 text-[#1A1613]/60 cursor-pointer"
                aria-label="Đóng"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Ô viết từng nét + Âm Hán-Việt + Pinyin + Bộ thủ chính + Tổng nét + Lục thư */}
            <div className="flex items-start gap-4">
              <HanziStrokeAnimator char={activeComponentDetail.symbol} />

              <div className="flex-1 min-w-0 space-y-2 pt-0.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-baseline gap-2.5 flex-wrap">
                    <span className="font-fzkai text-3xl text-[#9E2A2B] leading-none">
                      {activeComponentDetail.symbol}
                    </span>
                    <h3 className="text-xl font-bold text-[#1A1613]">
                      {activeComponentDetail.isRadical
                        ? `Bộ ${activeComponentDetail.hanViet}`
                        : `Chữ ${activeComponentDetail.hanViet}`}
                    </h3>
                    {activeComponentDetail.pinyin && (
                      <span className="text-xs font-mono text-[#1A1613]/45">
                        /{activeComponentDetail.pinyin}/
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSpeak(activeComponentDetail.symbol)}
                    className="p-1.5 rounded-full text-[#1A1613]/55 hover:text-[#9E2A2B] hover:bg-[#1A1613]/5 transition-colors cursor-pointer shrink-0"
                    title="Nghe phát âm"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-sm font-semibold text-[#7A5928] leading-snug">
                  {renderWithLargeHanzi(activeComponentDetail.meaning)}
                </p>

                <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                  {activeComponentDetail.mainRadical && (() => {
                    const radRef = getRadicalPoemRef(activeComponentDetail.mainRadical);
                    return (
                      <button
                        type="button"
                        onClick={() => {
                          if (!radRef) return;
                          setPoemModalStanza({
                            stanzaIndex: radRef.stanzaIndex,
                            highlightLine: radRef.lineNumber,
                          });
                        }}
                        className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#9E2A2B]/8 border border-[#9E2A2B]/25 text-[#9E2A2B] font-bold hover:bg-[#9E2A2B]/15 cursor-pointer"
                      >
                        <span>★ Bộ chính:</span>
                        <span className="font-fzkai text-lg sm:text-[19px] leading-none">{activeComponentDetail.mainRadical}</span>
                        {radRef && <span>({radRef.hanViet})</span>}
                      </button>
                    );
                  })()}
                  {activeComponentDetail.totalStrokes && (
                    <span className="px-2 py-0.5 rounded-full bg-[#FAF8F3] border border-[#1A1613]/10 text-[#1A1613]/70 font-semibold">
                      {activeComponentDetail.totalStrokes} nét
                    </span>
                  )}
                  {activeComponentDetail.lucThu && (
                    <span className="px-2 py-0.5 rounded-full bg-[#FAF8F3] border border-[#1A1613]/10 text-[#1A1613]/70">
                      {activeComponentDetail.lucThu}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Nếu chính nó là 1 trong 214 bộ thủ → hiển thị luôn câu thơ Bài ca 214 bộ thủ */}
            {(() => {
              const selfPoem = getRadicalPoemRef(activeComponentDetail.symbol);
              return selfPoem ? (
                <div className="p-3 rounded-xl bg-[#FCF8ED] border border-[#9E2A2B]/25 space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold text-[#9E2A2B]">Trong Bài Ca 214 Bộ Thủ</span>
                    <button
                      type="button"
                      onClick={() =>
                        setPoemModalStanza({
                          stanzaIndex: selfPoem.stanzaIndex,
                          highlightLine: selfPoem.lineNumber,
                        })
                      }
                      className="text-[#9E2A2B] hover:underline font-semibold cursor-pointer"
                    >
                      Mở Khổ {selfPoem.stanzaIndex} · Câu {selfPoem.lineNumber}
                    </button>
                  </div>
                  <p className="text-xs italic text-[#7A5928] leading-relaxed">
                    “{renderWithLargeHanzi(selfPoem.verseLine)}”
                  </p>
                  <p className="text-xs text-[#5A421D] leading-relaxed pt-1 border-t border-[#9E2A2B]/12">
                    <strong className="text-[#8C5B0A]">Gợi nghĩa khi ghép vào chữ: </strong>
                    {renderWithLargeHanzi(selfPoem.semanticRole)}
                  </p>
                </div>
              ) : null;
            })()}

            {/* Mẹo nhớ thành phần */}
            <div className="p-3.5 rounded-xl bg-[#FCF9F0] border border-[#D4A030]/30 text-xs sm:text-[13.5px] text-[#5A421D] leading-[1.85]">
              <strong className="text-[#8C5B0A]">Cách hiểu &amp; ghi nhớ: </strong>
              {renderWithLargeHanzi(activeComponentDetail.memoryHint)}
            </div>

            {/* Chiết tự sâu hơn (Hình thái & bộ phận con) */}
            {(activeComponentDetail.ids || (activeComponentDetail.subComponents && activeComponentDetail.subComponents.length > 0)) && (
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-[11px] flex-wrap">
                  <span className="font-bold uppercase tracking-wider text-[#1A1613]/55">
                    Cấu tạo sâu hơn
                  </span>
                  {(() => {
                    const compIds = formatIdsDisplay(activeComponentDetail.ids);
                    return compIds ? (
                      <div className="flex items-center gap-2">
                        <span className="px-1.5 py-0.5 rounded bg-[#FAF8F3] border border-[#1A1613]/10 text-[11px] font-semibold text-[#7A5928]">
                          {compIds.layout}
                        </span>
                        <span className="font-fzkai text-xl sm:text-[22px] text-[#1A1613] tracking-wide">
                          {compIds.formula}
                        </span>
                      </div>
                    ) : null;
                  })()}
                </div>

                {activeComponentDetail.subComponents && activeComponentDetail.subComponents.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeComponentDetail.subComponents.map((sub, idx) => {
                      const subPoem = sub.isRadical ? getRadicalPoemRef(sub.symbol) : null;
                      const canDrill = Boolean(HANZI_COMPONENT_DICT[sub.symbol]);
                      return (
                        <div
                          key={`${sub.symbol}-${idx}`}
                          className="p-3 rounded-xl bg-[#FAF8F3] border border-[#1A1613]/8 space-y-1"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span className="font-fzkai text-[26px] sm:text-[28px] text-[#9E2A2B] leading-none">{sub.symbol}</span>
                              <span className="text-xs font-bold text-[#1A1613] truncate">
                                {sub.isRadical ? `Bộ ${sub.hanViet}` : `Chữ ${sub.hanViet}`}
                              </span>
                            </div>
                            {subPoem ? (
                              <button
                                type="button"
                                onClick={() =>
                                  setPoemModalStanza({
                                    stanzaIndex: subPoem.stanzaIndex,
                                    highlightLine: subPoem.lineNumber,
                                  })
                                }
                                className="text-[11px] text-[#9E2A2B] hover:underline font-semibold shrink-0 cursor-pointer"
                              >
                                Khổ {subPoem.stanzaIndex}·C{subPoem.lineNumber}
                              </button>
                            ) : canDrill ? (
                              <button
                                type="button"
                                onClick={() => openComponentModal(sub.symbol)}
                                className="text-[11px] text-[#8C5B0A] hover:text-[#9E2A2B] font-semibold shrink-0 cursor-pointer"
                              >
                                Xem →
                              </button>
                            ) : null}
                          </div>
                          <p className="text-xs text-[#1A1613]/70 leading-snug">{renderWithLargeHanzi(sub.meaning)}</p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Học 1 nhớ nhiều: Danh sách các chữ trong 8 bài cùng chứa thành phần này */}
            {activeComponentDetail.usedInChars.length > 0 && (
              <div className="space-y-2 pt-1 border-t border-[#1A1613]/8">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#1A1613]/55">
                  Xuất hiện trong {activeComponentDetail.usedInChars.length} chữ của 8 bài Cảnh sách (bấm để học ngay)
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeComponentDetail.usedInChars.map((ch) => {
                    const dict = HANZI_BEGINNER_DICT[ch];
                    return (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => jumpToLessonChar(ch)}
                        className="inline-flex items-baseline gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF8F3] hover:bg-[#9E2A2B] border border-[#1A1613]/10 hover:border-[#9E2A2B] text-[#1A1613] hover:text-white transition-colors cursor-pointer group"
                        title={dict ? `${ch} (${dict.hanViet}): ${dict.shortMeaning}` : ch}
                      >
                        <span className="font-fzkai text-2xl leading-none">{ch}</span>
                        {dict && (
                          <span className="text-xs font-semibold opacity-80 group-hover:opacity-100">
                            {dict.hanViet}
                          </span>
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

      {/* ── MODAL TRA NHANH BÀI CA 214 BỘ THỦ CHỮ HÁN ── */}
      {poemModalStanza && (
        <div
          className="fixed inset-0 z-[260] bg-[#1A1613]/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPoemModalStanza(null)}
        >
          <div
            data-inner-scroll="true"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[84vh] overflow-y-auto bg-white rounded-3xl border border-[#1A1613]/12 shadow-2xl p-5 sm:p-7 space-y-5"
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#1A1613]/10 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E2A2B] font-bold">
                  Nền Tảng Cho Người Mới Học Chữ Hán
                </p>
                <h3 className="text-lg font-bold text-[#1A1613]">Bài Ca 214 Bộ Thủ Chữ Hán (8 Khổ)</h3>
              </div>
              <button
                type="button"
                onClick={() => setPoemModalStanza(null)}
                className="p-1.5 rounded-full hover:bg-[#1A1613]/8 text-[#1A1613]/60 cursor-pointer"
                aria-label="Đóng"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chọn nhanh 8 khổ */}
            <div className="flex flex-wrap gap-1.5">
              {POEM_214_STANZAS.map((st) => (
                <button
                  key={st.index}
                  type="button"
                  onClick={() => setPoemModalStanza({ stanzaIndex: st.index })}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    poemModalStanza.stanzaIndex === st.index
                      ? 'bg-[#9E2A2B] text-white'
                      : 'bg-[#FAF8F3] text-[#1A1613]/70 hover:bg-[#1A1613]/10'
                  }`}
                >
                  Khổ {st.index}
                </button>
              ))}
            </div>

            {/* Nội dung khổ đang xem */}
            {(() => {
              const st = POEM_214_STANZAS.find((s) => s.index === poemModalStanza.stanzaIndex) || POEM_214_STANZAS[0];
              return (
                <div className="space-y-3">
                  <div className="text-xs font-bold text-[#7A5928]">{st.title}</div>
                  <div className="space-y-1.5">
                    {st.lines.map((ln) => {
                      const isHi = poemModalStanza.highlightLine === ln.lineNumber;
                      return (
                        <div
                          key={ln.lineNumber}
                          className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm leading-[1.9] flex items-baseline gap-3 ${
                            isHi
                              ? 'bg-[#FCF9F0] border border-[#D4A030]/60 text-[#1A1613] font-bold'
                              : 'bg-[#FAF8F3]/70 text-[#1A1613]/85'
                          }`}
                        >
                          <span className="text-[10.5px] font-mono text-[#9E2A2B]/70 w-6 shrink-0">
                            #{ln.lineNumber}
                          </span>
                          <span>
                            {renderWithLargeHanzi(
                              ln.text,
                              'font-fzkai text-[21px] sm:text-[23px] text-[#9E2A2B] font-normal mx-[1px] leading-snug align-[-0.06em]'
                            )}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}
