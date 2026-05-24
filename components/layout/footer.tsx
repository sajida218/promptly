import Link from "next/link";
import { Zap } from "lucide-react";

const LINKS = {
  Product: [
    { label: "Generator", href: "/generator" },
    { label: "Templates", href: "/templates" },
    { label: "Pricing", href: "/pricing" },
    { label: "Changelog", href: "#" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "#" },
  ],
  Legal: [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Cookies", href: "#" },
    { label: "Security", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-white/[0.05] bg-[#09090b]">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-14">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 text-white" fill="white" />
              </div>
              <span className="font-bold text-[15px]">Promptly</span>
            </Link>
            <p className="text-[13px] text-zinc-500 leading-relaxed max-w-[220px]">
              Engineering-grade prompts for every AI tool. Built for creators, makers and teams.
            </p>
            <div className="flex gap-3 mt-5">
              {["𝕏", "in", "gh"].map((icon) => (
                <a
                  key={icon}
                  href="#"
                  className="w-8 h-8 glass rounded-lg flex items-center justify-center text-[11px] text-zinc-400 hover:text-white glass-hover transition-all"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {Object.entries(LINKS).map(([title, items]) => (
            <div key={title}>
              <h5 className="text-[11px] font-semibold uppercase tracking-widest text-zinc-500 mb-4">
                {title}
              </h5>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-[13px] text-zinc-400 hover:text-zinc-200 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-8 border-t border-white/[0.04]">
          <p className="text-[12px] text-zinc-600">
            © 2026 Promptly Labs. All rights reserved.
          </p>
          <p className="text-[12px] text-zinc-700">
            Built for serious creators.
          </p>
        </div>
      </div>
    </footer>
  );
}
