const SESSION_KEY = "visio_session_id";

/**
 * Returns the anonymous session ID for this browser.
 * Generated once on first visit and persisted in localStorage.
 * Will be replaced by a real user ID once auth is added.
 */
export function getSessionId(): string {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem(SESSION_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(SESSION_KEY, id);
  }
  return id;
}
