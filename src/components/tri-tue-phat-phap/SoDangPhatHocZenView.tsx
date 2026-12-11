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
  Search,
  X,
  Sparkles,
} from 'lucide-react';
import {
  SO_DANG_COURSE_META,
  SO_DANG_PARTS,
  ALL_SO_DANG_LESSONS,
  SHARED_GRAMMAR_POINTS,
  SHARED_BUDDHIST_GLOSSARY,
  CHAR_TO_GRAMMAR_IDS,
  getSoDangVocabForChar,
  type SoDangLesson,
  type SoDangSegment,
  type SharedGrammarPoint,
} from '@/data/so-dang-phat-hoc-data';
import { HANZI_BEGINNER_DICT, type HanziBeginnerEntry } from '@/data/moc-ban-canh-sach-data';
import { HANZI_HVDIC_META, type HanziStructuralMeta } from '@/data/hanzi-hvdic-meta';
import { HANZI_COMPONENT_DICT, type HanziComponentDetail } from '@/data/hanzi-components-data';
import { getMocBanOccurrencesForChar } from '@/data/cross-text-concordance';
import { POEM_214_STANZAS, getRadicalPoemRef } from '@/data/bo-thu-214-data';

interface StrokeData {
  strokes: string[];
  medians: number[][][];
}

const strokeCache = new Map<string, StrokeData>();

const STAGES = [
  { id: 'thu-phap', code: '01', label: 'Thư Pháp & Học Chữ' },
  { id: 'doi-chieu', code: '02', label: 'Đối Chiếu Hán – Việt' },
  { id: 'doc-hieu', code: '03', label: 'Đọc Hiểu & Ngữ Pháp' },
  { id: 'kho-ngu-phap', code: '04', label: '36 Ngữ Pháp & Thuật Ngữ' },
  { id: 'on-tap', code: '05', label: 'Bài Học & Ôn Chữ' },
] as const;

const CJK_REGEX = /[\u3400-\u9FFF\uF900-\uFAFF]/;
const INLINE_CJK_SPLIT = /([\u2E80-\u2FDF\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]+)/g;
const INLINE_CJK_TEST = /[\u2E80-\u2FDF\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]/;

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

