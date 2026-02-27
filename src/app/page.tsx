"use client";

import { useState, useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import GenerateForm from "@/components/GenerateForm";
import LibraryView from "@/components/LibraryView";

/* ─────────────────────────────────────────────────────────
   Tile data — real AI-generated examples + gradient fillers
───────────────────────────────────────────────────────── */

type TileData = {
  grad: string;
  h: number;
  badge?: string;
  videoUrl?: string;
  prompt?: string;
  model?: string;
  aspectRatio?: string;
  duration?: string;
};

const TILES: TileData[] = [
  {
    grad: "linear-gradient(170deg,#060d1c 0%,#0b1e3e 45%,#081426 70%,#050e1a 100%)",
    h: 340,
    badge: "Kling 3.0",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    prompt: "Cinematic outer space shot, epic scale, photographed on 35mm motion picture film. A spacecraft shaped exactly like a realistic NASA-style orbital shuttle — the entire surface made from glossy inflatable pool-float vinyl. Soft air-filled seams, heat-welded ridges, subtle stretch marks visible in the harsh sunlight of low Earth orbit.",
    model: "Kling 3.0",
    aspectRatio: "16:9",
    duration: "8 sec",
  },
  {
    grad: "linear-gradient(160deg,#0c1a05 0%,#1c3c0a 40%,#2d560e 70%,#1c3a0a 100%)",
    h: 460,
    badge: "Pika 2.2",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    prompt: "Lush jungle at dawn, golden light filtering through an ancient rainforest canopy. Exotic birds take flight in slow motion. Hyper-detailed foliage, shallow depth of field, 4K cinematic documentary style. National Geographic aesthetic.",
    model: "Pika 2.2",
    aspectRatio: "9:16",
    duration: "5 sec",
  },
  {
    grad: "linear-gradient(150deg,#1c0e05 0%,#3e230a 50%,#5a3810 100%)",
    h: 210,
    badge: "Pika 2.2",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    prompt: "Volcanic eruption at golden hour. Molten lava rivers, ember particles drifting upward, extreme macro lens. Cinematic orange and red color grade, dramatic atmospheric haze, epic scale photography.",
    model: "Pika 2.2",
    aspectRatio: "1:1",
    duration: "5 sec",
  },
  {
    grad: "linear-gradient(160deg,#1c0606 0%,#4a1208 30%,#7c380a 60%,#3e2205 100%)",
    h: 220,
    badge: "Kling 3.0",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    prompt: "A mythical fire creature emerging from molten lava. Scales glowing deep orange and crimson, volcanic island at dusk, epic fantasy atmosphere. 8K render, dramatic rim lighting, cinematic lens flare.",
    model: "Kling 3.0",
    aspectRatio: "16:9",
    duration: "8 sec",
  },
  {
    grad: "linear-gradient(160deg,#1a1a1a 0%,#262626 50%,#343434 100%)",
    h: 170,
  },
  {
    grad: "linear-gradient(160deg,#040d04 0%,#0c280c 30%,#184818 60%,#22601e 100%)",
    h: 460,
    badge: "Pika 2.2",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    prompt: "A rare primate in its natural habitat. Misty rainforest, intimate close-up portrait, bokeh background with soft morning light streaming through the canopy. Ultra-detailed fur texture, contemplative expression. National Geographic style.",
    model: "Pika 2.2",
    aspectRatio: "9:16",
    duration: "5 sec",
  },
  {
    grad: "linear-gradient(160deg,#060e1c 0%,#0a2238 50%,#0a3045 100%)",
    h: 230,
    badge: "Kling 3.0",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
    prompt: "Cyberpunk portrait, face lit by neon signs, rain-soaked street reflection below. Teal and magenta color grading, sharp cinematic frame. Ultra high detail, 4K resolution, blade runner atmosphere.",
    model: "Kling 3.0",
    aspectRatio: "9:16",
    duration: "8 sec",
  },
  {
    grad: "linear-gradient(160deg,#12061c 0%,#2c0e3e 50%,#481560 100%)",
    h: 280,
  },
  {
    grad: "linear-gradient(160deg,#1c0900 0%,#3c1a00 30%,#602e00 60%,#804400 100%)",
    h: 195,
  },
  {
    grad: "linear-gradient(160deg,#2c0622 0%,#6a1050 40%,#cc2e72 70%,#ff6a9a 100%)",
    h: 215,
  },
  {
    grad: "linear-gradient(160deg,#040620 0%,#0c0e50 50%,#20227a 100%)",
    h: 250,
  },
  {
    grad: "linear-gradient(160deg,#1c0606 0%,#4a1010 50%,#6e2820 100%)",
    h: 200,
  },
  {
    grad: "linear-gradient(160deg,#040e0e 0%,#0c2c2c 50%,#145050 100%)",
    h: 310,
  },
  {
    grad: "linear-gradient(160deg,#14140a 0%,#2c2a14 50%,#403c1e 100%)",
    h: 190,
  },
  {
    grad: "linear-gradient(160deg,#1c0512 0%,#4a1030 50%,#701a42 100%)",
    h: 270,
  },
];

type Tab = "inspiration" | "library";

/* ─────────────────────────────────────────────────────────
   Video detail modal
───────────────────────────────────────────────────────── */

function VideoModal({
  tile,
  onClose,
  onRecreate,
}: {
  tile: TileData;
  onClose: () => void;
  onRecreate: (prompt: string) => void;
}) {
  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.82)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
    >
      <div
        className="relative w-full flex rounded-2xl overflow-hidden"
        style={{
          maxWidth: "1100px",
          maxHeight: "88vh",
          background: "#0e0e0e",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 24px 80px rgba(0,0,0,0.8)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── Left: Video player ── */}
        <div className="flex-1 bg-black flex items-center justify-center min-w-0">
          {tile.videoUrl ? (
            <video
              src={tile.videoUrl}
              controls
              autoPlay
              loop
              playsInline
              className="w-full h-full object-contain"
              style={{ maxHeight: "88vh" }}
            />
          ) : (
            <div className="w-full h-64" style={{ background: tile.grad }} />
          )}
        </div>

        {/* ── Right: Detail panel ── */}
        <div
          className="flex flex-col overflow-y-auto flex-shrink-0"
          style={{
            width: "300px",
            background: "#111",
            borderLeft: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          {/* Top: Download + Close */}
          <div className="flex items-center justify-between p-4 flex-shrink-0">
            <a
              href={tile.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-white transition-colors hover:bg-white/10"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.13)",
              }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download
            </a>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <div className="h-px mx-4" style={{ background: "rgba(255,255,255,0.07)" }} />

          {/* Prompt section */}
          <div className="p-4">
            <h3 className="text-white font-semibold text-sm mb-3">Prompt</h3>
            <div className="flex gap-3">
              {/* Gradient thumbnail */}
              <div
                className="w-12 h-12 rounded-lg flex-shrink-0"
                style={{ background: tile.grad, minWidth: "48px" }}
              />
              <p className="text-zinc-400 text-xs leading-relaxed">{tile.prompt}</p>
            </div>
          </div>

          <div className="h-px mx-4" style={{ background: "rgba(255,255,255,0.07)" }} />

          {/* Settings section */}
          <div className="p-4">
            <h3 className="text-white font-semibold text-sm mb-4">Settings</h3>
            <div className="grid grid-cols-3 gap-y-4 mb-4">
              <div>
                <p className="text-zinc-600 text-[11px] mb-1">Model</p>
                <p className="text-zinc-300 text-xs font-medium">{tile.model ?? "—"}</p>
              </div>
              <div>
                <p className="text-zinc-600 text-[11px] mb-1">Aspect ratio</p>
                <p className="text-zinc-300 text-xs font-medium flex items-center gap-1">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                  </svg>
                  {tile.aspectRatio ?? "—"}
                </p>
              </div>
              <div>
                <p className="text-zinc-600 text-[11px] mb-1">Duration</p>
                <p className="text-zinc-300 text-xs font-medium flex items-center gap-1">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  {tile.duration ?? "—"}
                </p>
              </div>
            </div>
            <div>
              <p className="text-zinc-600 text-[11px] mb-1">File type</p>
              <p className="text-zinc-300 text-xs font-medium">MP4</p>
            </div>
          </div>

          <div className="flex-1" />

          {/* Recreate button */}
          {tile.prompt && (
            <div className="p-4 flex-shrink-0">
              <button
                onClick={() => { onRecreate(tile.prompt!); onClose(); }}
                className="w-full py-3 rounded-full text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors hover:bg-white/10"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.13)",
                }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M1 4v6h6" />
                  <path d="M23 20v-6h-6" />
                  <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4-4.64 4.36A9 9 0 0 1 3.51 15" />
                </svg>
                Recreate
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   Masonry tile card
───────────────────────────────────────────────────────── */

function MasonryTile({ tile, onClick }: { tile: TileData; onClick: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <div
      className="relative rounded-xl overflow-hidden mb-1 cursor-pointer group break-inside-avoid"
      style={{ height: tile.h, background: tile.grad }}
      onClick={onClick}
    >
      {/* Real video — plays on hover */}
      {tile.videoUrl && (
        <video
          ref={videoRef}
          src={tile.videoUrl}
          className="absolute inset-0 w-full h-full object-cover"
          muted
          loop
          playsInline
          preload="metadata"
          onMouseEnter={() => videoRef.current?.play().catch(() => {})}
          onMouseLeave={() => {
            if (videoRef.current) {
              videoRef.current.pause();
              videoRef.current.currentTime = 0;
            }
          }}
        />
      )}

      {/* Subtle film grain */}
      <div
        className="absolute inset-0 opacity-[0.07] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Inner vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.4) 100%)",
        }}
      />

      {/* Video badge — top right */}
      {tile.videoUrl && (
        <div
          className="absolute top-2 right-2 px-2 py-0.5 rounded text-[11px] font-medium tracking-wide select-none"
          style={{
            background: "rgba(0,0,0,0.52)",
            backdropFilter: "blur(8px)",
            color: "rgba(255,255,255,0.82)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          Video
        </div>
      )}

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

      {/* Click-to-expand hint on hover */}
      {tile.videoUrl && (
        <div
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
          style={{ background: "rgba(0,0,0,0.25)" }}
        >
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-white"
            style={{
              background: "rgba(0,0,0,0.6)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <polyline points="15 3 21 3 21 9" />
              <polyline points="9 21 3 21 3 15" />
              <line x1="21" y1="3" x2="14" y2="10" />
              <line x1="3" y1="21" x2="10" y2="14" />
            </svg>
            View
          </div>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   Page
───────────────────────────────────────────────────────── */

export default function Home() {
  const [tab, setTab] = useState<Tab>("inspiration");
  const [selectedTile, setSelectedTile] = useState<TileData | null>(null);
  const [recreatePrompt, setRecreatePrompt] = useState<string | undefined>(undefined);

  const handleRecreate = (prompt: string) => {
    setTab("inspiration"); // stay on inspiration tab, prompt bar is always visible
    setRecreatePrompt(prompt);
    // Clear after passing to form so future renders don't re-trigger
    setTimeout(() => setRecreatePrompt(undefined), 500);
  };

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: "#111" }}>
      <Navbar />

      {/* ── Tab bar ── */}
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

      {/* ── Content ── */}
      <div className="pt-[100px]" style={{ paddingBottom: "200px" }}>
        {tab === "inspiration" ? (
          <div
            style={{ columnCount: 5, columnGap: "4px", padding: "4px" }}
            className="masonry-grid"
          >
            {TILES.map((tile, i) => (
              <MasonryTile
                key={i}
                tile={tile}
                onClick={() => tile.videoUrl ? setSelectedTile(tile) : undefined}
              />
            ))}
          </div>
        ) : (
          <LibraryView />
        )}
      </div>

      {/* ── Bottom fade ── */}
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
        <GenerateForm externalPrompt={recreatePrompt} />
      </div>

      {/* ── Video detail modal ── */}
      {selectedTile && (
        <VideoModal
          tile={selectedTile}
          onClose={() => setSelectedTile(null)}
          onRecreate={handleRecreate}
        />
      )}
    </div>
  );
}
