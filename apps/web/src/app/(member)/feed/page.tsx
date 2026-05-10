import { MOCK_ALERTS } from "@/data/mockAlerts";
import { TriggerCard } from "@/components/trigger/TriggerCard";

export default async function FeedPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  const sp = await searchParams;
  let list = MOCK_ALERTS;
  let banner: string | null = null;

  if (sp.view === "ipo") {
    list = MOCK_ALERTS.filter((a) => a.watchReason.includes("IPO"));
    banner = "IPO 레인 모의 필터 — 실데이터 분기 없음.";
  } else if (sp.view === "filings") {
    list = MOCK_ALERTS.filter((a) => a.secGrade !== "C");
    banner = "공시 감시 모의 필터 — 예시 결과만 노출합니다.";
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {banner ? (
        <div className="rounded border border-amber-500/35 bg-amber-500/10 px-3 py-2 text-xs text-amber-100">
          {banner}
        </div>
      ) : null}

      <div className="space-y-6">
        {list.map((a) => (
          <TriggerCard key={a.id} alert={a} />
        ))}
      </div>
    </div>
  );
}
