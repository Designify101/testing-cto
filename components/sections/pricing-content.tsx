"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

const tiers = [
  {
    name: "Starter",
    id: "tier-starter",
    href: "/signup",
    priceMonthly: "$0",
    priceYearly: "$0",
    description: "Perfect for individual developers and hobbyists getting started.",
    features: [
      "1 workspace",
      "Basic AI code completion",
      "2 GB storage",
      "Community support",
      "Standard compute resources",
      "Public projects only",
    ],
    mostPopular: false,
  },
  {
    name: "Pro",
    id: "tier-pro",
    href: "/signup",
    priceMonthly: "$29",
    priceYearly: "$290",
    description: "For professional developers who want the full AI IDE experience.",
    features: [
      "Unlimited workspaces",
      "Advanced AI features",
      "50 GB storage",
      "Priority support",
      "Enhanced compute resources",
      "Private projects",
      "Real-time collaboration",
      "Custom domains",
      "Advanced debugging tools",
    ],
    mostPopular: true,
  },
  {
    name: "Enterprise",
    id: "tier-enterprise",
    href: "#",
    priceMonthly: "Custom",
    priceYearly: "Custom",
    description: "Advanced features and support for large teams and organizations.",
    features: [
      "Everything in Pro",
      "Unlimited storage",
      "Dedicated support",
      "SSO & SAML",
      "Advanced security",
      "SLA guarantee",
      "Custom integrations",
      "Audit logs",
      "Team management",
      "On-premise option",
    ],
    mostPopular: false,
  },
];

const faqs = [
  {
    question: "Can I change plans later?",
    answer:
      "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any charges.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards (Visa, Mastercard, American Express) and can arrange invoicing for Enterprise customers.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes! You get a 14-day free trial of the Pro plan with full access to all features. No credit card required to start.",
  },
  {
    question: "Do you offer discounts for students or educators?",
    answer:
      "Yes, we offer special pricing for educational institutions and verified students. Contact our sales team for more information.",
  },
  {
    question: "What happens if I exceed my storage limit?",
    answer:
      "We'll notify you when you're approaching your limit. You can either upgrade your plan or purchase additional storage as needed.",
  },
  {
    question: "Can I get a refund?",
    answer:
      "Yes, we offer a 30-day money-back guarantee. If you're not satisfied with AI IDE, we'll refund your payment, no questions asked.",
  },
];

export function PricingContent() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");

  return (
    <div className="bg-white">
      <div className="relative overflow-hidden bg-gradient-to-b from-indigo-50 to-white pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Simple, Transparent Pricing
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Choose the plan that&apos;s right for you. All plans include a 14-day free trial.
            </p>
          </div>

          <div className="mt-16 flex justify-center">
            <div className="relative flex rounded-lg bg-gray-100 p-1">
              <button
                onClick={() => {
                  setBillingPeriod("monthly");
                  trackEvent("pricing_toggle", { period: "monthly" });
                }}
                className={cn(
                  "relative rounded-md px-8 py-2 text-sm font-semibold transition-all",
                  billingPeriod === "monthly"
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                )}
              >
                Monthly
              </button>
              <button
                onClick={() => {
                  setBillingPeriod("yearly");
                  trackEvent("pricing_toggle", { period: "yearly" });
                }}
                className={cn(
                  "relative rounded-md px-8 py-2 text-sm font-semibold transition-all",
                  billingPeriod === "yearly"
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                )}
              >
                Yearly
                <span className="ml-2 inline-flex items-center rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-medium text-indigo-600">
                  Save 17%
                </span>
              </button>
            </div>
          </div>

          <div className="mx-auto mt-16 grid max-w-lg grid-cols-1 items-start gap-8 lg:max-w-none lg:grid-cols-3">
            {tiers.map((tier) => (
              <div
                key={tier.id}
                className={cn(
                  "relative flex flex-col rounded-3xl p-8 ring-1 ring-gray-200",
                  tier.mostPopular ? "bg-indigo-600 ring-indigo-600" : "bg-white"
                )}
              >
                {tier.mostPopular && (
                  <div className="absolute -top-5 left-0 right-0 mx-auto w-32 rounded-full bg-indigo-500 px-3 py-2 text-center text-sm font-semibold text-white">
                    Most Popular
                  </div>
                )}
                <div className="flex-1">
                  <h3
                    className={cn(
                      "text-2xl font-bold",
                      tier.mostPopular ? "text-white" : "text-gray-900"
                    )}
                  >
                    {tier.name}
                  </h3>
                  <p
                    className={cn(
                      "mt-4 text-sm",
                      tier.mostPopular ? "text-indigo-100" : "text-gray-600"
                    )}
                  >
                    {tier.description}
                  </p>
                  <p className="mt-6 flex items-baseline gap-x-1">
                    <span
                      className={cn(
                        "text-5xl font-bold tracking-tight",
                        tier.mostPopular ? "text-white" : "text-gray-900"
                      )}
                    >
                      {billingPeriod === "monthly" ? tier.priceMonthly : tier.priceYearly}
                    </span>
                    {tier.priceMonthly !== "Custom" && (
                      <span
                        className={cn(
                          "text-sm font-semibold",
                          tier.mostPopular ? "text-indigo-100" : "text-gray-600"
                        )}
                      >
                        /{billingPeriod === "monthly" ? "month" : "year"}
                      </span>
                    )}
                  </p>
                  <ul
                    role="list"
                    className={cn(
                      "mt-8 space-y-3 text-sm leading-6",
                      tier.mostPopular ? "text-indigo-100" : "text-gray-600"
                    )}
                  >
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex gap-x-3">
                        <svg
                          className={cn(
                            "h-6 w-5 flex-none",
                            tier.mostPopular ? "text-white" : "text-indigo-600"
                          )}
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <Button
                  className={cn(
                    "mt-8",
                    tier.mostPopular
                      ? "bg-white text-indigo-600 hover:bg-indigo-50"
                      : "bg-indigo-600 text-white hover:bg-indigo-700"
                  )}
                  onClick={() =>
                    trackEvent("pricing_cta_click", { tier: tier.name, period: billingPeriod })
                  }
                  asChild
                >
                  <Link href={tier.href}>
                    {tier.name === "Enterprise" ? "Contact Sales" : "Get Started"}
                  </Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl text-center mb-16">
            Frequently Asked Questions
          </h2>
          <dl className="space-y-8">
            {faqs.map((faq) => (
              <div key={faq.question} className="border-b border-gray-200 pb-8">
                <dt className="text-lg font-semibold leading-7 text-gray-900">{faq.question}</dt>
                <dd className="mt-2 text-base leading-7 text-gray-600">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              Still have questions?
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Can&apos;t find the answer you&apos;re looking for? Our team is here to help.
            </p>
            <div className="mt-8">
              <Button variant="outline" size="lg">
                Contact Support
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
