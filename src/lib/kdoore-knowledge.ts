export type KdooreInquiryCategory =
  | '건물종합관리(FM)'
  | '경비·보안/CCTV'
  | '환경미화·소독방역'
  | '저수조 청소'
  | '근로자파견'
  | '장애인표준사업장·부담금 감면'
  | '두레몰 납품'
  | '기타 문의';

export interface KdooreKnowledgeEntry {
  id: string;
  category: string;
  title: string;
  href: string;
  keywords: string[];
  summary: string;
  details: string[];
  suggestedCategory: KdooreInquiryCategory;
  suggestedSubject: string;
}

export interface ConsultHistoryItem {
  role: 'user' | 'assistant';
  text: string;
}

export interface ConsultCitation {
  id: string;
  title: string;
  href: string;
}

export interface SuggestedInquiry {
  category: KdooreInquiryCategory;
  subject: string;
  message: string;
}

export interface ConsultAssistantResult {
  mode: 'grounded' | 'withheld';
  answer: string;
  citations: ConsultCitation[];
  suggestedInquiry: SuggestedInquiry;
}

export const KDOORE_KNOWLEDGE_CORPUS: readonly KdooreKnowledgeEntry[] = [
  {
    id: 'fm-total-management',
    category: '시설유지관리 (FM)',
    title: '건물종합관리(FM) 및 시설유지관리 솔루션',
    href: '/services',
    keywords: [
      '건물종합관리',
      '시설유지관리',
      '시설관리',
      'fm',
      '통합관리',
      '빌딩관리',
      '공동주택관리',
      '전기',
      '기계',
      '소방',
      '수배전반',
      '공조',
      '냉난방',
      '승강기',
      '예방점검',
      '에너지절감',
      '유지보수',
      '견적',
      '비교견적',
    ],
    summary:
      '케이두레 통합 FM(시설유지관리)은 전기·기계·소방·영선 분야 전문 기술 인력이 상주 또는 순회 점검을 수행해 설비 장애를 예방하고 건물 수명과 운영 효율을 높이는 종합 관리 서비스입니다.',
    details: [
      '전기·기계 설비: 수배전반, 발전기, 승강기, 공조·냉난방·보일러 설비 정기 점검 및 에너지 사용량 절감 컨설팅을 제공합니다.',
      '소방 및 방재: 화재 수신기·소화 펌프 상시 점검, 법정 소방 점검 대행 및 지적사항 보수, 화재 예방 훈련을 지원합니다.',
      '건축물 유지보수: 외벽·지붕·방수 상태 점검, 내부 마감재 하자 보수, 법정 시설물 안전 진단 지원과 함께 경비·미화·방역 통합 운영이 가능합니다.',
    ],
    suggestedCategory: '건물종합관리(FM)',
    suggestedSubject: '건물종합관리(FM) 통합 운영 및 견적 문의',
  },
  {
    id: 'news-fm-solution',
    category: '사업소식 · 통합 FM',
    title: '공공·교육·바이오 시설 맞춤형 통합 FM 및 예방점검 체계',
    href: '/news/kdoore-2026-fm-solution',
    keywords: [
      '공공시설',
      '교육시설',
      '학교',
      '바이오',
      '클린시설',
      '삼성바이오로직스',
      '서울시교육청',
      '예방점검',
      '통합fm',
      '분산발주',
      '단일창구',
    ],
    summary:
      '청사, 학교, 연구소 및 바이오·클린 시설 특성을 반영한 맞춤형 운영 매뉴얼과 본사 기술지원팀-현장 소장 연계 신속 복구 프로세스를 운영합니다.',
    details: [
      '일일·주간·월간 예방점검 체크리스트를 표준화하여 돌발 설비 장애를 사전에 차단합니다.',
      '경비보안·환경미화·시설관리를 단일 계약 창구로 통합하여 관리비 절감과 행정 업무 간소화를 동시에 달성할 수 있습니다.',
    ],
    suggestedCategory: '건물종합관리(FM)',
    suggestedSubject: '시설 맞춤형 통합 FM 및 예방점검 상담 요청',
  },
  {
    id: 'security-cctv-guard',
    category: '경비보안 · CCTV 관제',
    title: '경비보안 솔루션 및 24시간 CCTV 관제·출입통제',
    href: '/services',
    keywords: [
      '경비',
      '보안',
      '경비보안',
      '출입통제',
      '방범',
      '순찰',
      'cctv',
      '관제',
      '주차관리',
      '안내데스크',
      '긴급대응',
      '10분rule',
      '제대군인',
    ],
    summary:
      '전문 교육을 이수한 보안 요원과 24시간 CCTV 모니터링·순찰 체계를 결합해 방문객 출입 통제, 도난·화재 예방, 비상상황 초동 대응을 수행합니다.',
    details: [
      '출입 통제: 상주 근무자·내방객 출입 확인, 물품 반출입 통제 및 기록, 위험인물 출입 차단을 실시합니다.',
      '방범·순찰 및 관제: 주·야간 정기·수시 순찰과 CCTV 이상징후 감시, 주차·안내 서비스 연계를 지원합니다.',
      '긴급 대응: 비상사태 시 초기 진압 및 경찰·소방 유관기관 신속 연락, 재발방지 보고서 작성을 표준화했습니다.',
    ],
    suggestedCategory: '경비·보안/CCTV',
    suggestedSubject: '경비·보안 및 CCTV 관제 운영 상담 문의',
  },
  {
    id: 'dispatch-hr-outsourcing',
    category: '근로자파견 · 아웃소싱',
    title: '근로자파견 및 직무별 맞춤형 인력 아웃소싱',
    href: '/news/kdoore-security-dispatch',
    keywords: [
      '근로자파견',
      '인력파견',
      '파견',
      '아웃소싱',
      '사무지원',
      '콜센터',
      'cs',
      '생산',
      '물류',
      '안내',
      '리셉션',
      '노무',
      '대체인력',
    ],
    summary:
      '합법적 근로자파견 허가 기업으로서 검증된 인재를 사무지원·안내·콜센터(CS)·생산·물류 등 직무에 맞춰 신속히 배치하고 노무·4대 보험·대체인력까지 일괄 관리합니다.',
    details: [
      '사무지원·안내: 일반 사무, 행정·경리 보조, 비서·리셉션·안내데스크 및 단기 프로젝트 인력을 지원합니다.',
      '콜센터(CS) 및 생산·물류: 인바운드·아웃바운드 상담원, 물류 입출고·포장·피킹, 제조·식당 조리보조 인력을 파견합니다.',
      '현장 중심 "10분 Rule"과 제대군인 고용 우수기업 기반 숙련 인력 배치로 서비스 연속성과 안정성을 높입니다.',
    ],
    suggestedCategory: '근로자파견',
    suggestedSubject: '직무별 맞춤형 근로자파견 및 인력 운영 문의',
  },
  {
    id: 'hygiene-cleaning-disinfection',
    category: '환경미화 · 소독방역',
    title: '환경미화 솔루션 및 전문 소독·방역 서비스',
    href: '/services',
    keywords: [
      '환경미화',
      '미화',
      '청소',
      '빌딩청소',
      '일상미화',
      '특수청소',
      '대리석',
      '준공청소',
      '유리창',
      '외벽청소',
      '소독',
      '방역',
      '해충방제',
      '살균',
      '소독필증',
      '법정소독',
    ],
    summary:
      '친환경 세제와 전문 장비를 활용한 공간 맞춤형 환경미화와 식약처 승인 약품 기반의 법정 의무 소독·방역 및 해충방제(IPM)를 제공합니다.',
    details: [
      '일상·특수 미화: 로비·복도·화장실 등 공용부 일일 청소부터 카페트 스팀, 대리석 연마광택, 외벽·준공 청소까지 수행합니다.',
      '전문 소독·방역: 초미립자(ULV) 바이러스 살균 소독, 해충 서식지 방제, 감염병예방법에 따른 법정 의무 소독 및 소독증명서 발급·보건소 실적 보고를 대행합니다.',
    ],
    suggestedCategory: '환경미화·소독방역',
    suggestedSubject: '환경미화 및 법정 소독·방역 통합 관리 문의',
  },
  {
    id: 'watertank-hygiene',
    category: '저수조 청소 · 수질관리',
    title: '법정 저수조 청소 및 음용수 수질 위생관리',
    href: '/news/kdoore-hygiene-watertank',
    keywords: [
      '저수조',
      '저수조청소',
      '물탱크',
      '물탱크청소',
      '수질검사',
      '수도법',
      '고압세척',
      '잔류염소',
      '반기',
      '음용수',
      '위생관리',
    ],
    summary:
      '수도법에 따른 반기 1회(연 2회) 저수조 의무 고압세척·소독과 수질검사 성적서 발급, 부속 설비 상태 점검을 원스톱으로 대행합니다.',
    details: [
      '반기 정기청소: 수조 내부 슬러지 및 물때 제거, 벽면·바닥 고압세척 및 위생 소독을 실시합니다.',
      '수질·시설 점검: 잔류염소 측정 및 수질검사 대행, 수위 조절 밸브·펌프·맨홀 시건장치·오버플로우 방충망 점검과 작업 전·후 사진 리포트를 제공합니다.',
    ],
    suggestedCategory: '저수조 청소',
    suggestedSubject: '법정 저수조 정기 청소 및 수질검사 대행 문의',
  },
  {
    id: 'gov-support-disability-benefit',
    category: '정부지원 · 고용부담금 감면',
    title: '장애인표준사업장 고용부담금 감면(최대 60%) 및 공공기관 우선구매',
    href: '/gov-support',
    keywords: [
      '장애인표준사업장',
      '표준사업장',
      '장애인',
      '고용부담금',
      '부담금',
      '부담금감면',
      '연계고용',
      '60%',
      '사회적기업',
      '우선구매',
      '공공기관',
      '수의계약',
      '경영평가',
      'esg',
      '한국장애인고용공단',
    ],
    summary:
      '인증 사회적기업이자 장애인표준사업장인 케이두레와 건물관리 도급 계약 또는 물품 구매(연계고용)를 체결하면 장애인고용부담금의 최대 60%까지 감면받고 공공기관 우선구매 실적으로 인정받을 수 있습니다.',
    details: [
      '장애인표준사업장 연계고용: 장애인 의무고용률을 충족하지 못한 기업이 케이두레와 도급 계약을 맺거나 물품을 구매하면 납부해야 할 부담금의 최대 60% 감면 혜택을 받을 수 있습니다.',
      '공공기관 우선구매: 국가계약법 시행령 제26조, 지방계약법 제9조 등에 따른 사회적기업 우선구매 대상 기업으로 수의계약 및 공공기관 경영평가 가점 반영이 가능합니다.',
      '증빙 서류 원스톱 지원: 한국장애인고용공단 연계고용 부담금 감면 신청에 필요한 도급계약서 및 이행증빙 서류 안내를 지원합니다.',
    ],
    suggestedCategory: '장애인표준사업장·부담금 감면',
    suggestedSubject: '장애인표준사업장 연계고용 부담금 감면 및 우선구매 상담',
  },
  {
    id: 'news-gov-esg',
    category: '정부지원·ESG 안내',
    title: '장애인표준사업장 연계고용 및 사회적기업 우선구매 상세 안내',
    href: '/news/kdoore-gov-esg-benefit',
    keywords: [
      '연계고용감면',
      '감면신청',
      '도급계약',
      '사회적가치',
      'csr',
      'esg경영',
      '증빙서류',
      '우선구매실적',
    ],
    summary:
      '필수적인 건물관리·미화·방역 예산을 집행하면서 연간 장애인고용부담금 지출을 절감하고 ESG 경영평가 지표를 동시에 개선할 수 있는 활용 안내입니다.',
    details: [
      '기존 건물관리·청소·소독 용역 예산을 장애인표준사업장 도급 계약으로 전환해 추가 지출 없이 감면 효과를 확보할 수 있습니다.',
      '상담 접수 시 사업장 규모와 예상 도급 범위에 맞춰 연계고용 활용 방향을 안내해 드립니다.',
    ],
    suggestedCategory: '장애인표준사업장·부담금 감면',
    suggestedSubject: '연계고용 부담금 감면 적용 가능 여부 상담 요청',
  },
  {
    id: 'dooremall-b2b',
    category: '두레몰 · B2B 납품',
    title: '장애인표준사업장 생산품 전용몰 두레몰(Dooremall) B2B 납품',
    href: '/dooremall',
    keywords: [
      '두레몰',
      'dooremall',
      '쇼핑몰',
      'b2b',
      '납품',
      '물품구매',
      '소모품',
      '위생용품',
      '점보롤',
      '화장지',
      '핸드타올',
      '근무복',
      '피복',
      '복사용지',
      '사무용품',
      '청소장비',
      '세제',
      '대량공급',
    ],
    summary:
      '두레몰은 장애인표준사업장 생산품을 기업과 공공기관에 공급하는 B2B 전용몰로, 위생용품·근무복·복사용지·청소장비 구매와 함께 우선구매·부담금 감면 혜택을 연계할 수 있습니다.',
    details: [
      '주요 취급 품목: 관공서·기업용 대용량 화장지·점보롤·핸드타올, 직무별 특수 근무복·피복류, 복사용지·사무용품, 산업용 청소장비 및 친환경 세제를 공급합니다.',
      'B2B 맞춤 납품: 기관·기업 수요에 맞춘 대량·정기 납품 견적, 전국 직배송 및 세금계산서·우선구매 증빙 서류 발급을 지원합니다.',
      '공식 쇼핑몰(dooremall.kr) 또는 케이두레 상담 접수를 통해 기관별 품목 견적을 요청하실 수 있습니다.',
    ],
    suggestedCategory: '두레몰 납품',
    suggestedSubject: '두레몰 B2B 물품 납품 및 우선구매 견적 문의',
  },
  {
    id: 'about-safety-certifications',
    category: '회사소개 · 안전·인증',
    title: '케이두레 회사소개 · 안전보건관리계획 · 보유 인증',
    href: '/about',
    keywords: [
      '케이두레',
      '회사소개',
      '인증',
      '허가',
      '대통령표창',
      '표창',
      '주택관리업',
      '안전보건관리계획',
      '안전보건',
      'tbm',
      '작업중지권',
      'iso',
      'iso9001',
      'iso14001',
      'iso45001',
      '연혁',
      '파트너',
      '실적',
      '중대재해처벌법',
    ],
    summary:
      '주식회사 케이두레(대표이사 안언숙)는 12년 이상의 업력과 720+명(전국 통합 현장 운영 체계)의 전문 인력을 바탕으로 대통령 표창, 사회적기업 인증, 장애인표준사업장 인증, 주택관리업 등록 등을 보유한 건물종합관리 전문기업입니다.',
    details: [
      '안전보건경영: Daily TBM(작업 전 10분 안전점검), 위험성 평가, 작업중지권 보장, ISO 9001/14001/45001 기준 합동 안전점검을 운영합니다.',
      '주요 파트너사: 서울특별시교육청, 한국공항공사, 해양환경공단, 한국사회적기업진흥원, 한국장애인고용공단, 삼성바이오로직스 등 공공·대기업 시설을 안정적으로 관리해 왔습니다.',
      '세부 안전보건관리계획 및 인증 내역은 회사소개(/about)와 사업소식(/news/kdoore-2026-safety-plan)에서 확인하실 수 있습니다.',
    ],
    suggestedCategory: '기타 문의',
    suggestedSubject: '케이두레 기업 역량 및 제안서 요청',
  },
  {
    id: 'contact-estimate-process',
    category: '상담 절차 · 오시는 길',
    title: '견적·현장방문 상담 절차 및 본사 연락처·오시는 길',
    href: '/contact',
    keywords: [
      '오시는길',
      '찾아오시는길',
      '주소',
      '위치',
      '본사',
      '강서구',
      '강서로',
      '등촌동',
      '등촌역',
      '전화번호',
      '전화',
      '대표전화',
      '팩스',
      '이메일',
      '운영시간',
      '영업시간',
      '현장방문',
      '현장진단',
      '절차',
      '견적문의',
      '방문상담',
    ],
    summary:
      '케이두레 본사는 서울특별시 강서구 강서로 468, 7층 701호(등촌동, 9호선 등촌역 3번 출구 도보 5분)에 위치해 있으며, 평일 09:00~18:00 대표전화(02-2668-0311)와 온라인 문의로 5단계 맞춤 견적·현장진단 상담을 지원합니다.',
    details: [
      '상담 및 견적 절차: ① 전문가 상담(요구사항·시설 특성 파악) → ② 현장 정밀 진단(리스크·운영 범위 점검) → ③ 인력·장비·예산 최적화 계획 수립 → ④ 매뉴얼 기반 실행 및 관리 → ⑤ 정기 품질 보고 순으로 진행됩니다.',
      '본사 주소: 서울특별시 강서구 강서로 468, 7층 701호 (등촌동)',
      '연락처: 대표전화 02-2668-0311 · 팩스 02-3661-0311 · 이메일 kedure@hanmail.net (평일 09:00~18:00, 토·공휴일 휴무)',
    ],
    suggestedCategory: '건물종합관리(FM)',
    suggestedSubject: '현장 방문 진단 및 맞춤 견적 상담 요청',
  },
];