function formatIdsDisplay(ids?: string): { layout: string; formula: string } | null {
  if (!ids) return null;
  const tokens = Array.from(ids);
  const firstOp = tokens.find((t) => IDS_LAYOUT_LABELS[t]);
  const layout = firstOp ? IDS_LAYOUT_LABELS[firstOp] : 'Ghép bộ phận';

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
                const clipId = `sdclip-${char.codePointAt(0)}-${playKey}-${i}`;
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

function buildVerticalColumns(lines: string[]): { char: string; globalIdx: number; lineText: string }[][] {
  const cols: { char: string; globalIdx: number; lineText: string }[][] = [];
  let runningIdx = 0;

  for (const rawLine of lines) {
    const clauses = rawLine
      .split(/(?<=[。，：；！？])/)
      .map((s) => s.trim())
      .filter(Boolean);

    for (const clause of clauses) {
      const chars = Array.from(clause).filter((ch) => CJK_REGEX.test(ch));
      if (chars.length === 0) continue;

      const lastCol = cols[cols.length - 1];
      if (lastCol && lastCol.length <= 4 && lastCol.length + chars.length <= 9) {
        for (const ch of chars) {
          lastCol.push({ char: ch, globalIdx: runningIdx++, lineText: rawLine });
        }
      } else if (chars.length <= 11) {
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

export function SoDangPhatHocZenView() {
  const [lessonId, setLessonId] = useState<string>('q1-bai-01');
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

  // Chế độ Tự Ôn ở Cảnh 02
  const [isSelfTestBlind, setIsSelfTestBlind] = useState<boolean>(false);
  const [revealedBlindIds, setRevealedBlindIds] = useState<string[]>([]);

  // Bộ lọc trong menu 122 bài & Cảnh 04 (36 ngữ pháp)
  const [isLessonMenuOpen, setIsLessonMenuOpen] = useState<boolean>(false);
  const [menuPartFilter, setMenuPartFilter] = useState<'all' | 'q1' | 'q2'>('all');
  const [onlyFullText, setOnlyFullText] = useState<boolean>(true);
  const [menuSearch, setMenuSearch] = useState<string>('');
  const [grammarSearch, setGrammarSearch] = useState<string>('');
  const [refTab, setRefTab] = useState<'ngu-phap' | 'thuat-ngu'>('ngu-phap');

  // Modal Bài thơ 214 bộ thủ & Hộp học Thành phần nội bộ
  const [poemModalStanza, setPoemModalStanza] = useState<{ stanzaIndex: number; highlightLine?: number } | null>(null);
  const [componentModalStack, setComponentModalStack] = useState<string[]>([]);

  const revealTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hoverCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wheelLockRef = useRef<number>(0);
  const touchStartYRef = useRef<number | null>(null);

  const lesson: SoDangLesson = useMemo(
    () => ALL_SO_DANG_LESSONS.find((l) => l.id === lessonId) || ALL_SO_DANG_LESSONS[0],
    [lessonId]
  );

  // Nếu bài chưa nạp nguyên văn dài, tạo 1 đoạn nhan đề chữ Hán để người học vẫn bấm học từng chữ trên nhan đề
  const effectiveSegments: SoDangSegment[] = useMemo(() => {
    if (lesson.segments && lesson.segments.length > 0) return lesson.segments;
    return [
      {
        id: `${lesson.id}-title`,
        label: `Nhan đề · Trang ${lesson.bookPage}`,
        chuHan: [lesson.chuHanTitle || '佛學'],
        hanViet: [lesson.title],
        dichNghia: [
          `Bài học thuộc danh mục 122 bài Sơ Đẳng Phật Học Giáo Khoa Thư (Trang ${lesson.bookPage}). Bạn vẫn có thể chạm vào từng chữ Hán của nhan đề để luyện nét viết, bộ thủ và xem câu đối ứng bên Mộc Bản – Cảnh Sách.`,
        ],
      },
    ];
  }, [lesson]);

  const currentSegment = effectiveSegments[segmentIdx] || effectiveSegments[0];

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
  const activeMocBanOccurrences = useMemo(
    () => (activeTarget ? getMocBanOccurrencesForChar(activeTarget.char, 4) : null),
    [activeTarget]
  );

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
    for (const l of ALL_SO_DANG_LESSONS) {
      if (!l.segments) continue;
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

  // Hỗ trợ đọc ?bai=q1-bai-05&seg=1&char=佛 từ URL (Nhập Môn Hán Nôm / Mộc Bản)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const reqLesson = params.get('bai');
    const reqSeg = params.get('seg');
    const reqChar = params.get('char');

    const targetLesson = reqLesson ? ALL_SO_DANG_LESSONS.find((l) => l.id === reqLesson) : undefined;
    if (targetLesson) {
      setLessonId(targetLesson.id);
      const segCount = targetLesson.segments?.length || 0;
      const segNum = reqSeg && segCount > 0 ? Math.max(0, Math.min(segCount - 1, parseInt(reqSeg, 10) - 1)) : 0;
      const validSegIdx = Number.isNaN(segNum) ? 0 : segNum;
      setSegmentIdx(validSegIdx);
      setColPage(0);
      if (reqChar && targetLesson.segments && targetLesson.segments[validSegIdx]) {
        const matchedLine =
          targetLesson.segments[validSegIdx].chuHan.find((ln) => ln.includes(reqChar)) || reqChar;
        setPinnedChar({ char: reqChar, lineText: matchedLine });
        setHoveredChar({ char: reqChar, lineText: matchedLine });
        setActiveCardTab('chiet-tu');
      }
    }
  }, []);

  // Các chữ có trong từ điển thuộc bài hiện tại (cho Cảnh 05 ôn tập)
  const lessonKeyEntries = useMemo(() => {
    const found: HanziBeginnerEntry[] = [];
    const seen = new Set<string>();
    for (const seg of effectiveSegments) {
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
  }, [effectiveSegments]);

  // Các điểm Ngữ pháp Hán cổ (trong 36 điểm) có xuất hiện trực tiếp trong câu chữ bài đang học (cho Cảnh 03)
  const lessonGrammarPoints = useMemo(() => {
    const joined = effectiveSegments.flatMap((s) => s.chuHan).join('');
    const seen = new Set<string>();
    const list: SharedGrammarPoint[] = [];
    for (const [ch, gIds] of Object.entries(CHAR_TO_GRAMMAR_IDS)) {
      if (joined.includes(ch)) {
        for (const gid of gIds) {
          if (!seen.has(gid)) {
            seen.add(gid);
            const gp = SHARED_GRAMMAR_POINTS.find((x) => x.id === gid);
            if (gp) list.push(gp);
          }
        }
      }
    }
    return list;
  }, [effectiveSegments]);

  // Danh sách bài lọc trong Dropdown Menu
  const filteredMenuLessons = useMemo(() => {
    let list = ALL_SO_DANG_LESSONS;
    if (menuPartFilter === 'q1') list = list.filter((l) => l.partId === 'quyen-1-phat-hoc-co-ban');
    if (menuPartFilter === 'q2') list = list.filter((l) => l.partId === 'quyen-2-phat-su');
    if (onlyFullText) list = list.filter((l) => Boolean(l.segments && l.segments.length > 0));
    if (menuSearch.trim()) {
      const q = menuSearch.trim().toLowerCase();
      list = list.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.chuHanTitle.toLowerCase().includes(q) ||
          (l.grammarFocus && l.grammarFocus.toLowerCase().includes(q))
      );
    }
    return list;
  }, [menuPartFilter, onlyFullText, menuSearch]);

  const filteredAllGrammar = useMemo(() => {
    if (!grammarSearch.trim()) return SHARED_GRAMMAR_POINTS;
    const q = grammarSearch.trim().toLowerCase();
    return SHARED_GRAMMAR_POINTS.filter(
      (g) =>
        g.chuHan.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.explanation.toLowerCase().includes(q) ||
        g.lessonRef.toLowerCase().includes(q)
    );
  }, [grammarSearch]);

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

  let localCounter = 0;
  const partLabel = lesson.partId === 'quyen-2-phat-su' ? 'Quyển II' : 'Quyển I';

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-[200] h-screen w-screen overflow-hidden bg-white text-[#1A1613] selection:bg-[#9E2A2B] selection:text-white flex flex-col justify-between"
      style={{ fontFamily: "'UTM Avo', sans-serif" }}
    >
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

      {/* ── MÁI CHÙA HÒA PHÚC GÓC PHẢI TRÊN & TAN MỜ DẦN VÀO NỀN TRẮNG ── */}
      <div
        className={`pointer-events-none select-none fixed -top-2 sm:-top-4 right-0 z-10 mix-blend-multiply transition-all duration-700 ease-out ${
          stageIdx === 0
            ? 'w-[100vw] sm:w-[84vw] lg:w-[74vw] xl:w-[66vw] max-w-[1080px] opacity-95 scale-100'
            : 'w-[82vw] sm:w-[62vw] lg:w-[50vw] max-w-[740px] opacity-22 scale-95'
        }`}
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 52%, rgba(0,0,0,0.45) 75%, rgba(0,0,0,0) 95%)',
          maskImage:
            'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 52%, rgba(0,0,0,0.45) 75%, rgba(0,0,0,0) 95%)',
        }}
      >
        <img
          src="/assets/mai-chua-so-dang-phat-hoc.webp"
          alt="Mái chùa Tùng Lâm Hòa Phúc"
          className="w-full h-auto object-contain object-right-top block"
        />
      </div>

      {/* ── THANH TRÊN TỐI GIẢN: QUAY LẠI · CHỌN BÀI SƠ ĐẲNG PHẬT HỌC · THƠ 214 BỘ THỦ ── */}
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

          {/* Bộ chọn bài Sơ Đẳng Phật Học Giáo Khoa Thư */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsLessonMenuOpen((v) => !v)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/88 backdrop-blur-sm border border-[#1A1613]/12 hover:border-[#9E2A2B]/45 text-xs font-semibold text-[#1A1613] transition-colors cursor-pointer max-w-[235px] sm:max-w-[380px]"
            >
              {lesson.chuHanTitle && (
                <span className="font-fzkai text-base sm:text-lg text-[#9E2A2B] shrink-0">
                  {lesson.chuHanTitle.slice(0, 4)}
                </span>
              )}
              <span className="truncate">
                {partLabel} · {lesson.title}
              </span>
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
                  className="absolute left-0 top-full mt-2 z-50 w-[320px] sm:w-[410px] max-h-[76vh] overflow-y-auto bg-white/98 backdrop-blur-md border border-[#1A1613]/12 rounded-2xl shadow-[0_20px_50px_rgba(26,22,19,0.14)] p-3 space-y-2.5"
                >
                  <div className="px-1.5 pt-0.5 pb-2 border-b border-[#1A1613]/8 space-y-2">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-[#9E2A2B] font-bold">
                        {SO_DANG_COURSE_META.title} ({SO_DANG_COURSE_META.chuHanTitle})
                      </p>
                      <p className="text-[11px] text-[#1A1613]/55">
                        Quyển I (80 bài) &amp; Quyển II Phật sử (42 bài) · Đã nạp đủ nguyên văn {SO_DANG_COURSE_META.fullTextCount} bài
                      </p>
                    </div>

                    {/* Tìm nhanh bài học */}
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-[#1A1613]/40 absolute left-2.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={menuSearch}
                        onChange={(e) => setMenuSearch(e.target.value)}
                        placeholder="Tìm tên bài, chữ Hán, điểm ngữ pháp..."
                        className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[#FAF8F3] border border-[#1A1613]/12 text-xs text-[#1A1613] focus:outline-none focus:border-[#9E2A2B]/50"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-1.5 flex-wrap text-[11px]">
                      <div className="inline-flex rounded-full bg-[#FAF8F3] border border-[#1A1613]/10 p-0.5">
                        {(
                          [
                            ['all', 'Tất cả'],
                            ['q1', 'Quyển I'],
                            ['q2', 'Quyển II'],
                          ] as const
                        ).map(([k, lb]) => (
                          <button
                            key={k}
                            type="button"
                            onClick={() => setMenuPartFilter(k)}
                            className={`px-2 py-0.5 rounded-full cursor-pointer transition-colors ${
                              menuPartFilter === k ? 'bg-[#1A1613] text-white font-bold' : 'text-[#1A1613]/65'
                            }`}
                          >
                            {lb}
                          </button>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setOnlyFullText((v) => !v)}
                        className={`px-2.5 py-1 rounded-full border text-[10.5px] font-semibold cursor-pointer transition-colors ${
                          onlyFullText
                            ? 'bg-[#9E2A2B] text-white border-[#9E2A2B]'
                            : 'bg-white text-[#1A1613]/70 border-[#1A1613]/15 hover:border-[#9E2A2B]/40'
                        }`}
                      >
                        {onlyFullText ? `Đủ nguyên văn (${SO_DANG_COURSE_META.fullTextCount})` : 'Hiện cả 122 bài'}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1">
                    {filteredMenuLessons.map((l) => {
                      const active = l.id === lesson.id;
                      const pShort = l.partId === 'quyen-2-phat-su' ? 'Q.II' : 'Q.I';
                      const hasFull = Boolean(l.segments && l.segments.length > 0);
                      return (
                        <button
                          key={l.id}
                          type="button"
                          onClick={() => handleSelectLesson(l.id)}
                          className={`w-full text-left px-3 py-2 rounded-xl transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                            active ? 'bg-[#1A1613] text-white' : 'hover:bg-[#FAF8F3] text-[#1A1613]/85'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-bold truncate">
                              {pShort} · {l.title}
                            </div>
                            <div className={`text-[10px] flex items-center gap-1.5 flex-wrap ${active ? 'text-white/65' : 'text-[#1A1613]/50'}`}>
                              <span>Trang {l.bookPage}</span>
                              {l.grammarFocus && <span>· Ngữ pháp: {l.grammarFocus}</span>}
                              {hasFull && (
                                <span
                                  className={`px-1.5 py-0.2 rounded-full font-bold ${
                                    active ? 'bg-[#F7E3A3]/20 text-[#F7E3A3]' : 'bg-[#9E2A2B]/10 text-[#9E2A2B]'
                                  }`}
                                >
                                  Đủ nguyên văn
                                </span>
                              )}
                            </div>
                          </div>
                          {l.chuHanTitle && (
                            <span
                              className={`font-fzkai text-base sm:text-lg shrink-0 ${
                                active ? 'text-[#F7E3A3]' : 'text-[#9E2A2B]'
                              }`}
                            >
                              {l.chuHanTitle.slice(0, 5)}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>

          <span
            className="hidden xl:inline-block text-[11px] text-[#7A5928] bg-white/80 backdrop-blur-xs border border-[#D4A030]/25 rounded-full px-2.5 py-1 truncate max-w-[350px]"
            title={SO_DANG_COURSE_META.author}
          >
            Biên soạn: <strong className="font-semibold text-[#5A421D]">Thích Thiện Nhơn · ĐS. Thái Hư duyệt</strong>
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
        {/* ═══════════════ CẢNH 01: THƯ PHÁP CHỮ HÁN DƯỚI MÁI CHÙA HÒA PHÚC + CHÚ THÍCH LỆCH TRÁI ═══════════════ */}
        {stageIdx === 0 && (
          <div
            key={`sd-stage-0-${lesson.id}-${segmentIdx}-${colPage}`}
            className="stage-enter w-full h-full grid grid-cols-1 lg:grid-cols-12 items-stretch gap-4 lg:gap-6"
          >
            {/* NỬA TRÁI: HIỆN KHUNG HỌC CHỮ & ĐỐI ỨNG MỘC BẢN KHI RÊ / CHẠM CHỮ HÁN */}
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
                    {/* Đầu thẻ: Viết từng nét + Âm Hán Việt + Nút nghe & ghim */}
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
                            {activeEntry && activeEntry.pinyin && (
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
                                setPinnedChar(pinnedChar?.char === activeTarget.char ? null : activeTarget)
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

                    {/* Thân thẻ */}
                    {activeEntry ? (
                      activeCardTab === 'chiet-tu' ? (
                        <div className="space-y-3.5 text-[12.5px] sm:text-[13.5px] leading-relaxed text-[#1A1613]/88">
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
                          ) : null}

                          {/* Mẹo nhớ */}
                          <div className="p-3.5 rounded-xl bg-[#FCF9F0] border border-[#D4A030]/30 text-[#5A421D] leading-[1.85]">
                            <strong className="text-[#8C5B0A]">Cách nhớ nhanh: </strong>
                            {renderWithLargeHanzi(activeEntry.memoryFormula)}
                          </div>

                          {/* Nghĩa Phật học */}
                          {activeEntry.dharmaNote && (
                            <p className="leading-[1.85]">{renderWithLargeHanzi(activeEntry.dharmaNote)}</p>
                          )}

                          {/* Giải nghĩa thuật ngữ & Ngữ pháp Hán cổ ngay trong giáo trình Sơ Đẳng */}
                          {activeSoDangVocab &&
                            (activeSoDangVocab.vocabEntries.length > 0 ||
                              activeSoDangVocab.grammarPoints.length > 0) && (
                              <div className="space-y-2.5">
                                {activeSoDangVocab.vocabEntries.map((v) => (
                                  <div
                                    key={v.id}
                                    className="p-3 rounded-xl bg-[#FAF8F3] border border-[#D4A030]/30 text-xs space-y-1.5"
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
                                  </div>
                                ))}

                                {activeSoDangVocab.grammarPoints.map((gp) => (
                                  <div
                                    key={gp.id}
                                    className="p-2.5 rounded-lg bg-[#FAF8F3] border border-[#1A1613]/8 text-xs space-y-1"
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

                          {/* ĐỐI ỨNG CHIỀU NGƯỢC LẠI: TỪ VỰNG NÀY XUẤT HIỆN TRONG MỘC BẢN – CẢNH SÁCH NHƯ THẾ NÀO */}
                          {activeMocBanOccurrences && activeMocBanOccurrences.sentenceMatches.length > 0 && (
                            <div className="p-3.5 rounded-xl bg-[#F7F4EC] border border-[#D4A030]/35 space-y-2.5">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[10.5px] uppercase tracking-[0.16em] font-bold text-[#9E2A2B]">
                                  Xuất hiện trong Mộc Bản – Cảnh Sách
                                </span>
                                <span className="text-[11px] font-semibold text-[#7A5928]">
                                  Gặp trong {activeMocBanOccurrences.totalSentenceCount} câu
                                </span>
                              </div>

                              {activeMocBanOccurrences.sentenceMatches.map((occ, idx) => (
                                <div
                                  key={`${occ.lessonId}-${occ.segmentNumber}-${idx}`}
                                  className="p-3 rounded-lg bg-white/95 border border-[#1A1613]/10 text-xs space-y-1.5"
                                >
                                  <div className="flex items-center justify-between gap-2 flex-wrap">
                                    <span className="font-bold text-[#1A1613]">{occ.lessonTitle}</span>
                                    <span className="px-2 py-0.5 rounded bg-[#FCF9F0] border border-[#D4A030]/35 text-[10.5px] font-semibold text-[#8C5B0A]">
                                      Đoạn {occ.segmentNumber}
                                    </span>
                                  </div>

                                  <p className="font-fzkai text-[19px] sm:text-[21px] text-[#1A1613] leading-[1.8] tracking-wide">
                                    {Array.from(occ.chuHanLine).map((c, ci) =>
                                      c === activeTarget.char ? (
                                        <strong
                                          key={ci}
                                          className="text-[#9E2A2B] font-bold underline decoration-[#9E2A2B]/55 underline-offset-4"
                                        >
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

                                  {occ.dienNomLine && (
                                    <p className="text-[11.5px] italic text-[#7A5928] leading-relaxed">
                                      Diễn Nôm: “{occ.dienNomLine}”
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
                      <div className="space-y-2.5 text-xs sm:text-[13px] text-[#1A1613]/80 leading-relaxed">
                        <div className="p-3 rounded-xl bg-[#FAF8F3] border border-[#1A1613]/8 space-y-1">
                          <div className="text-[10px] uppercase tracking-wider text-[#1A1613]/45 font-bold">
                            Trong câu nguyên văn
                          </div>
                          <p className="font-fzkai text-2xl text-[#1A1613] leading-relaxed">{activeTarget.lineText}</p>
                        </div>

                        {activeMocBanOccurrences && activeMocBanOccurrences.sentenceMatches.length > 0 && (
                          <div className="p-3 rounded-xl bg-[#F7F4EC] border border-[#D4A030]/35 space-y-2">
                            <div className="text-[10px] uppercase tracking-wider font-bold text-[#9E2A2B]">
                              Xuất hiện trong Mộc Bản – Cảnh Sách
                            </div>
                            {activeMocBanOccurrences.sentenceMatches.map((occ, idx) => (
                              <div key={idx} className="p-2.5 rounded-lg bg-white border border-[#1A1613]/10 text-xs space-y-1">
                                <div className="font-bold text-[#1A1613]">
                                  {occ.lessonTitle} · Đoạn {occ.segmentNumber}
                                </div>
                                <p className="font-fzkai text-[19px] text-[#9E2A2B] leading-relaxed">{occ.chuHanLine}</p>
                                <p className="text-[#1A1613]/80">{occ.meaningLine}</p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* NỬA PHẢI: CHỮ HÁN RỦ TỰ DO NGAY DƯỚI MÁI CHÙA HÒA PHÚC */}
            <div
              className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-center lg:items-end justify-start lg:pr-8 xl:pr-14 pt-16 sm:pt-24 lg:pt-[23vh] xl:pt-[25vh] pb-4 overflow-y-auto"
              data-inner-scroll="true"
            >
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
                          學
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {!lesson.segments && (
                <p className="mt-6 max-w-sm text-right text-[11.5px] text-[#7A5928] bg-[#FCF9F0]/90 border border-[#D4A030]/35 px-3.5 py-2 rounded-xl">
                  Bài này (Trang {lesson.bookPage}) đang hiển thị nhan đề chữ Hán. Hãy chạm vào từng chữ để học bộ thủ &amp; câu đối ứng, hoặc mở bộ chọn bài góc trái để xem {SO_DANG_COURSE_META.fullTextCount} bài đã nạp trọn vẹn nguyên văn.
                </p>
              )}
            </div>
          </div>
        )}

        {/* ═══════════════ CẢNH 02: ĐỐI CHIẾU CHỮ HÁN – PHIÊN ÂM HÁN-VIỆT – DỊCH NGHĨA ═══════════════ */}
        {stageIdx === 1 && (
          <div
            key={`sd-stage-1-${lesson.id}`}
            data-inner-scroll="true"
            className="stage-enter w-full max-w-4xl max-h-[78vh] overflow-y-auto px-2 sm:px-4 py-3 space-y-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#1A1613]/10 pb-3.5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E2A2B] font-bold">
                  {partLabel} · Trang {lesson.bookPage} · Sơ Đẳng Phật Học Giáo Khoa Thư
                </p>
                <h1 className="text-lg sm:text-2xl font-bold text-[#1A1613] flex items-baseline gap-2.5 flex-wrap">
                  <span>{lesson.title}</span>
                  {lesson.chuHanTitle && (
                    <span className="font-fzkai text-xl sm:text-2xl text-[#9E2A2B] font-normal">
                      {lesson.chuHanTitle}
                    </span>
                  )}
                </h1>
                <p className="text-xs text-[#7A5928] mt-1">
                  <strong>Biên soạn:</strong> {lesson.author}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsSelfTestBlind((v) => !v);
                  setRevealedBlindIds([]);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold border transition-colors cursor-pointer self-start sm:self-auto ${
                  isSelfTestBlind
                    ? 'bg-[#9E2A2B] text-white border-[#9E2A2B]'
                    : 'bg-white text-[#1A1613]/75 border-[#1A1613]/15 hover:border-[#9E2A2B]/50'
                }`}
                title="Tạm che phiên âm Hán-Việt & Dịch nghĩa để nhìn chữ Hán tự nhẩm ôn bài"
              >
                {isSelfTestBlind ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{isSelfTestBlind ? 'Đang Tự Ôn (Bấm đoạn để hé lộ)' : 'Chế độ Tự Ôn'}</span>
              </button>
            </div>

            <div className="space-y-4">
              {effectiveSegments.map((seg, sIdx) => {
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
                        Đoạn {sIdx + 1} · {seg.label}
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

                    {/* 1. Chữ Hán gốc */}
                    <div className="space-y-1">
                      {seg.chuHan.map((line, i) => (
                        <p key={i} className="font-fzkai text-xl sm:text-2xl text-[#1A1613] leading-relaxed tracking-wide">
                          {line}
                        </p>
                      ))}
                    </div>

                    {/* 2. Phiên âm Hán-Việt */}
                    <div
                      className={`space-y-1 text-xs sm:text-[14px] text-[#5A421D] font-semibold leading-relaxed transition-all ${
                        isRevealed ? 'blur-0 opacity-100' : 'blur-[5px] opacity-40 select-none'
                      }`}
                    >
                      {seg.hanViet.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>

                    {/* 3. Dịch nghĩa sát văn */}
                    <div
                      className={`pt-2 border-t border-[#1A1613]/8 space-y-1 text-xs sm:text-[13.5px] text-[#1A1613]/82 leading-relaxed transition-all ${
                        isRevealed ? 'blur-0 opacity-100' : 'blur-[5px] opacity-35 select-none'
                      }`}
                    >
                      <div className="text-[10px] uppercase tracking-wider text-[#9E2A2B]/80 font-bold">
                        Dịch nghĩa sát văn
                      </div>
                      {seg.dichNghia.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ═══════════════ CẢNH 03: ĐỌC HIỂU, ĐẠI Ý & NGỮ PHÁP HÁN CỔ TRONG BÀI ═══════════════ */}
        {stageIdx === 2 && (
          <div
            key={`sd-stage-2-${lesson.id}`}
            data-inner-scroll="true"
            className="stage-enter w-full max-w-3xl max-h-[76vh] overflow-y-auto px-2 sm:px-4 py-3 space-y-6"
          >
            <div className="text-center space-y-1.5">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#9E2A2B] font-bold">
                Sơ Đẳng Phật Học Giáo Khoa Thư · Đọc Hiểu &amp; Phân Tích Ngữ Pháp
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1A1613]">
                {lesson.title}{' '}
                {lesson.chuHanTitle && (
                  <span className="font-fzkai text-2xl text-[#9E2A2B] font-normal">({lesson.chuHanTitle})</span>
                )}
              </h2>
              {lesson.grammarFocus && (
                <p className="text-xs font-semibold text-[#8C5B0A]">
                  Trọng tâm ngữ pháp bài học: {lesson.grammarFocus}
                </p>
              )}
            </div>

            {lesson.mainIdea && (
              <div className="p-5 rounded-2xl bg-[#FCF9F0] border border-[#D4A030]/35 space-y-1.5">
                <div className="text-[11px] uppercase tracking-wider font-bold text-[#8C5B0A]">Đại Ý Toàn Bài</div>
                <p className="text-sm sm:text-[15px] leading-[1.85] text-[#1A1613]/88 text-justify [text-align-last:left]">
                  {lesson.mainIdea}
                </p>
              </div>
            )}

            {/* Từ vựng & Bộ thủ trọng tâm của bài */}
            {lesson.vocabNotes && lesson.vocabNotes.length > 0 && (
              <div className="space-y-2.5">
                <h3 className="text-xs uppercase tracking-[0.18em] font-bold text-[#1A1613]/55">
                  Từ Vựng &amp; Bộ Thủ Trọng Tâm Trong Bài
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {lesson.vocabNotes.map((v, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-white border border-[#1A1613]/10 space-y-1.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-2">
                          <span className="font-fzkai text-2xl text-[#9E2A2B]">{v.word}</span>
                          <span className="text-xs font-bold text-[#1A1613]">{v.hanViet}</span>
                        </div>
                        <span className="text-xs text-[#7A5928]">
                          Bộ: <span className="font-fzkai text-lg text-[#9E2A2B]">{v.radical}</span>
                        </span>
                      </div>
                      <p className="text-xs text-[#1A1613]/80 leading-[1.8]">{renderWithLargeHanzi(v.meaning)}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Các điểm Ngữ pháp Hán cổ xuất hiện ngay trong bài này */}
            {lessonGrammarPoints.length > 0 && (
              <div className="space-y-2.5">
                <h3 className="text-xs uppercase tracking-[0.18em] font-bold text-[#1A1613]/55">
                  Cấu Trúc &amp; Hư Từ Hán Cổ Gặp Trong Bài ({lessonGrammarPoints.length} điểm)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {lessonGrammarPoints.map((gp) => (
                    <div key={gp.id} className="p-3.5 rounded-xl bg-[#FAF8F3]/90 border border-[#1A1613]/8 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#1A1613] flex items-baseline gap-1.5">
                          <span className="font-fzkai text-2xl text-[#9E2A2B]">{gp.chuHan}</span>
                          <span className="text-[#7A5928]">({gp.category})</span>
                        </span>
                        <span className="text-[10.5px] px-2 py-0.5 rounded-full bg-white border border-[#1A1613]/10 text-[#8C5B0A] font-semibold">
                          {gp.lessonRef}
                        </span>
                      </div>
                      <p className="text-xs text-[#1A1613]/80 leading-[1.8]">{renderWithLargeHanzi(gp.explanation)}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ═══════════════ CẢNH 04: KHO 36 ĐIỂM NGỮ PHÁP HÁN CỔ & 12 THUẬT NGỮ CỐT LÕI ═══════════════ */}
        {stageIdx === 3 && (
          <div
            key="sd-stage-3"
            data-inner-scroll="true"
            className="stage-enter w-full max-w-4xl max-h-[76vh] overflow-y-auto px-2 sm:px-4 py-3 space-y-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#1A1613]/10 pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#9E2A2B] font-bold">
                  Phương Pháp Phân Tích Hán Cổ GS. Nguyễn Khuê
                </p>
                <h2 className="text-xl sm:text-2xl font-bold text-[#1A1613]">
                  Hệ Thống Ngữ Pháp &amp; Thuật Ngữ Sơ Đẳng
                </h2>
              </div>

              <div className="inline-flex rounded-full bg-[#FAF8F3] border border-[#1A1613]/10 p-0.5 text-xs self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setRefTab('ngu-phap')}
                  className={`px-3 py-1 rounded-full cursor-pointer transition-colors ${
                    refTab === 'ngu-phap' ? 'bg-[#1A1613] text-white font-bold' : 'text-[#1A1613]/65'
                  }`}
                >
                  36 Ngữ Pháp Hán Cổ
                </button>
                <button
                  type="button"
                  onClick={() => setRefTab('thuat-ngu')}
                  className={`px-3 py-1 rounded-full cursor-pointer transition-colors ${
                    refTab === 'thuat-ngu' ? 'bg-[#1A1613] text-white font-bold' : 'text-[#1A1613]/65'
                  }`}
                >
                  12 Thuật Ngữ Nền Tảng
                </button>
              </div>
            </div>

            {refTab === 'ngu-phap' ? (
              <div className="space-y-4">
                <div className="relative max-w-sm">
                  <Search className="w-3.5 h-3.5 text-[#1A1613]/40 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={grammarSearch}
                    onChange={(e) => setGrammarSearch(e.target.value)}
                    placeholder="Tìm hư từ (之, 所, 者…也, 豈, 寧…)"
                    className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[#FAF8F3] border border-[#1A1613]/12 text-xs"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {filteredAllGrammar.map((gp, idx) => (
                    <div
                      key={gp.id}
                      className="p-4 rounded-2xl bg-[#FAF8F3]/80 border border-[#1A1613]/10 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-baseline gap-2">
                          <span className="text-[11px] font-mono text-[#1A1613]/40">#{idx + 1}</span>
                          <span className="font-fzkai text-2xl text-[#9E2A2B]">{gp.chuHan}</span>
                          <span className="text-xs font-bold text-[#7A5928]">{gp.category}</span>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-[#FCF9F0] border border-[#D4A030]/35 text-[10px] font-semibold text-[#8C5B0A]">
                          {gp.lessonRef}
                        </span>
                      </div>
                      <p className="text-xs text-[#1A1613]/82 leading-[1.8]">{renderWithLargeHanzi(gp.explanation)}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {SHARED_BUDDHIST_GLOSSARY.map((term) => (
                  <div
                    key={term.id}
                    className="p-4 rounded-2xl bg-[#FAF8F3]/85 border border-[#1A1613]/10 space-y-1.5"
                  >
                    <div className="flex items-baseline justify-between gap-2 flex-wrap">
                      <span className="text-sm font-bold text-[#1A1613]">{term.term}</span>
                      <span className="font-fzkai text-xl sm:text-2xl text-[#9E2A2B]">{term.chuHan}</span>
                    </div>
                    <p className="text-xs text-[#1A1613]/82 leading-[1.8]">{renderWithLargeHanzi(term.meaning)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ═══════════════ CẢNH 05: BÀI HỌC RÚT RA & ÔN CHỮ CỐT LÕI (BẤM NHẢY VỀ VIẾT NÉT) ═══════════════ */}
        {stageIdx === 4 && (
          <div
            key={`sd-stage-4-${lesson.id}`}
            data-inner-scroll="true"
            className="stage-enter w-full max-w-4xl max-h-[76vh] overflow-y-auto px-2 sm:px-4 py-3 space-y-6"
          >
            <div className="text-center space-y-1.5">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#9E2A2B] font-bold">
                Tổng Kết &amp; Ôn Tập Chữ Hán Theo Bộ Thủ
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1A1613]">
                Chữ Hán Trong Bài &amp; Ghi Nhớ Thực Hành
              </h2>
            </div>

            {lessonKeyEntries.length > 0 && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#7A5928]">
                    Chữ Hán Trong Bài ({lessonKeyEntries.length} chữ — bấm để xem viết từng nét &amp; câu đối ứng)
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
                        const foundSegIdx = effectiveSegments.findIndex((s) =>
                          s.chuHan.some((line) => line.includes(entry.char))
                        );
                        if (foundSegIdx >= 0) {
                          setSegmentIdx(foundSegIdx);
                          setColPage(0);
                        }
                        const matchedLine =
                          effectiveSegments[Math.max(0, foundSegIdx)]?.chuHan.find((l) => l.includes(entry.char)) ||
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

            {lesson.takeaways && lesson.takeaways.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {lesson.takeaways.map((tk, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-[#FCF9F0] border border-[#D4A030]/30 space-y-1">
                    <div className="text-xs font-bold text-[#8C5B0A]">{tk.name}</div>
                    <p className="text-xs text-[#1A1613]/80 leading-relaxed">{tk.description}</p>
                  </div>
                ))}
              </div>
            )}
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

      {/* ── CHÂN TRANG CỐ ĐỊNH: LUÔN HIỂN THỊ ĐẦY ĐỦ CÁC ĐOẠN + MŨI TÊN CHUYỂN CẢNH ── */}
      <footer className="relative z-40 pb-3 pt-1.5 px-4 flex flex-col items-center justify-center gap-1.5 shrink-0 bg-gradient-to-t from-white via-white/95 to-transparent">
        {stageIdx === 0 && (
          <div className="w-full max-w-5xl flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-[11px]">
            <div className="inline-flex flex-wrap items-center justify-center gap-1 bg-white/92 backdrop-blur-sm border border-[#1A1613]/12 rounded-full px-2 py-1 shadow-[0_4px_18px_rgba(26,22,19,0.06)]">
              {effectiveSegments.map((seg, sIdx) => {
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
                    {effectiveSegments.length === 1 && (
                      <span className="ml-1 font-normal opacity-85 hidden sm:inline">· {seg.label}</span>
                    )}
                  </button>
                );
              })}

              {effectiveSegments.length > 1 && (
                <span className="hidden md:inline-block pl-1.5 pr-2 text-[11px] text-[#7A5928] font-medium border-l border-[#1A1613]/10 max-w-[260px] truncate">
                  {currentSegment.label}
                </span>
              )}
            </div>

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

      {/* ── HỘP HỌC THÀNH PHẦN / BỘ THỦ NỘI BỘ ── */}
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
                      <span className="text-xs font-mono text-[#1A1613]/45">/{activeComponentDetail.pinyin}/</span>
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

            <div className="p-3.5 rounded-xl bg-[#FCF9F0] border border-[#D4A030]/30 text-xs sm:text-[13.5px] text-[#5A421D] leading-[1.85]">
              <strong className="text-[#8C5B0A]">Cách hiểu &amp; ghi nhớ: </strong>
              {renderWithLargeHanzi(activeComponentDetail.memoryHint)}
            </div>

            {activeComponentDetail.usedInChars.length > 0 && (
              <div className="space-y-2 pt-1 border-t border-[#1A1613]/8">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#1A1613]/55">
                  Các chữ họ hàng cùng chứa thành phần này ({activeComponentDetail.usedInChars.length} chữ)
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
