"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Props = { nextPath: string };

export function MockLoginForm({ nextPath }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setNote(null);
    const res = await fetch("/api/mock-auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "login" }),
    });
    setLoading(false);
    if (!res.ok) {
      setNote("로그인 요청에 실패했습니다.");
      return;
    }
    router.push(nextPath);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-4">
      <div>
        <label htmlFor="email" className="block text-sm text-zinc-400">
          이메일 (모의)
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          className="mt-1 w-full rounded border border-white/10 bg-[#1e1f22] px-3 py-2 text-sm text-white outline-none focus:border-[#5865f2]"
        />
      </div>
      <div>
        <label htmlFor="password" className="block text-sm text-zinc-400">
          비밀번호 (모의)
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={4}
          placeholder="아무 값"
          className="mt-1 w-full rounded border border-white/10 bg-[#1e1f22] px-3 py-2 text-sm text-white outline-none focus:border-[#5865f2]"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded bg-[#5865f2] py-2.5 text-sm font-semibold text-white hover:bg-[#4752c4] disabled:opacity-50"
      >
        {loading ? "처리 중…" : "모의 로그인 (멤버 식)"}
      </button>
      <p className="text-xs leading-relaxed text-zinc-500">
        실제 인증·결제 없이 쿠키만 발급합니다. 멤버 전용 경로는 무료 공개되지 않습니다.
      </p>
      {note ? <p className="text-sm text-rose-300">{note}</p> : null}
    </form>
  );
}
