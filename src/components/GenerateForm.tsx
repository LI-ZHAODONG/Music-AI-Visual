"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { getSessionId } from "@/lib/session";

type Status = "idle" | "uploading" | "queued" | "processing" | "done" | "error";

const STEP_LABELS: Record<string, string> = {
  uploading: "Uploading image...",
  queued: "In queue...",
  processing: "Generating your video...",
};

const MIN_BAR_HEIGHT = 80;
const MAX_BAR_HEIGHT = 320;
const DEFAULT_BAR_HEIGHT = 110;

export default function GenerateForm({ externalPrompt }: { externalPrompt?: string }) {
  const [prompt, setPrompt] = useState("");

  useEffect(() => {
    if (externalPrompt) {
      setPrompt(externalPrompt);
      // Scroll into view so user sees the pre-filled bar
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    }
  }, [externalPrompt]);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [aspect, setAspect] = useState<"16:9" | "1:1" | "9:16">("16:9");
  const [barHeight, setBarHeight] = useState(DEFAULT_BAR_HEIGHT);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const dragStartY = useRef<number>(0);
  const dragStartH = useRef<number>(DEFAULT_BAR_HEIGHT);

  const handleResizeMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    dragStartY.current = e.clientY;
    dragStartH.current = barHeight;

    const onMove = (ev: MouseEvent) => {
      const delta = dragStartY.current - ev.clientY; // drag up = taller
      const next = Math.min(MAX_BAR_HEIGHT, Math.max(MIN_BAR_HEIGHT, dragStartH.current + delta));
      setBarHeight(next);
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  }, [barHeight]);

  const handleFileChange = useCallback((file: File | null | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please upload an image file (JPG, PNG, WebP).");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("Image must be under 10 MB.");
      return;
    }
    setError(null);
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  }, []);

  const reset = useCallback(() => {
    if (pollRef.current) clearInterval(pollRef.current);
    setPrompt("");
    setImageFile(null);
    setImagePreview(null);
    setStatus("idle");
    setVideoUrl(null);
    setError(null);
  }, []);

  const cycleAspect = () => {
    setAspect((a) => (a === "16:9" ? "1:1" : a === "1:1" ? "9:16" : "16:9"));
  };

  const handleGenerate = async () => {
    if (!imageFile) { setError("Upload an image first."); return; }
    if (!prompt.trim()) { setError("Enter a prompt."); return; }
    setError(null);

    try {
      setStatus("uploading");
      const fd = new FormData();
      fd.append("file", imageFile);
      const uploadRes = await fetch("/api/upload", { method: "POST", body: fd });
      const uploadData = await uploadRes.json();
      if (!uploadRes.ok) throw new Error(uploadData.error ?? "Upload failed.");

      setStatus("queued");
      const genRes = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageUrl: uploadData.url, prompt: prompt.trim() }),
      });
      const genData = await genRes.json();
      if (!genRes.ok) throw new Error(genData.error ?? "Generation failed.");

      const { requestId } = genData as { requestId: string };
      setStatus("processing");

      pollRef.current = setInterval(async () => {
        try {
          const pollRes = await fetch(`/api/jobs/${requestId}`);
          const pollData = await pollRes.json();
          if (pollData.status === "COMPLETED") {
            clearInterval(pollRef.current!);
            setVideoUrl(pollData.videoUrl);
            setStatus("done");
            fetch("/api/videos", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ sessionId: getSessionId(), videoUrl: pollData.videoUrl, prompt: prompt.trim() }),
            }).catch(() => {});
          } else if (pollData.status === "FAILED") {
            clearInterval(pollRef.current!);
            setError("Generation failed. Try a different prompt or image.");
            setStatus("error");
          }
        } catch {
          clearInterval(pollRef.current!);
          setError("Lost connection while generating.");
          setStatus("error");
        }
      }, 4000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  };

  const isLoading = (["uploading", "queued", "processing"] as Status[]).includes(status);
  const canGenerate = !!imageFile && !!prompt.trim() && !isLoading;

  /* ── Loading state ── */
  if (isLoading) {
    return (
      <div className="w-full max-w-2xl">
        <div
          className="rounded-2xl p-6 text-center"
          style={{
            background: "linear-gradient(160deg, rgba(20,10,32,0.97) 0%, rgba(18,12,26,0.97) 100%)",
            border: "1px solid rgba(139,92,246,0.25)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            boxShadow: "0 8px 48px rgba(0,0,0,0.75), 0 0 0 1px rgba(109,40,217,0.1), 0 0 60px rgba(109,40,217,0.12)",
          }}
        >
          <div
            className="w-10 h-10 rounded-full mx-auto mb-4 animate-spin"
            style={{ border: "2px solid rgba(168,85,247,0.15)", borderTop: "2px solid #A855F7" }}
          />
          <p className="text-white font-medium text-sm mb-1">
            {STEP_LABELS[status]}
          </p>
          <p className="text-zinc-600 text-xs">
            {status === "processing" ? "Usually takes 30–60 seconds." : "Hang tight…"}
          </p>
          {imagePreview && (
            <div
              className="mt-4 flex items-center gap-3 max-w-xs mx-auto px-3 py-2 rounded-xl text-left"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <img src={imagePreview} alt="" className="w-7 h-7 rounded-lg object-cover flex-shrink-0" />
              <p className="text-zinc-500 text-xs truncate">{prompt}</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  /* ── Done state ── */
  if (status === "done" && videoUrl) {
    return (
      <div className="w-full max-w-2xl">
        <div
          className="rounded-2xl overflow-hidden"
          style={{
            background: "linear-gradient(160deg, rgba(20,10,32,0.97) 0%, rgba(18,12,26,0.97) 100%)",
            border: "1px solid rgba(168,85,247,0.4)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            boxShadow: "0 8px 48px rgba(0,0,0,0.75), 0 0 0 1px rgba(109,40,217,0.15), 0 0 80px rgba(109,40,217,0.18)",
          }}
        >
          <video
            src={videoUrl}
            controls
            autoPlay
            loop
            playsInline
            className="w-full"
            style={{ maxHeight: 340, background: "#000" }}
          />
          <div className="p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0"
                style={{ animation: "pulse 2s ease-in-out infinite" }}
              />
              <p className="text-zinc-400 text-xs truncate">{prompt}</p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <a
                href={videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg text-white text-xs font-medium"
                style={{ background: "linear-gradient(135deg,#7C3AED,#DB2777)" }}
              >
                Download
              </a>
              <button
                onClick={reset}
                className="px-3 py-1.5 rounded-lg text-zinc-300 text-xs font-medium transition-colors hover:text-white"
                style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)" }}
              >
                New
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── Idle / Error — floating prompt bar ── */
  return (
    <div className="w-full max-w-3xl">
      <div
        className="rounded-2xl overflow-hidden relative"
        style={{
          background: "linear-gradient(160deg, rgba(14,7,24,0.72) 0%, rgba(12,7,20,0.72) 100%)",
          border: "1px solid rgba(139,92,246,0.28)",
          backdropFilter: "blur(36px)",
          WebkitBackdropFilter: "blur(36px)",
          boxShadow: "0 8px 48px rgba(0,0,0,0.6), 0 0 0 1px rgba(109,40,217,0.12), 0 0 70px rgba(109,40,217,0.15)",
        }}
      >
        {/* ── Resize handle — top-right ── */}
        <button
          onMouseDown={handleResizeMouseDown}
          className="absolute top-2 right-2 z-10 w-6 h-6 flex items-center justify-center rounded-md transition-colors hover:bg-white/10 cursor-ns-resize select-none"
          style={{ color: "rgba(255,255,255,0.25)" }}
          title="Drag to resize"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="5" y1="19" x2="19" y2="5" />
            <line x1="12" y1="5" x2="19" y2="5" />
            <line x1="19" y1="12" x2="19" y2="5" />
          </svg>
        </button>

        {/* ── Text input ── */}
        <div className="px-4 pt-4 pb-2">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && canGenerate) {
                e.preventDefault();
                handleGenerate();
              }
            }}
            placeholder="Describe your music visual..."
            className="w-full bg-transparent text-white placeholder-zinc-600 text-sm outline-none resize-none leading-relaxed"
            maxLength={500}
            style={{ height: `${barHeight}px`, minHeight: `${MIN_BAR_HEIGHT}px` }}
          />
        </div>

        {/* Error message */}
        {error && (
          <p className="text-red-400/80 text-xs px-4 pb-2 flex items-center gap-1.5">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            {error}
          </p>
        )}

        {/* ── Bottom toolbar ── */}
        <div
          className="flex items-center gap-1.5 px-3 py-2"
          style={{ borderTop: "1px solid rgba(139,92,246,0.15)" }}
        >
          {/* Upload image button */}
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-colors hover:bg-white/10"
            style={{
              background: imagePreview ? "rgba(139,92,246,0.15)" : "rgba(255,255,255,0.07)",
              color: imagePreview ? "#c4b5fd" : "rgba(255,255,255,0.55)",
              border: imagePreview ? "1px solid rgba(139,92,246,0.35)" : "1px solid rgba(255,255,255,0.09)",
            }}
            title="Upload reference image"
          >
            {imagePreview ? (
              <img src={imagePreview} alt="" className="w-3.5 h-3.5 rounded object-cover" />
            ) : (
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <line x1="12" y1="8" x2="12" y2="16" />
                <line x1="8" y1="12" x2="16" y2="12" />
              </svg>
            )}
            {imagePreview ? "Image added" : "Add image"}
          </button>

          {/* Model chip */}
          <button
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
            style={{
              background: "rgba(255,255,255,0.07)",
              color: "rgba(255,255,255,0.55)",
              border: "1px solid rgba(255,255,255,0.09)",
            }}
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            Pika v2.2
          </button>

          {/* Aspect ratio chip */}
          <button
            onClick={cycleAspect}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-colors hover:bg-white/10"
            style={{
              background: "rgba(255,255,255,0.07)",
              color: "rgba(255,255,255,0.55)",
              border: "1px solid rgba(255,255,255,0.09)",
            }}
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" />
            </svg>
            {aspect}
          </button>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Clear button */}
          {(prompt || imagePreview) && (
            <button
              onClick={reset}
              className="w-6 h-6 flex items-center justify-center rounded-full text-zinc-600 hover:text-zinc-300 hover:bg-white/10 transition-colors"
              title="Clear"
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}

          {/* Submit button */}
          <button
            onClick={handleGenerate}
            disabled={!canGenerate}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all active:scale-95"
            style={{
              background: canGenerate
                ? "linear-gradient(135deg, #7C3AED, #DB2777)"
                : "rgba(255,255,255,0.1)",
              color: canGenerate ? "white" : "rgba(255,255,255,0.3)",
              cursor: canGenerate ? "pointer" : "not-allowed",
              boxShadow: canGenerate ? "0 2px 16px rgba(124,58,237,0.45)" : "none",
            }}
            title="Generate"
          >
            <svg
              width="11"
              height="11"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            Generate
          </button>
        </div>
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="hidden"
        onChange={(e) => handleFileChange(e.target.files?.[0])}
      />
    </div>
  );
}
