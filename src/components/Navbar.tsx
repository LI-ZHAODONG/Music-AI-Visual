"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5"
      style={{
        height: "56px",
        background: "rgba(17,17,17,0.96)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      {/* ── Logo ── */}
      <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center"
          style={{
            background: "linear-gradient(145deg, #6d28d9, #be185d)",
            boxShadow: "0 0 0 1px rgba(139,92,246,0.3), 0 0 20px rgba(109,40,217,0.45)",
          }}
        >
          {/* 5-bar audio equalizer — music meets visuals */}
          <svg width="15" height="13" viewBox="0 0 15 13" fill="none">
            <rect x="0"   y="7"   width="2" height="6"  rx="1" fill="rgba(255,255,255,0.55)" />
            <rect x="3.3" y="4"   width="2" height="9"  rx="1" fill="rgba(255,255,255,0.75)" />
            <rect x="6.5" y="0.5" width="2" height="12" rx="1" fill="white" />
            <rect x="9.7" y="4"   width="2" height="9"  rx="1" fill="rgba(255,255,255,0.75)" />
            <rect x="13"  y="7"   width="2" height="6"  rx="1" fill="rgba(255,255,255,0.55)" />
          </svg>
        </div>
        <span
          style={{
            fontFamily: "var(--font-syne), sans-serif",
            fontWeight: 800,
            color: "white",
            fontSize: "15px",
            letterSpacing: "0.06em",
          }}
        >
          VISIO
        </span>
      </Link>

      {/* ── Center pill navigation ── */}
      <div
        className="hidden md:flex items-center gap-0.5 px-1 py-1 rounded-full"
        style={{
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <Link
          href="/"
          className="px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-150"
          style={{
            background: pathname === "/" ? "rgba(255,255,255,0.14)" : "transparent",
            color: pathname === "/" ? "white" : "rgba(255,255,255,0.45)",
          }}
        >
          Create
        </Link>
        <Link
          href="/pricing"
          className="px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-150"
          style={{
            background: pathname === "/pricing" ? "rgba(255,255,255,0.14)" : "transparent",
            color: pathname === "/pricing" ? "white" : "rgba(255,255,255,0.45)",
          }}
        >
          Pricing
        </Link>
      </div>

      {/* ── Right actions ── */}
      <div className="flex items-center gap-1 flex-shrink-0">
        <button className="hidden sm:flex px-3 py-1.5 text-sm text-zinc-400 hover:text-white transition-colors rounded-full hover:bg-white/5">
          Sign In
        </button>
        <button
          className="px-4 py-1.5 rounded-full text-sm font-bold transition-all hover:opacity-90 active:scale-95"
          style={{
            background: "linear-gradient(135deg, #7C3AED, #DB2777)",
            color: "white",
            letterSpacing: "-0.01em",
            boxShadow: "0 0 20px rgba(124,58,237,0.35)",
          }}
        >
          Start Free
        </button>
      </div>
    </nav>
  );
}
