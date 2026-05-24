// ─── User & Auth ─────────────────────────────────────────────────────────────
export interface User {
  id: string;
  email: string;
  name?: string;
  avatar_url?: string;
  created_at: string;
}

export interface Profile {
  id: string;
  user_id: string;
  name: string | null;
  avatar_url: string | null;
  plan: "free" | "pro" | "team";
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  subscription_status: "active" | "canceled" | "past_due" | "trialing" | null;
  daily_usage: number;
  total_usage: number;
  created_at: string;
  updated_at: string;
}

// ─── Prompt ──────────────────────────────────────────────────────────────────
export type AIPlatform =
  | "ChatGPT"
  | "Claude"
  | "Gemini"
  | "Midjourney"
  | "Stable Diffusion"
  | "Copilot"
  | "Perplexity"
  | "Llama";

export type PromptTone =
  | "Professional"
  | "Friendly"
  | "Witty"
  | "Authoritative"
  | "Playful"
  | "Academic"
  | "Casual";

export type PromptStyle =
  | "Clear"
  | "Detailed"
  | "Concise"
  | "Storytelling"
  | "Technical"
  | "Persuasive"
  | "Creative";

export type PromptLength = "Short" | "Medium" | "Long";

export type OutputFormat =
  | "Paragraph"
  | "Bullet list"
  | "Step-by-step"
  | "Table"
  | "Markdown"
  | "JSON";

export type PromptCategory =
  | "Marketing"
  | "Coding"
  | "SEO"
  | "Blogging"
  | "YouTube"
  | "Social"
  | "Design"
  | "Midjourney"
  | "Business"
  | "Resume"
  | "Email"
  | "Education";

export type PromptVariant = "beginner" | "advanced" | "creative";

export interface GeneratePromptParams {
  topic: string;
  goal?: string;
  platform: AIPlatform;
  tone: PromptTone;
  style: PromptStyle;
  length: PromptLength;
  format: OutputFormat;
  extraInstructions?: string;
  category?: PromptCategory;
}

export interface GeneratedPrompt {
  id: string;
  variant: PromptVariant;
  content: string;
  score: number;
  platform: AIPlatform;
  tokens_used?: number;
}

export interface PromptHistory {
  id: string;
  user_id: string;
  topic: string;
  platform: AIPlatform;
  category: PromptCategory | null;
  prompts: GeneratedPrompt[];
  params: GeneratePromptParams;
  created_at: string;
}

export interface SavedPrompt {
  id: string;
  user_id: string;
  title: string;
  content: string;
  platform: AIPlatform;
  category: PromptCategory | null;
  variant: PromptVariant;
  is_favorite: boolean;
  created_at: string;
}

// ─── Template ─────────────────────────────────────────────────────────────────
export interface PromptTemplate {
  id: string;
  title: string;
  description: string;
  category: PromptCategory;
  platform: AIPlatform[];
  content: string;
  uses: number;
  is_trending: boolean;
  tags: string[];
  created_at: string;
}

// ─── Enhancement ──────────────────────────────────────────────────────────────
export type EnhancementType =
  | "improve"
  | "rewrite"
  | "shorten"
  | "expand"
  | "creative"
  | "technical";

export interface EnhancePromptParams {
  prompt: string;
  type: EnhancementType;
  platform?: AIPlatform;
}

// ─── Subscription ─────────────────────────────────────────────────────────────
export type PlanType = "free" | "pro" | "team";

export interface Plan {
  id: PlanType;
  name: string;
  price: number;
  priceId?: string;
  description: string;
  features: string[];
  limit: number | null;
  popular?: boolean;
}

// ─── Usage ────────────────────────────────────────────────────────────────────
export interface UsageStats {
  daily_count: number;
  daily_limit: number;
  total_count: number;
  plan: PlanType;
  reset_at: string;
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
export interface DashboardStats {
  total_generated: number;
  saved_prompts: number;
  favorites: number;
  templates_used: number;
  this_week: number;
  streak_days: number;
}

// ─── Admin ────────────────────────────────────────────────────────────────────
export interface AdminStats {
  total_users: number;
  pro_users: number;
  total_prompts: number;
  today_prompts: number;
  mrr: number;
}

// ─── API Responses ────────────────────────────────────────────────────────────
export interface ApiResponse<T = unknown> {
  data?: T;
  error?: string;
  message?: string;
}

export interface GenerateResponse {
  prompts: GeneratedPrompt[];
  usage: UsageStats;
}
