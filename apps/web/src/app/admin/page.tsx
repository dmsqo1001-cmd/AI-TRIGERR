import { MOCK_ALERTS } from "@/data/mockAlerts";

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 text-[#dbdee1]">
      <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-100">
        관리 모의 페이지입니다. 접근 통제와 실데이터 업서트 기능은 포함하지 않았습니다.
      </div>

      <h1 className="mt-10 text-2xl font-black text-white">운영 패널 (mock)</h1>
      <p className="mt-2 text-sm text-zinc-400">
        Python worker·Supabase 테이블이 붙으면 카드 상태·큐 상태를 확인하는 위치입니다.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-700 bg-[#232428] p-5">
          <p className="text-[11px] uppercase text-zinc-500">Queue depth</p>
          <p className="mt-3 text-3xl font-black text-white">0</p>
          <p className="mt-2 text-xs text-zinc-500">실워커 미기동 값</p>
        </div>
        <div className="rounded-xl border border-zinc-700 bg-[#232428] p-5">
          <p className="text-[11px] uppercase text-zinc-500">Mock cards</p>
          <p className="mt-3 text-3xl font-black text-white">{MOCK_ALERTS.length}</p>
          <p className="mt-2 text-xs text-zinc-500">정적 시드</p>
        </div>
        <div className="rounded-xl border border-zinc-700 bg-[#232428] p-5">
          <p className="text-[11px] uppercase text-zinc-500">API mode</p>
          <p className="mt-3 text-lg font-bold text-[#949cf7]">OFFLINE</p>
          <p className="mt-2 text-xs text-zinc-500">외부 API 비활성</p>
        </div>
      </div>

      <div className="mt-12 overflow-hidden rounded-xl border border-zinc-800 bg-[#2b2d31]">
        <table className="w-full text-left text-sm">
          <thead className="bg-black/30 text-xs uppercase text-zinc-500">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">티커</th>
              <th className="px-4 py-3">뉴스 등급</th>
              <th className="px-4 py-3">SEC</th>
              <th className="px-4 py-3">감시 사유</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_ALERTS.map((a) => (
              <tr key={a.id} className="border-t border-zinc-800">
                <td className="px-4 py-3 font-mono text-xs text-zinc-400">{a.id}</td>
                <td className="px-4 py-3 font-mono text-white">{a.ticker}</td>
                <td className="px-4 py-3">{a.newsGrade}</td>
                <td className="px-4 py-3">{a.secGrade}</td>
                <td className="px-4 py-3 text-zinc-400">{a.watchReason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
