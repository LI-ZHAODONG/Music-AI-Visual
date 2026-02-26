import Link from "next/link";

export default function Navbar() {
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
          className="px-4 py-1.5 rounded-full text-sm text-zinc-400 hover:text-white transition-colors duration-150"
        >
          Home
        </Link>

        {/* Active: Create */}
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
          style={{ background: "rgba(255,255,255,0.12)" }}
        >
          <span className="text-sm text-white font-medium">Create</span>
          {/* Video icon */}
          <button
            className="w-6 h-6 flex items-center justify-center rounded-full text-zinc-300 hover:bg-white/10 transition-colors"
            title="Video"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M23 7l-7 5 7 5V7z" />
              <rect x="1" y="5" width="15" height="14" rx="2" />
            </svg>
          </button>
          {/* Waveform icon */}
          <button
            className="w-6 h-6 flex items-center justify-center rounded-full text-zinc-300 hover:bg-white/10 transition-colors"
            title="Audio"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </button>
        </div>

        <Link
          href="/gallery"
          className="px-4 py-1.5 rounded-full text-sm text-zinc-400 hover:text-white transition-colors duration-150"
        >
          Gallery
        </Link>

        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full text-sm text-zinc-500 cursor-default select-none">
          <span>Pricing</span>
          <span
            className="text-[10px] px-1.5 py-0.5 rounded-full font-medium"
            style={{ background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.45)" }}
          >
            Soon
          </span>
        </div>
      </div>

      {/* ── Right actions ── */}
      <div className="flex items-center gap-1 flex-shrink-0">
        <button className="hidden lg:flex px-3 py-1.5 text-sm text-zinc-400 hover:text-white transition-colors rounded-full hover:bg-white/5">
          Enterprise
        </button>
        <button className="hidden sm:flex px-3 py-1.5 text-sm text-zinc-400 hover:text-white transition-colors rounded-full hover:bg-white/5">
          Sign In
        </button>
        <button
          className="px-4 py-1.5 rounded-full text-sm font-bold transition-all hover:opacity-90 active:scale-95"
          style={{ background: "#d4a017", color: "#111", letterSpacing: "-0.01em" }}
        >
          Start Free Now
        </button>
      </div>
    </nav>
  );
}