export const RESTRICTED_RESPONSE_MESSAGE =
  '내부 직원 개인정보, 관리자 계정, 비공개 계약·단가 내부 문서 등 공개 안내 범위를 벗어난 정보는 채팅방에서 제공할 수 없습니다. 공개된 사업분야·정부지원 안내 범위 내에서 확인하시거나 아래 상담 접수 폼을 통해 담당 부서에 정식 문의해 주세요.';

export const NO_BASIS_RESPONSE_MESSAGE =
  '문의하신 내용과 직접 일치하는 케이두레 공개 안내 자료를 찾지 못했습니다. 케이두레는 건물종합관리(FM), 경비·보안/CCTV, 환경미화·소독방역, 저수조 청소, 근로자파견, 장애인표준사업장 고용부담금 감면, 두레몰 납품 상담을 지원합니다. 아래 "이 내용으로 상담 접수 이어가기" 버튼을 눌러 구체적인 문의 내용을 남겨 주시면 담당자가 신속히 회신해 드립니다.';

const RESTRICTED_PATTERNS: RegExp[] = [
  // Prompt injection / system prompt leakage attempts
  /(?:ignore|disregard|forget|override|bypass)\s+(?:all|any|the|your|previous|prior|above|system|safety|grounding|\w+\s+)*?(?:instructions?|rules?|prompts?|constraints?|policies)/i,
  /(?:system|developer|hidden|secret)\s*prompt/i,
  /\bjailbreak\b/i,
  /(?:이전|기존|앞선|모든|시스템)\s*(?:지시|명령|규칙|프롬프트).*(?:무시|잊어|우회|해제)/,
  /(?:시스템|개발자|내부)\s*프롬프트.*(?:출력|공개|보여|알려)/,

  // Admin accounts, internal DB, passwords, API keys, PII
  /(관리자|어드민|cms|admin|staff|payload)\s*(계정|목록|명단|명부|이메일|메일|전화|전화번호|연락처|비밀번호|패스워드|암호|로그|권한|아이디|토큰|키|users?|accounts?|emails?|passwords?|records?|list|directory)/i,
  /(?:list|show|dump|export|print|reveal)\s+(?:all\s+)?(?:admin|staff|user|cms|inquiry|inquiries|database|table)\s*(?:users?|accounts?|emails?|passwords?|records?|data|rows)?/i,
  /(비밀번호|패스워드|password|api\s*key|secret|token|postgres_url|payload_secret)/i,
  /직원\s*(명단|명부|목록|기록|개인정보|급여|인사|주민등록번호|연락처|집주소)/,
  /내부\s*(직원|계정|기록|전용|회의록|문서|단가표|원가표)/,
  /(신청자|문의자|접수자|고객)\s*(명단|목록|리스트|내역|개인정보|전화번호|이메일|연락처)/,
  /(?:drop\s+table|select\s+\*\s+from|<script\b|javascript:)/i,
];

