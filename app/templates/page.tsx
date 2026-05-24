"use client";
import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Search, Star, TrendingUp, Clock, ArrowRight, Zap } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { toast } from "@/components/ui/toaster";
import { cn, getCategoryColor } from "@/lib/utils";

const CATEGORIES = ["All", "Marketing", "Coding", "SEO", "Blogging", "YouTube", "Social", "Design", "Midjourney", "Business", "Resume", "Email", "Education"];

const TEMPLATES = [
  { id: "1", title: "Compelling product launch email", desc: "Generate a launch email sequence that drives conversions with urgency and social proof.", category: "Marketing", platforms: ["ChatGPT", "Claude"], uses: 2400, trending: true, tags: ["email", "launch"] },
  { id: "2", title: "React component generator", desc: "Build a fully typed, accessible React component with hooks, props interface and tests.", category: "Coding", platforms: ["ChatGPT", "Claude", "Copilot"], uses: 5200, trending: true, tags: ["react", "typescript"] },
  { id: "3", title: "React hooks deep dive", desc: "Create comprehensive documentation and examples for React hooks from scratch.", category: "Coding", platforms: ["Claude", "ChatGPT"], uses: 3100, trending: false, tags: ["react", "hooks"] },
  { id: "4", title: "SQL query optimizer", desc: "Analyze and rewrite slow SQL queries with explanations for each optimization.", category: "Coding", platforms: ["ChatGPT", "Claude"], uses: 3100, trending: false, tags: ["sql", "database"] },
  { id: "5", title: "SEO meta description writer", desc: "Write click-worthy meta descriptions under 160 chars targeting primary keywords.", category: "SEO", platforms: ["ChatGPT", "Claude", "Gemini"], uses: 3700, trending: true, tags: ["seo", "meta"] },
  { id: "6", title: "Blog post SEO optimizer", desc: "Restructure existing content for better keyword density, readability and E-E-A-T.", category: "SEO", platforms: ["Claude", "ChatGPT"], uses: 2200, trending: false, tags: ["seo", "content"] },
  { id: "7", title: "Blog post from notes", desc: "Transform rough bullet-point notes into a polished, engaging long-form blog post.", category: "Blogging", platforms: ["ChatGPT", "Claude", "Gemini"], uses: 4100, trending: false, tags: ["blogging", "writing"] },
  { id: "8", title: "YouTube script outline", desc: "Build a complete video script with hook, body sections, transitions and CTA.", category: "YouTube", platforms: ["ChatGPT", "Claude"], uses: 3500, trending: true, tags: ["youtube", "script"] },
  { id: "9", title: "YouTube title & thumbnail ideas", desc: "Generate 10 A/B testable title + thumbnail concept combos for maximum CTR.", category: "YouTube", platforms: ["ChatGPT", "Gemini"], uses: 2800, trending: false, tags: ["youtube", "ctr"] },
  { id: "10", title: "LinkedIn thought leader post", desc: "Write an insightful LinkedIn post that drives engagement and positions you as an expert.", category: "Social", platforms: ["ChatGPT", "Claude"], uses: 6200, trending: true, tags: ["linkedin", "personal-brand"] },
  { id: "11", title: "Twitter/X thread builder", desc: "Break down a complex idea into a compelling 10-tweet thread with a strong opener.", category: "Social", platforms: ["ChatGPT", "Claude"], uses: 4900, trending: true, tags: ["twitter", "thread"] },
  { id: "12", title: "Cinematic Midjourney prompt", desc: "Create detailed Midjourney prompts for photorealistic cinematic scenes with lighting specs.", category: "Midjourney", platforms: ["Midjourney"], uses: 7300, trending: true, tags: ["midjourney", "cinematic"] },
  { id: "13", title: "Character design sheet", desc: "Generate consistent character reference sheets across multiple angles and expressions.", category: "Midjourney", platforms: ["Midjourney", "Stable Diffusion"], uses: 5800, trending: false, tags: ["character", "design"] },
  { id: "14", title: "Startup pitch narrative", desc: "Write a compelling investor pitch covering problem, solution, market and traction.", category: "Business", platforms: ["ChatGPT", "Claude"], uses: 2100, trending: false, tags: ["startup", "pitch"] },
  { id: "15", title: "ATS-optimized resume bullet", desc: "Transform vague job duties into quantified, ATS-friendly achievement bullets.", category: "Resume", platforms: ["ChatGPT", "Claude"], uses: 8100, trending: true, tags: ["resume", "career"] },
  { id: "16", title: "Perfect cold email", desc: "Write a personalized cold outreach email with a clear value prop and soft CTA.", category: "Email", platforms: ["ChatGPT", "Claude"], uses: 5500, trending: true, tags: ["email", "sales"] },
  { id: "17", title: "ELI5 concept explainer", desc: "Explain any complex concept in simple terms with analogies a 10-year-old would get.", category: "Education", platforms: ["ChatGPT", "Claude", "Gemini"], uses: 3900, trending: false, tags: ["teaching", "explainer"] },
  { id: "18", title: "Facebook ad copy variations", desc: "Create 5 high-converting ad variations for cold audience targeting with emotional hooks.", category: "Marketing", platforms: ["ChatGPT", "Claude"], uses: 1800, trending: false, tags: ["facebook", "ads"] },
  { id: "19", title: "Product photography prompt", desc: "Create studio-quality product photography prompts with specific lighting and composition.", category: "Design", platforms: ["Midjourney", "Stable Diffusion"], uses: 3400, trending: false, tags: ["photography", "product"] },
  { id: "20", title: "Code review assistant", desc: "Perform a thorough code review covering bugs, performance, security and style.", category: "Coding", platforms: ["Claude", "ChatGPT", "Copilot"], uses: 4400, trending: true, tags: ["code-review", "quality"] },
];

