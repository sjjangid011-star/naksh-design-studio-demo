"use client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type AnalyticsEventName =
  | "whatsapp_click"
  | "call_click"
  | "form_submit"
  | "walkthrough_complete";

export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string>
): void {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params ?? {});
  }
}