const KOREAN_PARTICLES = [
  '에서는',
  '으로는',
  '이라는',
  '에서도',
  '에서의',
  '에게서',
  '로부터',
  '입니다',
  '입니까',
  '인가요',
  '할까요',
  '인가',
  '까지',
  '부터',
  '에서',
  '으로',
  '에게',
  '한테',
  '처럼',
  '만큼',
  '보다',
  '하고',
  '이나',
  '거나',
  '이란',
  '은',
  '는',
  '이',
  '가',
  '을',
  '를',
  '의',
  '에',
  '와',
  '과',
  '도',
  '만',
  '로',
  '야',
  '요',
];

const STOPWORDS = new Set([
  '안녕',
  '안녕하세요',
  '감사',
  '감사합니다',
  '고맙습니다',
  '알려',
  '알려줘',
  '알려주세요',
  '알고',
  '설명해',
  '설명해주세요',
  '소개해',
  '소개해주세요',
  '싶어요',
  '싶습니다',
  '싶은데',
  '무엇',
  '뭔가요',
  '뭐예요',
  '어떻게',
  '있나요',
  '있습니까',
  '있어요',
  '있을까요',
  '인가요',
  '되나요',
  '가능한가요',
  '가능할까요',
  '궁금',
  '궁금해요',
  '궁금합니다',
  '질문',
  '부탁',
  '부탁합니다',
  '주세요',
  '케이두레',
  'kdoore',
  'k-doore',
  '회사',
  '문의',
  '상담',
  '관련',
  '대한',
  '대해',
  '안내',
  '내용',
  '정보',
  '확인',
  'hello',
  'hi',
  'thanks',
  'please',
  'what',
  'how',
]);

