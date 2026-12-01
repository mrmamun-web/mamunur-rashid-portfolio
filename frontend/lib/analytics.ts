import { api } from "@/lib/api";

/**
 * Track one visitor per browser profile.
 * Backend remains the authoritative lifetime IP-based deduplication layer.
 */

const TRACKED_KEY = "mrp_visitor_tracked_v1";

let trackingStarted = false;

export function trackVisit(path?: string): void {
  if (typeof window === "undefined") return;
  if (trackingStarted) return;

  const p = path || window.location.pathname || "/";

  try {
    if (window.localStorage.getItem(TRACKED_KEY) === "1") {
      trackingStarted = true;
      return;
    }
  } catch {
    // Continue with backend tracking if localStorage is unavailable.
  }

  trackingStarted = true;

  try {
    window.localStorage.setItem(TRACKED_KEY, "1");
  } catch {
    // Backend IP-based deduplication remains active.
  }

  const referrer = document.referrer || undefined;

  api.analytics.track(p, referrer).catch(() => {
    trackingStarted = false;

    try {
      window.localStorage.removeItem(TRACKED_KEY);
    } catch {
      // Ignore storage errors.
    }
  });
}
