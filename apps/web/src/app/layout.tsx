import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "XMFL — US session trigger feed (mock)",
  description:
    "정보 제공 목적의 세션 트리거 피드(모의). 투자 권유가 아닙니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="min-h-screen antialiased">
        <Suspense
          fallback={<header className="h-12 border-b border-black/35 bg-[#1e1f22]" />}
        >
          <SiteHeader />
        </Suspense>
        <main className="min-h-0">{children}</main>
        <footer className="border-t border-black/35 bg-[#1e1f22] px-4 py-8 text-center text-xs leading-relaxed text-zinc-500">
          교육·정보 제공 목적으로만 제공됩니다. 매수·매도 권유, 목표가·진입가·손절가 표현을 사용하지
          않습니다. 투자 판단은 본인 책임이며 원문 공시 확인이 필요합니다.
        </footer>
      </body>
    </html>
  );
}
