"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50 to-white pt-32 pb-16 sm:pt-40 sm:pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl lg:text-7xl">
            Build Software with the Power of <span className="text-indigo-600">AI Agents</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600 sm:text-xl">
            The next-generation cloud IDE that combines AI assistance with powerful development
            tools. Write, debug, and deploy code faster than ever before.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              onClick={() => trackEvent("cta_click", { location: "hero", action: "start_trial" })}
              asChild
            >
              <Link href="/signup">Start Free Trial</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => trackEvent("cta_click", { location: "hero", action: "view_demo" })}
              asChild
            >
              <Link href="/product">View Demo</Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-gray-500">No credit card required • 14-day free trial</p>
        </div>

        <div className="mt-16 flow-root sm:mt-24">
          <div className="relative -m-2 rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10 lg:-m-4 lg:rounded-2xl lg:p-4">
            <div className="aspect-video rounded-md bg-gradient-to-br from-indigo-500 to-purple-600 shadow-2xl ring-1 ring-gray-900/10 flex items-center justify-center">
              <div className="text-center text-white p-8">
                <svg
                  className="mx-auto h-24 w-24 mb-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"
                  />
                </svg>
                <p className="text-lg font-semibold">Interactive IDE Preview</p>
                <p className="text-sm opacity-90 mt-2">Coming in Phase 2</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
