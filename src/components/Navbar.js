"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, ShieldCheck, LogIn, LogOut, User } from "lucide-react";
import Logo from "./Logo";

const navLinks = [
  { href: "/",             label: "Home"         },
  { href: "/scholarships", label: "Scholarships" },
  { href: "/verify",       label: "Verify"       },
  { href: "/saved",        label: "Saved"        },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => setUser(data.user || null))
      .catch(() => setUser(null));
  }, [pathname]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setIsMenuOpen(false);
    router.refresh();
  };

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav className="sticky top-0 z-50 bg-[#172554] shadow-lg border-b border-blue-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
          >
            <div className="transition-transform duration-200 group-hover:scale-105">
              <Logo size={36} />
            </div>
            <div className="leading-tight">
              <span className="block text-white font-bold text-lg tracking-tight leading-none">
                Scholar<span className="text-emerald-400">Shield</span>
              </span>
              <span className="block text-blue-300 text-[10px] font-medium tracking-widest uppercase">
                Verification Portal
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-150 ${
                  isActive(link.href)
                    ? "bg-white/15 text-white"
                    : "text-blue-200 hover:bg-white/10 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2.5">
            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white text-sm font-semibold px-3.5 py-2 rounded-xl transition-colors"
                >
                  <User size={15} className="text-emerald-400" />
                  <span>{user.fullName.split(" ")[0]}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  title="Sign out"
                  className="p-2 text-blue-200 hover:text-white hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
                >
                  <LogOut size={17} />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className={`flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-xl border transition-all ${
                  isActive("/login")
                    ? "bg-white/15 text-white border-white/30"
                    : "text-blue-100 border-white/20 hover:bg-white/10 hover:text-white"
                }`}
              >
                <LogIn size={15} />
                Sign In
              </Link>
            )}

            <Link
              href="/verify"
              className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-all duration-150 shadow-md hover:shadow-emerald-500/30 hover:-translate-y-0.5"
            >
              <ShieldCheck size={16} />
              Verify Now
            </Link>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden border-t border-white/15 py-3 pb-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`block px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors ${
                  isActive(link.href)
                    ? "bg-white/15 text-white"
                    : "text-blue-200 hover:bg-white/10 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 px-1 border-t border-white/15 mt-2 space-y-2">
              {user ? (
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 bg-white/10 text-white text-sm font-semibold px-4 py-2.5 rounded-xl"
                >
                  <LogOut size={16} />
                  Sign Out ({user.fullName.split(" ")[0]})
                </button>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-center gap-2 border border-white/25 text-white text-sm font-semibold px-4 py-2.5 rounded-xl"
                >
                  <LogIn size={16} />
                  Sign In / Sign Up
                </Link>
              )}
              <Link
                href="/verify"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-bold px-4 py-3 rounded-xl transition-colors"
              >
                <ShieldCheck size={16} />
                Verify a Scholarship
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
