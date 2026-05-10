import Link from "next/link";
import type { MockTriggerAlert } from "@/data/mockAlerts";
import { gradeTone, tripleGrade, type GradeLetter } from "@/lib/grades";

type Props = {
  alert: MockTriggerAlert;
  compact?: boolean;
  linkable?: boolean;
};

function GradeChip({ letter }: { letter: GradeLetter }) {
  return (
    <span
      className={`inline-flex min-w-[1.75rem] justify-center rounded border border-white/10 px-1.5 py-0.5 text-xs font-bold ${gradeTone(letter)}`}
    >
      [{letter}]
    </span>
  );
}

export function TriggerCard({ alert, compact, linkable = true }: Props) {
  const heading = `${tripleGrade(alert.newsGrade)}) NEW TRIGGER`;

  const body = (
    <div
      className={`rounded-md border border-[var(--border-strong)] bg-[var(--bg-message)] ${compact ? "p-3 text-sm" : "p-4 text-sm"}`}
    >
      <div className="font-mono text-xs font-bold uppercase tracking-wide text-[var(--accent-soft)]">
        {heading}
      </div>

      <dl className={`mt-3 space-y-2 ${compact ? "text-xs" : "text-sm"}`}>
        <div className="flex justify-between gap-3">
          <dt className="text-[var(--text-muted)]">티커</dt>
          <dd className="font-mono font-semibold text-[var(--text-strong)]">{alert.ticker}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-[var(--text-muted)]">가격</dt>
          <dd className="font-mono text-[var(--text-strong)]">{alert.priceDisplay}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-[var(--text-muted)]">유동주식수</dt>
          <dd className="font-mono text-[var(--text-strong)]">{alert.floatDisplay}</dd>
        </div>
        <div className="border-t border-white/5 pt-2">
          <dt className="text-[var(--text-muted)]">감시 사유</dt>
          <dd className="mt-1 leading-snug text-[var(--text)]">{alert.watchReason}</dd>
        </div>
      </dl>

      <div className={`mt-4 space-y-2 border-t border-white/5 pt-3 ${compact ? "text-xs" : "text-sm"}`}>
        <div>
          <p className="text-[var(--text-muted)]">최신 뉴스</p>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-[var(--text)]">
            <span>{alert.newsHeadline}</span>
            <GradeChip letter={alert.newsGrade} />
          </p>
        </div>
        <div>
          <p className="text-[var(--text-muted)]">SEC 리스크</p>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-[var(--text)]">
            <span>{alert.secRisk}</span>
            <GradeChip letter={alert.secGrade} />
          </p>
        </div>
        <div>
          <p className="text-[var(--text-muted)]">숏스퀴즈 가능성</p>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-[var(--text)]">
            <GradeChip letter={alert.squeezeGrade} />
          </p>
        </div>
      </div>

      <div className={`mt-4 rounded bg-black/25 p-3 ${compact ? "text-xs" : "text-sm"}`}>
        <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
          TRIGGER AI 한줄 평
        </p>
        <p className="mt-1 leading-relaxed text-[var(--text)]">{alert.aiOneLiner}</p>
      </div>

      {!compact ? (
        <p className="mt-3 text-[11px] text-[var(--text-faint)]">세션 시간 {alert.timeLabel} · 모의 데이터</p>
      ) : null}
    </div>
  );

  const wrapClass =
    "block transition hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]";

  if (!linkable) {
    return <div>{body}</div>;
  }

  if (compact) {
    return (
      <div className="max-w-full">
        <Link href={`/alert/${alert.id}`} className={wrapClass}>
          {body}
        </Link>
      </div>
    );
  }

  return (
    <Link href={`/alert/${alert.id}`} className={wrapClass}>
      {body}
    </Link>
  );
}
