import { Navbar } from "@/components/layout/navbar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prompt Generator",
  description: "Generate engineering-grade prompts for any AI platform in seconds.",
};

export default function GeneratorLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#09090b]">
      <Navbar />
      {children}
    </div>
  );
}
