import { getPayload } from 'payload';
import configPromise from '@payload-config';
import {
  NEWS_CATEGORIES,
  extractLexicalText,
  formatNewsDate,
  getNewsCategoryCounts,
  type NewsCategory,
  type NewsItem,
} from '@/lib/kdoore-news-shared';

export {
  NEWS_CATEGORIES,
  extractLexicalText,
  formatNewsDate,
  getNewsCategoryCounts,
  type NewsCategory,
  type NewsItem,
};

interface PayloadNewsDoc {
  id: string | number;
  title?: string | null;
  date?: string | null;
  content?: unknown;
}

const BASELINE_NEWS_ITEMS: readonly NewsItem[] = [
  {
    id: '1',
    slug: 'kdoore-2026-safety-plan',
    category: '안전·품질',
    title: '2026년 건물종합관리 현장 안전보건관리계획 및 TBM 운영 고도화 안내',
    summary:
      '케이두레는 전 사업장 무재해 달성을 위해 일일 작업 전 안전점검(Daily TBM), 근로자 작업중지권 보장, 본사-현장 실시간 위험성 평가 체계를 2026년 표준 운영 매뉴얼로 전면 고도화했습니다.',
    highlights: [
      '전 현장 출근 직후 10분 Daily TBM(Tool Box Meeting) 및 보호구 착용 교차 점검 의무화',
      '시설유지관리(FM)·저수조·고소작업 등 고위험 공정 대상 사전 위험성 평가 및 작업허가제 적용',
      'ISO 45001 안전보건경영시스템 기준에 따른 분기별 본사 합동 안전점검 및 비상대응 모의훈련 실시',
      '현장 작업자의 작업중지권 행사 시 즉각 시정 조치 및 불이익 금지 원칙 명문화',
    ],
    impactNote:
      '공공기관·대기업 발주처의 중대재해처벌법 대응 및 안전보건관리 수준 평가에서 객관적 증빙 자료로 활용할 수 있습니다.',
    keywords: [
      '안전보건관리계획',
      'Daily_TBM',
      '작업중지권',
      'ISO45001',
      '건물종합관리',
    ],
    date: '2026-03-10',
    sourceLabel: '케이두레 안전보건경영실',
  },
  {
    id: '2',
    slug: 'kdoore-2026-fm-solution',
    category: '사업소식',
    title: '공공·교육·바이오 시설 맞춤형 통합 FM(시설유지관리) 및 예방점검 체계 안내',
    summary:
      '기계·전기·소방·영선 분야 전문 기술 인력이 상주 및 순회 점검을 결합해 설비 장애를 사전에 차단하고 에너지 효율을 높이는 케이두레 통합 FM(Facility Management) 솔루션을 소개합니다.',
    highlights: [
      '공조·냉난방·수배전·소방 설비의 일일·주간·월간 예방점검 체크리스트 표준화',
      '청사, 학교, 연구소 및 삼성바이오로직스 등 바이오·클린 시설 특성을 반영한 맞춤형 운영 매뉴얼',
      '돌발 설비 장애 발생 시 본사 기술지원팀과 현장 소장이 즉시 연계되는 신속 복구 프로세스',
      '경비보안·환경미화·시설관리를 단일 창구로 통합해 관리비 절감 및 행정 업무 간소화',
    ],
    impactNote:
      '분산 발주로 인한 관리 공백과 중복 비용을 줄이고, 설비 수명 연장 및 시설 운영 안정성을 동시에 확보할 수 있습니다.',
    keywords: [
      '시설유지관리',
      '건물종합관리',
      '예방점검',
      '에너지절감',
      '통합FM',
    ],
    date: '2026-03-04',
    sourceLabel: '케이두레 시설사업본부',
  },
  {
    id: '3',
    slug: 'kdoore-gov-esg-benefit',
    category: '정부지원·ESG',
    title: '인증 사회적기업 공공기관 우선구매 및 ESG 경영 지원 안내',
    summary:
      '인증 사회적기업인 케이두레와 건물종합관리 도급 계약 또는 두레몰 물품 구매를 체결하면 공공기관 우선구매 실적 인정과 수의계약 요건 충족, ESG 사회적 가치 실현 성과를 함께 확보할 수 있습니다.',
    highlights: [
      '국가·지자체·공기업·준정부기관의 사회적기업 우선구매 대상 기업으로 수의계약 및 가점 요건 충족',
      '공공기관 우선구매 실적 증빙에 필요한 인증서·도급계약서·이행증빙 서류 원스톱 지원',
      '취약계층 및 제대군인 양질의 일자리 창출을 통한 사회적 책임(CSR) 이행 기여',
      'ESG 경영 평가 및 공공기관 경영평가 내 사회적 가치 실현 지표에 직접 반영',
    ],
    impactNote:
      '필수적인 건물관리·미화·소독 예산을 그대로 집행하면서 공공기관 우선구매 실적과 ESG 성과를 동시에 확보할 수 있습니다.',
    keywords: [
      '사회적기업',
      '우선구매',
      '수의계약',
      'ESG경영',
      '사회적가치',
    ],
    date: '2026-02-24',
    sourceLabel: '케이두레 정부지원·ESG센터',
  },
  {
    id: '4',
    slug: 'kdoore-hygiene-watertank',
    category: '사업소식',
    title: '하절기·동절기 대비 전문 소독·방역 및 법정 저수조 위생관리 통합 안내',
    summary:
      '다중이용시설 및 교육·업무 빌딩의 감염병 예방과 안전한 음용수 공급을 위해, 법정 의무 소독·방역과 반기별 저수조 청소·수질검사를 원스톱으로 수행하는 통합 위생관리 체계를 운영합니다.',
    highlights: [
      '감염병의 예방 및 관리에 관한 법률 기준에 따른 정기 소독·방역 및 법정 소독필증 발급',
      '수도법 기준 연 2회(반기 1회) 저수조 고압세척, 소독 및 잔류염소·탁도 수질검사 대행',
      '인체 안전성이 검증된 친환경 약품과 구역별 맞춤형 해충 방제(IPM) 프로그램 적용',
      '작업 전·후 비교 사진 및 위생 점검 리포트 제공으로 투명한 이력 관리 지원',
    ],
    impactNote:
      '법정 점검 기한 누락으로 인한 과태료 리스크를 예방하고, 건물 입주자와 방문객이 안심할 수 있는 위생 환경을 유지합니다.',
    keywords: [
      '전문소독방역',
      '저수조청소',
      '환경미화',
      '수질안전',
      '법정소독',
    ],
    date: '2026-02-12',
    sourceLabel: '케이두레 위생환경사업부',
  },
  {
    id: '5',
    slug: 'kdoore-security-dispatch',
    category: '수주·인증',
    title: '국가·상업시설 출입통제 경비보안 및 직무별 맞춤형 인력파견 운영 확대',
    summary:
      '대통령 표창 및 제대군인 고용 우수기업 인증을 보유한 케이두레가 공공기관·오피스·물류시설의 출입통제 경비보안과 시설·안내·사무 지원 맞춤형 근로자파견 서비스를 확대 운영합니다.',
    highlights: [
      '24시간 CCTV 관제, 방문객 출입통제, 순찰 및 비상상황 초동 대응을 포괄하는 경비보안 체계',
      '근무 개시 10분 전 인수인계 및 안전 확인을 준수하는 현장 중심 "10분 Rule" 정착',
      '합법적 근로자파견 허가 기업으로서 인력 채용·노무·4대 보험·대체 인력 투입까지 일괄 관리',
      '국가유공자·제대군인 등 책임감 있는 숙련 인재 배치를 통한 장기 근속 및 서비스 연속성 확보',
    ],
    impactNote:
      '파견·도급 인력의 노무 리스크를 최소화하고, 검증된 보안·안내 인력 배치를 통해 시설의 첫인상과 보안 수준을 높입니다.',
    keywords: [
      '경비보안',
      'CCTV관제',
      '근로자파견',
      '10분Rule',
      '제대군인고용우수기업',
    ],
    date: '2026-01-28',
    sourceLabel: '케이두레 보안·인재운영본부',
  },
  {
    id: '6',
    slug: 'kdoore-dooremall-b2b',
    category: '정부지원·ESG',
    title: "사회적기업 B2B 전용 쇼핑몰 '두레몰' 기업·관공서 납품 서비스 안내",
    summary:
      '인증 사회적기업 케이두레가 운영하는 전용몰 두레몰(Dooremall)을 통해 위생용품, 청소자재, 안전용품, 근무복·단체복 등 기업과 관공서의 필수 소모품을 합리적인 가격에 공급합니다.',
    highlights: [
      '사업장 청소·방역·시설관리에 필요한 위생용품, 안전장비, 근무복 등 B2B 맞춤형 품목 구성',
      '사회적기업 제품 구매를 통한 공공기관 우선구매 실적 및 ESG 상생 조달 연계',
      '정기 납품 계약 및 대량 발주 시 기관·기업 예산에 맞춘 전담 견적 및 신속 직배송 지원',
      '세금계산서·우선구매 확인서 등 공공 및 기업 회계 증빙 서류 간편 발급',
    ],
    impactNote:
      '건물관리 소모품과 근무복을 두레몰로 일원화하면 구매 단가 절감과 공공기관 우선구매·ESG 실적 인정을 동시에 달성할 수 있습니다.',
    keywords: [
      '두레몰',
      '우선구매',
      '위생용품',
      '근무복공급',
      '사회적기업',
    ],
    date: '2026-01-15',
    sourceLabel: '케이두레 두레몰사업팀',
  },
];

