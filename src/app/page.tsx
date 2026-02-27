"use client";

import { useState, useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import GenerateForm from "@/components/GenerateForm";
import LibraryView from "@/components/LibraryView";
import PricingModal from "@/components/PricingModal";

/* ─────────────────────────────────────────────────────────
   Tile data — real AI-generated examples + gradient fillers
───────────────────────────────────────────────────────── */

type TileData = {
  grad: string;
  h: number;
  badge?: string;
  type?: "video" | "image"; // defaults to "video" if videoUrl set, "image" otherwise
  videoUrl?: string;
  prompt?: string;
  model?: string;
  aspectRatio?: string;
  duration?: string;
};

const G = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample";
const M = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos";

const TILES: TileData[] = [
  // 01 VIDEO — Inflatable vinyl spacecraft
  { grad: "radial-gradient(ellipse at 40% 30%, #1a3a6e 0%, #0a1428 60%, #050a14 100%)",
    h: 340, badge: "Kling 3.0", type: "video", videoUrl: `${G}/ForBiggerJoyrides.mp4`,
    prompt: "NASA orbital shuttle made entirely from glossy inflatable pool-float vinyl. Soft puffy seams, heat-welded ridges, floating above Earth on 35mm film. Absurd hyper-realistic CGI.",
    model: "Kling 3.0", aspectRatio: "16:9", duration: "10 sec" },

  // 02 VIDEO — Amazon jungle animals wearing sunglasses
  { grad: "radial-gradient(ellipse at 50% 80%, #1a4a0a 0%, #0a2206 60%, #040e03 100%)",
    h: 460, badge: "Pika 2.2", type: "video", videoUrl: `${G}/ForBiggerEscapes.mp4`,
    prompt: "A raccoon, a deer, and a goose crammed in a convertible car wearing oversized sunglasses, speeding through the Amazon jungle, fur blowing in the wind, chaotic joy.",
    model: "Pika 2.2", aspectRatio: "9:16", duration: "10 sec" },

  // 03 VIDEO — Lava eruption macro
  { grad: "radial-gradient(ellipse at 50% 60%, #f97316 0%, #7c2d12 50%, #1c0a04 100%)",
    h: 210, badge: "Pika 2.2", type: "video", videoUrl: `${G}/ForBiggerBlazes.mp4`,
    prompt: "Ultra-macro volcanic eruption, lava rivers 1mm wide, ember sparks the size of planets at this scale, heat shimmer bending reality, Phantom camera 1000fps.",
    model: "Pika 2.2", aspectRatio: "1:1", duration: "10 sec" },

  // 04 IMAGE — Aurora borealis over alien ocean
  { grad: "radial-gradient(ellipse at 50% 0%, rgba(16,185,129,0.95) 0%, transparent 55%), radial-gradient(ellipse at 20% 60%, rgba(109,40,217,0.9) 0%, transparent 50%), radial-gradient(ellipse at 80% 40%, rgba(8,145,178,0.85) 0%, transparent 50%), #010a05",
    h: 290, badge: "Sora", type: "image",
    prompt: "Aurora borealis 100x brighter than real, reflected in a purple alien ocean, two moons visible, bioluminescent creatures surfacing, colours bleeding into the horizon.",
    model: "Sora", aspectRatio: "21:9", duration: "10 sec" },

  // 05 VIDEO — Dragon serpent from molten lava
  { grad: "radial-gradient(ellipse at 50% 70%, #ea580c 0%, #7f1d1d 50%, #1c0604 100%)",
    h: 220, badge: "Kling 3.0", type: "video", videoUrl: `${G}/ForBiggerMeltdowns.mp4`,
    prompt: "A colossal fire dragon made of liquid magma erupts from an active volcano, scales dripping orange lava, wingspan blotting out the sunset, 8K fantasy epic.",
    model: "Kling 3.0", aspectRatio: "16:9", duration: "10 sec" },

  // 06 VIDEO — Fantasy ice dragon warrior
  { grad: "radial-gradient(ellipse at 50% 50%, #1e40af 0%, #0c1a4a 60%, #050a20 100%)",
    h: 395, badge: "Sora", type: "video", videoUrl: `${G}/Sintel.mp4`,
    prompt: "Lone warrior riding a 50-metre ice dragon through a blizzard, crystalline palace shattering below, lightning and snow merging, ultra-cinematic 12K IMAX scale.",
    model: "Sora", aspectRatio: "21:9", duration: "10 sec" },

  // 07 VIDEO — Toy-like stuffed monkey in forest
  { grad: "radial-gradient(ellipse at 50% 40%, #16a34a 0%, #052e16 60%, #020e06 100%)",
    h: 455, badge: "Pika 2.2", type: "video", videoUrl: `${G}/ForBiggerFun.mp4`,
    prompt: "A hyper-real stuffed toy monkey with giant glass eyes and plush fur hanging from a rainforest tree, birds flying around it, photorealistic yet obviously a toy.",
    model: "Pika 2.2", aspectRatio: "9:16", duration: "10 sec" },

  // 08 VIDEO — Woman with mechanical jaw implant
  { grad: "radial-gradient(ellipse at 50% 30%, #0891b2 0%, #0c2a3a 60%, #030e14 100%)",
    h: 230, badge: "Kling 3.0", type: "video", videoUrl: `${G}/SubaruOutbackOnStreetAndDirt.mp4`,
    prompt: "Close-up portrait of a woman, lower jaw replaced with chrome mechanical device housing spinning gears and neon-yellow orbs, rain-soaked dark street behind her, cyberpunk.",
    model: "Kling 3.0", aspectRatio: "9:16", duration: "10 sec" },

  // 09 VIDEO — Desert rally car dust wall
  { grad: "radial-gradient(ellipse at 50% 80%, #d97706 0%, #78350f 50%, #1c0a02 100%)",
    h: 195, badge: "Runway Gen-3", type: "video", videoUrl: `${G}/WeAreGoingOnBullrun.mp4`,
    prompt: "Rally car explodes through a wall of red Saharan dust at 200 km/h, shockwave visible, dust particles suspended in super-slow-motion at 10,000fps, backlit by dying sun.",
    model: "Runway Gen-3", aspectRatio: "16:9", duration: "10 sec" },

  // 10 IMAGE — Psychedelic chromatic spectrum explosion
  { grad: "linear-gradient(135deg, #ef4444 0%, #f97316 12%, #eab308 25%, #22c55e 37%, #06b6d4 50%, #3b82f6 62%, #8b5cf6 75%, #ec4899 88%, #ef4444 100%)",
    h: 300, badge: "Stable Diffusion", type: "image",
    prompt: "Pure chromatic energy explosion, every colour of the visible spectrum radiating outward from a singularity, fractal geometry at infinite zoom, hyper-saturated abstract AI art.",
    model: "Stable Diffusion", aspectRatio: "1:1", duration: "10 sec" },

  // 11 VIDEO — Midnight Tokyo light trails
  { grad: "radial-gradient(ellipse at 50% 50%, #6d28d9 0%, #1e0a4a 60%, #080212 100%)",
    h: 215, badge: "Pika 2.2", type: "video", videoUrl: `${G}/WhatCarCanDo.mp4`,
    prompt: "Midnight Tokyo, 100-second light trail exposure in 10 seconds, neon kanji dissolving into pure light, every car a streak of colour, overhead drone going hyper-speed.",
    model: "Pika 2.2", aspectRatio: "16:9", duration: "10 sec" },

  // 12 VIDEO — Android eye opening macro
  { grad: "radial-gradient(ellipse at 50% 50%, #065f46 0%, #022c20 60%, #010c08 100%)",
    h: 260, badge: "Sora", type: "video", videoUrl: `${G}/TearsOfSteel.mp4`,
    prompt: "Android eye opening in extreme macro, pupil is a miniature city seen from orbit, iris is a spinning clockwork maze, synthetic eyelashes made of carbon nanotubes.",
    model: "Sora", aspectRatio: "9:16", duration: "10 sec" },

  // 13 VIDEO — Cherry blossom petal tornado
  { grad: "radial-gradient(ellipse at 50% 30%, #f9a8d4 0%, #be185d 40%, #4a044e 80%, #12021a 100%)",
    h: 175, badge: "Runway Gen-3", type: "video", videoUrl: `${M}/friday.mp4`,
    prompt: "Cherry blossom petals forming a perfect tornado 50 metres tall in a Japanese street, pink walls of petals rotating clockwise, people frozen in awe at ground level.",
    model: "Runway Gen-3", aspectRatio: "9:16", duration: "10 sec" },

  // 14 VIDEO — Night hypercar Nürburgring
  { grad: "radial-gradient(ellipse at 50% 80%, #b45309 0%, #451a03 50%, #120802 100%)",
    h: 200, badge: "Runway Gen-3", type: "video", videoUrl: `${G}/VolkswagenGTIReview.mp4`,
    prompt: "Lamborghini Revuelto at 3am on Nürburgring, rain spraying 10 metres sideways from tyres, tarmac reflecting the headlights like a mirror, helmet-cam POV, cinematic F1 grade.",
    model: "Runway Gen-3", aspectRatio: "16:9", duration: "10 sec" },

  // 15 VIDEO — Cathedral-scale surreal machinery
  { grad: "radial-gradient(ellipse at 40% 40%, #7c3aed 0%, #2e1065 60%, #0d0520 100%)",
    h: 280, badge: "Kling 3.0", type: "video", videoUrl: `${G}/ElephantsDream.mp4`,
    prompt: "Gears the size of city blocks grinding inside a breathing mechanical god, two ant-sized humans visible on a gear tooth, steam, clockwork fractals at infinite scale, Escher.",
    model: "Kling 3.0", aspectRatio: "16:9", duration: "10 sec" },

  // 16 IMAGE — Neon portrait with alien jaw
  { grad: "radial-gradient(ellipse at 50% 0%, rgba(236,72,153,0.95) 0%, transparent 55%), radial-gradient(ellipse at 30% 70%, rgba(124,58,237,0.9) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(6,182,212,0.8) 0%, transparent 45%), #0d0118",
    h: 350, badge: "Pika 2.2", type: "image",
    prompt: "Ultra-close portrait, face split between human and holographic projection, left eye real, right eye an orbiting galaxy, skin texture shifting between flesh and circuit board.",
    model: "Pika 2.2", aspectRatio: "9:16", duration: "10 sec" },

  // 17 VIDEO — Bioluminescent redwood forest
  { grad: "radial-gradient(ellipse at 50% 80%, #06b6d4 0%, #0c4a5a 50%, #020e12 100%)",
    h: 240, badge: "Pika 2.2", type: "video", videoUrl: `${G}/ForBiggerEscapes.mp4`,
    prompt: "2000-year-old redwood forest at midnight, thousands of cyan-blue bioluminescent mushrooms, each tree glowing faintly, moonbeams catching spores floating like slow fireworks.",
    model: "Pika 2.2", aspectRatio: "9:16", duration: "10 sec" },

  // 18 VIDEO — Zero-gravity paint collision
  { grad: "radial-gradient(ellipse at 30% 40%, #8b5cf6 0%, transparent 50%), radial-gradient(ellipse at 70% 60%, #ec4899 0%, transparent 50%), radial-gradient(ellipse at 50% 80%, #06b6d4 0%, transparent 40%), #0a0218",
    h: 195, badge: "Kling 3.0", type: "video", videoUrl: `${G}/ForBiggerJoyrides.mp4`,
    prompt: "Paint poured in zero gravity, violet, cobalt, neon-green liquid spheres forming and colliding at 1000fps, colour explosions radiating shockwaves, total abstract chaos.",
    model: "Kling 3.0", aspectRatio: "1:1", duration: "10 sec" },

  // 19 VIDEO — Blood rose macro bloom
  { grad: "radial-gradient(ellipse at 50% 50%, #be123c 0%, #4c0519 60%, #12010a 100%)",
    h: 270, badge: "Pika 2.2", type: "video", videoUrl: `${M}/flower.mp4`,
    prompt: "Blood-red rose blooming from bud to full bloom in 10 seconds, 8K macro, every micro-vein lit separately, black void background, liquid drops flying off petals on opening.",
    model: "Pika 2.2", aspectRatio: "1:1", duration: "10 sec" },

  // 20 IMAGE — Molten gold creature
  { grad: "radial-gradient(ellipse at 50% 60%, rgba(251,191,36,0.98) 0%, rgba(234,88,12,0.95) 35%, rgba(153,27,27,0.8) 60%, transparent 80%), radial-gradient(ellipse at 50% 0%, rgba(254,240,138,0.6) 0%, transparent 40%), #080200",
    h: 310, badge: "Kling 3.0", type: "image",
    prompt: "A humanoid creature made entirely of liquid gold, stepping out of a forge, golden droplets flying, every surface mirror-reflective, 8K hyper-real fantasy concept art.",
    model: "Kling 3.0", aspectRatio: "9:16", duration: "10 sec" },

  // 21 VIDEO — Wave barrel POV
  { grad: "radial-gradient(ellipse at 50% 0%, #0ea5e9 0%, #0c4a72 50%, #020e18 100%)",
    h: 210, badge: "Runway Gen-3", type: "video", videoUrl: `${G}/ForBiggerBlazes.mp4`,
    prompt: "POV surfing inside a 20-foot Pipeline wave barrel, sun refracting through turquoise water overhead, foam wall closing in, crystal-clear water, 4K underwater cinema.",
    model: "Runway Gen-3", aspectRatio: "16:9", duration: "10 sec" },

  // 22 VIDEO — Festival drone aerial
  { grad: "radial-gradient(ellipse at 50% 50%, #6d28d9 0%, #1e0058 60%, #08001a 100%)",
    h: 230, badge: "Pika 2.2", type: "video", videoUrl: `${G}/WeAreGoingOnBullrun.mp4`,
    prompt: "Coachella 200m aerial, 80,000 phone torches pulsing in perfect sync, laser grids forming sacred geometry, stage pyrotechnics creating phoenix shapes in smoke.",
    model: "Pika 2.2", aspectRatio: "16:9", duration: "10 sec" },

  // 23 IMAGE — Fire phoenix
  { grad: "radial-gradient(ellipse at 50% 80%, rgba(249,115,22,0.98) 0%, rgba(220,38,38,0.95) 35%, transparent 65%), radial-gradient(ellipse at 50% 10%, rgba(253,224,71,0.85) 0%, transparent 45%), radial-gradient(ellipse at 30% 50%, rgba(217,119,6,0.7) 0%, transparent 40%), #0e0200",
    h: 185, badge: "Stable Diffusion", type: "image",
    prompt: "A phoenix the size of a skyscraper rising from a volcano crater, every feather made of living flame, ash cloud in its wake, screaming 10,000 degrees of orange-white.",
    model: "Stable Diffusion", aspectRatio: "16:9", duration: "10 sec" },

  // 24 VIDEO — Supercell tornado chaser
  { grad: "radial-gradient(ellipse at 50% 40%, #374151 0%, #111827 60%, #030712 100%)",
    h: 290, badge: "Sora", type: "video", videoUrl: `${G}/ForBiggerMeltdowns.mp4`,
    prompt: "Inside a tornado intercept vehicle as a supercell forms above, wall cloud rotating at 240fps overhead, green-tinted sky, lightning every second, debris orbiting the funnel.",
    model: "Sora", aspectRatio: "21:9", duration: "10 sec" },

  // 25 VIDEO — Giant bioluminescent jellyfish
  { grad: "radial-gradient(ellipse at 50% 30%, #38bdf8 0%, #0c4a72 50%, #020c18 100%)",
    h: 250, badge: "Pika 2.2", type: "video", videoUrl: `${G}/ElephantsDream.mp4`,
    prompt: "20-metre bioluminescent jellyfish descending into Mariana Trench, each pulse triggering chain reactions of neon light across 50 nearby jellyfish, silent abyss, godlike scale.",
    model: "Pika 2.2", aspectRatio: "9:16", duration: "10 sec" },

  // 26 VIDEO — Kyoto maple tunnel fire
  { grad: "radial-gradient(ellipse at 50% 50%, #ea580c 0%, #7c2d12 50%, #1c0804 100%)",
    h: 220, badge: "Pika 2.2", type: "video", videoUrl: `${G}/ForBiggerMeltdowns.mp4`,
    prompt: "First-person glide through Kyoto maple grove, 10,000 crimson leaves falling simultaneously in ultra-slow motion, tunnel of living amber fire above, supernatural saturation.",
    model: "Pika 2.2", aspectRatio: "9:16", duration: "10 sec" },

  // 27 IMAGE — Ocean bioluminescence explosion
  { grad: "radial-gradient(ellipse at 30% 70%, rgba(6,182,212,0.95) 0%, transparent 50%), radial-gradient(ellipse at 70% 30%, rgba(56,189,248,0.9) 0%, transparent 45%), radial-gradient(ellipse at 50% 50%, rgba(99,102,241,0.7) 0%, transparent 55%), radial-gradient(ellipse at 50% 100%, rgba(16,185,129,0.8) 0%, transparent 40%), #02040e",
    h: 175, badge: "Runway Gen-3", type: "image",
    prompt: "Midnight ocean bioluminescence overload, every wave glowing electric blue, sea creatures radiating cyan light visible 50 metres deep, moonlight mixing with living light.",
    model: "Runway Gen-3", aspectRatio: "21:9", duration: "10 sec" },

  // 28 VIDEO — Milky Way Atacama
  { grad: "radial-gradient(ellipse at 50% 50%, #1e0a4a 0%, #08021a 60%, #010106 100%)",
    h: 400, badge: "Sora", type: "video", videoUrl: `${G}/WhatCarCanDo.mp4`,
    prompt: "Milky Way galactic core rising over Atacama in 4K, 30 million tracked stars, 5 meteors per minute, a single telescope silhouette, star-tracker making universe feel infinite.",
    model: "Sora", aspectRatio: "21:9", duration: "10 sec" },

  // 29 IMAGE — Crystal prism light split
  { grad: "radial-gradient(ellipse at 20% 50%, rgba(167,243,208,0.9) 0%, transparent 45%), radial-gradient(ellipse at 80% 50%, rgba(186,230,253,0.9) 0%, transparent 45%), radial-gradient(ellipse at 50% 80%, rgba(253,186,116,0.7) 0%, transparent 40%), radial-gradient(ellipse at 50% 20%, rgba(255,255,255,0.5) 0%, transparent 30%), #020c10",
    h: 230, badge: "Kling 3.0", type: "image",
    prompt: "Naica crystal cave, 12-metre selenite columns refracting a single spotlight into all visible wavelengths simultaneously, explorer in hazmat suit, 65°C heat, mineral fantasy.",
    model: "Kling 3.0", aspectRatio: "16:9", duration: "10 sec" },

  // 30 VIDEO — Big Buck Bunny enchanted meadow
  { grad: "radial-gradient(ellipse at 50% 60%, #16a34a 0%, #052e16 55%, #010e04 100%)",
    h: 195, badge: "Runway Gen-3", type: "video", videoUrl: `${G}/BigBuckBunny.mp4`,
    prompt: "Oversized cartoon rabbit waking in a meadow of 3-metre flowers, bioluminescent butterflies the size of eagles, Pixar lighting, every blade of grass impossibly detailed.",
    model: "Runway Gen-3", aspectRatio: "16:9", duration: "10 sec" },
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
              <p className="text-zinc-300 text-xs font-medium">{tile.type === "image" ? "PNG" : "MP4"}</p>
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

      {/* Media type badge — top right */}
      <div
        className="absolute top-2 right-2 px-2 py-0.5 rounded text-[11px] font-medium tracking-wide select-none"
        style={{
          background: "rgba(0,0,0,0.52)",
          backdropFilter: "blur(8px)",
          color: "rgba(255,255,255,0.82)",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        {tile.type === "image" ? "Image" : "Video"}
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

      {/* Click-to-expand hint on hover */}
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
  const [showPricing, setShowPricing] = useState(false);

  const handleRecreate = (prompt: string) => {
    setTab("inspiration"); // stay on inspiration tab, prompt bar is always visible
    setRecreatePrompt(prompt);
    // Clear after passing to form so future renders don't re-trigger
    setTimeout(() => setRecreatePrompt(undefined), 500);
  };

  return (
    <div
      className="min-h-screen overflow-x-hidden"
      style={{
        background: "radial-gradient(ellipse at 50% 100%, rgba(60,20,100,0.35) 0%, rgba(17,17,17,1) 55%)",
        backgroundColor: "#0f0f0f",
      }}
    >
      <Navbar onPricingOpen={() => setShowPricing(true)} />

      {/* ── Tab bar ── */}
      <div
        className="fixed left-0 right-0 z-40 flex items-center justify-center px-5"
        style={{
          top: "56px",
          height: "44px",
          background: "rgba(15,15,15,0.95)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(139,92,246,0.1)",
        }}
      >
        <div
          className="flex items-center gap-0.5 p-0.5 rounded-lg"
          style={{ background: "rgba(255,255,255,0.04)" }}
        >
          <button
            onClick={() => setTab("inspiration")}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-200"
            style={{
              background: tab === "inspiration"
                ? "linear-gradient(135deg, rgba(109,40,217,0.4), rgba(190,24,93,0.25))"
                : "transparent",
              color: tab === "inspiration" ? "rgba(221,180,255,0.95)" : "rgba(255,255,255,0.38)",
              boxShadow: tab === "inspiration" ? "0 0 12px rgba(109,40,217,0.2)" : "none",
              border: tab === "inspiration" ? "1px solid rgba(139,92,246,0.2)" : "1px solid transparent",
            }}
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            Inspiration
          </button>
          <button
            onClick={() => setTab("library")}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-200"
            style={{
              background: tab === "library"
                ? "linear-gradient(135deg, rgba(109,40,217,0.4), rgba(190,24,93,0.25))"
                : "transparent",
              color: tab === "library" ? "rgba(221,180,255,0.95)" : "rgba(255,255,255,0.38)",
              boxShadow: tab === "library" ? "0 0 12px rgba(109,40,217,0.2)" : "none",
              border: tab === "library" ? "1px solid rgba(139,92,246,0.2)" : "1px solid transparent",
            }}
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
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
                onClick={() => setSelectedTile(tile)}
              />
            ))}
          </div>
        ) : (
          <LibraryView />
        )}
      </div>

      {/* ── Ambient stage light behind prompt bar ── */}
      <div
        className="fixed bottom-0 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: "900px",
          height: "380px",
          background: "radial-gradient(ellipse at center bottom, rgba(109,40,217,0.22) 0%, rgba(190,24,93,0.08) 40%, transparent 70%)",
          zIndex: 39,
        }}
      />

      {/* ── Bottom fade ── */}
      <div
        className="fixed bottom-0 left-0 right-0 pointer-events-none"
        style={{
          height: "230px",
          background: "linear-gradient(to top, rgba(12,6,20,0.98) 30%, transparent 100%)",
          zIndex: 40,
        }}
      />

      {/* ── Floating prompt bar ── */}
      <div className="fixed bottom-5 left-0 right-0 z-50 flex justify-center px-4">
        <GenerateForm externalPrompt={recreatePrompt} />
      </div>

      {/* ── Pricing modal ── */}
      {showPricing && <PricingModal onClose={() => setShowPricing(false)} />}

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
