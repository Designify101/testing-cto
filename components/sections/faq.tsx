"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What programming languages does AI IDE support?",
      answer:
        "AI IDE supports all major programming languages including JavaScript, TypeScript, Python, Go, Rust, Java, C++, and many more. Our AI is trained on a wide variety of codebases to provide accurate suggestions across different languages.",
    },
    {
      question: "How does the free trial work?",
      answer:
        "You get full access to all Pro features for 14 days, no credit card required. After the trial, you can choose to upgrade to a paid plan or continue with our free Starter plan with limited features.",
    },
    {
      question: "Can I use AI IDE offline?",
      answer:
        "AI IDE is a cloud-based platform that requires an internet connection. However, we're working on offline capabilities for specific features in future updates.",
    },
    {
      question: "Is my code secure?",
      answer:
        "Absolutely. All code is encrypted in transit and at rest. We follow industry best practices for security and are SOC 2 Type II compliant. Your code is never used to train our AI models without explicit permission.",
    },
    {
      question: "Can I collaborate with my team?",
      answer:
        "Yes! Real-time collaboration is built into AI IDE. You can invite team members, share workspaces, and work together in real-time with live cursors and shared terminals.",
    },
    {
      question: "What kind of support do you offer?",
      answer:
        "We offer email support for all plans, with priority support for Pro users and dedicated support for Enterprise customers. We also have comprehensive documentation and an active community forum.",
    },
  ];

  return (
    <section className="bg-gray-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Have a different question? Contact our support team.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-3xl">
          <dl className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="rounded-lg bg-white shadow-sm ring-1 ring-gray-200 overflow-hidden"
              >
                <dt>
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="flex w-full items-start justify-between text-left p-6"
                    aria-expanded={openIndex === index}
                  >
                    <span className="text-base font-semibold leading-7 text-gray-900">
                      {faq.question}
                    </span>
                    <span className="ml-6 flex h-7 items-center">
                      <svg
                        className={cn(
                          "h-6 w-6 transform transition-transform",
                          openIndex === index ? "rotate-180" : ""
                        )}
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                        />
                      </svg>
                    </span>
                  </button>
                </dt>
                {openIndex === index && (
                  <dd className="px-6 pb-6">
                    <p className="text-base leading-7 text-gray-600">{faq.answer}</p>
                  </dd>
                )}
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