const PAYLOAD_TIMEOUT_MS = 3500;

async function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<T>((_, reject) => {
        timer = setTimeout(() => reject(new Error('Payload query timeout')), ms);
      }),
    ]);
  } finally {
    if (timer) {
      clearTimeout(timer);
    }
  }
}

function normalizeIsoDate(rawDate: string | null | undefined): string {
  if (!rawDate) return '2026-01-10';
  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) {
    return '2026-01-10';
  }
  return parsed.toISOString().slice(0, 10);
}

function inferCategoryAndKeywords(title: string, bodyText: string): {
  category: NewsCategory;
  keywords: string[];
  impactNote: string;
  sourceLabel: string;
} {
  const combined = `${title} ${bodyText}`;

  if (
    combined.includes('안전') ||
    combined.includes('보건') ||
    combined.includes('TBM') ||
    combined.includes('중대재해') ||
    combined.includes('ISO')
  ) {
    return {
      category: '안전·품질',
      keywords: ['안전보건관리계획', 'Daily_TBM', '현장안전', '건물종합관리'],
      impactNote:
        '케이두레 전 사업장의 무재해 운영과 법정 안전보건 기준 준수에 직접 적용되는 실무 안내입니다.',
      sourceLabel: '케이두레 안전보건경영실',
    };
  }

  if (
    combined.includes('사회적기업') ||
    combined.includes('우선구매') ||
    combined.includes('두레몰') ||
    combined.includes('ESG') ||
    combined.includes('상생')
  ) {
    return {
      category: '정부지원·ESG',
      keywords: ['사회적기업', '우선구매', 'ESG경영', '두레몰'],
      impactNote:
        '공공기관 우선구매 실적 및 민간기업 ESG 상생 조달 검토 시 참고할 수 있습니다.',
      sourceLabel: '케이두레 정부지원·ESG센터',
    };
  }

  if (
    combined.includes('선정') ||
    combined.includes('인증') ||
    combined.includes('수상') ||
    combined.includes('표창') ||
    combined.includes('우수기업') ||
    combined.includes('수주')
  ) {
    return {
      category: '수주·인증',
      keywords: ['인증·수상', '제대군인고용우수기업', '경비보안', '건물종합관리'],
      impactNote:
        '검증된 대외 인증과 공공·기업 파트너십 실적을 통해 신뢰할 수 있는 관리 파트너 선정 근거를 제공합니다.',
      sourceLabel: '케이두레 대외협력실',
    };
  }

  return {
    category: '사업소식',
    keywords: ['건물종합관리', '시설유지관리', '환경미화', '전문소독방역'],
    impactNote:
      '시설유지관리(FM), 환경미화, 보안·파견 등 케이두레의 현장 운영 기준과 최신 소식을 확인하실 수 있습니다.',
    sourceLabel: '케이두레 사업운영본부',
  };
}

