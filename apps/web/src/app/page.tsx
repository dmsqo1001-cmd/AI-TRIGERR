import Link from "next/link";
import { MOCK_ALERTS } from "@/data/mockAlerts";
import { TriggerCard } from "@/components/trigger/TriggerCard";

export default function HomePage() {
  const preview = MOCK_ALERTS.slice(0, 2);

  return (
    <div className="bg-[#1e1f22] pb-24">
      <section className="mx-auto max-w-5xl px-4 pt-16">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#949cf7]">
          미국 증세션 · 정보 피드
        </p>
        <h1 className="mt-4 text-4xl font-extrabold leading-tight text-white sm:text-5xl">
          당일 데이 트레이딩 레짐 후보를
          <br className="hidden sm:block" />
          읽기 전용 피드로 모읍니다.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-zinc-400">
          뉴스 강도, 지속성, SEC 공시 리스크를 카드 형태로 정리합니다. 외부 API·DB·결제는 이번 MVP에 포함하지 않습니다.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/pricing"
            className="rounded bg-[#5865f2] px-6 py-3 text-sm font-semibold text-white hover:bg-[#4752c4]"
          >
            가격 보기
          </Link>
          <Link
            href="/login"
            className="rounded border border-zinc-600 px-6 py-3 text-sm font-semibold text-zinc-200 hover:border-zinc-400 hover:text-white"
          >
            멤버 로그인
          </Link>
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-5xl px-4">
        <h2 className="text-2xl font-bold text-white">서비스 설명</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {[
            {
              title: "세션 초점",
              body: "감시 종목군에 걸린 뉴스를 카드 하나로 고정 포맷에 담습니다. 의견이 아니라 컨텍스트 위주입니다.",
            },
            {
              title: "리스크 프레임",
              body: "SEC 링크 가능성 등 공시 레이블을 카드 안에 두어 원문 확인을 유도합니다. 자동판단이 아닙니다.",
            },
            {
              title: "팀 채널 UI",
              body: "디스코드형 다크 패널에 왼쪽 채널, 가운데 타임라인, 오른쪽 요약을 둔 읽기 전용 구조입니다.",
            },
          ].map((b) => (
            <article key={b.title} className="rounded-lg border border-zinc-800 bg-[#232428] p-5">
              <h3 className="text-lg font-semibold text-white">{b.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{b.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-5xl px-4">
        <h2 className="text-2xl font-bold text-white">진행 방식</h2>
        <ol className="mt-8 space-y-4 text-sm text-zinc-300">
          {[
            "장 시작 전: 가격·유동 정보를 기준 유니버스 관점으로 정리합니다. (향후 단계에서 자동 연동)",
            "IPO·숏 관심 큐는 별도 감시 트랙으로 합류합니다.",
            "장중 뉴스 스트림을 주기적으로 읽어 감시 티커 매칭 시 카드를 생성합니다.",
            "카드 작성 시점의 공시 힌트를 붙입니다.",
            "요약 레이블을 붙여 세션 초점을 빠르게 훑도록 돕습니다. (향후 Gemini 연동 목표)",
            "멤버 전용 디스코드형 피드에만 카드가 노출되며 작성 권한은 없습니다.",
          ].map((t, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-xs font-bold text-[#949cf7]">
                {i + 1}
              </span>
              <span className="leading-relaxed">{t}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto mt-24 max-w-5xl px-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">가격 개요</h2>
            <p className="mt-2 text-sm text-zinc-400">
              무료 공개 피드는 없습니다. 상세 과금 페이지에서 플랜을 확인합니다. (실제 과금 미연결)
            </p>
          </div>
          <Link href="/pricing" className="text-sm font-semibold text-[#949cf7] hover:underline">
            전체 가격 페이지 →
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-800 bg-[#232428] p-6">
            <p className="text-xs uppercase text-zinc-500">Starter</p>
            <p className="mt-3 text-3xl font-black text-white">$49<span className="text-base font-medium text-zinc-500">/mo</span></p>
            <ul className="mt-6 space-y-2 text-sm text-zinc-400">
              <li>· 라이브 트리거 채널</li>
              <li>· 일 1회 이메일 다이제스트</li>
            </ul>
          </div>
          <div className="rounded-xl border border-[#5865f2]/50 bg-[#232428] p-6 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]">
            <p className="text-xs uppercase text-[#949cf7]">Pro · 집중 플랜 (모의)</p>
            <p className="mt-3 text-3xl font-black text-white">$129<span className="text-base font-medium text-zinc-500">/mo</span></p>
            <ul className="mt-6 space-y-2 text-sm text-zinc-400">
              <li>· 다채널 정렬 우선 순위</li>
              <li>· 레짐 레이블 히스토리</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-5xl px-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">피드 목업</h2>
            <p className="mt-2 text-sm text-zinc-400">
              실데이터 연동 없이 카드 패턴만 미리 확인합니다.
            </p>
          </div>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {preview.map((a) => (
            <TriggerCard key={a.id} alert={a} compact />
          ))}
        </div>
      </section>
    </div>
  );
}
