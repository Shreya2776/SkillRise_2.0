import { Loader2, RefreshCw } from "lucide-react";
import SkillChart from "../components/SkillChart";
import TrendingSkills from "../components/TrendingSkills";
import { useAdminStats } from "../hooks/useAdminStats";

export default function SkillsPage() {
  const { stats, loading, lastUpdated, refetch } = useAdminStats();

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs font-bold text-violet-400 uppercase tracking-widest mb-2">Admin · Skills</p>
          <h1 className="text-4xl font-black text-white tracking-tight">Skills & Trends</h1>
          <p className="text-sm text-white/40 mt-2">Skill distribution and demand analysis</p>
        </div>
        <div className="flex items-center gap-4">
          {lastUpdated && (
            <p className="text-xs text-white/30">Updated: {lastUpdated.toLocaleTimeString()}</p>
          )}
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
            <span className="font-bold">Loading skills data...</span>
          </div>
        </div>
      ) : !stats ? (
        <div className="text-center py-32 text-red-400 font-bold">Failed to load data</div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          <div className="xl:col-span-8">
            <SkillChart skillsData={stats.topSkills || []} />
          </div>
          <div className="xl:col-span-4">
            <TrendingSkills skills={stats.topSkills || []} />
          </div>
        </div>
      )}
    </div>
  );
}
