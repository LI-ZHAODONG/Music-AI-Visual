export interface VideoEntry {
  id: string;
  videoUrl: string;
  prompt: string;
  createdAt: string; // ISO string
}

const STORAGE_KEY = "visio_history";
const MAX_ENTRIES = 50;

export function saveVideo(
  entry: Pick<VideoEntry, "videoUrl" | "prompt">
): VideoEntry {
  const newEntry: VideoEntry = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...entry,
  };
  try {
    const existing = getVideos();
    const updated = [newEntry, ...existing].slice(0, MAX_ENTRIES);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // localStorage unavailable (SSR or storage full)
  }
  return newEntry;
}

export function getVideos(): VideoEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as VideoEntry[]) : [];
  } catch {
    return [];
  }
}

export function deleteVideo(id: string): void {
  try {
    const updated = getVideos().filter((v) => v.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // silent
  }
}