function mapCmsDocToNewsItem(doc: PayloadNewsDoc): NewsItem {
  const idStr = String(doc.id);
  const title = (doc.title ?? '').trim() || '케이두레 사업 소식';
  const extracted = extractLexicalText(doc.content);

  // Match baseline item if CMS holds a seeded article with identical ID or title
  const baselineMatch = BASELINE_NEWS_ITEMS.find(
    (b) => b.id === idStr || b.title === title
  );

  if (baselineMatch) {
    return {
      ...baselineMatch,
      id: idStr,
      date: normalizeIsoDate(doc.date ?? baselineMatch.date),
      summary: extracted ? extracted.slice(0, 220) : baselineMatch.summary,
      richContent: doc.content ?? baselineMatch.richContent,
    };
  }

  const inferred = inferCategoryAndKeywords(title, extracted);
  const summary = extracted
    ? extracted.length > 200
      ? `${extracted.slice(0, 197)}...`
      : extracted
    : `${title}에 대한 케이두레 공식 안내 소식입니다. 세부 내용과 현장 적용 방안을 확인해 보세요.`;

  const sentenceHighlights = extracted
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 12)
    .slice(0, 4);

  return {
    id: idStr,
    slug: idStr,
    category: inferred.category,
    title,
    summary,
    highlights:
      sentenceHighlights.length > 0
        ? sentenceHighlights
        : [
            '케이두레 건물종합관리 표준 운영 기준에 따른 공식 안내 사항입니다.',
            '현장 적용 및 세부 계약 조건은 전담 상담 채널을 통해 확인하실 수 있습니다.',
          ],
    impactNote: inferred.impactNote,
    keywords: inferred.keywords,
    date: normalizeIsoDate(doc.date),
    sourceLabel: inferred.sourceLabel,
    richContent: doc.content,
  };
}

