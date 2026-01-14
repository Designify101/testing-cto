"use client";

import posthog from "posthog-js";

export const initPostHog = () => {
  if (typeof window !== "undefined") {
    const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
    const posthogHost = process.env.NEXT_PUBLIC_POSTHOG_HOST;

    if (posthogKey && posthogHost) {
      posthog.init(posthogKey, {
        api_host: posthogHost,
        loaded: (posthog) => {
          if (process.env.NODE_ENV === "development") posthog.debug();
        },
        capture_pageview: false,
        capture_pageleave: true,
      });
    }
  }
};

export const trackEvent = (
  eventName: string,
  properties?: Record<string, string | number | boolean>
) => {
  if (typeof window !== "undefined") {
    posthog.capture(eventName, properties);
  }
};

export const trackPageView = () => {
  if (typeof window !== "undefined") {
    posthog.capture("$pageview");
  }
};

export { posthog };
