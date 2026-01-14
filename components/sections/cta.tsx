"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";

export function CTA() {
  return (
    <section className="bg-indigo-600">
      <div className="px-6 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to revolutionize your development workflow?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-indigo-100">
            Join thousands of developers who are building faster with AI IDE. Start your free trial
            today, no credit card required.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button
              size="lg"
              variant="secondary"
              onClick={() =>
                trackEvent("cta_click", { location: "bottom_cta", action: "start_trial" })
              }
              asChild
            >
              <Link href="/signup">Start Free Trial</Link>
            </Button>
            <Button
              size="lg"
              variant="ghost"
              className="text-white hover:bg-indigo-700"
              onClick={() =>
                trackEvent("cta_click", { location: "bottom_cta", action: "learn_more" })
              }
              asChild
            >
              <Link href="/product">
                Learn more <span aria-hidden="true">→</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
