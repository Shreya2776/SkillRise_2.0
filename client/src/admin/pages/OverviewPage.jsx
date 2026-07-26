import { Loader2, RefreshCw } from "lucide-react";
import StatsCard from "../components/StatsCard";
import { useAdminStats } from "../hooks/useAdminStats";

export default function OverviewPage() {
  const { stats, loading, lastUpdated, refetch } = useAdminStats();
  const topSkill = stats?.topSkills?.[0];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs font-bold text-violet-400 uppercase tracking-widest mb-2">Admin · Overview</p>
          <h1 className="text-4xl font-black text-white tracking-tight">Platform Overview</h1>
          <p className="text-sm text-white/40 mt-2">Real-time metrics across SkillRise India</p>
        </div>
        <div className="flex items-center gap-4">
          {lastUpdated && (
            <p className="text-xs text-white/30">Updated: {lastUpdated.toLocaleTimeString()}</p>
          )}
          <div className="flex items-center gap-2 text-emerald-400 text-sm">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            Live
          </div>
          <button
            onClick={refetch}
            className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-white/40 hover:text-white transition-all"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-32">
          <div className="flex items-center gap-3 text-violet-400">
            <Loader2 className="w-6 h-6 animate-spin" />
            <span className="font-bold">Loading stats...</span>
          </div>
        </div>
      ) : !stats ? (
        <div className="text-center py-32 text-red-400 font-bold">Failed to load data</div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <StatsCard type="users" label="Total Users" value={stats.totalUsers} sub={`+${stats.recentUsers} this week`} />
            <StatsCard type="ngos" label="Registered NGOs" value={stats.totalNgos} sub="Partner organizations" />
            <StatsCard type="states" label="Active States" value={stats.activeStates} sub="With user presence" />
            <StatsCard type="skill" label="Top Demand Skill" value={topSkill?.skill || "—"} sub={`${topSkill?.percentage || 0}% of users`} />
          </div>
        </>
      )}
    </div>
  );
}
