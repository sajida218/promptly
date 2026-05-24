"use client";
import { useState } from "react";
import {
  Zap, Copy, Star, Download, RefreshCw, Share2,
  ChevronDown, Loader2, Sparkles, Check, X
} from "lucide-react";
import { cn, copyToClipboard, downloadAsText, getPlatformIcon, getVariantLabel } from "@/lib/utils";
import { toast } from "@/components/ui/toaster";
import { PromptCardSkeleton } from "@/components/ui/skeleton";
import type {
  GeneratePromptParams, GeneratedPrompt, AIPlatform,
  PromptTone, PromptStyle, PromptLength, OutputFormat, EnhancementType
} from "@/types";

const PLATFORMS: AIPlatform[] = ["ChatGPT", "Claude", "Gemini", "Midjourney", "Stable Diffusion", "Copilot", "Perplexity", "Llama"];
const TONES: PromptTone[] = ["Professional", "Friendly", "Witty", "Authoritative", "Playful", "Academic", "Casual"];
const STYLES: PromptStyle[] = ["Clear", "Detailed", "Concise", "Storytelling", "Technical", "Persuasive", "Creative"];
const FORMATS: OutputFormat[] = ["Paragraph", "Bullet list", "Step-by-step", "Table", "Markdown", "JSON"];
const ENHANCEMENTS: { type: EnhancementType; label: string; icon: string }[] = [
  { type: "improve", label: "✨ Improve", icon: "✨" },
  { type: "rewrite", label: "↺ Rewrite", icon: "↺" },
  { type: "shorten", label: "✂ Shorten", icon: "✂" },
  { type: "expand", label: "↔ Expand", icon: "↔" },
  { type: "creative", label: "🎨 Creative", icon: "🎨" },
  { type: "technical", label: "⚙ Technical", icon: "⚙" },
];

function Select({ label, value, onChange, options, required }: {
  label: string; value: string; onChange: (v: string) => void;
  options: string[]; required?: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <label className="flex items-center gap-1 text-[11px] font-medium text-zinc-400 uppercase tracking-wide">
        {label}
        {required && <span className="text-indigo-400">*</span>}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-[13px] text-zinc-200 focus:outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20 transition-all pr-8 cursor-pointer"
        >
          {options.map((o) => <option key={o} value={o} className="bg-zinc-900">{o}</option>)}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500 pointer-events-none" />
      </div>
    </div>
  );
}

