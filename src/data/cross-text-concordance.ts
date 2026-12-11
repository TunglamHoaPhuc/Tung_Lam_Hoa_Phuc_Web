/**
 * Chỉ mục đối ứng câu chữ hai chiều (Bidirectional Sentence Concordance) giữa:
 *  1. Những Điều Căn Bản — Mộc Bản & Cảnh Sách (MOC_BAN_LESSONS)
 *  2. Sơ Đẳng Phật Học Giáo Khoa Thư (SO_DANG_PARTS)
 *
 * Bất kỳ chữ Hán nào xuất hiện trong bài kệ / đoạn văn của bên kia (dù chỉ xuất hiện 1 lần trong câu)
 * đều được trích xuất chính xác: Bài nào · Đoạn mấy · Câu nguyên văn · Phiên âm · Ý nghĩa của câu đó.
 */

import { MOC_BAN_LESSONS, HANZI_BEGINNER_DICT } from './moc-ban-canh-sach-data';
import { SO_DANG_PARTS } from './so-dang-phat-hoc-data';

const CJK_REGEX = /[\u3400-\u9FFF\uF900-\uFAFF]/;

export interface SoDangSentenceOccurrence {
  lessonId: string;
  partLabel: string;
  lessonTitle: string;
  bookPage: number;
  segmentNumber: number;
  segmentLabel: string;
  chuHanLine: string;
  hanVietLine: string;
  meaningLine: string;
}

export interface SoDangTitleOccurrence {
  lessonId: string;
  partLabel: string;
  lessonTitle: string;
  chuHanTitle: string;
  bookPage: number;
}

export interface MocBanSentenceOccurrence {
  lessonId: string;
  lessonTitle: string;
  segmentNumber: number;
  segmentLabel: string;
  chuHanLine: string;
  hanVietLine: string;
  meaningLine: string;
  dienNomLine?: string;
}

/** Tạo phiên âm Hán-Việt sát từng chữ cho các câu văn xuôi gộp đoạn */
function buildLineHanVietFallback(chuHanLine: string): string {
  const tokens: string[] = [];
  let needCap = true;

  for (let i = 0; i < chuHanLine.length; i++) {
    const ch = chuHanLine[i];
    if (CJK_REGEX.test(ch)) {
      let reading = (HANZI_BEGINNER_DICT[ch]?.hanViet || ch).split('/')[0].trim().toLowerCase();
      // Điều chỉnh một vài chữ đa âm ngữ cảnh cố định trong Cảnh sách
      if (ch === '樂' && chuHanLine.includes('不樂為')) reading = 'nhạo';
      if (ch === '要' && chuHanLine.includes('要曲')) reading = 'yêu';
      if (needCap && reading.length > 0) {
        reading = reading.charAt(0).toUpperCase() + reading.slice(1);
        needCap = false;
      }
      tokens.push(reading);
    } else if (ch === '，' || ch === '、') {
      if (tokens.length > 0) tokens[tokens.length - 1] += ',';
    } else if (ch === '。') {
      if (tokens.length > 0) tokens[tokens.length - 1] += '.';
      needCap = true;
    } else if (ch === '：') {
      if (tokens.length > 0) tokens[tokens.length - 1] += ':';
      needCap = true;
    } else if (ch === '！') {
      if (tokens.length > 0) tokens[tokens.length - 1] += '!';
      needCap = true;
    } else if (ch === '？') {
      if (tokens.length > 0) tokens[tokens.length - 1] += '?';
      needCap = true;
    }
  }

  return tokens.join(' ');
}

let soDangSentenceIndex: Map<string, SoDangSentenceOccurrence[]> | null = null;
let soDangTitleIndex: Map<string, SoDangTitleOccurrence[]> | null = null;
let mocBanSentenceIndex: Map<string, MocBanSentenceOccurrence[]> | null = null;

function ensureSoDangIndex() {
  if (soDangSentenceIndex && soDangTitleIndex) return;
  soDangSentenceIndex = new Map();
  soDangTitleIndex = new Map();

  for (const part of SO_DANG_PARTS) {
    const partLabel = part.id.startsWith('quyen-2') ? 'Quyển II' : 'Quyển I';
    for (const lesson of part.lessons) {
      if (lesson.segments && lesson.segments.length > 0) {
        lesson.segments.forEach((seg, sIdx) => {
          seg.chuHan.forEach((chuHanLine, lIdx) => {
            const occ: SoDangSentenceOccurrence = {
              lessonId: lesson.id,
              partLabel,
              lessonTitle: lesson.title,
              bookPage: lesson.bookPage,
              segmentNumber: sIdx + 1,
              segmentLabel: seg.label,
              chuHanLine,
              hanVietLine: seg.hanViet[lIdx] || '',
              meaningLine: seg.dichNghia[lIdx] || '',
            };
            const seenInLine = new Set<string>();
            for (const ch of Array.from(chuHanLine)) {
              if (!CJK_REGEX.test(ch) || seenInLine.has(ch)) continue;
              seenInLine.add(ch);
              const list = soDangSentenceIndex!.get(ch) || [];
              list.push(occ);
              soDangSentenceIndex!.set(ch, list);
            }
          });
        });
      } else if (lesson.chuHanTitle) {
        // Với các bài trong mục lục 122 bài chưa nạp nội dung chi tiết, vẫn ghi nhận chữ xuất hiện trên đầu đề bài học
        const seenInTitle = new Set<string>();
        for (const ch of Array.from(lesson.chuHanTitle)) {
          if (!CJK_REGEX.test(ch) || seenInTitle.has(ch)) continue;
          seenInTitle.add(ch);
          const tList = soDangTitleIndex.get(ch) || [];
          tList.push({
            lessonId: lesson.id,
            partLabel,
            lessonTitle: lesson.title,
            chuHanTitle: lesson.chuHanTitle,
            bookPage: lesson.bookPage,
          });
          soDangTitleIndex.set(ch, tList);
        }
      }
    }
  }
}

