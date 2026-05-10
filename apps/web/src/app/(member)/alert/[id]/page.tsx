import Link from "next/link";
import { notFound } from "next/navigation";
import { getMockAlert } from "@/data/mockAlerts";
import { TriggerCard } from "@/components/trigger/TriggerCard";

export default async function AlertDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const alert = getMockAlert(id);
  if (!alert) notFound();

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="flex items-center justify-between text-xs text-zinc-400">
        <Link href="/feed" className="hover:text-white">
          ← 피드로 돌아가기
        </Link>
        <span>모의 카드 · {alert.timeLabel}</span>
      </div>
      <TriggerCard alert={alert} linkable={false} />
    </div>
  );
}
