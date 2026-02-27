"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { getSessionId } from "@/lib/session";

type Status = "idle" | "uploading" | "queued" | "processing" | "done" | "error";

const STEP_LABELS: Record<string, string> = {
  uploading: "Uploading image...",
  queued: "In queue...",
  processing: "Generating your video...",
};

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

  const fileInputRef = useRef<HTMLInputElement>(null);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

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
            background: "rgba(22,22,22,0.97)",
            border: "1px solid rgba(255,255,255,0.1)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            boxShadow: "0 8px 40px rgba(0,0,0,0.7)",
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
            background: "rgba(22,22,22,0.97)",
            border: "1px solid rgba(168,85,247,0.3)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            boxShadow: "0 8px 40px rgba(0,0,0,0.7)",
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

  /* ── Idle / Error — Artlist-style floating bar ── */
  return (
    <div className="w-full max-w-3xl">
      <div
        className="rounded-2xl overflow-hidden"
        style={{
          background: "rgba(22,22,22,0.97)",
          border: "1px solid rgba(255,255,255,0.1)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          boxShadow: "0 8px 48px rgba(0,0,0,0.75)",
        }}
      >
        <div className="flex">

          {/* ── Left icon strip ── */}
          <div
            className="flex flex-col items-center gap-1.5 px-2 py-3"
            style={{ borderRight: "1px solid rgba(255,255,255,0.06)" }}
          >
            {/* Upload / preview button */}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="relative w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:bg-white/10"
              style={{ background: imagePreview ? "transparent" : "rgba(255,255,255,0.06)" }}
              title="Upload image"
            >
              {imagePreview ? (
                <img src={imagePreview} alt="" className="w-8 h-8 rounded-lg object-cover" />
              ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <line x1="12" y1="8" x2="12" y2="16" />
                  <line x1="8" y1="12" x2="16" y2="12" />
                </svg>
              )}
            </button>

            {/* Image icon */}
            <button
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:bg-white/10"
              style={{ background: "rgba(255,255,255,0.04)" }}
              title="Image"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeLinecap="round">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </button>

            {/* Video icon */}
            <button
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:bg-white/10"
              style={{ background: "rgba(255,255,255,0.04)" }}
              title="Video"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeLinecap="round">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            </button>

            {/* Audio icon */}
            <button
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:bg-white/10"
              style={{ background: "rgba(255,255,255,0.04)" }}
              title="Audio"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeLinecap="round">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
              </svg>
            </button>
          </div>

          {/* ── Main input area ── */}
          <div className="flex-1 flex flex-col min-w-0">

            {/* Text input */}
            <div className="flex-1 px-4 pt-3 pb-2">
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
                rows={2}
                maxLength={500}
                style={{ minHeight: "52px" }}
              />
            </div>

            {/* Error message */}
            {error && (
              <p className="text-red-400/80 text-xs px-4 pb-1 flex items-center gap-1.5">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                {error}
              </p>
            )}

            {/* Bottom toolbar */}
            <div
              className="flex items-center gap-1.5 px-3 py-2"
              style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
            >
              {/* Model chip */}
              <button
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-colors"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  color: "rgba(255,255,255,0.65)",
                  border: "1px solid rgba(255,255,255,0.09)",
                }}
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                Pika v2.2
                <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {/* Aspect ratio chip */}
              <button
                onClick={cycleAspect}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-colors"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  color: "rgba(255,255,255,0.65)",
                  border: "1px solid rgba(255,255,255,0.09)",
                }}
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                </svg>
                {aspect}
              </button>

              {/* Quality chip */}
              <button
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-colors"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  color: "rgba(255,255,255,0.65)",
                  border: "1px solid rgba(255,255,255,0.09)",
                }}
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                720p
              </button>

              {/* Count chip */}
              <button
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-colors"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  color: "rgba(255,255,255,0.65)",
                  border: "1px solid rgba(255,255,255,0.09)",
                }}
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                </svg>
                1 Video
              </button>
            </div>
          </div>

          {/* ── Right action column ── */}
          <div
            className="flex flex-col items-center justify-between px-2.5 py-3"
            style={{ borderLeft: "1px solid rgba(255,255,255,0.06)" }}
          >
            {/* Top: dismiss + expand */}
            <div className="flex flex-col gap-1">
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
              <button
                className="w-6 h-6 flex items-center justify-center rounded-full text-zinc-600 hover:text-zinc-300 hover:bg-white/10 transition-colors"
                title="Expand"
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="15 3 21 3 21 9" />
                  <polyline points="9 21 3 21 3 15" />
                  <line x1="21" y1="3" x2="14" y2="10" />
                  <line x1="3" y1="21" x2="10" y2="14" />
                </svg>
              </button>
            </div>

            {/* Submit button */}
            <button
              onClick={handleGenerate}
              disabled={!canGenerate}
              className="w-8 h-8 rounded-full flex items-center justify-center transition-all active:scale-95"
              style={{
                background: canGenerate ? "white" : "rgba(255,255,255,0.18)",
                cursor: canGenerate ? "pointer" : "not-allowed",
                boxShadow: canGenerate ? "0 2px 12px rgba(255,255,255,0.2)" : "none",
              }}
              title="Generate"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke={canGenerate ? "#111" : "rgba(255,255,255,0.35)"}
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <line x1="12" y1="19" x2="12" y2="5" />
                <polyline points="5 12 12 5 19 12" />
              </svg>
            </button>
          </div>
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
