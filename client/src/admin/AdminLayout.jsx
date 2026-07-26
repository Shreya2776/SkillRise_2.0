import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Map, BarChart3, Brain, Building2, LogOut, ArrowLeft, TrendingUp,
} from "lucide-react";

const NAV = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/admin/growth", label: "User Growth", icon: TrendingUp },
  { to: "/admin/heatmap", label: "India Heatmap", icon: Map },
  { to: "/admin/skills", label: "Skills & Trends", icon: BarChart3 },
  { to: "/admin/insights", label: "AI Insights", icon: Brain },
  { to: "/admin/ngo-register", label: "NGO Registration", icon: Building2 },
];

export default function AdminLayout() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-[#06060a]">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 h-screen sticky top-0 bg-[#08080e] border-r border-white/[0.06] flex flex-col">
        <div className="p-6 border-b border-white/[0.06]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center text-white font-black text-sm shadow-lg shadow-violet-500/25">
              SR
            </div>
            <div>
              <h1 className="text-white font-black text-base tracking-tight">SkillRise</h1>
              <p className="text-[10px] text-white/30 uppercase font-bold tracking-widest">Admin Panel</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-violet-500/10 text-violet-400 border border-violet-500/20 shadow-lg shadow-violet-500/5"
                    : "text-white/40 hover:text-white/70 hover:bg-white/[0.04]"
                }`
              }
            >
              <Icon className="w-5 h-5 shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-white/[0.06] space-y-1.5">
          <NavLink
            to="/dashboard"
            className="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold text-white/30 hover:text-white/60 hover:bg-white/[0.04] transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to App
          </NavLink>
          <button
            onClick={() => { localStorage.removeItem("token"); localStorage.removeItem("role"); navigate("/login"); }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold text-red-400/50 hover:text-red-400 hover:bg-red-400/5 transition-all"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Page Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-[1200px] mx-auto px-8 py-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
