"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Zap, Menu, X, ChevronDown, LogOut, User, LayoutDashboard, Settings, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";

interface NavUser {
  name: string;
  email: string;
  plan: string;
  initial: string;
}

const NAV_LINKS = [
  { label: "Features", href: "/#features" },
  { label: "Templates", href: "/templates" },
  { label: "Pricing", href: "/pricing" },
  { label: "Dashboard", href: "/dashboard", authOnly: true },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [user, setUser] = useState<NavUser | null>(null);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const { data: { user: authUser } } = await supabase.auth.getUser();
        if (authUser) {
          const { data: profile } = await supabase
            .from("profiles")
            .select("name, plan")
            .eq("user_id", authUser.id)
            .single();
          const name = profile?.name || authUser.email?.split("@")[0] || "User";
          setUser({
            name,
            email: authUser.email || "",
            plan: profile?.plan || "free",
            initial: name[0].toUpperCase(),
          });
        }
      } catch {}
      setLoading(false);
    };
    loadUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === "SIGNED_OUT" || !session) {
        setUser(null);
      } else if (session?.user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("name, plan")
          .eq("user_id", session.user.id)
          .single();
        const name = profile?.name || session.user.email?.split("@")[0] || "User";
        setUser({
          name,
          email: session.user.email || "",
          plan: profile?.plan || "free",
          initial: name[0].toUpperCase(),
        });
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setUserMenuOpen(false);
    router.push("/");
    router.refresh();
  };

  const visibleLinks = NAV_LINKS.filter((l) => !l.authOnly || user);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/[0.06] bg-[#09090b]/90 backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:shadow-indigo-500/40 transition-shadow">
              <Zap className="w-3.5 h-3.5 text-white" fill="white" />
            </div>
            <span className="font-bold text-[15px] tracking-tight text-white">Promptly</span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {visibleLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "btn-ghost text-[13px]",
                  pathname === link.href && "text-white bg-white/5"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {!loading && !user && (
              <>
                <Link href="/login" className="btn-ghost hidden sm:flex text-[13px]">
                  Sign in
                </Link>
                <Link
                  href="/generator"
                  className="btn-primary text-[13px] flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Start free</span>
                  <span className="sm:hidden">Start</span>
                </Link>
              </>
            )}

            {!loading && user && (
              <>
                <Link
                  href="/generator"
                  className="btn-primary text-[13px] hidden sm:flex items-center gap-1.5"
                >
                  <Zap className="w-3.5 h-3.5" />
                  Generate
                </Link>

                {/* User menu */}
                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl glass glass-hover transition-all"
                  >
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-[11px] font-bold text-white">
                      {user.initial}
                    </div>
                    <span className="text-xs text-zinc-300 hidden sm:block max-w-[80px] truncate">
                      {user.name}
                    </span>
                    <ChevronDown className={cn("w-3.5 h-3.5 text-zinc-500 transition-transform hidden sm:block", userMenuOpen && "rotate-180")} />
                  </button>

                  {userMenuOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setUserMenuOpen(false)} />
                      <div className="absolute right-0 top-full mt-2 w-52 glass rounded-xl border border-white/10 shadow-xl shadow-black/50 z-20 overflow-hidden animate-fade-in">
                        <div className="px-4 py-3 border-b border-white/5">
                          <p className="text-xs font-medium text-zinc-200 truncate">{user.name}</p>
                          <p className="text-[11px] text-zinc-500 truncate">{user.email}</p>
                          <span className={cn("inline-flex mt-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold", user.plan === "pro" || user.plan === "team" ? "bg-indigo-500/20 text-indigo-300" : "bg-white/5 text-zinc-400")}>
                            {user.plan === "pro" ? "✨ Pro" : user.plan === "team" ? "👥 Team" : "Free"}
                          </span>
                        </div>
                        {[
                          { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
                          { icon: User, label: "Profile", href: "/dashboard/profile" },
                          { icon: Settings, label: "Settings", href: "/dashboard/settings" },
                        ].map(({ icon: Icon, label, href }) => (
                          <Link
                            key={href}
                            href={href}
                            onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-3 px-4 py-2.5 text-[13px] text-zinc-300 hover:bg-white/5 hover:text-white transition-colors"
                          >
                            <Icon className="w-3.5 h-3.5 text-zinc-500" />
                            {label}
                          </Link>
                        ))}
                        <div className="border-t border-white/5">
                          <button
                            onClick={handleSignOut}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-[13px] text-zinc-400 hover:text-red-400 hover:bg-red-500/5 transition-colors"
                          >
                            <LogOut className="w-3.5 h-3.5" />
                            Sign out
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </>
            )}

            {/* Mobile menu toggle */}
            <button
              className="md:hidden btn-ghost p-2"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/5 bg-[#09090b]/95 backdrop-blur-xl">
          <div className="px-4 py-3 space-y-1">
            {visibleLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-3 py-2 rounded-lg text-[13px] text-zinc-300 hover:bg-white/5 hover:text-white transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-white/5 space-y-2">
              {!user ? (
                <>
                  <Link href="/login" className="block btn-secondary text-center text-[13px]" onClick={() => setMenuOpen(false)}>Sign in</Link>
                  <Link href="/generator" className="block btn-primary text-center text-[13px]" onClick={() => setMenuOpen(false)}>Start free →</Link>
                </>
              ) : (
                <button onClick={handleSignOut} className="w-full text-left px-3 py-2 text-[13px] text-red-400 hover:bg-red-500/5 rounded-lg transition-colors">
                  Sign out
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
