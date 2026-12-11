import fs from 'node:fs';
import path from 'node:path';
import { NextRequest, NextResponse } from 'next/server';

export interface ThieuChuuRawEntry {
  c: string;
  r: string[];
  p?: string;
  rad?: number;
  res?: number;
  st?: number;
  s: string[];
}

interface ThieuChuuIndexed {
  entries: ThieuChuuRawEntry[];
  byChar: Map<string, ThieuChuuRawEntry>;
  byReading: Map<string, ThieuChuuRawEntry[]>;
  byAsciiReading: Map<string, ThieuChuuRawEntry[]>;
  byRadical: Map<number, ThieuChuuRawEntry[]>;
}

const globalForThieuChuu = globalThis as unknown as {
  __thieuChuuIndex?: ThieuChuuIndexed;
};

function stripViAccents(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

function getThieuChuuIndex(): ThieuChuuIndexed {
  if (globalForThieuChuu.__thieuChuuIndex) {
    return globalForThieuChuu.__thieuChuuIndex;
  }

  const filePath = path.join(process.cwd(), 'src/data/thieu-chuu-1942.json');
  const raw = fs.readFileSync(filePath, 'utf8');
  const entries = JSON.parse(raw) as ThieuChuuRawEntry[];

  const byChar = new Map<string, ThieuChuuRawEntry>();
  const byReading = new Map<string, ThieuChuuRawEntry[]>();
  const byAsciiReading = new Map<string, ThieuChuuRawEntry[]>();
  const byRadical = new Map<number, ThieuChuuRawEntry[]>();

  for (const entry of entries) {
    byChar.set(entry.c, entry);

    for (const reading of entry.r) {
      const key = reading.toLowerCase().trim();
      if (!key) continue;
      const list = byReading.get(key) ?? [];
      list.push(entry);
      byReading.set(key, list);

      const asciiKey = stripViAccents(key);
      if (asciiKey) {
        const asciiList = byAsciiReading.get(asciiKey) ?? [];
        asciiList.push(entry);
        byAsciiReading.set(asciiKey, asciiList);
      }
    }

    if (typeof entry.rad === 'number') {
      const radList = byRadical.get(entry.rad) ?? [];
      radList.push(entry);
      byRadical.set(entry.rad, radList);
    }
  }

  for (const [, list] of byRadical) {
    list.sort((a, b) => (a.res ?? 99) - (b.res ?? 99) || (a.st ?? 99) - (b.st ?? 99));
  }

  const indexed: ThieuChuuIndexed = {
    entries,
    byChar,
    byReading,
    byAsciiReading,
    byRadical,
  };
  globalForThieuChuu.__thieuChuuIndex = indexed;
  return indexed;
}

const CJK_CHAR_RE = /[\u3400-\u9FFF\uF900-\uFAFF\u{20000}-\u{2CEAF}]/gu;

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const charsParam = searchParams.get('chars')?.trim() ?? '';
    const qParam = searchParams.get('q')?.trim() ?? '';
    const radParam = searchParams.get('rad')?.trim() ?? '';
    const resParam = searchParams.get('res')?.trim() ?? '';
    const limitRaw = parseInt(searchParams.get('limit') ?? '40', 10);
    const limit = Number.isFinite(limitRaw) ? Math.min(Math.max(limitRaw, 1), 120) : 40;

    const index = getThieuChuuIndex();

    // 1. Batch lookup by character string: ?chars=漢儒喃筆順
    if (charsParam) {
      const uniqueChars = Array.from(new Set(Array.from(charsParam))).slice(0, 80);
      const map: Record<string, ThieuChuuRawEntry> = {};
      for (const ch of uniqueChars) {
        const hit = index.byChar.get(ch);
        if (hit) map[ch] = hit;
      }
      return NextResponse.json(
        {
          success: true,
          data: {
            totalDictEntries: index.entries.length,
            itemsByChar: map,
          },
        },
        { status: 200 }
      );
    }

    // 2. Lookup by Kangxi Radical (1..214) + optional residual strokes
    if (radParam) {
      const radNum = parseInt(radParam, 10);
      if (Number.isNaN(radNum) || radNum < 1 || radNum > 214) {
        return NextResponse.json(
          { success: false, error: 'Số thứ tự bộ thủ phải từ 1 đến 214.' },
          { status: 400 }
        );
      }

      const allForRad = index.byRadical.get(radNum) ?? [];
      const availableRes = Array.from(
        new Set(allForRad.map((e) => e.res).filter((n): n is number => typeof n === 'number' && n >= 0))
      ).sort((a, b) => a - b);

      let filtered = allForRad;
      if (resParam !== '') {
        const resNum = parseInt(resParam, 10);
        if (!Number.isNaN(resNum)) {
          filtered = allForRad.filter((e) => e.res === resNum);
        }
      }

      return NextResponse.json(
        {
          success: true,
          data: {
            totalDictEntries: index.entries.length,
            totalMatched: filtered.length,
            availableRes,
            results: filtered.slice(0, limit),
          },
        },
        { status: 200 }
      );
    }

    // 3. Smart search by Hanzi / Hán-Việt / Vietnamese gloss
    if (qParam) {
      const results: ThieuChuuRawEntry[] = [];
      const seenChars = new Set<string>();
      const pushUnique = (entry: ThieuChuuRawEntry) => {
        if (!seenChars.has(entry.c)) {
          seenChars.add(entry.c);
          results.push(entry);
        }
      };

      // 3a. Direct CJK characters inside query
      const cjkMatches = qParam.match(CJK_CHAR_RE);
      if (cjkMatches) {
        for (const ch of cjkMatches) {
          const hit = index.byChar.get(ch);
          if (hit) pushUnique(hit);
        }
      }

      // 3b. Exact Hán-Việt reading (with diacritics)
      const qLower = qParam.toLowerCase();
      const exactReadingHits = index.byReading.get(qLower) ?? [];
      for (const hit of exactReadingHits) {
        pushUnique(hit);
      }

      // 3c. Multi-syllable Hán-Việt query (e.g. "bút thuận", "thương hiệt"): match each syllable if short
      const tokens = qLower.split(/\s+/).filter(Boolean);
      if (tokens.length >= 2 && tokens.length <= 4 && !cjkMatches) {
        // First search full phrase inside glosses (e.g. "cương lĩnh", "bút thuận", "đại hùng")
        for (const entry of index.entries) {
          if (results.length >= limit) break;
          if (entry.s.some((sense) => sense.toLowerCase().includes(qLower))) {
            pushUnique(entry);
          }
        }
      }

      // 3d. Unaccented Hán-Việt fallback (e.g. "thuan" -> "thuận")
      if (results.length < limit) {
        const qAscii = stripViAccents(qLower);
        const asciiHits = index.byAsciiReading.get(qAscii) ?? [];
        for (const hit of asciiHits) {
          if (results.length >= limit) break;
          pushUnique(hit);
        }
      }

      // 3e. Full-text gloss search across senses
      if (results.length < limit && qLower.length >= 2) {
        for (const entry of index.entries) {
          if (results.length >= limit) break;
          if (entry.s.some((sense) => sense.toLowerCase().includes(qLower))) {
            pushUnique(entry);
          }
        }
      }

      return NextResponse.json(
        {
          success: true,
          data: {
            totalDictEntries: index.entries.length,
            totalMatched: results.length,
            results: results.slice(0, limit),
          },
        },
        { status: 200 }
      );
    }

    // Default summary + featured classroom characters
    const featuredChars = ['漢', '儒', '喃', '筆', '順', '文', '紋', '禮', '學', '先', '後', '綱', '目', '雄'];
    const featured = featuredChars
      .map((ch) => index.byChar.get(ch))
      .filter((e): e is ThieuChuuRawEntry => Boolean(e));

    return NextResponse.json(
      {
        success: true,
        data: {
          totalDictEntries: index.entries.length,
          totalMatched: featured.length,
          results: featured,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('[API /api/tu-dien-thieu-chuu] Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Không thể tra cứu dữ liệu Từ điển Thiều Chửu lúc này.',
      },
      { status: 500 }
    );
  }
}