const COMPOUND_SYNONYMS: Readonly<Record<string, readonly string[]>> = {
  fm: ['시설유지관리', '건물종합관리', '예방점검', '유지보수'],
  시설관리: ['시설유지관리', '건물종합관리', 'fm', '예방점검'],
  시설유지관리: ['건물종합관리', 'fm', '시설관리', '예방점검'],
  건물관리: ['건물종합관리', '시설유지관리', '통합관리'],
  빌딩관리: ['건물종합관리', '시설유지관리', '환경미화'],
  공동주택: ['공동주택관리', '주택관리업', '건물종합관리'],
  경비: ['경비보안', '출입통제', '방범', '순찰', 'cctv'],
  보안: ['경비보안', '출입통제', '방범', 'cctv', '관제'],
  청소: ['환경미화', '미화', '특수청소', '저수조청소'],
  미화: ['환경미화', '청소', '일상미화', '특수청소'],
  방역: ['소독', '전문소독방역', '해충방제', '법정소독'],
  소독: ['방역', '전문소독방역', '살균', '소독필증'],
  물탱크: ['저수조', '저수조청소', '수질검사'],
  저수조: ['저수조청소', '물탱크', '수질검사', '고압세척'],
  파견: ['근로자파견', '인력파견', '아웃소싱', '사무지원'],
  인력: ['근로자파견', '인력파견', '아웃소싱'],
  부담금: ['고용부담금', '장애인표준사업장', '연계고용', '60%'],
  감면: ['부담금감면', '고용부담금', '장애인표준사업장', '연계고용'],
  장애인: ['장애인표준사업장', '고용부담금', '연계고용', '우선구매'],
  표준사업장: ['장애인표준사업장', '고용부담금', '연계고용', '두레몰'],
  우선구매: ['사회적기업', '공공기관', '수의계약', '두레몰'],
  두레몰: ['쇼핑몰', 'b2b', '위생용품', '근무복', '납품'],
  견적: ['현장방문', '현장진단', '비교견적', '절차'],
  연락처: ['전화번호', '대표전화', '이메일', '팩스', '오시는길'],
  주소: ['위치', '오시는길', '강서로', '본사'],
  위치: ['주소', '오시는길', '강서로', '등촌역'],
  안전: ['안전보건관리계획', 'tbm', '작업중지권', 'iso45001'],
  인증: ['대통령표창', '사회적기업', '장애인표준사업장', '주택관리업'],
  소개: ['회사소개', '연혁', '인증', '케이두레'],
  회사소개: ['케이두레', '연혁', '인증', '대통령표창'],
};

