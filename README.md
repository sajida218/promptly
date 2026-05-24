# ⚡ Promptly — AI Prompt Generator SaaS

> The prompt engine for serious creators. Generate engineering-grade prompts for ChatGPT, Claude, Gemini, Midjourney and more.

## 🚀 Quick Start

```bash
npm install
cp .env.example .env.local
# Fill in your keys
npm run dev
```

## 📁 Project Structure

```
promptly/
├── app/
│   ├── (auth)/              # Login, Signup pages
│   ├── (dashboard)/         # Protected dashboard
│   ├── api/generate/        # AI prompt generation
│   ├── api/enhance/         # Prompt enhancement
│   ├── api/prompts/         # Save/fetch prompts
│   ├── api/stripe/          # Payments + webhooks
│   ├── generator/           # Generator page
│   ├── templates/           # Template library
│   └── pricing/             # Pricing page
├── components/
│   ├── layout/              # Navbar, Footer
│   ├── landing/             # Hero, Features, Pricing, CTA
│   └── ui/                  # AppLoader, Skeleton, Toaster
├── lib/
│   ├── supabase/            # DB clients
│   ├── stripe.ts            # Plans + config
│   ├── prompt-engine.ts     # AI generation logic
│   └── utils.ts             # Helpers
├── types/index.ts           # TypeScript types
└── middleware.ts            # Auth route guards
```

## 🔑 Environment Variables

See `.env.example` for all required variables.

## 🗄️ Supabase Setup

1. Create project at supabase.com
2. Run `lib/supabase/schema.sql` in SQL Editor
3. Enable Google OAuth in Auth → Providers

## 💳 Stripe Setup

1. Create Pro ($12/mo) and Team ($29/mo) products
2. Add webhook endpoint: `https://yourdomain.com/api/stripe/webhook`
3. Subscribe to: `checkout.session.completed`, `customer.subscription.*`, `invoice.payment_failed`

## 🚢 Deploy to Vercel

```bash
vercel --prod
```

Add all env vars in Vercel dashboard.
