"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import GenerateForm from "@/components/GenerateForm";
import LibraryView from "@/components/LibraryView";

/* ─────────────────────────────────────────────────────────
   Masonry tile data — varied heights simulate real AI content
───────────────────────────────────────────────────────── */

const TILES = [
  // Spaceship / deep space
  { grad: "linear-gradient(170deg,#060d1c 0%,#0b1e3e 45%,#081426 70%,#050e1a 100%)", h: 340, badge: "Kling 3.0", recreate: true },
  // Lush jungle / animals
  { grad: "linear-gradient(160deg,#0c1a05 0%,#1c3c0a 40%,#2d560e 70%,#1c3a0a 100%)", h: 460 },
  // Warm stone / hands
  { grad: "linear-gradient(150deg,#1c0e05 0%,#3e230a 50%,#5a3810 100%)", h: 210 },
  // Fire / colorful creature
  { grad: "linear-gradient(160deg,#1c0606 0%,#4a1208 30%,#7c380a 60%,#3e2205 100%)", h: 220 },
  // Neutral gray / studio
  { grad: "linear-gradient(160deg,#1a1a1a 0%,#262626 50%,#343434 100%)", h: 170 },
  // Deep forest / primate
  { grad: "linear-gradient(160deg,#040d04 0%,#0c280c 30%,#184818 60%,#22601e 100%)", h: 460 },
  // Cyberpunk teal / portrait
  { grad: "linear-gradient(160deg,#060e1c 0%,#0a2238 50%,#0a3045 100%)", h: 230 },
  // Cosmic purple / cat mosaic
  { grad: "linear-gradient(160deg,#12061c 0%,#2c0e3e 50%,#481560 100%)", h: 280 },
  // Desert dusk / landscape
  { grad: "linear-gradient(160deg,#1c0900 0%,#3c1a00 30%,#602e00 60%,#804400 100%)", h: 195 },
  // Neon bloom / pink clouds
  { grad: "linear-gradient(160deg,#2c0622 0%,#6a1050 40%,#cc2e72 70%,#ff6a9a 100%)", h: 215 },
  // Deep ocean
  { grad: "linear-gradient(160deg,#040620 0%,#0c0e50 50%,#20227a 100%)", h: 250 },
  // Ember / volcanic
  { grad: "linear-gradient(160deg,#1c0606 0%,#4a1010 50%,#6e2820 100%)", h: 200 },
  // Teal depths
  { grad: "linear-gradient(160deg,#040e0e 0%,#0c2c2c 50%,#145050 100%)", h: 310 },
  // Olive / golden hour
  { grad: "linear-gradient(160deg,#14140a 0%,#2c2a14 50%,#403c1e 100%)", h: 190 },
  // Velvet rose
  { grad: "linear-gradient(160deg,#1c0512 0%,#4a1030 50%,#701a42 100%)", h: 270 },
];

type Tile = {
  grad: string;
  h: number;
  badge?: string;
  recreate?: boolean;
};

type Tab = "inspiration" | "library";

/* ─────────────────────────────────────────────────────────
   Masonry tile card
───────────────────────────────────────────────────────── */

function MasonryTile({ tile }: { tile: Tile }) {
  return (
    <div
      className="relative rounded-xl overflow-hidden mb-1 cursor-pointer group break-inside-avoid"
      style={{ height: tile.h, background: tile.grad }}
    >
      {/* Subtle film grain */}
      <div
        className="absolute inset-0 opacity-[0.07] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Subtle inner vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.35) 100%)",
        }}
      />

      {/* Video badge — top right */}
      <div
        className="absolute top-2 right-2 px-2 py-0.5 rounded text-[11px] font-medium tracking-wide select-none"
        style={{
          background: "rgba(0,0,0,0.52)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          color: "rgba(255,255,255,0.82)",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        Video
      </div>

      {/* Model badge — top left */}
      {tile.badge && (
        <div
          className="absolute top-2 left-2 flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-semibold select-none"
          style={{ background: "rgba(255,255,255,0.92)", color: "#111" }}
        >
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
          {tile.badge}
        </div>
      )}

      {/* Recreate button on hover */}
      {tile.recreate && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none group-hover:pointer-events-auto">
          <button
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium"
            style={{
              background: "rgba(255,255,255,0.16)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              color: "white",
              border: "1px solid rgba(255,255,255,0.28)",
            }}
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M1 4v6h6" />
              <path d="M23 20v-6h-6" />
              <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4-4.64 4.36A9 9 0 0 1 3.51 15" />
            </svg>
            Recreate
          </button>
        </div>
      )}

      {/* Hover overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ background: "rgba(255,255,255,0.04)" }}
      />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   Page
───────────────────────────────────────────────────────── */

export default function Home() {
  const [tab, setTab] = useState<Tab>("inspiration");

  return (
    <div
      className="min-h-screen overflow-x-hidden"
      style={{ background: "#111" }}
    >
      <Navbar />

      {/* ── Tab bar — fixed just below navbar ── */}
      <div
        className="fixed left-0 right-0 z-40 flex items-center px-5"
        style={{
          top: "56px",
          height: "44px",
          background: "rgba(17,17,17,0.96)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <div
          className="flex items-center gap-0.5 p-0.5 rounded-lg"
          style={{ background: "rgba(255,255,255,0.06)" }}
        >
          <button
            onClick={() => setTab("inspiration")}
            className="px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-150"
            style={{
              background: tab === "inspiration" ? "rgba(255,255,255,0.14)" : "transparent",
              color: tab === "inspiration" ? "white" : "rgba(255,255,255,0.45)",
            }}
          >
            Inspiration
          </button>
          <button
            onClick={() => setTab("library")}
            className="px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-150"
            style={{
              background: tab === "library" ? "rgba(255,255,255,0.14)" : "transparent",
              color: tab === "library" ? "white" : "rgba(255,255,255,0.45)",
            }}
          >
            Library
          </button>
        </div>
      </div>

      {/* ── Content — offset for navbar (56px) + tab bar (44px) ── */}
      <div
        className="pt-[100px]"
        style={{ paddingBottom: "200px" }}
      >
        {tab === "inspiration" ? (
          <div
            style={{
              columnCount: 5,
              columnGap: "4px",
              padding: "4px",
            }}
            className="masonry-grid"
          >
            {TILES.map((tile, i) => (
              <MasonryTile key={i} tile={tile} />
            ))}
          </div>
        ) : (
          <LibraryView />
        )}
      </div>

      {/* ── Bottom fade overlay (behind the prompt bar) ── */}
      <div
        className="fixed bottom-0 left-0 right-0 pointer-events-none"
        style={{
          height: "230px",
          background: "linear-gradient(to top, #111 35%, transparent 100%)",
          zIndex: 40,
        }}
      />

      {/* ── Floating prompt bar ── */}
      <div className="fixed bottom-5 left-0 right-0 z-50 flex justify-center px-4">
        <GenerateForm />
      </div>
    </div>
  );
}