function canUsePayloadDb(): boolean {
  const dbUrl = process.env.POSTGRES_URL;
  return Boolean(dbUrl && !dbUrl.includes('placeholder'));
}

const DAILY_RSS_URL =
  'https://news.google.com/rss/search?q=' +
  encodeURIComponent('건물종합관리 OR 시설관리 OR 중대재해처벌법 OR 사회적기업') +
  '&hl=ko&gl=KR&ceid=KR:ko';

function decodeXmlEntities(text: string): string {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

function extractTag(block: string, tag: string): string {
  const match = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'i'));
  return match ? decodeXmlEntities(match[1]) : '';
}

function inferRssCategory(title: string): NewsCategory {
  if (/안전|중대재해|재해|점검|소방|보안|위생/.test(title)) return '안전·품질';
  if (/사회적기업|ESG|지원|고용|우선구매/.test(title)) return '정부지원·ESG';
  if (/수주|계약|인증|선정|협약|입찰/.test(title)) return '수주·인증';
  return '사업소식';
}

function toIsoDate(pubDate: string): string {
  const parsed = new Date(pubDate);
  if (Number.isNaN(parsed.getTime())) {
    return new Date().toISOString().slice(0, 10);
  }
  return parsed.toISOString().slice(0, 10);
}

export interface IndustryNewsItem {
  id: string;
  category: NewsCategory;
  title: string;
  date: string;
  sourceLabel: string;
  externalUrl: string;
}

