import { Suspense } from "react";
import { Sidebar } from "@/components/discord/Sidebar";
import { RightPanel } from "@/components/discord/RightPanel";
import Link from "next/link";

function SidebarFallback() {
  return <aside className="h-full w-60 shrink-0 border-r border-black/40 bg-[#2b2d31]" aria-hidden />;
}

export function MemberShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[calc(100dvh-3rem)] flex-col bg-[#313338]">
      <div className="flex min-h-0 flex-1">
        <Suspense fallback={<SidebarFallback />}>
          <Sidebar />
        </Suspense>
        <section className="relative flex min-w-0 flex-1 flex-col">
          <div className="flex h-12 shrink-0 items-center border-b border-black/35 px-4 text-sm font-semibold text-[#ececec]">
            <span className="text-zinc-500">#</span>
            <span className="ml-1">live-triggers</span>
            <span className="ml-auto hidden text-xs font-normal text-zinc-500 sm:inline">
              <Link href="/" className="hover:text-zinc-300">
                랜딩으로
              </Link>
            </span>
          </div>
          <div className="flex-1 overflow-y-auto px-3 py-4 sm:px-6">{children}</div>
        </section>
        <RightPanel />
      </div>
    </div>
  );
}
