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

// Google public video CDN
const G = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample";
// MDN CC0 videos
const M = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos";

const TILES: TileData[] = [
  // 01 — Deep space orbital shuttle
  {
    grad: "linear-gradient(170deg,#060d1c 0%,#0b1e3e 45%,#050e1a 100%)",
    h: 340, badge: "Kling 3.0",
    videoUrl: `${G}/ForBiggerJoyrides.mp4`,
    prompt: "Cinematic outer space shot on 35mm film. A NASA orbital shuttle — entire surface made from glossy inflatable pool-float vinyl. Soft air-filled seams, heat-welded ridges visible in harsh sunlight of low Earth orbit.",
    model: "Kling 3.0", aspectRatio: "16:9", duration: "8 sec",
  },
  // 02 — Rainforest at dawn
  {
    grad: "linear-gradient(160deg,#0c1a05 0%,#1c3c0a 40%,#2d560e 70%,#1c3a0a 100%)",
    h: 460, badge: "Pika 2.2",
    videoUrl: `${G}/ForBiggerEscapes.mp4`,
    prompt: "Lush Amazon jungle at dawn, golden shafts of light piercing ancient canopy. Macaws take flight in ultra-slow motion. Hyper-detailed dripping foliage, shallow depth of field, 4K National Geographic style.",
    model: "Pika 2.2", aspectRatio: "9:16", duration: "5 sec",
  },
  // 03 — Volcano eruption macro
  {
    grad: "linear-gradient(150deg,#1c0e05 0%,#3e230a 50%,#5a3810 100%)",
    h: 210, badge: "Pika 2.2",
    videoUrl: `${G}/ForBiggerBlazes.mp4`,
    prompt: "Volcanic eruption at golden hour seen through extreme macro lens. Molten lava rivers, red-hot ember particles drifting upward, shimmering heat distortion, cinematic orange grade.",
    model: "Pika 2.2", aspectRatio: "1:1", duration: "5 sec",
  },
  // 04 — Neon peony unfurling
  {
    grad: "linear-gradient(135deg,#2c0622 0%,#7a1060 40%,#cc2e72 70%,#ff8ab0 100%)",
    h: 185, badge: "Runway Gen-3",
    videoUrl: `${M}/flower.mp4`,
    prompt: "Extreme macro of a neon-pink peony petals unfurling in slow motion, dew drops catching studio strobe, electric-pink stamens glowing, black velvet background. 120fps Phantom camera.",
    model: "Runway Gen-3", aspectRatio: "1:1", duration: "10 sec",
  },
  // 05 — Mythical lava creature
  {
    grad: "linear-gradient(160deg,#1c0606 0%,#4a1208 30%,#7c380a 60%,#3e2205 100%)",
    h: 220, badge: "Kling 3.0",
    videoUrl: `${G}/ForBiggerMeltdowns.mp4`,
    prompt: "Mythical dragon-serpent emerging from molten lava, scales glowing deep crimson and orange. Volcanic island at dusk, magma splatter, dramatic rim lighting, epic 8K fantasy render.",
    model: "Kling 3.0", aspectRatio: "16:9", duration: "8 sec",
  },
  // 06 — Sintel ice caves
  {
    grad: "linear-gradient(160deg,#050d1a 0%,#0c2040 40%,#183060 70%,#0a1828 100%)",
    h: 395, badge: "Sora",
    videoUrl: `${G}/Sintel.mp4`,
    prompt: "Towering ice cave walls glowing pale blue, frozen dragon suspended mid-flight inside crystal formations, a lone warrior silhouetted in a blizzard, hypercinematic fantasy.",
    model: "Sora", aspectRatio: "21:9", duration: "10 sec",
  },
  // 07 — Primate jungle portrait
  {
    grad: "linear-gradient(160deg,#040d04 0%,#0c280c 30%,#184818 60%,#22601e 100%)",
    h: 455, badge: "Pika 2.2",
    videoUrl: `${G}/ForBiggerFun.mp4`,
    prompt: "Rare silverback mountain gorilla in misty rainforest, intimate close-up portrait, bokeh canopy behind, morning rays on ultra-detailed fur, contemplative expression. National Geographic documentary.",
    model: "Pika 2.2", aspectRatio: "9:16", duration: "5 sec",
  },
  // 08 — Cyberpunk neon portrait
  {
    grad: "linear-gradient(160deg,#060e1c 0%,#0a2238 50%,#0a3045 100%)",
    h: 230, badge: "Kling 3.0",
    videoUrl: `${G}/SubaruOutbackOnStreetAndDirt.mp4`,
    prompt: "Cyberpunk street portrait, face bathed in teal neon from a kanji sign, rain-soaked reflection below. Extreme teal-magenta split-grade, Blade Runner 2049 atmosphere.",
    model: "Kling 3.0", aspectRatio: "9:16", duration: "8 sec",
  },
  // 09 — Desert rally dust
  {
    grad: "linear-gradient(160deg,#1c0900 0%,#3c1a00 30%,#602e00 60%,#804400 100%)",
    h: 195, badge: "Runway Gen-3",
    videoUrl: `${G}/WeAreGoingOnBullrun.mp4`,
    prompt: "Dakar Rally car exploding through red Saharan dust at golden hour, wall of dust backlit like fire, low-angle 10mm lens, shockwave visible in the air.",
    model: "Runway Gen-3", aspectRatio: "16:9", duration: "8 sec",
  },
  // 10 — Big Buck Bunny enchanted meadow
  {
    grad: "linear-gradient(160deg,#061206 0%,#0c2210 40%,#143018 70%,#0a1a0c 100%)",
    h: 300, badge: "Pika 2.2",
    videoUrl: `${G}/BigBuckBunny.mp4`,
    prompt: "Enchanted giant meadow at sunrise, oversized cartoon rabbit waking among 3-metre flowers, bioluminescent butterflies, soft Pixar-style lighting, magical realism.",
    model: "Pika 2.2", aspectRatio: "16:9", duration: "5 sec",
  },
  // 11 — Midnight city light trails
  {
    grad: "linear-gradient(160deg,#0a080e 0%,#181028 40%,#241840 100%)",
    h: 215, badge: "Pika 2.2",
    videoUrl: `${G}/WhatCarCanDo.mp4`,
    prompt: "Overhead drone shot of midnight Tokyo, 30-second light trail exposure condensed to 5 seconds, neon kanji reflections on rain-soaked asphalt, hyperreal colour grade.",
    model: "Pika 2.2", aspectRatio: "16:9", duration: "5 sec",
  },
  // 12 — Sci-fi laboratory
  {
    grad: "linear-gradient(160deg,#04100e 0%,#062820 40%,#0a4030 70%,#062818 100%)",
    h: 260, badge: "Sora",
    videoUrl: `${G}/TearsOfSteel.mp4`,
    prompt: "Dystopian bioscience lab, bioluminescent organisms in towering glass tanks, android scientist drifting in zero-g, holographic genome maps rotating, electric blue ambient light.",
    model: "Sora", aspectRatio: "21:9", duration: "10 sec",
  },
  // 13 — Outdoor summer scene
  {
    grad: "linear-gradient(160deg,#1a0610 0%,#3a1028 40%,#6a2050 70%,#8c3060 100%)",
    h: 175, badge: "Runway Gen-3",
    videoUrl: `${M}/friday.mp4`,
    prompt: "Cherry blossom festival in full bloom, petals swirling in slow motion in a Japanese street, lanterns glowing gold above the crowd, extreme wide-angle 8mm fisheye lens.",
    model: "Runway Gen-3", aspectRatio: "9:16", duration: "8 sec",
  },
  // 14 — Mountain hairpin driving
  {
    grad: "linear-gradient(160deg,#141410 0%,#282818 40%,#3c3820 100%)",
    h: 200, badge: "Runway Gen-3",
    videoUrl: `${G}/VolkswagenGTIReview.mp4`,
    prompt: "Porsche 911 on Stelvio Pass hairpins at 4am, headlight beams sweeping across sheer cliffs, mist rising from valleys, motion-blur tyres, cinematic automotive film.",
    model: "Runway Gen-3", aspectRatio: "16:9", duration: "8 sec",
  },
  // 15 — Elephant Dream surreal
  {
    grad: "linear-gradient(160deg,#12061c 0%,#2c0e3e 50%,#481560 100%)",
    h: 280, badge: "Kling 3.0",
    videoUrl: `${G}/ElephantsDream.mp4`,
    prompt: "Surreal mechanical dreamscape, gears the size of cathedrals rotating inside a creature made of clockwork and fog, two figures dwarfed by impossible machinery, Escher-like.",
    model: "Kling 3.0", aspectRatio: "16:9", duration: "8 sec",
  },
  // 16 — Storm lightning supercell
  {
    grad: "linear-gradient(170deg,#080810 0%,#10101c 30%,#18182a 60%,#0c0c18 100%)",
    h: 350, badge: "Sora",
    videoUrl: `${G}/ForBiggerMeltdowns.mp4`,
    prompt: "Supercell thunderstorm in the Great Plains shot from inside a tornado intercept vehicle. Lightning strikes in 8K, wall cloud rotating at 240fps, green tinted sky, chaser perspective.",
    model: "Sora", aspectRatio: "21:9", duration: "10 sec",
  },
  // 17 — Ancient redwood bioluminescent
  {
    grad: "linear-gradient(160deg,#060e06 0%,#0e1e0c 40%,#162a14 70%,#0c180a 100%)",
    h: 240, badge: "Pika 2.2",
    videoUrl: `${G}/ForBiggerEscapes.mp4`,
    prompt: "Ancient 2000-year redwood forest after midnight, thousands of bioluminescent mushrooms carpeting the forest floor in cyan-blue, god rays of moonlight, supernatural silence.",
    model: "Pika 2.2", aspectRatio: "9:16", duration: "5 sec",
  },
  // 18 — Zero-gravity paint pour
  {
    grad: "linear-gradient(135deg,#0e0418 0%,#220c40 40%,#3a1468 70%,#180630 100%)",
    h: 195, badge: "Kling 3.0",
    videoUrl: `${G}/ForBiggerJoyrides.mp4`,
    prompt: "Paint poured in a zero-gravity ISS module, liquid pigments in violet, cobalt and neon-green spiralling into perfect spheres that then collide, 1000fps macro photography.",
    model: "Kling 3.0", aspectRatio: "1:1", duration: "8 sec",
  },
  // 19 — Blooming velvet rose
  {
    grad: "linear-gradient(160deg,#1c0512 0%,#4a1030 50%,#701a42 100%)",
    h: 270, badge: "Pika 2.2",
    videoUrl: `${M}/flower.mp4`,
    prompt: "A single blood-red rose blooming on loop from bud to full petals in 5 seconds, extreme 4K macro, every vein visible, black background, jewellery commercial lighting.",
    model: "Pika 2.2", aspectRatio: "1:1", duration: "5 sec",
  },
  // 20 — Himalayan alpenglow timelapse
  {
    grad: "linear-gradient(160deg,#14101c 0%,#281c30 40%,#3c2840 70%,#281820 100%)",
    h: 310, badge: "Sora",
    videoUrl: `${G}/SubaruOutbackOnStreetAndDirt.mp4`,
    prompt: "4K time-lapse of K2 north face at sunrise, pink alpenglow racing down 8611m of ice, clouds boiling below in fast motion, prayer flags blurred by wind, 50mm anamorphic lens.",
    model: "Sora", aspectRatio: "21:9", duration: "10 sec",
  },
  // 21 — Underwater wave lip
  {
    grad: "linear-gradient(160deg,#020c18 0%,#041c34 40%,#063050 70%,#021020 100%)",
    h: 210, badge: "Runway Gen-3",
    videoUrl: `${G}/ForBiggerBlazes.mp4`,
    prompt: "POV inside the barrel of a 20-foot Pipeline wave, sun refracting through turquoise lip above, foam cascade in ultra-slow motion, drone hover at sea surface, surreal aquatic cinema.",
    model: "Runway Gen-3", aspectRatio: "16:9", duration: "8 sec",
  },
  // 22 — Coachella festival aerial
  {
    grad: "linear-gradient(160deg,#100818 0%,#201030 40%,#301848 70%,#180c28 100%)",
    h: 230, badge: "Pika 2.2",
    videoUrl: `${G}/WeAreGoingOnBullrun.mp4`,
    prompt: "Coachella from a 200m drone, 80,000 phone flashlights pulsing to the bass drop, laser grids cutting through smoke, stage pyrotechnics bursting 50m, hyper-real festival drone film.",
    model: "Pika 2.2", aspectRatio: "16:9", duration: "5 sec",
  },
  // 23 — Wheat field golden hour
  {
    grad: "linear-gradient(160deg,#1c1404 0%,#382808 40%,#503c10 70%,#382808 100%)",
    h: 185, badge: "Runway Gen-3",
    videoUrl: `${G}/ForBiggerFun.mp4`,
    prompt: "Infinite wheat field at golden hour, wind rippling through like a golden ocean, lone sunflower 3× taller than everything else glowing like a second sun, 8K ultra-wide.",
    model: "Runway Gen-3", aspectRatio: "16:9", duration: "8 sec",
  },
  // 24 — Android awakening
  {
    grad: "linear-gradient(160deg,#0c0c0e 0%,#141418 40%,#1c1c22 70%,#101012 100%)",
    h: 290, badge: "Kling 3.0",
    videoUrl: `${G}/TearsOfSteel.mp4`,
    prompt: "Android face extreme close-up, synthetic skin peeling back to reveal titanium lattice beneath. Eyes slowly dilate to reveal rotating clockwork irises, warm macro lens, fog of condensation.",
    model: "Kling 3.0", aspectRatio: "9:16", duration: "8 sec",
  },
  // 25 — Neon jellyfish abyss
  {
    grad: "linear-gradient(160deg,#04060e 0%,#080c20 40%,#0c1238 70%,#060a1c 100%)",
    h: 250, badge: "Pika 2.2",
    videoUrl: `${G}/ElephantsDream.mp4`,
    prompt: "School of bioluminescent jellyfish 2 metres wide descending into the Mariana Trench, each pulse of light triggering a chain reaction of colour, pressure bubbles rising, zero sound.",
    model: "Pika 2.2", aspectRatio: "9:16", duration: "5 sec",
  },
  // 26 — Japanese maple autumn
  {
    grad: "linear-gradient(160deg,#180c04 0%,#301808 40%,#482810 70%,#301808 100%)",
    h: 220, badge: "Pika 2.2",
    videoUrl: `${G}/ForBiggerMeltdowns.mp4`,
    prompt: "First-person glide through Kyoto Japanese maple grove at peak koyo, 1000 leaves falling simultaneously in slow motion, each leaf perfectly sharp, amber-crimson tunnel of fire.",
    model: "Pika 2.2", aspectRatio: "9:16", duration: "5 sec",
  },
  // 27 — Brutalist architecture monochrome
  {
    grad: "linear-gradient(160deg,#0c0c0c 0%,#141414 40%,#1c1c1c 70%,#101010 100%)",
    h: 175, badge: "Runway Gen-3",
    videoUrl: `${M}/friday.mp4`,
    prompt: "Monochrome drone flythrough of brutalist concrete megastructure, light-and-shadow geometry shifting as camera glides, Zaha Hadid scale, Tarkovsky atmosphere, grain-heavy 16mm look.",
    model: "Runway Gen-3", aspectRatio: "16:9", duration: "8 sec",
  },
  // 28 — Milky Way galactic core
  {
    grad: "linear-gradient(160deg,#06040e 0%,#0e0820 40%,#180c38 70%,#0c0618 100%)",
    h: 400, badge: "Sora",
    videoUrl: `${G}/WhatCarCanDo.mp4`,
    prompt: "Milky Way galactic core rising over Atacama Desert in 4K, 30 million stars tracked with a star-tracker, meteor shower tearing through frame, foreground telescope silhouette.",
    model: "Sora", aspectRatio: "21:9", duration: "10 sec",
  },
  // 29 — Crystal selenite cave
  {
    grad: "linear-gradient(160deg,#040e14 0%,#082030 40%,#0c3048 70%,#061828 100%)",
    h: 230, badge: "Kling 3.0",
    videoUrl: `${G}/Sintel.mp4`,
    prompt: "Naica crystal cave, 12-metre selenite columns glowing pale gold, explorer in hazmat suit tiny by comparison, 65°C air shimmering, hyper-detailed mineral textures, documentary lighting.",
    model: "Kling 3.0", aspectRatio: "16:9", duration: "8 sec",
  },
  // 30 — Hypercar wet track night
  {
    grad: "linear-gradient(160deg,#100808 0%,#200c0c 40%,#301010 70%,#180808 100%)",
    h: 195, badge: "Runway Gen-3",
    videoUrl: `${G}/VolkswagenGTIReview.mp4`,
    prompt: "Lamborghini Revuelto on Nürburgring at 3am, tyres spraying rain 10 metres, headlights catching track-side barriers, onboard helmet-cam, cinematic F1 broadcast grade.",
    model: "Runway Gen-3", aspectRatio: "16:9", duration: "8 sec",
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