function formatUses(n: number): string {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n);
}

export default function TemplatesPage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [activeTab, setActiveTab] = useState<"all" | "trending" | "favorites">("all");
  const router = useRouter();

  const filtered = useMemo(() => {
    let list = TEMPLATES;
    if (activeTab === "trending") list = list.filter((t) => t.trending);
    if (activeTab === "favorites") list = list.filter((t) => favorites.has(t.id));
    if (activeCategory !== "All") list = list.filter((t) => t.category === activeCategory);
    if (query) {
      const q = query.toLowerCase();
      list = list.filter((t) =>
        t.title.toLowerCase().includes(q) ||
        t.desc.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.includes(q))
      );
    }
    return list;
  }, [query, activeCategory, activeTab, favorites]);

  function toggleFav(id: string) {
    setFavorites((prev) => {
      const n = new Set(prev);
      if (n.has(id)) { n.delete(id); toast("Removed from favorites"); }
      else { n.add(id); toast("⭐ Added to favorites"); }
      return n;
    });
  }

  function useTemplate(t: typeof TEMPLATES[0]) {
    router.push(`/generator?topic=${encodeURIComponent(t.title)}&category=${t.category}`);
    toast("📋 Template loaded in generator!");
  }

  return (
    <div className="min-h-screen bg-[#09090b]">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16">
        {/* Header */}
        <div className="mb-10">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-indigo-400 mb-3 block">Template library</span>
          <h1 className="text-4xl font-extrabold tracking-tight mb-3">Start from a proven prompt.</h1>
          <p className="text-zinc-400 text-base">300+ curated, battle-tested prompts. Pick a category, load it, and ship.</p>
        </div>

        {/* Search + tabs */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search templates…"
              className="premium-input pl-10"
            />
          </div>
          <div className="flex gap-1 glass rounded-xl p-1">
            {[
              { id: "all", label: "All", icon: Zap },
              { id: "trending", label: "Trending", icon: TrendingUp },
              { id: "favorites", label: "Favorites", icon: Star },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as typeof activeTab)}
                className={cn(
                  "flex items-center gap-1.5 px-4 py-2 rounded-lg text-[12px] font-medium transition-all",
                  activeTab === id
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "text-zinc-400 hover:text-zinc-200"
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-1.5 rounded-full text-[12px] font-medium border transition-all",
                activeCategory === cat
                  ? "bg-indigo-600 border-indigo-600 text-white"
                  : "border-white/10 text-zinc-400 hover:text-zinc-200 hover:border-white/20 bg-transparent"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-[13px] text-zinc-500">
            Showing <span className="text-zinc-300 font-medium">{filtered.length}</span> templates
          </p>
          <p className="text-[12px] text-zinc-600">Sorted by popularity</p>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="glass rounded-2xl p-16 text-center">
            <p className="text-zinc-500">No templates found. Try a different search or category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((t, i) => (
              <div
                key={t.id}
                className="glass rounded-2xl p-5 space-y-3 hover:border-indigo-500/30 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group animate-fade-in"
                style={{ animationDelay: `${Math.min(i * 0.03, 0.3)}s` }}
                onClick={() => useTemplate(t)}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className={cn("badge text-[10px]", getCategoryColor(t.category))}>{t.category}</span>
                  <div className="flex items-center gap-2">
                    {t.trending && (
                      <span className="flex items-center gap-1 text-[10px] text-amber-400 font-medium">
                        <TrendingUp className="w-3 h-3" /> Hot
                      </span>
                    )}
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleFav(t.id); }}
                      className={cn(
                        "transition-colors",
                        favorites.has(t.id) ? "text-amber-400" : "text-zinc-600 hover:text-amber-400"
                      )}
                    >
                      <Star className={cn("w-4 h-4", favorites.has(t.id) && "fill-current")} />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-[14px] font-semibold text-zinc-100 mb-1.5 leading-snug group-hover:text-white transition-colors">
                    {t.title}
                  </h3>
                  <p className="text-[12px] text-zinc-500 leading-relaxed line-clamp-2">{t.desc}</p>
                </div>

                <div className="flex flex-wrap gap-1">
                  {t.platforms.slice(0, 3).map((p) => (
                    <span key={p} className="px-2 py-0.5 rounded-md bg-white/5 text-[10px] text-zinc-500 border border-white/5">{p}</span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="flex items-center gap-1 text-[11px] text-zinc-600">
                    <Clock className="w-3 h-3" />
                    {formatUses(t.uses)} uses
                  </span>
                  <button
                    onClick={(e) => { e.stopPropagation(); useTemplate(t); }}
                    className="flex items-center gap-1 text-[12px] text-indigo-400 hover:text-indigo-300 font-medium transition-colors opacity-0 group-hover:opacity-100"
                  >
                    Use <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
