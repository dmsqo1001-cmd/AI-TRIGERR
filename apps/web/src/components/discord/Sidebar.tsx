"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

type Channel = { id: string; label: string; href: string };

const CHANNELS: Channel[] = [
  { id: "live", label: "live-triggers", href: "/feed" },
  { id: "ipo", label: "ipo-lane", href: "/feed?view=ipo" },
  { id: "filings", label: "filing-watch", href: "/feed?view=filings" },
];

export function Sidebar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeId = pathname.startsWith("/alert")
    ? "live"
    : pathname === "/feed"
      ? searchParams.get("view") === "ipo"
        ? "ipo"
        : searchParams.get("view") === "filings"
          ? "filings"
          : "live"
      : null;

  return (
    <aside className="flex h-full w-60 shrink-0 flex-col border-r border-black/40 bg-[#2b2d31]">
      <div className="flex h-12 items-center border-b border-black/40 px-3 text-xs font-bold uppercase tracking-wider text-zinc-400">
        SESSION · MOCK
      </div>
      <div className="px-2 py-3">
        <p className="px-2 text-[11px] font-semibold uppercase text-zinc-500">채널</p>
        <nav className="mt-2 space-y-0.5" aria-label="채널 목록">
          {CHANNELS.map((c) => {
            const active = activeId === c.id;
            const placeholder = c.id === "ipo" || c.id === "filings";
            return (
              <Link
                key={c.id}
                href={c.href}
                className={`flex items-center gap-2 rounded px-2 py-1.5 text-sm ${active ? "bg-[#404249] text-[#f2f3f5]" : "text-[#96989d] hover:bg-white/5 hover:text-[#dbdee1]"}`}
                aria-current={active ? "page" : undefined}
              >
                <span className="text-lg leading-none text-zinc-500">#</span>
                <span className="truncate">{c.label}</span>
                {placeholder ? (
                  <span className="ml-auto rounded bg-zinc-700/70 px-1 text-[10px] text-zinc-300">
                    모의
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="mt-auto border-t border-black/40 p-3 text-[11px] leading-relaxed text-zinc-500">
        읽기 전용 타임라인입니다. 작성·답글 기능은 제공하지 않습니다.
      </div>
    </aside>
  );
}
