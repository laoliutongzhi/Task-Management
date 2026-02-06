import type { Stats } from "../types";

type Props = {
  stats: Stats;
};

export default function StatsCard({ stats }: Props) {
  const ratePercent = Math.round(stats.completionRate * 100);

  return (
    <div className="fade-in grid gap-3 rounded-xl border border-borderdark bg-card p-4 shadow-sm sm:grid-cols-4">
      <div className="rounded-lg border border-borderdark bg-black/20 p-3">
        <div className="text-sm text-muted">总数</div>
        <div className="text-2xl font-semibold text-white">{stats.total}</div>
      </div>
      <div className="rounded-lg border border-borderdark bg-black/20 p-3">
        <div className="text-sm text-muted">待办</div>
        <div className="text-2xl font-semibold text-white">{stats.todo}</div>
      </div>
      <div className="rounded-lg border border-borderdark bg-black/20 p-3">
        <div className="text-sm text-muted">进行中</div>
        <div className="text-2xl font-semibold text-white">{stats.inProgress}</div>
      </div>
      <div className="rounded-lg border border-borderdark bg-black/20 p-3">
        <div className="text-sm text-muted">完成率</div>
        <div className="text-2xl font-semibold text-white">{ratePercent}%</div>
      </div>
    </div>
  );
}
