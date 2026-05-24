import Link from "next/link";
import { Zap } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#09090b] flex flex-col">
      {/* Orbs */}
      <div className="orb orb-indigo" style={{ width: 600, height: 600, top: "-20%", left: "50%", transform: "translateX(-50%)", opacity: 0.2 }} />
      <div className="orb orb-purple" style={{ width: 300, height: 300, bottom: "10%", right: "10%", opacity: 0.15 }} />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 py-5">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <Zap className="w-3.5 h-3.5 text-white" fill="white" />
          </div>
          <span className="font-bold text-[15px]">Promptly</span>
        </Link>
        <Link href="/templates" className="text-[13px] text-zinc-500 hover:text-zinc-300 transition-colors">
          Browse templates
        </Link>
      </header>

      {/* Content */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-[400px]">{children}</div>
      </div>
    </div>
  );
}