function ensureMocBanIndex() {
  if (mocBanSentenceIndex) return;
  mocBanSentenceIndex = new Map();

  for (const lesson of MOC_BAN_LESSONS) {
    lesson.segments.forEach((seg, sIdx) => {
      const exactHanViet = seg.hanViet.length === seg.chuHan.length;
      const exactDienNom = Boolean(seg.dienNom && seg.dienNom.length === seg.chuHan.length);

      seg.chuHan.forEach((chuHanLine, lIdx) => {
        const hanVietLine = exactHanViet
          ? (seg.hanViet[lIdx] || '').replace(/\s*●\s*/g, '').trim()
          : buildLineHanVietFallback(chuHanLine);
        const meaningLine = (seg.dichNghia && seg.dichNghia[lIdx]) || '';
        const dienNomLine = exactDienNom && seg.dienNom ? seg.dienNom[lIdx] : undefined;

        const occ: MocBanSentenceOccurrence = {
          lessonId: lesson.id,
          lessonTitle: lesson.title,
          segmentNumber: sIdx + 1,
          segmentLabel: seg.label,
          chuHanLine,
          hanVietLine,
          meaningLine,
          dienNomLine,
        };

        const seenInLine = new Set<string>();
        for (const ch of Array.from(chuHanLine)) {
          if (!CJK_REGEX.test(ch) || seenInLine.has(ch)) continue;
          seenInLine.add(ch);
          const list = mocBanSentenceIndex!.get(ch) || [];
          list.push(occ);
          mocBanSentenceIndex!.set(ch, list);
        }
      });
    });
  }
}

/**
 * Tra cứu mọi câu trong Sơ Đẳng Phật Học Giáo Khoa Thư có chứa chữ `char`
 * (ưu tiên gom mỗi bài 1 câu tiêu biểu nhất trước để người học thấy đa dạng ngữ cảnh).
 */
export function getSoDangOccurrencesForChar(
  char: string,
  maxItems = 4
): {
  sentenceMatches: SoDangSentenceOccurrence[];
  titleMatches: SoDangTitleOccurrence[];
  totalSentenceCount: number;
} {
  ensureSoDangIndex();
  const all = soDangSentenceIndex!.get(char) || [];
  const picked: SoDangSentenceOccurrence[] = [];
  const usedLessons = new Set<string>();

  for (const item of all) {
    if (!usedLessons.has(item.lessonId)) {
      usedLessons.add(item.lessonId);
      picked.push(item);
      if (picked.length >= maxItems) break;
    }
  }
  if (picked.length < maxItems) {
    for (const item of all) {
      if (!picked.includes(item)) {
        picked.push(item);
        if (picked.length >= maxItems) break;
      }
    }
  }

  const allTitles = (soDangTitleIndex!.get(char) || []).filter((t) => !usedLessons.has(t.lessonId));

  return {
    sentenceMatches: picked,
    titleMatches: allTitles.slice(0, 3),
    totalSentenceCount: all.length,
  };
}

/**
 * Tra cứu mọi câu trong Mộc Bản – Cảnh Sách có chứa chữ `char`
 * (ưu tiên mỗi bài 1 câu tiêu biểu trước để thấy rõ chữ xuất hiện ở bài nào, đoạn mấy và nghĩa ra sao).
 */
export function getMocBanOccurrencesForChar(
  char: string,
  maxItems = 4
): {
  sentenceMatches: MocBanSentenceOccurrence[];
  totalSentenceCount: number;
} {
  ensureMocBanIndex();
  const all = mocBanSentenceIndex!.get(char) || [];
  const picked: MocBanSentenceOccurrence[] = [];
  const usedLessons = new Set<string>();

  for (const item of all) {
    if (!usedLessons.has(item.lessonId)) {
      usedLessons.add(item.lessonId);
      picked.push(item);
      if (picked.length >= maxItems) break;
    }
  }
  if (picked.length < maxItems) {
    for (const item of all) {
      if (!picked.includes(item)) {
        picked.push(item);
        if (picked.length >= maxItems) break;
      }
    }
  }

  return {
    sentenceMatches: picked,
    totalSentenceCount: all.length,
  };
}
