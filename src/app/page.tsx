import Navbar from "@/components/Navbar";

/* ─────────────────────────────────────────────────────────
   Data
───────────────────────────────────────────────────────── */

const SHOWCASE_CARDS = [
  {
    gradient: "linear-gradient(160deg,#2D1B69,#7C3AED,#DB2777)",
    title: "Midnight Bloom",
    prompt: "Ethereal flowers blooming in slow motion, purple haze",
    artist: "@aurora.vis",
  },
  {
    gradient: "linear-gradient(160deg,#7C2D12,#C2410C,#9D174D)",
    title: "Burning Skyline",
    prompt: "City at golden hour, bokeh lights, cinematic grade",
    artist: "@neon.artist",
  },
  {
    gradient: "linear-gradient(160deg,#164E63,#1D4ED8,#4C1D95)",
    title: "Electric Current",
    prompt: "Lightning in deep blue storm clouds, 4K slow motion",
    artist: "@thunder.fx",
  },
  {
    gradient: "linear-gradient(160deg,#064E3B,#0F766E,#0891B2)",
    title: "Forest Echo",
    prompt: "Morning mist through ancient forest, god rays at dawn",
    artist: "@wild.sounds",
  },
  {
    gradient: "linear-gradient(160deg,#701A75,#BE185D,#E11D48)",
    title: "Neon Haze",
    prompt: "Neon reflections on wet streets at night, rain drops",
    artist: "@city.beats",
  },
  {
    gradient: "linear-gradient(160deg,#78350F,#D97706,#B45309)",
    title: "Desert Fire",
    prompt: "Sandstorm at sunset, warm golden glow, dust particles",
    artist: "@sand.wave",
  },
  {
    gradient: "linear-gradient(160deg,#1E3A5F,#1E40AF,#0891B2)",
    title: "Ocean Dreams",
    prompt: "Deep ocean bioluminescence at midnight, teal light",
    artist: "@deep.freq",
  },
  {
    gradient: "linear-gradient(160deg,#881337,#A21CAF,#7C3AED)",
    title: "Velvet Sky",
    prompt: "Aurora borealis in pink and purple hues, night sky",
    artist: "@north.vis",
  },
];

const FEATURES = [
  {
    title: "Upload & Create",
    desc: "Drag and drop your images or videos. AI understands your visual context and crafts perfect motion.",
    accent: { icon: "#A855F7", bg: "rgba(168,85,247,0.1)", border: "rgba(168,85,247,0.2)" },
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
      </svg>
    ),
  },
  {
    title: "Prompt Guided",
    desc: "Describe your vision in plain words. Set the mood, motion style, atmosphere, and creative direction.",
    accent: { icon: "#EC4899", bg: "rgba(236,72,153,0.1)", border: "rgba(236,72,153,0.2)" },
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" />
      </svg>
    ),
  },
  {
    title: "Instant Export",
    desc: "Download in HD quality. Ready for TikTok, Instagram Reels, and YouTube Shorts in seconds.",
    accent: { icon: "#22D3EE", bg: "rgba(34,211,238,0.1)", border: "rgba(34,211,238,0.2)" },
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
    ),
  },
];

const STEPS = [
  { num: "01", title: "Upload Images", desc: "Drag and drop your artist photos or album artwork" },
  { num: "02", title: "Write Your Prompt", desc: "Describe the mood, motion style, and atmosphere you want" },
  { num: "03", title: "AI Generates", desc: "Pika AI crafts your unique music visual in seconds" },
  { num: "04", title: "Download & Share", desc: "Export and post directly to your social channels" },
];

const EXAMPLE_PROMPTS = [
  "✦ Neon rain cityscape",
  "✦ Ethereal forest glow",
  "✦ Dark cosmic orbit",
  "✦ Golden hour desert",
];

const WAVE_HEIGHTS = [10, 16, 12, 20, 14, 18, 10];

/* ─────────────────────────────────────────────────────────
   Sub-components
───────────────────────────────────────────────────────── */

