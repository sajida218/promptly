"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Zap, Star, Clock, BarChart3, TrendingUp, Copy,
  Download, Plus, ArrowRight, Sparkles, Target, BookOpen
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { toast } from "@/components/ui/toaster";
import { copyToClipboard, formatDate, cn } from "@/lib/utils";
import { DashboardStatSkeleton, Skeleton } from "@/components/ui/skeleton";

const MOCK_HISTORY = [
  { id: "1", topic: "Email marketing campaign", platform: "ChatGPT", category: "Marketing", created_at: new Date(Date.now() - 2 * 60000).toISOString() },
  { id: "2", topic: "React component generator", platform: "Claude", category: "Coding", created_at: new Date(Date.now() - 3600000).toISOString() },
  { id: "3", topic: "SEO meta description", platform: "Gemini", category: "SEO", created_at: new Date(Date.now() - 3 * 3600000).toISOString() },
  { id: "4", topic: "Fantasy landscape painting", platform: "Midjourney", category: "Design", created_at: new Date(Date.now() - 86400000).toISOString() },
  { id: "5", topic: "YouTube script outline", platform: "ChatGPT", category: "YouTube", created_at: new Date(Date.now() - 2 * 86400000).toISOString() },
];

const MOCK_FAVORITES = [
  { id: "1", title: "Perfect cold email", category: "Email", platform: "ChatGPT" },
  { id: "2", title: "React hooks explainer", category: "Coding", platform: "Claude" },
  { id: "3", title: "Blog post from notes", category: "Blogging", platform: "ChatGPT" },
  { id: "4", title: "Cinematic Midjourney", category: "Design", platform: "Midjourney" },
  { id: "5", title: "LinkedIn thought leader", category: "Social", platform: "ChatGPT" },
];

function StatCard({ label, value, change, icon: Icon, color }: {
  label: string; value: string; change?: string; icon: React.ElementType; color: string;
}) {
  return (
    <div className="glass rounded-2xl p-5 space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-[12px] text-zinc-500">{label}</p>
        <div className={`w-8 h-8 rounded-lg ${color} flex items-center justify-center`}>
          <Icon className="w-4 h-4" />
        </div>
      </div>
      <p className="text-2xl font-bold tracking-tight">{value}</p>
      {change && <p className="text-[11px] text-emerald-400">{change}</p>}
    </div>
  );
}

export default function DashboardPage() {
  const [user, setUser] = useState<{ name: string; plan: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const supabase = createClient();
      const { data: { user: authUser } } = await supabase.auth.getUser();
      if (authUser) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("name, plan")
          .eq("user_id", authUser.id)
          .single();
        setUser({
          name: profile?.name || authUser.email?.split("@")[0] || "there",
          plan: profile?.plan || "free",
        });
      } else {
        setUser({ name: "there", plan: "free" });
      }
      setLoading(false);
    };
    load();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
        <div>
          {loading ? (
            <Skeleton className="h-7 w-48 mb-2" />
          ) : (
            <h1 className="text-2xl font-bold tracking-tight mb-1">
              Good morning, {user?.name} 👋
            </h1>
          )}
          <p className="text-[13px] text-zinc-500">
            {user?.plan === "pro" || user?.plan === "team"
              ? "✨ Pro plan — unlimited generations"
              : "Free plan — 10 generations / day"}
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/templates" className="btn-secondary flex items-center gap-2 text-[13px]">
            <BookOpen className="w-3.5 h-3.5" />
            Templates
          </Link>
          <Link href="/generator" className="btn-primary flex items-center gap-2 text-[13px]">
            <Plus className="w-3.5 h-3.5" />
            New prompt
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {loading ? (
          [0,1,2,3].map((i) => <DashboardStatSkeleton key={i} />)
        ) : (
          <>
            <StatCard label="Prompts generated" value="247" change="↑ 12 this week" icon={Zap} color="bg-indigo-500/15 text-indigo-400" />
            <StatCard label="Saved prompts" value="38" change="↑ 3 new" icon={Star} color="bg-amber-500/15 text-amber-400" />
            <StatCard label="Templates used" value="19" icon={BookOpen} color="bg-emerald-500/15 text-emerald-400" />
            <StatCard label="7-day streak" value="7 🔥" change="Keep it up!" icon={TrendingUp} color="bg-pink-500/15 text-pink-400" />
          </>
        )}
      </div>

      {/* Usage bar (free plan) */}
      {!loading && user?.plan === "free" && (
        <div className="glass rounded-2xl p-5 mb-8">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-[13px] font-medium">Daily usage</p>
              <p className="text-[11px] text-zinc-500 mt-0.5">Resets at midnight UTC</p>
            </div>
            <div className="text-right">
              <p className="text-[13px] font-medium">3 / 10</p>
              <Link href="/pricing" className="text-[11px] text-indigo-400 hover:text-indigo-300 transition-colors">
                Upgrade for unlimited →
              </Link>
            </div>
          </div>
          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full w-[30%] bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" />
          </div>
        </div>
      )}

      {/* Content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent history */}
        <div className="lg:col-span-2 glass rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-[15px] font-semibold flex items-center gap-2">
              <Clock className="w-4 h-4 text-zinc-500" />
              Recent history
            </h2>
            <button className="text-[12px] text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-1">
            {MOCK_HISTORY.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/[0.03] transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
                  <Zap className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-medium truncate">{item.topic}</p>
                  <p className="text-[11px] text-zinc-500">{item.platform} · {formatDate(item.created_at)}</p>
                </div>
                <span className="badge badge-indigo text-[10px] hidden sm:flex">{item.category}</span>
                <button
                  className="text-zinc-600 hover:text-zinc-300 opacity-0 group-hover:opacity-100 transition-all"
                  onClick={() => toast("Loaded to generator")}
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Favorites */}
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-[15px] font-semibold flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-400" />
              Favorites
            </h2>
          </div>
          <div className="space-y-1">
            {MOCK_FAVORITES.map((f) => (
              <div key={f.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/[0.03] transition-colors group">
                <div>
                  <p className="text-[13px] font-medium">{f.title}</p>
                  <p className="text-[11px] text-zinc-500">{f.category}</p>
                </div>
                <Link
                  href={`/generator?topic=${encodeURIComponent(f.title)}`}
                  className="text-[11px] text-indigo-400 hover:text-indigo-300 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-all"
                >
                  Use <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        {[
          { icon: Sparkles, title: "Generate a prompt", desc: "Create new AI prompts instantly", href: "/generator", color: "text-indigo-400", bg: "bg-indigo-500/10" },
          { icon: BookOpen, title: "Browse templates", desc: "300+ curated prompt templates", href: "/templates", color: "text-purple-400", bg: "bg-purple-500/10" },
          { icon: BarChart3, title: "View analytics", desc: "Track your prompt history", href: "#", color: "text-emerald-400", bg: "bg-emerald-500/10" },
        ].map(({ icon: Icon, title, desc, href, color, bg }) => (
          <Link
            key={title}
            href={href}
            className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-white/15 hover:-translate-y-0.5 transition-all"
          >
            <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center flex-shrink-0`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <div>
              <p className="text-[13px] font-semibold">{title}</p>
              <p className="text-[11px] text-zinc-500 mt-0.5">{desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