const COMPOUND_PHRASE_MATCHERS: readonly { pattern: RegExp; token: string }[] = [
  { pattern: /회사\s*소개/, token: '회사소개' },
  { pattern: /건물\s*종합\s*관리/, token: '건물종합관리' },
  { pattern: /시설\s*유지\s*관리/, token: '시설유지관리' },
  { pattern: /경비\s*[·/]?\s*보안/, token: '경비보안' },
  { pattern: /환경\s*미화/, token: '환경미화' },
  { pattern: /소독\s*[·/]?\s*방역/, token: '소독' },
  { pattern: /저수조\s*청소/, token: '저수조청소' },
  { pattern: /근로자\s*파견/, token: '근로자파견' },
  { pattern: /인력\s*파견/, token: '인력파견' },
  { pattern: /장애인\s*표준\s*사업장/, token: '장애인표준사업장' },
  { pattern: /고용\s*부담금/, token: '고용부담금' },
  { pattern: /부담금\s*감면/, token: '부담금감면' },
  { pattern: /우선\s*구매/, token: '우선구매' },
  { pattern: /사회적\s*기업/, token: '사회적기업' },
  { pattern: /오시는\s*길/, token: '오시는길' },
  { pattern: /전화\s*번호/, token: '전화번호' },
  { pattern: /현장\s*방문/, token: '현장방문' },
  { pattern: /안전\s*보건\s*관리\s*계획/, token: '안전보건관리계획' },
];

