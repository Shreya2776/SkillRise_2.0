import { Loader2, RefreshCw } from "lucide-react";
import AIInsights from "../components/AIInsights";
import PolicyRecommender from "../components/PolicyRecommender";
import { useAdminStats } from "../hooks/useAdminStats";

export default function InsightsPage() {
  const { stats, loading, lastUpdated, refetch } = useAdminStats();

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs font-bold text-violet-400 uppercase tracking-widest mb-2">Admin · Insights</p>
          <h1 className="text-4xl font-black text-white tracking-tight">AI Insights</h1>
          <p className="text-sm text-white/40 mt-2">AI-generated analysis and policy recommendations</p>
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
            <span className="font-bold">Loading insights...</span>
          </div>
        </div>
      ) : !stats ? (
        <div className="text-center py-32 text-red-400 font-bold">Failed to load data</div>
      ) : (
        <div className="space-y-8">
          <AIInsights insights={stats.aiInsights || []} />
          <PolicyRecommender recommendations={stats.policyRecommendations || []} />
        </div>
      )}
    </div>
  );
}