function VideoCard({
  gradient,
  title,
  prompt,
  artist,
}: {
  gradient: string;
  title: string;
  prompt: string;
  artist: string;
}) {
  return (
    <div className="video-card">
      {/* Gradient background */}
      <div className="absolute inset-0" style={{ background: gradient }} />

      {/* Subtle noise texture */}
      <div
        className="absolute inset-0 opacity-[0.15] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Play button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="play-btn w-12 h-12 rounded-full flex items-center justify-center"
          style={{
            background: "rgba(255,255,255,0.2)",
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(255,255,255,0.3)",
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
        </div>
      </div>

      {/* Bottom text overlay */}
      <div
        className="absolute bottom-0 left-0 right-0 p-3.5"
        style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%)" }}
      >
        <p className="font-heading font-bold text-white text-xs mb-1">{title}</p>
        <p className="text-white/50 text-[10px] leading-snug line-clamp-2">{prompt}</p>
        <p className="text-purple-300 text-[10px] mt-1.5 font-medium">{artist}</p>
      </div>

      {/* Hover tint */}
      <div className="card-overlay absolute inset-0 opacity-0" style={{ background: "rgba(168,85,247,0.1)" }} />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   Page
───────────────────────────────────────────────────────── */

export default function Home() {
  return (
    <div
      className="min-h-screen text-white overflow-x-hidden"
      style={{ background: "#07070A" }}
    >
      <Navbar />

      {/* ══════════════════════════════
          HERO
      ══════════════════════════════ */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-28 pb-20">

        {/* Background orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="animate-orb absolute rounded-full blur-[130px]"
            style={{
              width: 720,
              height: 720,
              top: "10%",
              left: "50%",
              transform: "translateX(-50%)",
              background: "radial-gradient(circle, rgba(124,58,237,0.28) 0%, transparent 70%)",
            }}
          />
          <div
            className="animate-orb absolute rounded-full blur-[100px]"
            style={{
              width: 440,
              height: 440,
              top: "60%",
              left: "10%",
              background: "radial-gradient(circle, rgba(219,39,119,0.18) 0%, transparent 70%)",
              animationDelay: "2s",
            }}
          />
          <div
            className="animate-orb absolute rounded-full blur-[80px]"
            style={{
              width: 320,
              height: 320,
              top: "25%",
              right: "8%",
              background: "radial-gradient(circle, rgba(34,211,238,0.13) 0%, transparent 70%)",
              animationDelay: "4s",
            }}
          />
          {/* Grid */}
          <div className="absolute inset-0 grid-bg" />
        </div>

        <div className="relative z-10 text-center max-w-5xl mx-auto w-full">

          {/* Badge */}
          <div
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full mb-10"
            style={{
              background: "rgba(168,85,247,0.09)",
              border: "1px solid rgba(168,85,247,0.22)",
            }}
          >
            <div className="flex gap-[3px] items-end" style={{ height: 20 }}>
              {WAVE_HEIGHTS.map((h, i) => (
                <div key={i} className="wave-bar" style={{ height: h }} />
              ))}
            </div>
            <span className="text-sm font-medium text-purple-300">
              Powered by Pika AI
            </span>
            <span
              className="w-1.5 h-1.5 rounded-full bg-emerald-400"
              style={{ animation: "pulse 2s cubic-bezier(0.4,0,0.6,1) infinite" }}
            />
          </div>

          {/* Headline */}
          <h1
            className="font-heading mb-7 leading-[0.88]"
            style={{
              fontSize: "clamp(3.5rem, 10vw, 9rem)",
              fontWeight: 900,
              letterSpacing: "-0.035em",
            }}
          >
            <span className="block text-white">Your Music.</span>
            <span className="block gradient-text">Visualized.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-zinc-400 max-w-xl mx-auto mb-12 leading-relaxed">
            Upload your images, describe your vision, and AI generates
            stunning short videos for your music — in seconds.
          </p>

          {/* Prompt input bar */}
          <div className="relative max-w-3xl mx-auto mb-5">
            <div
              className="glass input-glow flex items-center gap-2 p-1.5 rounded-2xl"
              style={{ border: "1px solid rgba(255,255,255,0.08)" }}
            >
              {/* Icon */}
              <div
                className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(168,85,247,0.15)" }}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="2" strokeLinecap="round">
                  <path d="M9 18V5l12-2v13" />
                  <circle cx="6" cy="18" r="3" />
                  <circle cx="18" cy="16" r="3" />
                </svg>
              </div>

              {/* Text input */}
              <input
                type="text"
                placeholder="A cinematic music video with neon lights, slow motion rain, ethereal purple glow..."
                className="flex-1 bg-transparent text-white placeholder-zinc-600 text-sm md:text-base outline-none py-3 pr-2"
              />

              {/* Upload */}
              <button
                className="flex-shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-zinc-400 hover:text-white text-sm transition-colors"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
                Upload
              </button>

              {/* Generate */}
              <button
                className="flex-shrink-0 px-6 py-2.5 rounded-xl text-white text-sm font-semibold glow-btn"
                style={{ background: "linear-gradient(135deg,#7C3AED,#DB2777)" }}
              >
                Generate →
              </button>
            </div>
          </div>

          {/* Example prompt chips */}
          <div className="flex flex-wrap gap-2 justify-center">
            {EXAMPLE_PROMPTS.map((ex) => (
              <button
                key={ex}
                className="px-3.5 py-1.5 rounded-full text-xs text-zinc-500 transition-all duration-200 hover:text-purple-300"
                style={{ border: "1px solid rgba(255,255,255,0.07)" }}
              >
                {ex}
              </button>
            ))}
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
          <span className="text-xs text-zinc-500 tracking-widest uppercase">Scroll</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#71717A" strokeWidth="2">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </section>

      {/* ══════════════════════════════
          SHOWCASE — infinite scroll
      ══════════════════════════════ */}
      <section className="py-16 overflow-hidden">
        <p className="text-center text-[11px] uppercase tracking-[0.2em] text-zinc-600 font-medium mb-10">
          From the community
        </p>

        <div className="relative">
          {/* Left fade */}
          <div
            className="absolute left-0 top-0 bottom-0 w-28 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to right, #07070A, transparent)" }}
          />
          {/* Right fade */}
          <div
            className="absolute right-0 top-0 bottom-0 w-28 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to left, #07070A, transparent)" }}
          />

          <div className="animate-scroll flex gap-4" style={{ width: "max-content" }}>
            {[...SHOWCASE_CARDS, ...SHOWCASE_CARDS].map((card, i) => (
              <VideoCard key={i} {...card} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          FEATURES
      ══════════════════════════════ */}
      <section className="py-28 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.18em] text-purple-400 font-medium mb-4">
              Why artists love it
            </p>
            <h2
              className="font-heading font-black text-white"
              style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "-0.025em" }}
            >
              Built for{" "}
              <span className="gradient-text">creators</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {FEATURES.map((f, i) => (
              <div
                key={i}
                className="glass-card rounded-2xl p-7"
                style={{ border: `1px solid ${f.accent.border}` }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                  style={{ background: f.accent.bg, color: f.accent.icon }}
                >
                  {f.icon}
                </div>
                <h3 className="font-heading font-bold text-xl text-white mb-3">
                  {f.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          HOW IT WORKS
      ══════════════════════════════ */}
      <section className="py-28 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.18em] text-purple-400 font-medium mb-4">
              Simple process
            </p>
            <h2
              className="font-heading font-black text-white"
              style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "-0.025em" }}
            >
              How it{" "}
              <span className="gradient-text">works</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6 relative">
            {/* Connector line */}
            <div className="step-line hidden md:block absolute top-7 left-[12.5%] right-[12.5%] h-px" />

            {STEPS.map((step, i) => (
              <div key={i} className="text-center">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5 relative z-10"
                  style={{
                    background: "rgba(168,85,247,0.1)",
                    border: "1px solid rgba(168,85,247,0.22)",
                  }}
                >
                  <span className="font-heading font-black text-sm gradient-text">
                    {step.num}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-white mb-2 text-base">
                  {step.title}
                </h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          STATS
      ══════════════════════════════ */}
      <section className="py-10 px-4">
        <div className="max-w-4xl mx-auto">
          <div
            className="glass rounded-3xl p-10"
            style={{ border: "1px solid rgba(255,255,255,0.07)" }}
          >
            <div className="grid grid-cols-3 gap-8 text-center">
              {[
                { value: "10K+", label: "Music Artists" },
                { value: "500K+", label: "Videos Generated" },
                { value: "4.9★", label: "Artist Rating" },
              ].map((s, i) => (
                <div key={i}>
                  <p
                    className="font-heading font-black gradient-text mb-2"
                    style={{ fontSize: "clamp(2rem, 5vw, 3rem)" }}
                  >
                    {s.value}
                  </p>
                  <p className="text-zinc-500 text-sm">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          CTA
      ══════════════════════════════ */}
      <section className="py-36 px-4 text-center relative overflow-hidden">
        {/* BG glow */}
        <div
          className="animate-orb absolute rounded-full blur-[120px] pointer-events-none"
          style={{
            width: 640,
            height: 640,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            background: "radial-gradient(circle, rgba(124,58,237,0.22) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 max-w-3xl mx-auto">
          <h2
            className="font-heading font-black text-white mb-6 leading-tight"
            style={{ fontSize: "clamp(2.4rem, 6vw, 4rem)", letterSpacing: "-0.03em" }}
          >
            Start creating your
            <br />
            <span className="gradient-text">music visuals</span>
            <br />
            today.
          </h2>
          <p className="text-zinc-400 mb-10 text-lg">
            Join thousands of artists who use VISIO to bring their music to life.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              className="px-8 py-4 rounded-2xl text-white font-semibold text-base glow-btn"
              style={{ background: "linear-gradient(135deg,#7C3AED,#DB2777)" }}
            >
              Get Started Free →
            </button>
            <button
              className="glass px-8 py-4 rounded-2xl text-zinc-300 font-semibold text-base transition-all hover:text-white"
              style={{ border: "1px solid rgba(255,255,255,0.1)" }}
            >
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          FOOTER
      ══════════════════════════════ */}
      <footer
        className="py-12 px-4"
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: "linear-gradient(135deg,#7C3AED,#DB2777)" }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                <path d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="18" cy="16" r="3" />
              </svg>
            </div>
            <span className="font-heading font-bold text-white">VISIO</span>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-6 justify-center">
            {["Features", "Gallery", "Pricing", "Privacy", "Terms"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-sm text-zinc-600 hover:text-zinc-400 transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          <p className="text-zinc-700 text-sm">© 2026 VISIO. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
