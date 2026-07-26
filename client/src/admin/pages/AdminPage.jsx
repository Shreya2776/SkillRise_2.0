import { useState, useEffect, useRef } from "react";
import { io } from "socket.io-client";
import StatsCard from "../components/StatsCard";
import Heatmap from "../components/Heatmap";
import SkillChart from "../components/SkillChart";
import TrendingSkills from "../components/TrendingSkills";
import AIInsights from "../components/AIInsights";
import PolicyRecommender from "../components/PolicyRecommender";
import UserGrowthChart from "../components/UserGrowthChart";
import { getAdminStats } from "../../services/adminApi";
import { BASE_API } from "../../lib/api.js";
import API from "../../services/authService";
import {
  Building2, Mail, Tag, CheckCircle2, Send, Lock, Loader2,
  AlertCircle, LayoutDashboard, RefreshCw,
} from "lucide-react";

const ORG_TYPES = [
  "Education", "Technology", "Community", "Youth Development",
  "Vocational Training", "Healthcare", "Government Body", "Other",
];

const SECTIONS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "ngo-register", label: "NGO Registration", icon: Building2 },
];

// ─── NGO Registration Form ────────────────────────────────────────────────────
function NgoRegisterSection() {
  const [form, setForm] = useState({ name: "", email: "", type: "", password: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Organization name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Enter a valid email";
    if (form.password.length < 8) errs.password = "Password must be at least 8 characters";
    if (!form.type) errs.type = "Select an organization type";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      await API.post("/create-ngo", form, { headers: { Authorization: `Bearer ${token}` } });
      setSubmitted(true);
    } catch (err) {
      setErrors({ api: err.response?.data?.message || "Failed to create NGO account" });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex items-center justify-center py-20 animate-in fade-in zoom-in-95 duration-500">
        <div className="text-center space-y-6 max-w-md">
          <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10 text-emerald-400" />
          </div>
          <h2 className="text-3xl font-black text-white tracking-tight">Registration Submitted!</h2>
          <p className="text-white/50 text-sm leading-relaxed">
            <strong className="text-white">{form.name}</strong> has been registered successfully.
          </p>
          <button
            onClick={() => { setSubmitted(false); setForm({ name: "", email: "", type: "", password: "" }); }}
            className="px-6 py-3 rounded-2xl bg-violet-500/20 text-violet-400 font-bold text-sm hover:bg-violet-500/30 transition-all border border-violet-500/20"
          >
            Register Another NGO
          </button>
        </div>
      </div>
    );
  }

  const field = (key, label, type, placeholder, Icon) => (
    <div className="space-y-2">
      <label className="text-xs font-bold text-white/40 uppercase tracking-widest">{label}</label>
      <div className={`flex items-center gap-3 px-5 py-4 rounded-2xl bg-white/[0.03] border transition-all ${errors[key] ? "border-red-500/40" : "border-white/[0.06] focus-within:border-violet-500/40"}`}>
        <Icon className="w-5 h-5 text-white/30 shrink-0" />
        <input
          type={type}
          placeholder={placeholder}
          value={form[key]}
          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
          className="flex-1 bg-transparent text-white placeholder-white/20 text-sm font-medium outline-none"
        />
      </div>
      {errors[key] && <p className="text-xs text-red-400 font-medium">{errors[key]}</p>}
    </div>
  );

  return (
    <div className="max-w-2xl">
      <div className="rounded-3xl border border-white/[0.06] bg-white/[0.02] p-10">
        {errors.api && (
          <div className="flex items-center gap-3 px-5 py-4 mb-8 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium">
            <AlertCircle size={18} className="shrink-0" />
            {errors.api}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-7">
          {field("name", "Organization Name", "text", "e.g. Digital India Trust", Building2)}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {field("email", "Contact Email", "email", "contact@organization.org", Mail)}
            {field("password", "Temporary Password", "password", "••••••••", Lock)}
          </div>

          {/* Org Type */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Organization Type</label>
            <div className={`flex items-center gap-3 px-5 py-4 rounded-2xl bg-white/[0.03] border transition-all ${errors.type ? "border-red-500/40" : "border-white/[0.06] focus-within:border-violet-500/40"}`}>
              <Tag className="w-5 h-5 text-white/30 shrink-0" />
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="flex-1 bg-transparent text-white text-sm font-medium outline-none appearance-none cursor-pointer [&>option]:bg-[#12121a] [&>option]:text-white"
              >
                <option value="" disabled>Select type...</option>
                {ORG_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            {errors.type && <p className="text-xs text-red-400 font-medium">{errors.type}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-gradient-to-r from-violet-500 to-indigo-500 text-white font-bold text-sm hover:shadow-xl hover:shadow-violet-500/20 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Send className="w-5 h-5" /> Register Organization</>}
          </button>
        </form>
      </div>
    </div>
  );
}

// ─── Main Admin Page ──────────────────────────────────────────────────────────
export default function AdminPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [activeSection, setActiveSection] = useState("overview");
  const sectionRefs = useRef({});

  const fetchStats = async () => {
    try {
      const response = await getAdminStats();
      if (response.success) {
        setStats(response.data);
        setLastUpdated(new Date(response.data.lastUpdated));
      }
    } catch (e) {
      console.error("Failed to fetch stats:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    const socketUrl = BASE_API.replace(/\/api$/, "");
    const socket = io(socketUrl);
    socket.on("stats-update", fetchStats);
    const interval = setInterval(fetchStats, 30000);
    return () => { socket.disconnect(); clearInterval(interval); };
  }, []);

  // Track active section on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    Object.values(sectionRefs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [stats]);

  const scrollTo = (id) => {
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const topSkill = stats?.topSkills?.[0];

  return (
    <div className="flex min-h-screen bg-[#06060a]">
      {/* ── Sidebar ── */}
      <aside className="w-64 shrink-0 h-screen sticky top-0 bg-[#08080e] border-r border-white/[0.06] flex flex-col">
        {/* Logo */}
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

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1.5">
          {SECTIONS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                activeSection === id
                  ? "bg-violet-500/10 text-violet-400 border border-violet-500/20 shadow-lg shadow-violet-500/5"
                  : "text-white/40 hover:text-white/70 hover:bg-white/[0.04]"
              }`}
            >
              <Icon className="w-5 h-5" />
              {label}
            </button>
          ))}
        </nav>

        {/* Bottom */}
        <div className="p-4 border-t border-white/[0.06] space-y-2">
          <button
            onClick={fetchStats}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold text-white/30 hover:text-white/60 hover:bg-white/[0.04] transition-all"
          >
            <RefreshCw className="w-5 h-5" />
            Refresh Data
          </button>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-[1200px] mx-auto px-8 py-10 space-y-24">

          {/* ── Section: Overview ── */}
          <section id="overview" ref={(el) => (sectionRefs.current["overview"] = el)} className="space-y-10">
            {/* Header */}
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-bold text-violet-400 uppercase tracking-widest mb-2">Section 01</p>
                <h1 className="text-4xl font-black text-white tracking-tight">Platform Overview</h1>
                <p className="text-sm text-white/40 mt-2">Real-time metrics across SkillRise India</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2 text-emerald-400 text-sm justify-end">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  Live
                </div>
                {lastUpdated && (
                  <p className="text-xs text-white/30 mt-1">Updated: {lastUpdated.toLocaleTimeString()}</p>
                )}
              </div>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-32">
                <div className="flex items-center gap-3 text-violet-400">
                  <Loader2 className="w-6 h-6 animate-spin" />
                  <span className="font-bold">Loading dashboard...</span>
                </div>
              </div>
            ) : !stats ? (
              <div className="text-center py-32 text-red-400 font-bold">Failed to load dashboard data</div>
            ) : (
              <>
                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  <StatsCard type="users" label="Total Users" value={stats.totalUsers} sub={`+${stats.recentUsers} this week`} />
                  <StatsCard type="ngos" label="Registered NGOs" value={stats.totalNgos} sub="Partner organizations" />
                  <StatsCard type="states" label="Active States" value={stats.activeStates} sub="With user presence" />
                  <StatsCard type="skill" label="Top Demand Skill" value={topSkill?.skill || "—"} sub={`${topSkill?.percentage || 0}% of users`} />
                </div>

                <Heatmap stateData={stats.stateAnalytics || []} />
                <UserGrowthChart userGrowth={stats.userGrowth || []} />

                <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
                  <div className="xl:col-span-8"><SkillChart skillsData={stats.topSkills || []} /></div>
                  <div className="xl:col-span-4"><TrendingSkills skills={stats.topSkills || []} /></div>
                </div>

                <AIInsights insights={stats.aiInsights || []} />
                <PolicyRecommender recommendations={stats.policyRecommendations || []} />
              </>
            )}
          </section>

          {/* ── Divider ── */}
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-white/[0.06]" />
            <span className="text-xs font-bold text-white/20 uppercase tracking-widest">Next Section</span>
            <div className="flex-1 h-px bg-white/[0.06]" />
          </div>

          {/* ── Section: NGO Registration ── */}
          <section id="ngo-register" ref={(el) => (sectionRefs.current["ngo-register"] = el)} className="space-y-10 pb-20">
            <div>
              <p className="text-xs font-bold text-violet-400 uppercase tracking-widest mb-2">Section 02</p>
              <h1 className="text-4xl font-black text-white tracking-tight">NGO Registration</h1>
              <p className="text-sm text-white/40 mt-2">Register and onboard new partner organizations</p>
            </div>
            <NgoRegisterSection />
          </section>

        </div>
      </main>
    </div>
  );
}
