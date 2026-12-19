import type { Metadata } from "next";
import Script from "next/script";
import TopNavBar from "@/components/TopNavBar";
import Footer from "@/components/Footer";
import LivePreviewComponent from "@/components/LivePreviewComponent";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  title: "케이두레 - 건물종합관리 전문기업",
  description:
    "케이두레는 경비·미화·시설관리·공동주택관리·CCTV 관제·근로자 파견까지 빌딩토탈케어서비스를 제공하는 사회적 기업입니다.",
  openGraph: {
    title: "케이두레 - 건물종합관리 전문기업",
    description: "상생과 협력으로 만드는 새로운 가치",
    images: ["/api/og"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/api/og"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="preconnect"
          href="https://cdn.jsdelivr.net"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
              `}
            </Script>
          </>
        )}
      </head>
      <body className="min-h-screen flex flex-col m-0 p-0">
        <a href="#main-content" className="skip-link">
          본문 바로가기
        </a>
        <SmoothScroll>
          <LivePreviewComponent />
          <TopNavBar />
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
