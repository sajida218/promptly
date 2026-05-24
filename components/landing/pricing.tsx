"use client";
import Link from "next/link";
import { Check, Zap } from "lucide-react";
import { PLANS } from "@/lib/stripe";
import { cn } from "@/lib/utils";

export function PricingSection() {
  return (
    <section id="pricing" className="py-28 relative">
      {/* Glow */}
      <div className="orb orb-indigo" style={{ width: 500, height: 500, top: "0%", left: "50%", transform: "translateX(-50%)", opacity: 0.12 }} />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-indigo-400 mb-3 block">
            Pricing
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Simple, honest pricing.
          </h2>
          <p className="text-zinc-400 text-base">
            Start free. Upgrade when you&apos;re ready. Cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={cn(
                "relative rounded-2xl p-7 transition-all duration-300",
                plan.popular
                  ? "bg-gradient-to-b from-indigo-950/60 to-[#0d0d14] border border-indigo-500/30 shadow-xl shadow-indigo-500/10 scale-[1.02]"
                  : "glass hover:border-white/15"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-px left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-b-lg">
                    Most popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <p className="text-[13px] text-zinc-400 font-medium mb-2">{plan.name}</p>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-extrabold tracking-tight">${plan.price}</span>
                  <span className="text-zinc-500 text-sm">/month</span>
                </div>
                <p className="text-[13px] text-zinc-500">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-[13px] text-zinc-300">
                    <div className={cn(
                      "w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0",
                      plan.popular ? "bg-indigo-500/30" : "bg-white/5"
                    )}>
                      <Check className={cn("w-2.5 h-2.5", plan.popular ? "text-indigo-300" : "text-emerald-400")} />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>

              {plan.id === "free" ? (
                <Link
                  href="/generator"
                  className="w-full flex items-center justify-center gap-2 btn-secondary text-[13px] py-2.5"
                >
                  Start free
                </Link>
              ) : plan.id === "pro" ? (
                <Link
                  href="/login?plan=pro"
                  className="w-full flex items-center justify-center gap-2 btn-primary text-[13px] py-2.5"
                >
                  <Zap className="w-3.5 h-3.5" />
                  Upgrade to Pro
                </Link>
              ) : (
                <Link
                  href="/login?plan=team"
                  className="w-full flex items-center justify-center gap-2 btn-secondary text-[13px] py-2.5"
                >
                  Talk to sales
                </Link>
              )}
            </div>
          ))}
        </div>

        <p className="text-center text-[12px] text-zinc-600 mt-8">
          All plans include SSL encryption, 99.9% uptime SLA, and GDPR compliance.
        </p>
      </div>
    </section>
  );
}
