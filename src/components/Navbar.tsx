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
      <Link href="/" className="flex items-center gap-2 flex-shrink-0">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center"
          style={{
            background: "linear-gradient(135deg,#7C3AED,#DB2777)",
            boxShadow: "0 0 16px rgba(124,58,237,0.4)",
          }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
          </svg>
        </div>
        <span
          style={{
            fontFamily: "var(--font-syne), sans-serif",
            fontWeight: 700,
            color: "white",
            fontSize: "15px",
            letterSpacing: "-0.02em",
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
