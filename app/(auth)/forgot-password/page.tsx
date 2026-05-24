"use client";
import { useState, FormEvent } from "react";
import Link from "next/link";
import { Loader2, ArrowLeft, Mail, Zap } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { toast } from "@/components/ui/toaster";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const supabase = createClient();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email) { toast("Please enter your email", "warning"); return; }
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/api/auth/callback?redirect=/dashboard`,
    });
    setLoading(false);
    if (error) { toast(error.message, "error"); return; }
    setSent(true);
  }

  return (
    <div className="glass rounded-2xl p-8 space-y-6 animate-fade-in">
      <div>
        <div className="flex items-center gap-2 mb-5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" fill="white" />
          </div>
          <span className="font-bold text-[15px]">Promptly</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight mb-1">Reset password</h1>
        <p className="text-[13px] text-zinc-400">
          {sent ? "Check your email for a reset link." : "Enter your email and we'll send a reset link."}
        </p>
      </div>

      {sent ? (
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-5 flex items-start gap-3">
          <Mail className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-[13px] font-medium text-emerald-300">Reset link sent!</p>
            <p className="text-[12px] text-emerald-400/70 mt-1">Check <strong>{email}</strong> and click the link to reset your password.</p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[12px] font-medium text-zinc-400 mb-1.5">Email address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="premium-input"
              autoComplete="email"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-2.5 text-[13px] flex items-center justify-center gap-2"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {loading ? "Sending…" : "Send reset link →"}
          </button>
        </form>
      )}

      <Link
        href="/login"
        className="flex items-center gap-2 text-[12px] text-zinc-500 hover:text-zinc-300 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to sign in
      </Link>
    </div>
  );
}
