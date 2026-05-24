import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/80 via-[#0d0d18] to-purple-950/40" />
          <div className="absolute inset-0 border border-indigo-500/20 rounded-3xl" />
          <div className="orb orb-indigo" style={{ width: 400, height: 400, top: "-50%", left: "50%", transform: "translateX(-50%)", opacity: 0.25 }} />

          <div className="relative z-10 px-10 py-16 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[11px] text-indigo-300 font-medium mb-6">
              <Sparkles className="w-3 h-3" />
              Start for free — no card required
            </div>

            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
              Ready to write better prompts?
            </h2>
            <p className="text-zinc-400 text-base mb-10 max-w-md mx-auto">
              Join 12,000+ creators getting more from every AI model. Free to start, upgrade when you need more.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/generator"
                className="btn-primary flex items-center gap-2 text-[14px] px-7 py-3 w-full sm:w-auto justify-center"
              >
                <Sparkles className="w-4 h-4" />
                Start generating free
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/templates"
                className="btn-secondary text-[14px] px-7 py-3 w-full sm:w-auto justify-center flex"
              >
                Browse templates
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
