import { Navbar } from "@/components/layout/navbar";
import { Users, Zap, DollarSign, BarChart3, Settings, Shield, FileText, ToggleLeft } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin Panel" };

const MOCK_USERS = [
  { id: "1", name: "Alex Johnson", email: "alex@example.com", plan: "pro", prompts: 247, joined: "Jan 2026" },
  { id: "2", name: "Maya Patel", email: "maya@example.com", plan: "team", prompts: 891, joined: "Dec 2025" },
  { id: "3", name: "James Wu", email: "james@example.com", plan: "free", prompts: 34, joined: "Feb 2026" },
  { id: "4", name: "Sofia Rodriguez", email: "sofia@example.com", plan: "pro", prompts: 512, joined: "Jan 2026" },
  { id: "5", name: "Liam Chen", email: "liam@example.com", plan: "free", prompts: 8, joined: "Mar 2026" },
];

const STATS = [
  { label: "Total users", value: "12,480", change: "+842 this month", icon: Users, color: "text-indigo-400", bg: "bg-indigo-500/10" },
  { label: "Pro users", value: "3,241", change: "+218 this month", icon: Shield, color: "text-purple-400", bg: "bg-purple-500/10" },
  { label: "Prompts today", value: "18,392", change: "↑ 23% vs yesterday", icon: Zap, color: "text-amber-400", bg: "bg-amber-500/10" },
  { label: "MRR", value: "$38,892", change: "+$2,640 this month", icon: DollarSign, color: "text-emerald-400", bg: "bg-emerald-500/10" },
];

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-[#09090b]">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16">
        {/* Header */}
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
            <Shield className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Admin Panel</h1>
            <p className="text-[13px] text-zinc-500">Manage users, subscriptions and templates</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {STATS.map(({ label, value, change, icon: Icon, color, bg }) => (
            <div key={label} className="glass rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[12px] text-zinc-500">{label}</p>
                <div className={`w-8 h-8 rounded-lg ${bg} flex items-center justify-center`}>
                  <Icon className={`w-4 h-4 ${color}`} />
                </div>
              </div>
              <p className="text-2xl font-bold tracking-tight mb-1">{value}</p>
              <p className="text-[11px] text-emerald-400">{change}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Users table */}
          <div className="lg:col-span-2 glass rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <h2 className="text-[15px] font-semibold flex items-center gap-2">
                <Users className="w-4 h-4 text-zinc-500" />
                Recent users
              </h2>
              <button className="btn-secondary text-[12px] px-3 py-1.5">Export CSV</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="text-left px-6 py-3 text-[11px] text-zinc-500 font-semibold uppercase tracking-wide">User</th>
                    <th className="text-left px-4 py-3 text-[11px] text-zinc-500 font-semibold uppercase tracking-wide">Plan</th>
                    <th className="text-left px-4 py-3 text-[11px] text-zinc-500 font-semibold uppercase tracking-wide">Prompts</th>
                    <th className="text-left px-4 py-3 text-[11px] text-zinc-500 font-semibold uppercase tracking-wide">Joined</th>
                    <th className="px-4 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {MOCK_USERS.map((u) => (
                    <tr key={u.id} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                      <td className="px-6 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-[11px] font-bold text-white">
                            {u.name[0]}
                          </div>
                          <div>
                            <p className="font-medium text-zinc-200">{u.name}</p>
                            <p className="text-[11px] text-zinc-500">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={`badge text-[10px] ${
                          u.plan === "team" ? "badge-indigo" :
                          u.plan === "pro" ? "badge-pink" : "badge-zinc"
                        }`}>
                          {u.plan}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-zinc-400">{u.prompts}</td>
                      <td className="px-4 py-3.5 text-zinc-500 text-[12px]">{u.joined}</td>
                      <td className="px-4 py-3.5">
                        <button className="text-[12px] text-zinc-500 hover:text-zinc-300 transition-colors">
                          Manage
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Feature toggles */}
            <div className="glass rounded-2xl p-5">
              <h3 className="text-[14px] font-semibold mb-4 flex items-center gap-2">
                <ToggleLeft className="w-4 h-4 text-zinc-500" />
                Feature toggles
              </h3>
              <div className="space-y-3">
                {[
                  { label: "AI generation", enabled: true },
                  { label: "Template library", enabled: true },
                  { label: "Enhancement engine", enabled: true },
                  { label: "Sharing links", enabled: false },
                  { label: "PDF export", enabled: true },
                ].map(({ label, enabled }) => (
                  <div key={label} className="flex items-center justify-between">
                    <span className="text-[13px] text-zinc-300">{label}</span>
                    <div className={`w-9 h-5 rounded-full transition-colors relative cursor-pointer ${enabled ? "bg-indigo-600" : "bg-white/10"}`}>
                      <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${enabled ? "left-4" : "left-0.5"}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div className="glass rounded-2xl p-5">
              <h3 className="text-[14px] font-semibold mb-4 flex items-center gap-2">
                <Settings className="w-4 h-4 text-zinc-500" />
                Quick actions
              </h3>
              <div className="space-y-2">
                {[
                  { icon: FileText, label: "Manage templates" },
                  { icon: BarChart3, label: "Analytics dashboard" },
                  { icon: Shield, label: "Moderate prompts" },
                  { icon: Settings, label: "System settings" },
                ].map(({ icon: Icon, label }) => (
                  <button
                    key={label}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] text-zinc-400 hover:text-zinc-200 hover:bg-white/5 transition-all text-left"
                  >
                    <Icon className="w-4 h-4 text-zinc-600" />
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
