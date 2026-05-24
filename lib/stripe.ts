import Stripe from "stripe";
import type { Plan } from "@/types";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? "sk_test_placeholder", {
  apiVersion: "2026-04-22.dahlia" as any,
  typescript: true,
});

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    description: "Start exploring prompt engineering.",
    features: [
      "10 generations / day",
      "Full template library",
      "Basic enhancement tools",
      "Copy & TXT export",
    ],
    limit: 10,
  },
  {
    id: "pro",
    name: "Pro",
    price: 12,
    priceId: process.env.STRIPE_PRO_PRICE_ID,
    description: "For creators and power users.",
    features: [
      "Unlimited generations",
      "All AI enhancement tools",
      "PDF export & share links",
      "Saved library & favorites",
      "Priority AI models",
      "Keyboard shortcuts",
      "Advanced analytics",
    ],
    limit: null,
    popular: true,
  },
  {
    id: "team",
    name: "Team",
    price: 29,
    priceId: process.env.STRIPE_TEAM_PRICE_ID,
    description: "For teams shipping with AI.",
    features: [
      "Everything in Pro",
      "Shared workspace",
      "Team templates",
      "Usage analytics",
      "SSO & admin controls",
      "Priority support",
    ],
    limit: null,
  },
];

export const DAILY_LIMITS: Record<string, number | null> = {
  free: 10,
  pro: null,
  team: null,
};
