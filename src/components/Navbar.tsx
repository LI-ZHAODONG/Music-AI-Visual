import Link from "next/link";

const navLinks = [
  { label: "Features", href: "/#features" },
  { label: "Gallery", href: "/gallery" },
  { label: "Pricing", href: "#" },
  { label: "Docs", href: "#" },
];

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <div
        className="max-w-7xl mx-auto glass flex items-center justify-between px-5 py-3 rounded-2xl"
        style={{ border: "1px solid rgba(255,255,255,0.07)" }}
      >
        {/* ── Logo ── */}
        <Link href="/" className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #7C3AED, #DB2777)",
              boxShadow: "0 0 20px rgba(124,58,237,0.4)",
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18V5l12-2v13" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="18" cy="16" r="3" />
            </svg>
          </div>
          <span className="font-heading font-bold text-lg text-white tracking-tight">
            VISIO
          </span>
        </Link>

        {/* ── Nav links ── */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm text-zinc-400 hover:text-white transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* ── Actions ── */}
        <div className="flex items-center gap-2">
          <Link
            href="/gallery"
            className="hidden sm:flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white transition-colors px-4 py-2 rounded-xl"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
            My Gallery
          </Link>
          <Link
            href="/"
            className="px-4 py-2 rounded-xl text-white text-sm font-semibold glow-btn"
            style={{ background: "linear-gradient(135deg, #7C3AED, #DB2777)" }}
          >
            Create →
          </Link>
        </div>
      </div>
    </nav>
  );
}
