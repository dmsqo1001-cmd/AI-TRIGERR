import Link from "next/link";
import { cookies } from "next/headers";
import { MockSignOutButton } from "@/components/MockSignOutButton";

const COOKIE = "xmfl_mock";
const MEMBER = "member";

export async function SiteHeader() {
  const jar = await cookies();
  const isMember = jar.get(COOKIE)?.value === MEMBER;

  return (
    <header className="sticky top-0 z-30 border-b border-black/35 bg-[#1e1f22]/95 backdrop-blur">
      <div className="mx-auto flex h-12 max-w-[1600px] items-center justify-between px-4">
        <Link href="/" className="text-sm font-bold tracking-tight text-[#f2f3f5]">
          XMFL
        </Link>
        <nav className="flex items-center gap-4 text-xs font-medium text-zinc-400 sm:text-sm">
          <Link className="hover:text-white" href="/pricing">
            가격
          </Link>
          {isMember ? (
            <>
              <Link className="hover:text-white" href="/feed">
                피드
              </Link>
              <Link className="hover:text-white" href="/admin">
                관리
              </Link>
              <MockSignOutButton />
            </>
          ) : (
            <Link className="rounded bg-[#5865f2] px-3 py-1.5 text-white hover:bg-[#4752c4]" href="/login">
              회원 로그인
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