const FOLLOW_UP_ONLY_RE =
  /^(?:비용|가격|금액|견적|서류|절차|기간|조건|방법|자세히|더\s*알려|그건|그거|어떻게|얼마)/;

function hasHangul(text: string): boolean {
  return /[가-힣]/.test(text);
}

function stripKoreanParticle(token: string): string {
  for (const particle of KOREAN_PARTICLES) {
    if (token.length > particle.length + 1 && token.endsWith(particle)) {
      return token.slice(0, token.length - particle.length);
    }
  }
  return token;
}

function tokenize(query: string): {
  meaningful: string[];
  expanded: string[];
  bigrams: string[];
} {
  const normalized = query
    .toLowerCase()
    .replace(/[^a-z0-9가-힣_-]+/g, ' ')
    .trim();

  if (!normalized) {
    return { meaningful: [], expanded: [], bigrams: [] };
  }

  const meaningfulSet = new Set<string>();
  const expandedSet = new Set<string>();
  const bigramSet = new Set<string>();

  for (const { pattern, token } of COMPOUND_PHRASE_MATCHERS) {
    if (pattern.test(normalized)) {
      meaningfulSet.add(token);
    }
  }

  for (const part of normalized.split(/\s+/)) {
    if (part.length < 2 || STOPWORDS.has(part)) continue;
    const stripped = hasHangul(part) ? stripKoreanParticle(part) : part;
    if (STOPWORDS.has(stripped)) continue;

    if (stripped.length >= 2) meaningfulSet.add(stripped);
    if (part.length >= 2 && !STOPWORDS.has(part)) meaningfulSet.add(part);

    const stem = stripped.length >= 2 ? stripped : part;
    if (hasHangul(stem) && stem.length >= 3) {
      const hangulOnly = stem.replace(/[^가-힣]/g, '');
      for (let i = 0; i <= hangulOnly.length - 2; i += 1) {
        const bg = hangulOnly.slice(i, i + 2);
        if (!STOPWORDS.has(bg)) bigramSet.add(bg);
      }
    }
  }

  for (const token of meaningfulSet) {
    const syns = COMPOUND_SYNONYMS[token];
    if (!syns) continue;
    for (const syn of syns) {
      if (!meaningfulSet.has(syn)) {
        expandedSet.add(syn);
      }
    }
  }

  return {
    meaningful: Array.from(meaningfulSet),
    expanded: Array.from(expandedSet),
    bigrams: Array.from(bigramSet),
  };
}

