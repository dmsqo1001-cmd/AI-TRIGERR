import Link from "next/link";

const PLANS = [
  {
    name: "Starter",
    tag: "세션 시작",
    price: "$49 /월",
    items: ["live-triggers 타임라인", "카드 레이블(S/A/B)만 제공", "읽기 전용 · 작성 불가"],
  },
  {
    name: "Pro",
    tag: "집중 운영",
    price: "$129 /월",
    highlight: true,
    items: ["채널 우선 정렬 모의 기능", "알림 히스토리 내비게이션", "향후 기능 확장 예정"],
  },
];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="text-3xl font-black text-white">가격표</h1>
      <p className="mt-4 max-w-prose text-sm leading-relaxed text-zinc-400">
        현재 페이지는 과금 플랜 카피 목업입니다. Stripe·Supabase 계정 연동 및 체결은 다음 단계에서 붙입니다. 무료 공개 버전 피드는 제공하지 않습니다.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {PLANS.map((p) => (
          <article
            key={p.name}
            className={`flex flex-col rounded-2xl border p-8 ${
              p.highlight
                ? "border-[#5865f2]/60 bg-gradient-to-br from-[#2b2d31] to-[#232428]"
                : "border-zinc-800 bg-[#232428]"
            }`}
          >
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">{p.tag}</p>
            <h2 className="mt-2 text-xl font-bold text-white">{p.name}</h2>
            <p className="mt-6 text-3xl font-black text-white">{p.price}</p>
            <ul className="mt-8 flex-1 space-y-3 text-sm text-zinc-400">
              {p.items.map((i) => (
                <li key={i}>· {i}</li>
              ))}
            </ul>
            <Link
              href="/login"
              className={`mt-10 block rounded px-5 py-3 text-center text-sm font-semibold ${
                p.highlight
                  ? "bg-[#5865f2] text-white hover:bg-[#4752c4]"
                  : "border border-zinc-600 text-zinc-200 hover:border-zinc-400"
              }`}
            >
              멤버 진입 플로우로 (모의)
            </Link>
          </article>
        ))}
      </div>

      <section className="mt-16 rounded-xl border border-dashed border-zinc-700 bg-[#202124] px-6 py-8">
        <h3 className="text-sm font-bold text-white">필수 고지</h3>
        <p className="mt-4 text-xs leading-relaxed text-zinc-500">
          본 페이지는 과금 기능이 없으며 가격표 수치는 디자인용 예시입니다. 서비스는 어떠한 매수·매도·목표가·진입가·손절가 제안을 하지 않습니다. 표시되는 등급·요약 레이블은 정보 정리 목적의 모킹입니다.
        </p>
      </section>
    </div>
  );
}
