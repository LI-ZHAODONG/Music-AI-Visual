"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { getVideos, deleteVideo, type VideoEntry } from "@/lib/gallery";

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

/* ── Single video card ── */
function VideoCard({
  entry,
  onDelete,
}: {
  entry: VideoEntry;
  onDelete: (id: string) => void;
}) {
  const [confirming, setConfirming] = useState(false);

  const handleDelete = () => {
    if (!confirming) {
      setConfirming(true);
      setTimeout(() => setConfirming(false), 3000);
      return;
    }
    onDelete(entry.id);
  };

  return (
    <div
      className="glass-card rounded-2xl overflow-hidden flex flex-col group"
      style={{ border: "1px solid rgba(255,255,255,0.07)" }}
    >
      {/* Video */}
      <div className="relative bg-black" style={{ aspectRatio: "16/9" }}>
        <video
          src={entry.videoUrl}
          controls
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Card footer */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        {/* Prompt */}
        <p className="text-white text-sm leading-snug line-clamp-2 flex-1">
          {entry.prompt}
        </p>

        {/* Date */}
        <p className="text-zinc-600 text-xs">{formatDate(entry.createdAt)}</p>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-1">
          <a
            href={entry.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-white text-xs font-medium glow-btn"
            style={{ background: "linear-gradient(135deg,#7C3AED,#DB2777)" }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download
          </a>
          <button
            onClick={handleDelete}
            className="px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200"
            style={{
              background: confirming ? "rgba(239,68,68,0.15)" : "rgba(255,255,255,0.04)",
              border: `1px solid ${confirming ? "rgba(239,68,68,0.35)" : "rgba(255,255,255,0.08)"}`,
              color: confirming ? "#F87171" : "#52525B",
            }}
          >
            {confirming ? "Confirm?" : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Empty state ── */
function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-32 text-center">
      <div
        className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6"
        style={{ background: "rgba(168,85,247,0.1)", border: "1px solid rgba(168,85,247,0.2)" }}
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="1.5" strokeLinecap="round">
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
      </div>
      <h3 className="font-heading font-bold text-white text-xl mb-2">No videos yet</h3>
      <p className="text-zinc-500 text-sm mb-8 max-w-xs">
        Generate your first AI music video and it will appear here automatically.
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded-xl text-white text-sm font-semibold glow-btn"
        style={{ background: "linear-gradient(135deg,#7C3AED,#DB2777)" }}
      >
        Start Creating →
      </Link>
    </div>
  );
}

/* ── Main grid ── */
export default function GalleryGrid() {
  const [videos, setVideos] = useState<VideoEntry[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Load from localStorage on mount (client-only)
  useEffect(() => {
    setVideos(getVideos());
    setLoaded(true);
  }, []);

  const handleDelete = useCallback((id: string) => {
    deleteVideo(id);
    setVideos((prev) => prev.filter((v) => v.id !== id));
  }, []);

  if (!loaded) {
    // Loading skeleton
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="rounded-2xl overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.06)",
              aspectRatio: "16/9",
              animation: "pulse 2s ease-in-out infinite",
            }}
          />
        ))}
      </div>
    );
  }

  if (videos.length === 0) return <EmptyState />;

  return (
    <>
      {/* Count */}
      <p className="text-zinc-600 text-sm mb-6">
        {videos.length} video{videos.length !== 1 ? "s" : ""} generated
      </p>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {videos.map((entry) => (
          <VideoCard key={entry.id} entry={entry} onDelete={handleDelete} />
        ))}
      </div>
    </>
  );
}