export async function getDailyIndustryNews(): Promise<IndustryNewsItem[]> {
  try {
    const res = await fetch(DAILY_RSS_URL, {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(3500),
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const itemMatches = xml.match(/<item>[\s\S]*?<\/item>/gi) ?? [];
    const items: IndustryNewsItem[] = [];
    const seenTitles = new Set<string>();

    for (const raw of itemMatches) {
      if (items.length >= 12) break;
      const rawTitle = extractTag(raw, 'title');
      const link = extractTag(raw, 'link');
      const pubDate = extractTag(raw, 'pubDate');
      const source = extractTag(raw, 'source') || '업계 주요 소식';
      const cleanTitle = rawTitle.replace(/\s*-\s*[^-]+$/, '').trim() || rawTitle;
      if (!cleanTitle || !link) continue;
      if (/장애인\s*표준사업장|고용부담금/.test(cleanTitle)) continue;

      const normalizedTitle = cleanTitle.toLowerCase().replace(/\s+/g, ' ');
      if (seenTitles.has(normalizedTitle)) continue;
      seenTitles.add(normalizedTitle);

      items.push({
        id: `rss-${items.length + 1}`,
        category: inferRssCategory(cleanTitle),
        title: cleanTitle,
        date: toIsoDate(pubDate),
        sourceLabel: source,
        externalUrl: link,
      });
    }
    return items.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  } catch {
    return [];
  }
}

export async function getKdooreNewsList(): Promise<NewsItem[]> {
  let cmsItems: NewsItem[] = [];

  if (canUsePayloadDb()) {
    try {
      const payload = await withTimeout(
        getPayload({ config: configPromise }),
        PAYLOAD_TIMEOUT_MS
      );
      const result = await withTimeout(
        payload.find({
          collection: 'news',
          sort: '-date',
          limit: 24,
        }),
        PAYLOAD_TIMEOUT_MS
      );
      if (Array.isArray(result.docs)) {
        cmsItems = result.docs
          .map((doc) => mapCmsDocToNewsItem(doc as PayloadNewsDoc))
          .filter(
            (item) =>
              !/장애인\s*표준사업장|고용부담금/.test(`${item.title} ${item.summary}`)
          );
      }
    } catch (error) {
      console.warn('Payload news query failed, using baseline news:', error);
    }
  }

  const merged: NewsItem[] = [...cmsItems];
  const seenIds = new Set(cmsItems.map((item) => item.id));
  const seenTitles = new Set(cmsItems.map((item) => item.title));

  for (const base of BASELINE_NEWS_ITEMS) {
    if (!seenIds.has(base.id) && !seenTitles.has(base.title)) {
      merged.push(base);
    }
  }

  return merged.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export async function getKdooreNewsById(
  idOrSlug: string
): Promise<NewsItem | null> {
  const normalized = decodeURIComponent(idOrSlug).trim();
  if (!normalized) return null;

  // 1) Check baseline items by numeric id or slug first
  const baseline = BASELINE_NEWS_ITEMS.find(
    (item) => item.id === normalized || item.slug === normalized
  );

  // 2) Guard Postgres integer PK queries with /^\d+$/ so slugs never trigger invalid integer SQL errors
  if (/^\d+$/.test(normalized) && canUsePayloadDb()) {
    try {
      const payload = await withTimeout(
        getPayload({ config: configPromise }),
        PAYLOAD_TIMEOUT_MS
      );
      const doc = await withTimeout(
        payload.findByID({
          collection: 'news',
          id: normalized,
        }),
        PAYLOAD_TIMEOUT_MS
      );
      if (doc) {
        return mapCmsDocToNewsItem(doc as PayloadNewsDoc);
      }
    } catch (error) {
      console.warn(`Payload news findByID(${normalized}) failed:`, error);
    }
  }

  return baseline ?? null;
}
