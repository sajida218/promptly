"use client";
import Link from "next/link";
import { Zap, ArrowRight, Sparkles } from "lucide-react";

const PLATFORMS = ["ChatGPT", "Claude", "Gemini", "Midjourney", "Copilot", "Perplexity", "Stable Diffusion"];

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-16 overflow-hidden">
      {/* Background orbs */}
      <div className="orb orb-indigo" style={{ width: 700, height: 700, top: "-15%", left: "30%", opacity: 0.35 }} />
      <div className="orb orb-purple" style={{ width: 400, height: 400, bottom: "5%", right: "10%", opacity: 0.25 }} />
      <div className="orb orb-pink" style={{ width: 300, height: 300, top: "20%", left: "5%", opacity: 0.2 }} />

      {/* Grid */}
      <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-indigo-500/20 text-[12px] text-zinc-300 mb-8 animate-fade-in">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          v1.0 — Now live with GPT-4o & Claude 3.5
          <ArrowRight className="w-3 h-3 text-zinc-500" />
        </div>

        {/* Headline */}
        <h1
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tighter leading-[1.02] mb-6 animate-fade-in"
          style={{ animationDelay: "0.05s" }}
        >
          The prompt engine
          <br />
          <span className="gradient-text">for serious creators.</span>
        </h1>

        {/* Sub */}
        <p
          className="text-base sm:text-lg text-zinc-400 max-w-xl mx-auto leading-relaxed mb-10 animate-fade-in"
          style={{ animationDelay: "0.1s" }}
        >
          Generate engineering-grade prompts for ChatGPT, Claude, Gemini, Midjourney and more.
          Templates, AI rewrites and three optimized variations every time.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-14 animate-fade-in"
          style={{ animationDelay: "0.15s" }}
        >
          <Link href="/generator" className="btn-primary flex items-center gap-2 text-[14px] px-6 py-3 w-full sm:w-auto justify-center">
            <Sparkles className="w-4 h-4" />
            Generate a prompt free
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link href="/templates" className="btn-secondary flex items-center gap-2 text-[14px] px-6 py-3 w-full sm:w-auto justify-center">
            Browse templates
          </Link>
        </div>

        {/* Platform pills */}
        <div
          className="flex items-center justify-center flex-wrap gap-2 animate-fade-in"
          style={{ animationDelay: "0.2s" }}
        >
          <span className="text-[11px] text-zinc-600 mr-1">Optimized for</span>
          {PLATFORMS.map((p) => (
            <span
              key={p}
              className="px-3 py-1 rounded-full glass border border-white/[0.06] text-[11px] text-zinc-400 font-medium"
            >
              {p}
            </span>
          ))}
        </div>

        {/* Social proof */}
        <div className="mt-12 flex items-center justify-center gap-6 animate-fade-in" style={{ animationDelay: "0.25s" }}>
          <div className="flex -space-x-2">
            {["A", "M", "J", "S", "K"].map((l, i) => (
              <div
                key={i}
                className="w-7 h-7 rounded-full border-2 border-[#09090b] bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-[10px] font-bold text-white"
              >
                {l}
              </div>
            ))}
          </div>
          <div className="text-left">
            <div className="flex gap-0.5 mb-0.5">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-amber-400 text-[11px]">★</span>
              ))}
            </div>
            <p className="text-[11px] text-zinc-500">
              Loved by <span className="text-zinc-300 font-medium">12,000+</span> creators
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
