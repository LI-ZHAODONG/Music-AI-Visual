"use client";

import { useState, useRef, useCallback } from "react";
import { getSessionId } from "@/lib/session";

type Status = "idle" | "uploading" | "queued" | "processing" | "done" | "error";

const EXAMPLE_PROMPTS = [
  "Neon rain cityscape, slow motion",
  "Ethereal forest with god rays",
  "Dark cosmic orbit, particle glow",
  "Golden hour desert, warm drift",
];

const STEP_ORDER: Status[] = ["uploading", "queued", "processing"];
const STEP_LABELS: Record<string, string> = {
  uploading: "Uploading",
  queued: "In Queue",
  processing: "Generating",
};

export default function GenerateForm() {
  const [prompt, setPrompt] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  /* ── Helpers ── */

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

  const handleGenerate = async () => {
    if (!imageFile) { setError("Please upload an image first."); return; }
    if (!prompt.trim()) { setError("Please enter a prompt."); return; }

    setError(null);

    try {
      /* Step 1 — Upload image to fal.ai storage */
      setStatus("uploading");
      const fd = new FormData();
      fd.append("file", imageFile);

      const uploadRes = await fetch("/api/upload", { method: "POST", body: fd });
      const uploadData = await uploadRes.json();
      if (!uploadRes.ok) throw new Error(uploadData.error ?? "Upload failed.");

      /* Step 2 — Submit generation job */
      setStatus("queued");
      const genRes = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageUrl: uploadData.url, prompt: prompt.trim() }),
      });
      const genData = await genRes.json();
      if (!genRes.ok) throw new Error(genData.error ?? "Generation failed.");

      const { requestId } = genData as { requestId: string };

      /* Step 3 — Poll for completion */
      setStatus("processing");
      pollRef.current = setInterval(async () => {
        try {
          const pollRes = await fetch(`/api/jobs/${requestId}`);
          const pollData = await pollRes.json();

          if (pollData.status === "COMPLETED") {
            clearInterval(pollRef.current!);
            setVideoUrl(pollData.videoUrl);
            setStatus("done");
            // Auto-save to database
            fetch("/api/videos", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                sessionId: getSessionId(),
                videoUrl: pollData.videoUrl,
                prompt: prompt.trim(),
              }),
            }).catch(() => {/* silent — video still shown even if save fails */});
          } else if (pollData.status === "FAILED") {
            clearInterval(pollRef.current!);
            setError("Generation failed. Try a different prompt or image.");
            setStatus("error");
          }
        } catch {
          clearInterval(pollRef.current!);
          setError("Lost connection while generating. Please refresh.");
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

  /* ── Render ── */
  return (
    <div className="w-full max-w-3xl mx-auto">

      {/* ══════════════ IDLE / ERROR — input bar ══════════════ */}
      {(status === "idle" || status === "error") && (
        <>
          {/* Image preview chip */}
          {imagePreview && (
            <div className="flex items-center gap-2.5 mb-3 ml-1">
              <img
                src={imagePreview}
                alt="Selected"
                className="w-9 h-9 rounded-lg object-cover"
                style={{ outline: "1px solid rgba(168,85,247,0.4)" }}
              />
              <span className="text-xs text-zinc-400 truncate max-w-[160px]">
                {imageFile?.name}
              </span>
              <button
                onClick={() => { setImageFile(null); setImagePreview(null); }}
                className="text-zinc-600 hover:text-zinc-300 transition-colors text-lg leading-none"
              >
                ×
              </button>
            </div>
          )}

          {/* Main input bar */}
          <div
            className={`glass input-glow flex items-center gap-2 p-1.5 rounded-2xl transition-all duration-200 ${isDragging ? "scale-[1.01]" : ""}`}
            style={{
              border: `1px solid ${isDragging ? "rgba(168,85,247,0.55)" : "rgba(255,255,255,0.08)"}`,
              background: isDragging ? "rgba(168,85,247,0.06)" : undefined,
            }}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              handleFileChange(e.dataTransfer.files[0]);
            }}
          >
            {/* Music icon */}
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

            {/* Prompt text input */}
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && canGenerate && handleGenerate()}
              placeholder={
                isDragging
                  ? "Drop image here..."
                  : "Describe your music video — neon lights, slow motion rain, ethereal glow..."
              }
              className="flex-1 bg-transparent text-white placeholder-zinc-600 text-sm md:text-base outline-none py-3"
              maxLength={500}
            />

            {/* Upload button */}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex-shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm transition-all duration-200"
              style={{
                background: imageFile ? "rgba(168,85,247,0.15)" : "rgba(255,255,255,0.04)",
                border: `1px solid ${imageFile ? "rgba(168,85,247,0.3)" : "rgba(255,255,255,0.08)"}`,
                color: imageFile ? "#C084FC" : "#71717A",
              }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
              {imageFile ? "Change" : "Upload"}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="hidden"
              onChange={(e) => handleFileChange(e.target.files?.[0])}
            />

            {/* Generate button */}
            <button
              onClick={handleGenerate}
              disabled={!canGenerate}
              className="flex-shrink-0 px-6 py-2.5 rounded-xl text-white text-sm font-semibold transition-all duration-200"
              style={{
                background: canGenerate
                  ? "linear-gradient(135deg,#7C3AED,#DB2777)"
                  : "rgba(124,58,237,0.35)",
                cursor: canGenerate ? "pointer" : "not-allowed",
                ...(canGenerate && {
                  boxShadow: "0 0 24px rgba(124,58,237,0.4)",
                }),
              }}
            >
              Generate →
            </button>
          </div>

          {/* Error */}
          {error && (
            <p className="text-red-400/80 text-xs mt-2.5 ml-1 flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              {error}
            </p>
          )}

          {/* Example prompt chips */}
          <div className="flex flex-wrap gap-2 justify-center mt-5">
            {EXAMPLE_PROMPTS.map((ex) => (
              <button
                key={ex}
                onClick={() => setPrompt(ex)}
                className="px-3.5 py-1.5 rounded-full text-xs text-zinc-500 transition-all duration-200 hover:text-purple-300"
                style={{ border: "1px solid rgba(255,255,255,0.07)" }}
              >
                ✦ {ex}
              </button>
            ))}
          </div>
        </>
      )}

      {/* ══════════════ LOADING ══════════════ */}
      {isLoading && (
        <div
          className="glass rounded-2xl p-10 text-center"
          style={{ border: "1px solid rgba(168,85,247,0.2)" }}
        >
          {/* Spinner */}
          <div
            className="w-14 h-14 rounded-full mx-auto mb-6 animate-spin"
            style={{
              border: "2px solid rgba(168,85,247,0.15)",
              borderTop: "2px solid #A855F7",
            }}
          />

          <p className="font-heading font-semibold text-white text-lg mb-1">
            {status === "uploading" && "Uploading your image..."}
            {status === "queued" && "Waiting in queue..."}
            {status === "processing" && "AI is generating your video..."}
          </p>
          <p className="text-zinc-500 text-sm mb-8">
            {status === "processing"
              ? "This usually takes 30–60 seconds."
              : "Hang tight — almost there."}
          </p>

          {/* Step pills */}
          <div className="flex items-center justify-center gap-2">
            {STEP_ORDER.map((step, i) => {
              const currentIdx = STEP_ORDER.indexOf(status as Status);
              const isDone = i < currentIdx;
              const isActive = i === currentIdx;
              return (
                <span
                  key={step}
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    background: isActive
                      ? "rgba(168,85,247,0.2)"
                      : isDone
                      ? "rgba(168,85,247,0.09)"
                      : "rgba(255,255,255,0.03)",
                    color: isActive ? "#C084FC" : isDone ? "#9333EA" : "#52525B",
                    border: `1px solid ${isActive ? "rgba(168,85,247,0.35)" : "rgba(255,255,255,0.06)"}`,
                  }}
                >
                  {isDone ? "✓ " : ""}
                  {STEP_LABELS[step]}
                </span>
              );
            })}
          </div>

          {/* Input recap */}
          {imagePreview && (
            <div
              className="mt-8 flex items-center gap-3 max-w-xs mx-auto px-4 py-3 rounded-xl text-left"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <img src={imagePreview} alt="" className="w-8 h-8 rounded-lg object-cover flex-shrink-0" />
              <p className="text-zinc-500 text-xs leading-snug truncate">{prompt}</p>
            </div>
          )}
        </div>
      )}

      {/* ══════════════ DONE — video result ══════════════ */}
      {status === "done" && videoUrl && (
        <div
          className="glass rounded-2xl overflow-hidden"
          style={{ border: "1px solid rgba(168,85,247,0.28)" }}
        >
          <video
            src={videoUrl}
            controls
            autoPlay
            loop
            playsInline
            className="w-full"
            style={{ maxHeight: 480, background: "#000" }}
          />
          <div className="p-5 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="w-2 h-2 rounded-full bg-emerald-400"
                  style={{ animation: "pulse 2s ease-in-out infinite" }}
                />
                <p className="font-heading font-semibold text-white text-sm">
                  Video ready!
                </p>
              </div>
              <p className="text-zinc-500 text-xs leading-snug line-clamp-2">{prompt}</p>
            </div>

            <div className="flex gap-2 flex-shrink-0">
              <a
                href={videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-sm font-medium glow-btn"
                style={{ background: "linear-gradient(135deg,#7C3AED,#DB2777)" }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download
              </a>
              <button
                onClick={reset}
                className="glass px-4 py-2 rounded-xl text-zinc-400 text-sm font-medium hover:text-white transition-colors"
                style={{ border: "1px solid rgba(255,255,255,0.08)" }}
              >
                Create New
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
