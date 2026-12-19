import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const titleMap: Record<string, string> = {
    about: "케이두레소개",
    "gov-support": "정부지원기업안내",
    business: "사업분야",
    "pr-center": "홍보센터",
    inquiry: "고객문의",
  };

  const title = titleMap[slug] || slug;

  return (
    <div className="bg-apple-canvas-parchment min-h-[75vh] pt-28 pb-20 md:pt-32 md:pb-24 px-6 flex items-center justify-center">
      <div className="max-w-2xl w-full mx-auto text-center bg-white rounded-2xl border border-apple-hairline p-8 sm:p-12 shadow-sm">
        <span className="section-badge">K-DOORE</span>
        <h1 className="text-apple-display-md font-bold text-apple-ink mb-4">
          {title}
        </h1>
        <p className="text-apple-body text-apple-ink-muted-80 mb-8">
          이 페이지는 관리자 모드(CMS) 연결 대기 중입니다.
          <br />
          곧 관리자 페이지에서 직접 내용을 작성하고 등록하실 수 있도록 연동될 예정입니다.
        </p>
        <Link href="/" className="btn-pill-primary">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          홈으로 돌아가기
        </Link>
      </div>
    </div>
  );
}
