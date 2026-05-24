import { Target, Sparkles, BookOpen, Globe, Share2, Zap, BarChart3, Save } from "lucide-react";

const FEATURES = [
  {
    icon: Target,
    title: "Three variations every time",
    desc: "Beginner, advanced and creative — pick what fits or remix them however you like.",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
  },
  {
    icon: Sparkles,
    title: "AI enhancement engine",
    desc: "Rewrite, shorten, expand or sharpen any prompt with one click. Powered by GPT-4o.",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    icon: BookOpen,
    title: "Template library",
    desc: "300+ curated prompts across marketing, code, SEO, design, YouTube and more.",
    color: "text-pink-400",
    bg: "bg-pink-500/10",
  },
  {
    icon: Globe,
    title: "Multi-platform tuned",
    desc: "Outputs adapted for GPT, Claude, Gemini, Midjourney and Stable Diffusion.",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    icon: Share2,
    title: "Export anywhere",
    desc: "Copy, download as TXT/PDF or share via link. Pro users get one-click share.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    icon: Zap,
    title: "Built for speed",
    desc: "Streaming responses, keyboard shortcuts (⌘K), instant search, autosave.",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  {
    icon: BarChart3,
    title: "Prompt scoring",
    desc: "Automatic quality feedback on clarity, specificity and structure — 0 to 100.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
  {
    icon: Save,
    title: "Your library, synced",
    desc: "Save favorites and access them across every device seamlessly with cloud sync.",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-indigo-400 mb-3 block">
            Features
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Everything you need to write
            <br />
            <span className="gradient-text">world-class prompts.</span>
          </h2>
          <p className="text-zinc-400 text-base max-w-md">
            A complete toolkit, designed like the apps you already love.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.04] rounded-2xl overflow-hidden">
          {FEATURES.map(({ icon: Icon, title, desc, color, bg }) => (
            <div
              key={title}
              className="bg-[#09090b] hover:bg-zinc-900/80 transition-colors duration-200 p-7 group"
            >
              <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-200`}>
                <Icon className={`w-5 h-5 ${color}`} />
              </div>
              <h3 className="text-[14px] font-semibold text-zinc-100 mb-2 leading-snug">{title}</h3>
              <p className="text-[13px] text-zinc-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