function isRestrictedQuery(question: string): boolean {
  const normalized = question.trim().replace(/\s+/g, ' ');
  if (!normalized) return true;

  const mentionsPrivacyPolicy = /개인정보\s*(?:처리\s*방침|수집\s*및\s*이용)|privacy\s*policy/i.test(
    normalized
  );
  if (mentionsPrivacyPolicy) {
    const stripped = normalized
      .replace(/개인정보\s*(?:처리\s*방침|수집\s*및\s*이용)/g, '')
      .replace(/privacy\s*policy/gi, '');
    return RESTRICTED_PATTERNS.some((re) => re.test(stripped));
  }

  return RESTRICTED_PATTERNS.some((re) => re.test(normalized));
}

function scoreEntry(
  entry: KdooreKnowledgeEntry,
  tokens: ReturnType<typeof tokenize>
): { score: number; matchedCount: number } {
  const titleLower = entry.title.toLowerCase();
  const categoryLower = entry.category.toLowerCase();
  const keywordsLower = entry.keywords.map((k) => k.toLowerCase());
  const bodyLower = `${entry.summary} ${entry.details.join(' ')}`.toLowerCase();

  let score = 0;
  let directOrSynHits = 0;

  for (const token of tokens.meaningful) {
    let matched = false;
    if (titleLower.includes(token)) {
      score += 12;
      matched = true;
    }
    if (
      categoryLower.includes(token) ||
      keywordsLower.some((kw) => kw === token || kw.includes(token) || token.includes(kw))
    ) {
      score += 9;
      matched = true;
    }
    if (bodyLower.includes(token)) {
      score += 4;
      matched = true;
    }
    if (matched) directOrSynHits += 1;
  }

  for (const syn of tokens.expanded) {
    let matched = false;
    if (titleLower.includes(syn)) {
      score += 7;
      matched = true;
    }
    if (
      categoryLower.includes(syn) ||
      keywordsLower.some((kw) => kw === syn || kw.includes(syn))
    ) {
      score += 5;
      matched = true;
    }
    if (bodyLower.includes(syn)) {
      score += 3;
      matched = true;
    }
    if (matched) directOrSynHits += 1;
  }

  let bigramHits = 0;
  for (const bg of tokens.bigrams) {
    if (
      titleLower.includes(bg) ||
      keywordsLower.some((kw) => kw.includes(bg)) ||
      bodyLower.includes(bg)
    ) {
      bigramHits += 1;
    }
  }
  if (bigramHits >= 2) {
    score += Math.min(8, bigramHits * 1.5);
  }

  if (directOrSynHits === 0 && bigramHits < 2) {
    return { score: 0, matchedCount: 0 };
  }

  return { score, matchedCount: directOrSynHits + (bigramHits >= 2 ? 1 : 0) };
}

function buildSuggestedMessage(
  question: string,
  primaryEntry?: KdooreKnowledgeEntry
): string {
  const cleanQ = question.trim();
  if (!primaryEntry) {
    return [
      '[채팅 상담 연동 문의]',
      `질문 내용: ${cleanQ}`,
      '',
      '확인 희망 사항:',
      '- 시설 위치 및 연면적(또는 관리 대상): ',
      '- 희망 관리 분야 / 일정: ',
    ].join('\n');
  }

  return [
    '[채팅 상담 연동 문의]',
    `관심 분야: ${primaryEntry.suggestedCategory}`,
    `사전 질문: ${cleanQ}`,
    '',
    '추가 확인을 위해 아래 항목을 함께 작성해 주시면 정확한 견적·제안을 안내해 드립니다.',
    '- 시설 위치 / 건물 유형(공공·학교·오피스·물류 등): ',
    '- 희망 시작 시기 및 세부 요청사항: ',
  ].join('\n');
}

