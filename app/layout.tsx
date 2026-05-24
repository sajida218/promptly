import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: {
    default: "Promptly — The prompt engine for serious creators",
    template: "%s — Promptly",
  },
  description: "Generate engineering-grade prompts for ChatGPT, Claude, Gemini, Midjourney and more.",
  keywords: ["AI prompts", "prompt generator", "ChatGPT", "Claude", "Midjourney"],
  openGraph: {
    title: "Promptly — AI Prompt Generator",
    description: "Engineering-grade prompts for every AI tool.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
