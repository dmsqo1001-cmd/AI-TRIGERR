import Link from "next/link";
import { MockLoginForm } from "@/components/MockLoginForm";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const sp = await searchParams;

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col justify-center px-4 py-16">
      <h1 className="text-2xl font-black text-white">멤버 로그인 (모의)</h1>
      <p className="mt-3 text-sm leading-relaxed text-zinc-400">
        실제 회원 증명·결제 검증 없이 브라우저 쿠키만 세팅합니다. 로그인 후에야 피드·알림 상세·관리 페이지를 볼 수 있으며 피드는 무료로 공개되지 않습니다.
      </p>
      <MockLoginForm nextPath={sp.next ?? "/feed"} />
      <p className="mt-6 text-center text-xs text-zinc-500">
        <Link href="/" className="text-zinc-300 hover:text-white">
          랜딩으로 돌아가기
        </Link>
      </p>
    </div>
  );
}
