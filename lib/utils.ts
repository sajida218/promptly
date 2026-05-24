import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function nanoid(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export function formatDate(date: string | Date): string {
  const d = new Date(date);
  const now = new Date();
  const diff = now.getTime() - d.getTime();
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + "…";
}

export function copyToClipboard(text: string): Promise<void> {
  return navigator.clipboard.writeText(text);
}

export function downloadAsText(content: string, filename: string): void {
  const blob = new Blob([content], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    Marketing: "badge-pink",
    Coding: "badge-indigo",
    SEO: "badge-green",
    Blogging: "badge-amber",
    YouTube: "badge-pink",
    Social: "badge-indigo",
    Design: "badge-amber",
    Midjourney: "badge-green",
    Business: "badge-indigo",
    Resume: "badge-amber",
    Email: "badge-pink",
    Education: "badge-green",
  };
  return colors[category] || "badge-zinc";
}

export function getPlatformIcon(platform: string): string {
  const icons: Record<string, string> = {
    ChatGPT: "🤖",
    Claude: "🧠",
    Gemini: "💎",
    Midjourney: "🎨",
    "Stable Diffusion": "🖼️",
    Copilot: "💻",
    Perplexity: "🔍",
    Llama: "🦙",
  };
  return icons[platform] || "⚡";
}

export function getVariantLabel(variant: string): string {
  const labels: Record<string, string> = {
    beginner: "Beginner",
    advanced: "Advanced",
    creative: "Creative",
  };
  return labels[variant] || variant;
}
