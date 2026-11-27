"use client";

export type PortfolioAnalyticsEvent =
  | "click_download_cv"
  | "click_download_portfolio_pdf"
  | "click_project_card"
  | "scroll_case_study_75"
  | "click_copy_email"
  | "submit_contact_form"
  | "click_external_demo"
  | "unlock_nda_case";

export type AnalyticsPayload = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: AnalyticsPayload }) => void;
    umami?: { track: (event: string, data?: AnalyticsPayload) => void };
    gtag?: (command: string, event: string, params?: AnalyticsPayload) => void;
    __portfolioEvents?: Array<{
      event: PortfolioAnalyticsEvent;
      props?: AnalyticsPayload;
      timestamp: string;
    }>;
  }
}

/**
 * Privacy-friendly analytics dispatcher supporting Plausible, Umami, and GA4,
 * plus an in-memory event log + CustomEvent for verification and local inspection.
 */
export function trackEvent(
  event: PortfolioAnalyticsEvent,
  props?: AnalyticsPayload
): void {
  if (typeof window === "undefined") return;

  try {
    window.plausible?.(event, props ? { props } : undefined);
    window.umami?.track(event, props);
    window.gtag?.("event", event, props);

    const record = {
      event,
      props,
      timestamp: new Date().toISOString(),
    };
    window.__portfolioEvents = window.__portfolioEvents ?? [];
    window.__portfolioEvents.push(record);
    window.dispatchEvent(new CustomEvent("portfolio:analytics", { detail: record }));
  } catch {
    // Analytics must never interrupt user flows
  }
}
