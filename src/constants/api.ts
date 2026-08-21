/**
 * Django API origin.
 * Browser calls this host directly — not the Next.js /api proxy.
 */
export const API_ORIGIN = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000"
).replace(/\/$/, "");

export const API_BASE_URL = `${API_ORIGIN}/api`;