function PromptCard({
  prompt, index, onEnhance
}: {
  prompt: GeneratedPrompt; index: number; onEnhance: (id: string, type: EnhancementType) => void;
}) {
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [enhancing, setEnhancing] = useState<EnhancementType | null>(null);

  const tagClass = {
    beginner: "tag-beginner",
    advanced: "tag-advanced",
    creative: "tag-creative",
  }[prompt.variant];

  async function handleCopy() {
    await copyToClipboard(prompt.content);
    setCopied(true);
    toast("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  }

  async function handleSave() {
    setSaved(true);
    toast("⭐ Saved to your library!");
  }

  function handleDownload() {
    downloadAsText(prompt.content, `promptly-${prompt.variant}.txt`);
    toast("⬇ Downloaded as TXT");
  }

  async function handleEnhance(type: EnhancementType) {
    setEnhancing(type);
    await onEnhance(prompt.id, type);
    setEnhancing(null);
  }

  const scoreColor =
    prompt.score >= 85 ? "from-emerald-500 to-emerald-400" :
    prompt.score >= 70 ? "from-indigo-500 to-purple-500" :
    "from-amber-500 to-orange-400";

  return (
    <div
      className="glass rounded-2xl p-6 space-y-4 animate-fade-in hover:border-white/[0.12] transition-all"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className={cn("badge text-[10px] font-bold uppercase tracking-wider", tagClass)}>
            {getVariantLabel(prompt.variant)}
          </span>
          <span className="text-[11px] text-zinc-600">{getPlatformIcon(prompt.platform)} {prompt.platform}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleCopy}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium border transition-all",
              copied
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                : "border-white/10 bg-white/5 text-zinc-400 hover:text-zinc-200 hover:border-white/20"
            )}
          >
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            {copied ? "Copied!" : "Copy"}
          </button>
          <button
            onClick={handleSave}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium border transition-all",
              saved
                ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
                : "border-white/10 bg-white/5 text-zinc-400 hover:text-zinc-200 hover:border-white/20"
            )}
          >
            <Star className={cn("w-3 h-3", saved && "fill-current")} />
            {saved ? "Saved" : "Save"}
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium border border-white/10 bg-white/5 text-zinc-400 hover:text-zinc-200 hover:border-white/20 transition-all"
          >
            <Download className="w-3 h-3" />
            TXT
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium border border-white/10 bg-white/5 text-zinc-400 hover:text-zinc-200 hover:border-white/20 transition-all">
            <Share2 className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="bg-white/[0.02] rounded-xl p-4 border border-white/5">
        <p className="text-[13px] text-zinc-300 leading-relaxed whitespace-pre-wrap font-mono">
          {prompt.content}
        </p>
      </div>

      {/* Enhance buttons */}
      <div className="flex flex-wrap gap-2 pt-1">
        <span className="text-[11px] text-zinc-600 mr-1 self-center">Enhance:</span>
        {ENHANCEMENTS.map(({ type, label }) => (
          <button
            key={type}
            onClick={() => handleEnhance(type)}
            disabled={enhancing !== null}
            className={cn(
              "flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] border transition-all",
              enhancing === type
                ? "border-indigo-500/40 bg-indigo-500/10 text-indigo-300"
                : "border-white/10 bg-transparent text-zinc-500 hover:border-indigo-500/40 hover:text-indigo-300 hover:bg-indigo-500/5"
            )}
          >
            {enhancing === type && <Loader2 className="w-2.5 h-2.5 animate-spin" />}
            {label}
          </button>
        ))}
      </div>

      {/* Score bar */}
      <div className="space-y-1.5 pt-1">
        <div className="flex justify-between items-center">
          <span className="text-[11px] text-zinc-600">Prompt quality score</span>
          <span className="text-[11px] font-semibold text-zinc-300">{prompt.score}/100</span>
        </div>
        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
          <div
            className={cn("h-full rounded-full bg-gradient-to-r transition-all duration-700", scoreColor)}
            style={{ width: `${prompt.score}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default function GeneratorPage() {
  const [params, setParams] = useState<GeneratePromptParams>({
    topic: "",
    goal: "",
    platform: "ChatGPT",
    tone: "Professional",
    style: "Clear",
    length: "Medium",
    format: "Paragraph",
    extraInstructions: "",
  });
  const [prompts, setPrompts] = useState<GeneratedPrompt[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);

  const set = (key: keyof GeneratePromptParams) => (val: string) =>
    setParams((p) => ({ ...p, [key]: val }));

  async function handleGenerate() {
    if (!params.topic.trim()) {
      toast("Please enter a topic first", "warning");
      return;
    }
    setLoading(true);
    setHasGenerated(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params),
      });
      const data = await res.json();
      if (!res.ok) {
        toast(data.error || "Generation failed", "error");
        setLoading(false);
        return;
      }
      setPrompts(data.prompts);
      toast("⚡ 3 prompts generated!");
    } catch {
      toast("Network error — please try again", "error");
    }
    setLoading(false);
  }

  async function handleEnhance(id: string, type: EnhancementType) {
    const prompt = prompts.find((p) => p.id === id);
    if (!prompt) return;
    try {
      const res = await fetch("/api/enhance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: prompt.content, type, platform: params.platform }),
      });
      const data = await res.json();
      if (res.ok && data.enhanced) {
        setPrompts((prev) =>
          prev.map((p) => p.id === id ? { ...p, content: data.enhanced } : p)
        );
        toast("✨ Prompt enhanced!");
      }
    } catch {
      toast("Enhancement failed", "error");
    }
  }

  return (
    <div className="min-h-screen pt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-6 items-start">

          {/* ── LEFT PANEL ── */}
          <div className="glass rounded-2xl p-6 lg:sticky lg:top-20 space-y-5">
            <div>
              <h1 className="text-lg font-bold tracking-tight mb-1 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                Craft your prompt
              </h1>
              <p className="text-[12px] text-zinc-500">Fill in the details. Get three production-ready variations.</p>
            </div>

            {/* Topic */}
            <div className="space-y-1.5">
              <label className="flex items-center gap-1 text-[11px] font-medium text-zinc-400 uppercase tracking-wide">
                Topic <span className="text-indigo-400">*</span>
              </label>
              <input
                value={params.topic}
                onChange={(e) => set("topic")(e.target.value)}
                placeholder="e.g. Email marketing campaign…"
                className="premium-input"
                onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
              />
            </div>

            {/* Goal */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-medium text-zinc-400 uppercase tracking-wide block">Goal</label>
              <input
                value={params.goal}
                onChange={(e) => set("goal")(e.target.value)}
                placeholder="e.g. Increase open rates by 30%"
                className="premium-input"
              />
            </div>

            {/* Platform */}
            <Select label="Platform" value={params.platform} onChange={set("platform")} options={PLATFORMS} required />

            {/* 2-col grid */}
            <div className="grid grid-cols-2 gap-3">
              <Select label="Tone" value={params.tone} onChange={set("tone")} options={TONES} required />
              <Select label="Style" value={params.style} onChange={set("style")} options={STYLES} required />
              <Select label="Length" value={params.length} onChange={set("length")} options={["Short", "Medium", "Long"]} />
              <Select label="Format" value={params.format} onChange={set("format")} options={FORMATS} required />
            </div>

            {/* Extra instructions */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-medium text-zinc-400 uppercase tracking-wide block">Extra instructions</label>
              <textarea
                value={params.extraInstructions}
                onChange={(e) => set("extraInstructions")(e.target.value)}
                placeholder="Any specific requirements, context, or constraints…"
                rows={3}
                className="premium-input resize-none leading-relaxed"
              />
            </div>

            {/* Generate button */}
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full btn-primary py-3 text-[13px] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Generating…
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4" fill="white" />
                  Generate prompts
                  <span className="text-indigo-300 text-[11px] font-normal">⌘↵</span>
                </>
              )}
            </button>

            {prompts.length > 0 && (
              <button
                onClick={handleGenerate}
                className="w-full flex items-center justify-center gap-2 text-[12px] text-zinc-500 hover:text-zinc-300 transition-colors py-1"
              >
                <RefreshCw className="w-3 h-3" />
                Regenerate all
              </button>
            )}
          </div>

          {/* ── RIGHT PANEL ── */}
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold tracking-tight">
                  {prompts.length > 0 ? "Your generated prompts" : "Generated prompts"}
                </h2>
                <p className="text-[12px] text-zinc-500 mt-0.5">
                  {prompts.length > 0 ? "3 variations ready — copy, enhance or save." : "Fill in the form and hit generate."}
                </p>
              </div>
              {prompts.length > 0 && (
                <span className="badge-indigo badge">{prompts.length} prompts</span>
              )}
            </div>

            {/* Loading skeletons */}
            {loading && (
              <div className="space-y-4">
                {[0, 1, 2].map((i) => <PromptCardSkeleton key={i} />)}
              </div>
            )}

            {/* Placeholder */}
            {!loading && !hasGenerated && (
              <div className="glass rounded-2xl p-16 text-center border-dashed">
                <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-7 h-7 text-indigo-400 opacity-50" />
                </div>
                <p className="text-zinc-500 text-sm mb-1">Your prompts will appear here</p>
                <p className="text-zinc-600 text-[12px]">Fill in the form and hit generate to get started.</p>
              </div>
            )}

            {/* Results */}
            {!loading && prompts.length > 0 && (
              <div className="space-y-4">
                {prompts.map((p, i) => (
                  <PromptCard key={p.id} prompt={p} index={i} onEnhance={handleEnhance} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
