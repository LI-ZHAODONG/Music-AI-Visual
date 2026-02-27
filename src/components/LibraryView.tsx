"use client";

import { useState, useEffect, useRef } from "react";
import { getSessionId } from "@/lib/session";

type Folder = {
  id: string;
  name: string;
  _count: { videos: number };
};

type Video = {
  id: string;
  videoUrl: string;
  prompt: string;
  createdAt: string;
  folderId: string | null;
  isFavorite: boolean;
};

type SubTab = "all" | "favorites" | string;

/* ─── Video card ─── */
function VideoCard({
  video,
  folders,
  onFavorite,
  onMove,
  onDelete,
}: {
  video: Video;
  folders: Folder[];
  onFavorite: (id: string, val: boolean) => void;
  onMove: (id: string, folderId: string | null) => void;
  onDelete: (id: string) => void;
}) {
  const [showMenu, setShowMenu] = useState(false);
  const [showFolderPicker, setShowFolderPicker] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function outside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowMenu(false);
        setShowFolderPicker(false);
      }
    }
    document.addEventListener("mousedown", outside);
    return () => document.removeEventListener("mousedown", outside);
  }, []);

  return (
    <div className="relative group rounded-xl overflow-hidden cursor-pointer" style={{ background: "#1a1a1a" }}>
      {/* Video */}
      <div style={{ aspectRatio: "16/9" }} className="overflow-hidden">
        <video
          src={video.videoUrl}
          className="w-full h-full object-cover"
          muted
          loop
          playsInline
          onMouseEnter={(e) => (e.currentTarget as HTMLVideoElement).play().catch(() => {})}
          onMouseLeave={(e) => {
            const v = e.currentTarget as HTMLVideoElement;
            v.pause();
            v.currentTime = 0;
          }}
        />
      </div>

      {/* Model badge — top left */}
      <div
        className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold select-none"
        style={{ background: "rgba(255,255,255,0.92)", color: "#111" }}
      >
        <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
        Pika 2.2
      </div>

      {/* Hover overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
        style={{ background: "rgba(0,0,0,0.35)" }}
      />

      {/* Top-right actions (visible on hover) */}
      <div className="absolute top-2 right-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        {/* Favorite */}
        <button
          onClick={() => onFavorite(video.id, !video.isFavorite)}
          className="w-7 h-7 flex items-center justify-center rounded-lg transition-colors"
          style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(8px)" }}
          title={video.isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <svg
            width="12" height="12" viewBox="0 0 24 24"
            fill={video.isFavorite ? "#f59e0b" : "none"}
            stroke={video.isFavorite ? "#f59e0b" : "rgba(255,255,255,0.7)"}
            strokeWidth="2"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        </button>

        {/* Three-dot menu */}
        <div ref={menuRef} className="relative">
          <button
            onClick={() => { setShowMenu(!showMenu); setShowFolderPicker(false); }}
            className="w-7 h-7 flex items-center justify-center rounded-lg transition-colors"
            style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(8px)" }}
            title="More options"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="2.5">
              <circle cx="12" cy="5" r="1" fill="rgba(255,255,255,0.8)" />
              <circle cx="12" cy="12" r="1" fill="rgba(255,255,255,0.8)" />
              <circle cx="12" cy="19" r="1" fill="rgba(255,255,255,0.8)" />
            </svg>
          </button>

          {showMenu && (
            <div
              className="absolute right-0 top-8 w-44 rounded-xl overflow-hidden z-30 py-1"
              style={{ background: "#1f1f1f", border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 8px 32px rgba(0,0,0,0.6)" }}
            >
              {/* Move to folder */}
              <button
                className="w-full text-left px-3 py-2 text-xs text-zinc-300 hover:bg-white/5 flex items-center gap-2 transition-colors"
                onClick={() => setShowFolderPicker(!showFolderPicker)}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                </svg>
                Move to folder
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="ml-auto">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>

              {showFolderPicker && (
                <div className="border-t border-white/5">
                  <button
                    className="w-full text-left px-3 py-1.5 text-xs text-zinc-400 hover:bg-white/5 transition-colors"
                    onClick={() => { onMove(video.id, null); setShowMenu(false); }}
                  >
                    No folder
                  </button>
                  {folders.map((f) => (
                    <button
                      key={f.id}
                      className="w-full text-left px-3 py-1.5 text-xs text-zinc-300 hover:bg-white/5 transition-colors flex items-center gap-2"
                      onClick={() => { onMove(video.id, f.id); setShowMenu(false); }}
                    >
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                      </svg>
                      {f.name}
                      {video.folderId === f.id && (
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2.5" className="ml-auto">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              )}

              {/* Download */}
              <a
                href={video.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-left px-3 py-2 text-xs text-zinc-300 hover:bg-white/5 flex items-center gap-2 transition-colors"
                onClick={() => setShowMenu(false)}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download
              </a>

              <div className="h-px mx-2 my-1" style={{ background: "rgba(255,255,255,0.07)" }} />

              {/* Delete */}
              <button
                className="w-full text-left px-3 py-2 text-xs text-red-400 hover:bg-red-400/10 flex items-center gap-2 transition-colors"
                onClick={() => { onDelete(video.id); setShowMenu(false); }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                  <path d="M10 11v6M14 11v6" />
                  <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                </svg>
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Bottom prompt — on hover */}
      <div
        className="absolute bottom-0 left-0 right-0 px-3 py-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85), transparent)" }}
      >
        <p className="text-white/70 text-[11px] leading-snug truncate">{video.prompt}</p>
      </div>
    </div>
  );
}

/* ─── Empty state ─── */
function EmptyState({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-32 text-center px-4">
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
        style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeLinecap="round">
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
        </svg>
      </div>
      <p
        className="font-heading font-black text-white mb-2 tracking-tight"
        style={{ fontSize: "1.25rem", letterSpacing: "-0.02em" }}
      >
        {label}
      </p>
      <p className="text-zinc-600 text-sm max-w-xs leading-relaxed">
        Videos you generate will appear here. Use the prompt bar below to create your first one.
      </p>
    </div>
  );
}

/* ─── Main component ─── */
export default function LibraryView() {
  const [subTab, setSubTab] = useState<SubTab>("all");
  const [folders, setFolders] = useState<Folder[]>([]);
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);

  // Folder creation
  const [isCreating, setIsCreating] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [creating, setCreating] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Folder rename
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");

  useEffect(() => {
    const sessionId = getSessionId();
    if (!sessionId) { setLoading(false); return; }

    Promise.all([
      fetch(`/api/videos?sessionId=${sessionId}`).then((r) => r.json()),
      fetch(`/api/folders?sessionId=${sessionId}`).then((r) => r.json()),
    ]).then(([vData, fData]) => {
      setVideos(vData.videos ?? []);
      setFolders(fData.folders ?? []);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (isCreating) setTimeout(() => inputRef.current?.focus(), 50);
  }, [isCreating]);

  /* ── Actions ── */
  const createFolder = async () => {
    if (!newFolderName.trim() || creating) return;
    setCreating(true);
    const res = await fetch("/api/folders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newFolderName.trim(), sessionId: getSessionId() }),
    });
    const data = await res.json();
    setFolders((prev) => [...prev, data.folder]);
    setNewFolderName("");
    setIsCreating(false);
    setCreating(false);
    setSubTab(data.folder.id);
  };

  const deleteFolder = async (id: string) => {
    await fetch(`/api/folders/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId: getSessionId() }),
    });
    setFolders((prev) => prev.filter((f) => f.id !== id));
    setVideos((prev) => prev.map((v) => (v.folderId === id ? { ...v, folderId: null } : v)));
    if (subTab === id) setSubTab("all");
  };

  const renameFolder = async (id: string) => {
    if (!renameValue.trim()) return;
    const res = await fetch(`/api/folders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: renameValue.trim(), sessionId: getSessionId() }),
    });
    const data = await res.json();
    setFolders((prev) => prev.map((f) => (f.id === id ? data.folder : f)));
    setRenamingId(null);
  };

  const toggleFavorite = async (id: string, val: boolean) => {
    setVideos((prev) => prev.map((v) => (v.id === id ? { ...v, isFavorite: val } : v)));
    await fetch(`/api/videos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId: getSessionId(), isFavorite: val }),
    });
  };

  const moveToFolder = async (id: string, folderId: string | null) => {
    setVideos((prev) => prev.map((v) => (v.id === id ? { ...v, folderId } : v)));
    // Update folder counts optimistically
    setFolders((prev) =>
      prev.map((f) => {
        const wasIn = videos.find((v) => v.id === id)?.folderId === f.id;
        const willBeIn = folderId === f.id;
        if (wasIn && !willBeIn) return { ...f, _count: { videos: f._count.videos - 1 } };
        if (!wasIn && willBeIn) return { ...f, _count: { videos: f._count.videos + 1 } };
        return f;
      })
    );
    await fetch(`/api/videos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId: getSessionId(), folderId }),
    });
  };

  const deleteVideo = async (id: string) => {
    setVideos((prev) => prev.filter((v) => v.id !== id));
    await fetch(`/api/videos/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId: getSessionId() }),
    });
  };

  /* ── Filtered videos ── */
  const displayed =
    subTab === "all"
      ? videos
      : subTab === "favorites"
      ? videos.filter((v) => v.isFavorite)
      : videos.filter((v) => v.folderId === subTab);

  const currentFolder = folders.find((f) => f.id === subTab);

  return (
    <div className="px-5 pt-3">
      {/* ── Sub-tab bar ── */}
      <div className="flex items-center gap-1 mb-6 flex-wrap">

        {/* Pencil / edit icon */}
        <button
          onClick={() => setIsCreating(true)}
          className="w-8 h-8 flex items-center justify-center rounded-lg text-zinc-500 hover:text-white hover:bg-white/8 transition-colors flex-shrink-0"
          title="New folder"
          style={{ background: "rgba(255,255,255,0.04)" }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
            <line x1="12" y1="11" x2="12" y2="17" />
            <line x1="9" y1="14" x2="15" y2="14" />
          </svg>
        </button>

        <div className="w-px h-5 mx-1 flex-shrink-0" style={{ background: "rgba(255,255,255,0.1)" }} />

        {/* All */}
        <button
          onClick={() => setSubTab("all")}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex-shrink-0"
          style={{
            background: subTab === "all" ? "rgba(255,255,255,0.12)" : "transparent",
            color: subTab === "all" ? "white" : "rgba(255,255,255,0.45)",
            borderBottom: subTab === "all" ? "2px solid white" : "2px solid transparent",
          }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
          </svg>
          All
        </button>

        {/* My Favorites */}
        <button
          onClick={() => setSubTab("favorites")}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex-shrink-0"
          style={{
            background: subTab === "favorites" ? "rgba(255,255,255,0.12)" : "transparent",
            color: subTab === "favorites" ? "white" : "rgba(255,255,255,0.45)",
            borderBottom: subTab === "favorites" ? "2px solid white" : "2px solid transparent",
          }}
        >
          <svg
            width="13" height="13" viewBox="0 0 24 24"
            fill={subTab === "favorites" ? "white" : "none"}
            stroke="currentColor" strokeWidth="2"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
          My Favorites
        </button>

        {/* Folder tabs */}
        {folders.map((f) => (
          <div key={f.id} className="relative group/tab flex-shrink-0">
            {renamingId === f.id ? (
              <form
                onSubmit={(e) => { e.preventDefault(); renameFolder(f.id); }}
                className="flex items-center"
              >
                <input
                  autoFocus
                  value={renameValue}
                  onChange={(e) => setRenameValue(e.target.value)}
                  onBlur={() => setRenamingId(null)}
                  className="px-2 py-1 rounded-lg text-sm text-white outline-none w-28"
                  style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)" }}
                />
              </form>
            ) : (
              <button
                onClick={() => setSubTab(f.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                style={{
                  background: subTab === f.id ? "rgba(255,255,255,0.12)" : "transparent",
                  color: subTab === f.id ? "white" : "rgba(255,255,255,0.45)",
                  borderBottom: subTab === f.id ? "2px solid white" : "2px solid transparent",
                }}
                onDoubleClick={() => { setRenamingId(f.id); setRenameValue(f.name); }}
                title="Double-click to rename"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                </svg>
                {f.name}
                <span className="text-xs opacity-50">({f._count.videos})</span>
              </button>
            )}

            {/* Delete folder x — appears on hover */}
            {renamingId !== f.id && (
              <button
                onClick={() => deleteFolder(f.id)}
                className="absolute -top-1 -right-1 w-4 h-4 rounded-full items-center justify-center text-zinc-400 hover:text-white opacity-0 group-hover/tab:opacity-100 transition-opacity hidden group-hover/tab:flex"
                style={{ background: "rgba(30,30,30,0.95)", border: "1px solid rgba(255,255,255,0.1)" }}
                title="Delete folder"
              >
                <svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            )}
          </div>
        ))}

        {/* Inline new folder input */}
        {isCreating && (
          <form
            onSubmit={(e) => { e.preventDefault(); createFolder(); }}
            className="flex items-center gap-1.5 flex-shrink-0"
          >
            <input
              ref={inputRef}
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              onKeyDown={(e) => e.key === "Escape" && setIsCreating(false)}
              placeholder="Folder name"
              className="px-2.5 py-1.5 rounded-lg text-sm text-white outline-none w-32"
              style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.18)" }}
            />
            <button
              type="submit"
              disabled={!newFolderName.trim() || creating}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-white disabled:opacity-40 transition-opacity"
              style={{ background: "linear-gradient(135deg,#7C3AED,#DB2777)" }}
            >
              {creating ? "…" : "Create"}
            </button>
            <button
              type="button"
              onClick={() => setIsCreating(false)}
              className="px-2.5 py-1.5 rounded-lg text-xs text-zinc-500 hover:text-white transition-colors"
              style={{ background: "rgba(255,255,255,0.05)" }}
            >
              Cancel
            </button>
          </form>
        )}
      </div>

      {/* ── Content ── */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="rounded-xl animate-pulse"
              style={{ aspectRatio: "16/9", background: "rgba(255,255,255,0.05)" }}
            />
          ))}
        </div>
      ) : displayed.length === 0 ? (
        <EmptyState
          label={
            subTab === "all"
              ? "No videos yet"
              : subTab === "favorites"
              ? "No favorites yet"
              : `${currentFolder?.name ?? "Folder"} is empty`
          }
        />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {displayed.map((v) => (
            <VideoCard
              key={v.id}
              video={v}
              folders={folders}
              onFavorite={toggleFavorite}
              onMove={moveToFolder}
              onDelete={deleteVideo}
            />
          ))}
        </div>
      )}
    </div>
  );
}
