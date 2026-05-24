"use client";
import { useState, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { User, CreditCard, Bell, Shield, Loader2, ExternalLink } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { toast } from "@/components/ui/toaster";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { PLANS } from "@/lib/stripe";
import type { Metadata } from "next";

type Tab = "profile" | "billing" | "notifications" | "security";

const TABS: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "profile", label: "Profile", icon: User },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("profile");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [plan, setPlan] = useState("free");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push("/login"); return; }
      const { data: profile } = await supabase.from("profiles").select("name, plan").eq("user_id", user.id).single();
      setName(profile?.name || user.email?.split("@")[0] || "");
      setEmail(user.email || "");
      setPlan(profile?.plan || "free");
      setLoading(false);
    };
    load();
  }, []);

  async function saveProfile(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase.from("profiles").update({ name }).eq("user_id", user.id);
    }
    toast("Profile saved ✓");
    setSaving(false);
  }

  async function handleUpgrade(priceId: string) {
    const res = await fetch("/api/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ priceId }),
    });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
    else toast("Could not start checkout", "error");
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-2xl font-bold tracking-tight mb-8">Account settings</h1>

      <div className="flex flex-col sm:flex-row gap-6">
        {/* Sidebar */}
        <nav className="sm:w-52 flex-shrink-0">
          <div className="glass rounded-2xl p-2 space-y-0.5">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all text-left",
                  activeTab === id
                    ? "bg-indigo-600 text-white"
                    : "text-zinc-400 hover:text-zinc-200 hover:bg-white/5"
                )}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </nav>

        {/* Content */}
        <div className="flex-1 glass rounded-2xl p-6">
          {/* Profile tab */}
          {activeTab === "profile" && (
            <form onSubmit={saveProfile} className="space-y-5">
              <h2 className="text-[16px] font-semibold mb-5">Profile information</h2>

              {/* Avatar */}
              <div className="flex items-center gap-4">
                {loading ? (
                  <Skeleton className="w-16 h-16 rounded-full" />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-2xl font-bold text-white">
                    {name[0]?.toUpperCase() || "?"}
                  </div>
                )}
                <div>
                  <button type="button" className="btn-secondary text-[12px] py-1.5 px-3">Change photo</button>
                  <p className="text-[11px] text-zinc-600 mt-1">JPG, PNG or GIF. Max 2MB.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[12px] font-medium text-zinc-400 mb-1.5">Full name</label>
                  {loading ? <Skeleton className="h-10 rounded-xl" /> : (
                    <input value={name} onChange={(e) => setName(e.target.value)} className="premium-input" placeholder="Your name" />
                  )}
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-zinc-400 mb-1.5">Email address</label>
                  {loading ? <Skeleton className="h-10 rounded-xl" /> : (
                    <input value={email} disabled className="premium-input opacity-50 cursor-not-allowed" />
                  )}
                </div>
              </div>

              <button type="submit" disabled={saving || loading} className="btn-primary text-[13px] flex items-center gap-2">
                {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                {saving ? "Saving…" : "Save changes"}
              </button>
            </form>
          )}

          {/* Billing tab */}
          {activeTab === "billing" && (
            <div className="space-y-6">
              <h2 className="text-[16px] font-semibold">Subscription & billing</h2>

              {/* Current plan */}
              <div className="bg-indigo-500/5 border border-indigo-500/20 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[13px] font-semibold">{plan.charAt(0).toUpperCase() + plan.slice(1)} plan</p>
                    <p className="text-[12px] text-zinc-500 mt-0.5">
                      {plan === "free" ? "10 generations/day" : "Unlimited generations"}
                    </p>
                  </div>
                  <span className={cn("badge", plan === "pro" || plan === "team" ? "badge-indigo" : "badge-zinc")}>
                    {plan === "pro" ? "✨ Active" : plan === "team" ? "👥 Active" : "Free"}
                  </span>
                </div>
              </div>

              {/* Upgrade cards */}
              {plan === "free" && (
                <div className="space-y-3">
                  <p className="text-[13px] text-zinc-400">Upgrade your plan</p>
                  {PLANS.filter((p) => p.id !== "free").map((p) => (
                    <div key={p.id} className="glass rounded-xl p-4 flex items-center justify-between">
                      <div>
                        <p className="text-[14px] font-semibold">{p.name} — ${p.price}/mo</p>
                        <p className="text-[12px] text-zinc-500 mt-0.5">{p.description}</p>
                      </div>
                      <button
                        onClick={() => p.priceId && handleUpgrade(p.priceId)}
                        className="btn-primary text-[12px] px-4 py-2 whitespace-nowrap"
                      >
                        Upgrade →
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {(plan === "pro" || plan === "team") && (
                <div className="space-y-3">
                  <button className="flex items-center gap-2 text-[13px] text-zinc-400 hover:text-zinc-200 transition-colors">
                    <ExternalLink className="w-3.5 h-3.5" />
                    Manage billing in Stripe portal
                  </button>
                  <button className="text-[13px] text-red-400 hover:text-red-300 transition-colors">
                    Cancel subscription
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Notifications tab */}
          {activeTab === "notifications" && (
            <div className="space-y-5">
              <h2 className="text-[16px] font-semibold">Notification preferences</h2>
              {[
                { label: "Weekly prompt tips", desc: "Get curated prompt engineering tips every Monday", enabled: true },
                { label: "Usage alerts", desc: "Alert when you're approaching your daily limit", enabled: true },
                { label: "Product updates", desc: "New features and template additions", enabled: false },
                { label: "Billing reminders", desc: "Invoice and subscription notifications", enabled: true },
              ].map(({ label, desc, enabled }) => (
                <div key={label} className="flex items-start justify-between gap-4 pb-4 border-b border-white/5 last:border-0">
                  <div>
                    <p className="text-[13px] font-medium">{label}</p>
                    <p className="text-[12px] text-zinc-500 mt-0.5">{desc}</p>
                  </div>
                  <div className={`w-9 h-5 rounded-full flex-shrink-0 transition-colors relative cursor-pointer ${enabled ? "bg-indigo-600" : "bg-white/10"}`}>
                    <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${enabled ? "left-4" : "left-0.5"}`} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Security tab */}
          {activeTab === "security" && (
            <div className="space-y-6">
              <h2 className="text-[16px] font-semibold">Security settings</h2>
              <div>
                <h3 className="text-[13px] font-medium mb-3">Change password</h3>
                <div className="space-y-3">
                  <input type="password" placeholder="Current password" className="premium-input" />
                  <input type="password" placeholder="New password" className="premium-input" />
                  <input type="password" placeholder="Confirm new password" className="premium-input" />
                  <button className="btn-primary text-[13px]">Update password</button>
                </div>
              </div>
              <div className="pt-4 border-t border-white/5">
                <h3 className="text-[13px] font-medium text-red-400 mb-2">Danger zone</h3>
                <p className="text-[12px] text-zinc-500 mb-3">Permanently delete your account and all data.</p>
                <button className="text-[13px] text-red-400 border border-red-400/30 px-4 py-2 rounded-xl hover:bg-red-500/5 transition-colors">
                  Delete account
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
