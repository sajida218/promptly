"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const TESTIMONIALS = [
  {
    quote: "Promptly 10x'd my productivity with AI tools. The three-variation approach is genius — I always find one that's perfect.",
    name: "Sarah K.",
    role: "Content strategist @ Notion",
    initial: "S",
  },
  {
    quote: "The advanced prompt templates saved my team hours every week. The quality is noticeably better than what we were writing manually.",
    name: "Marcus T.",
    role: "Lead developer @ Vercel",
    initial: "M",
  },
  {
    quote: "Finally a tool that treats prompt engineering seriously. The scoring system alone has taught me so much about writing better prompts.",
    name: "Aiko N.",
    role: "AI researcher @ DeepMind",
    initial: "A",
  },
];

const FAQS = [
  {
    q: "Which AI models do you support?",
    a: "Promptly generates prompts optimized for ChatGPT, Claude, Gemini, Midjourney, Stable Diffusion, GitHub Copilot, and Perplexity. Each platform gets tailored output structure and language patterns.",
  },
  {
    q: "Do I need an API key?",
    a: "No API key required. Promptly has its own AI backend powered by GPT-4o and Claude 3.5. Just sign up and start generating instantly.",
  },
  {
    q: "Can I export and share prompts?",
    a: "Free users can copy prompts and download as TXT. Pro users get PDF export, shareable public links, and the ability to save an unlimited library.",
  },
  {
    q: "Is there a free plan?",
    a: "Absolutely. The free plan gives you 10 generations per day plus full access to the template library. No credit card required.",
  },
  {
    q: "What happens when I hit the free limit?",
    a: "Your limit resets at midnight UTC every day. Or upgrade to Pro for unlimited generations — it's $12/month and pays for itself after a few saved hours.",
  },
  {
    q: "Can I cancel my subscription anytime?",
    a: "Yes. Cancel anytime from your billing dashboard with one click. Your Pro access continues until the end of the billing period.",
  },
];

export function TestimonialsFAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <>
      {/* Testimonials */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-indigo-400 mb-3 block">
              Testimonials
            </span>
            <h2 className="text-4xl font-extrabold tracking-tight">
              Loved by creators worldwide.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="glass rounded-2xl p-6 space-y-5">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-amber-400 text-sm">★</span>
                  ))}
                </div>
                <p className="text-[14px] text-zinc-300 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-[13px] font-bold text-white">
                    {t.initial}
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-zinc-200">{t.name}</p>
                    <p className="text-[11px] text-zinc-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20">
        <div className="max-w-2xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-indigo-400 mb-3 block">
              FAQ
            </span>
            <h2 className="text-4xl font-extrabold tracking-tight">Frequently asked.</h2>
          </div>

          <div className="space-y-px rounded-2xl overflow-hidden bg-white/[0.03]">
            {FAQS.map((faq, i) => (
              <div key={i} className="bg-zinc-950/60 border-b border-white/[0.04] last:border-0">
                <button
                  className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-white/[0.02] transition-colors"
                  onClick={() => setOpenIdx(openIdx === i ? null : i)}
                >
                  <span className="text-[14px] font-medium text-zinc-200 pr-4">{faq.q}</span>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 text-zinc-500 flex-shrink-0 transition-transform duration-250",
                      openIdx === i && "rotate-180"
                    )}
                  />
                </button>
                {openIdx === i && (
                  <div className="px-6 pb-5">
                    <p className="text-[13px] text-zinc-400 leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
