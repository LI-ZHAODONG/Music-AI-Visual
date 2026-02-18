import Link from "next/link";
import Navbar from "@/components/Navbar";
import GalleryGrid from "@/components/GalleryGrid";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery — VISIO",
  description: "Your AI-generated music videos.",
};

export default function GalleryPage() {
  return (
    <div className="min-h-screen text-white" style={{ background: "#07070A" }}>
      <Navbar />

      {/* Background orb */}
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-[140px] pointer-events-none opacity-40"
        style={{ background: "radial-gradient(circle, rgba(124,58,237,0.3) 0%, transparent 70%)" }}
      />

      <main className="relative z-10 max-w-7xl mx-auto px-4 pt-32 pb-24">

        {/* Page header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-purple-400 font-medium mb-3">
              Your creations
            </p>
            <h1
              className="font-heading font-black text-white"
              style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "-0.03em" }}
            >
              Gallery
            </h1>
          </div>

          {/* Create new CTA */}
          <Link
            href="/"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-semibold glow-btn flex-shrink-0"
            style={{ background: "linear-gradient(135deg,#7C3AED,#DB2777)" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Create New
          </Link>
        </div>

        {/* Divider */}
        <div
          className="h-px mb-10"
          style={{ background: "linear-gradient(to right, rgba(168,85,247,0.3), rgba(236,72,153,0.2), transparent)" }}
        />

        {/* Gallery grid (client component reads localStorage) */}
        <GalleryGrid />
      </main>
    </div>
  );
}
