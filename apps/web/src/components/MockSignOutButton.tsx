"use client";

import { useRouter } from "next/navigation";

export function MockSignOutButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      className="text-zinc-400 hover:text-white"
      onClick={async () => {
        await fetch("/api/mock-auth", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "logout" }),
        });
        router.push("/");
        router.refresh();
      }}
    >
      로그아웃
    </button>
  );
}
