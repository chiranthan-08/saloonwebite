"use client";

import { AnalyticsEventName } from "./types";

export function trackEvent(
  event: AnalyticsEventName,
  label: string,
  branchId?: string
): void {
  if (typeof window === "undefined") return;
  const payload = {
    event,
    label,
    branchId,
    path: window.location.pathname,
  };

  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([JSON.stringify(payload)], {
        type: "application/json",
      });
      navigator.sendBeacon("/api/analytics", blob);
    } else {
      void fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        keepalive: true,
      });
    }
  } catch {
    // Analytics must never interrupt UX
  }
}
