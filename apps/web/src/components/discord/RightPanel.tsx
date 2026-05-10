import { MOCK_ALERTS } from "@/data/mockAlerts";

export function RightPanel() {
  const movers = MOCK_ALERTS.slice(0, 3);

  return (
    <aside className="hidden h-full w-72 shrink-0 flex-col border-l border-black/40 bg-[#2b2d31] md:flex">
      <div className="flex h-12 items-center border-b border-black/40 px-4 text-xs font-bold uppercase tracking-wider text-zinc-400">
        요약 패널
      </div>
      <div className="flex-1 space-y-5 overflow-y-auto p-4 text-sm">
        <section>
          <h3 className="text-[11px] font-semibold uppercase text-zinc-500">오늘의 헤드라인 강도</h3>
          <ul className="mt-2 space-y-2">
            {movers.map((a) => (
              <li
                key={a.id}
                className="flex items-center justify-between gap-2 rounded border border-white/5 bg-black/15 px-2 py-1.5"
              >
                <span className="font-mono text-xs font-semibold text-[#f2f3f5]">{a.ticker}</span>
                <span className="text-[11px] text-zinc-400">뉴스 등급 {a.newsGrade}</span>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h3 className="text-[11px] font-semibold uppercase text-zinc-500">SEC 맥락</h3>
          <p className="mt-2 text-xs leading-relaxed text-zinc-400">
            모의 패널: 실제 Edgar 연동 없이 카드별 요약 레이블만 표시합니다. 공시 원문 확인은 필수입니다.
          </p>
        </section>
        <section>
          <h3 className="text-[11px] font-semibold uppercase text-zinc-500">운영 상태</h3>
          <p className="mt-2 rounded border border-amber-500/30 bg-amber-500/10 px-2 py-2 text-xs text-amber-100">
            MVP 1 단계 · 외부 API / Supabase / 결제 미연결
          </p>
        </section>
      </div>
    </aside>
  );
}