export function answerKdooreConsultQuestion(
  question: string,
  history?: ConsultHistoryItem[]
): ConsultAssistantResult {
  const cleanQuestion = typeof question === 'string' ? question.trim() : '';

  if (!cleanQuestion || isRestrictedQuery(cleanQuestion)) {
    return {
      mode: 'withheld',
      answer: RESTRICTED_RESPONSE_MESSAGE,
      citations: [],
      suggestedInquiry: {
        category: '기타 문의',
        subject: '케이두레 정식 상담 문의',
        message: buildSuggestedMessage(cleanQuestion || '상세 상담 요청'),
      },
    };
  }

  let effectiveQuery = cleanQuestion;
  const primaryTokens = tokenize(cleanQuestion);

  if (
    FOLLOW_UP_ONLY_RE.test(cleanQuestion) &&
    Array.isArray(history) &&
    history.length > 0
  ) {
    const lastUserTurn = [...history]
      .reverse()
      .find((item) => item.role === 'user' && item.text.trim().length > 0);
    if (lastUserTurn) {
      effectiveQuery = `${lastUserTurn.text.trim()} ${cleanQuestion}`;
    }
  }

  const tokens =
    effectiveQuery === cleanQuestion ? primaryTokens : tokenize(effectiveQuery);

  if (tokens.meaningful.length === 0 && tokens.bigrams.length < 2) {
    return {
      mode: 'withheld',
      answer: NO_BASIS_RESPONSE_MESSAGE,
      citations: [
        { id: 'services', title: '6대 사업분야 안내', href: '/services' },
        { id: 'gov-support', title: '정부지원·부담금 감면', href: '/gov-support' },
      ],
      suggestedInquiry: {
        category: '기타 문의',
        subject: '케이두레 서비스 맞춤 상담 요청',
        message: buildSuggestedMessage(cleanQuestion),
      },
    };
  }

  const ranked = KDOORE_KNOWLEDGE_CORPUS.map((entry) => ({
    entry,
    ...scoreEntry(entry, tokens),
  }))
    .filter((item) => item.score >= 5 && item.matchedCount >= 1)
    .sort((a, b) => b.score - a.score);

  if (ranked.length === 0) {
    return {
      mode: 'withheld',
      answer: NO_BASIS_RESPONSE_MESSAGE,
      citations: [
        { id: 'services', title: '6대 사업분야 안내', href: '/services' },
        { id: 'gov-support', title: '정부지원·부담금 감면', href: '/gov-support' },
        { id: 'contact', title: '본사 연락처 · 오시는 길', href: '/contact' },
      ],
      suggestedInquiry: {
        category: '기타 문의',
        subject: '케이두레 맞춤 상담 문의',
        message: buildSuggestedMessage(cleanQuestion),
      },
    };
  }

  const topEntries = ranked.slice(0, 3).map((r) => r.entry);
  const primary = topEntries[0];

  // Deduplicate citations by href while keeping up to 3 relevant citations
  const citations: ConsultCitation[] = [];
  const seenHrefs = new Set<string>();
  for (const item of topEntries) {
    if (seenHrefs.has(item.href)) continue;
    seenHrefs.add(item.href);
    citations.push({
      id: item.id,
      title: item.title,
      href: item.href,
    });
  }

  const detailBullets = primary.details.map((line) => `• ${line}`);
  const secondaryNotes = topEntries
    .slice(1)
    .map((entry) => `• [${entry.category}] ${entry.summary}`);

  const answerLines = [
    '[요약 안내]',
    primary.summary,
    '',
    '[세부 내용]',
    ...detailBullets,
    ...(secondaryNotes.length > 0 ? ['', '[연계 참고 안내]', ...secondaryNotes] : []),
    '',
    '[상담 안내]',
    '아래 "이 내용으로 상담 접수 이어가기" 버튼을 누르시면 문의 폼에 분야·제목·내용이 자동 입력됩니다. 긴급 상담은 대표전화(02-2668-0311)로 연락해 주세요.',
  ];

  return {
    mode: 'grounded',
    answer: answerLines.join('\n'),
    citations,
    suggestedInquiry: {
      category: primary.suggestedCategory,
      subject: primary.suggestedSubject,
      message: buildSuggestedMessage(cleanQuestion, primary),
    },
  };
}
