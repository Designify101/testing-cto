import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Product - Powerful AI-Powered IDE Features",
  description:
    "Explore the powerful features of AI IDE including AI code completion, real-time collaboration, cloud development, and instant deployment.",
};

export default function ProductPage() {
  const features = [
    {
      name: "AI-Powered Code Completion",
      description:
        "Get intelligent suggestions that understand your entire codebase. Our AI analyzes patterns and suggests complete functions, not just single lines.",
      details: [
        "Context-aware completions",
        "Multi-line suggestions",
        "Language-specific optimizations",
        "Learn from your coding style",
      ],
    },
    {
      name: "Real-time Collaboration",
      description:
        "Work together seamlessly with your team. See live cursors, edits, and share terminals in real-time.",
      details: [
        "Live cursor tracking",
        "Shared terminals",
        "Integrated chat",
        "Conflict-free editing",
      ],
    },
    {
      name: "Cloud-Based Development",
      description:
        "Access your complete development environment from anywhere. No local setup required.",
      details: [
        "Browser-based access",
        "Persistent workspaces",
        "Automatic backups",
        "Cross-device sync",
      ],
    },
    {
      name: "Smart Debugging",
      description:
        "AI-assisted debugging that identifies issues and suggests fixes before you even search for them.",
      details: [
        "Automatic error detection",
        "Smart breakpoints",
        "Variable inspection",
        "Performance profiling",
      ],
    },
  ];

  const useCases = [
    {
      title: "Startups & Small Teams",
      description:
        "Get up and running in minutes without expensive infrastructure. Scale as you grow.",
      icon: (
        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
    },
    {
      title: "Enterprise Teams",
      description:
        "Advanced security, compliance, and team management features for large organizations.",
      icon: (
        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
          />
        </svg>
      ),
    },
    {
      title: "Education",
      description:
        "Perfect for teaching programming with built-in collaboration and easy environment setup.",
      icon: (
        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
          />
        </svg>
      ),
    },
    {
      title: "Open Source Projects",
      description:
        "Make it easy for contributors to jump in and start coding with zero setup time.",
      icon: (
        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      ),
    },
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Sign Up",
      description: "Create your account in seconds. No credit card required for the free trial.",
    },
    {
      step: "2",
      title: "Create Workspace",
      description: "Choose from templates or import your existing projects from GitHub.",
    },
    {
      step: "3",
      title: "Start Coding",
      description: "Begin coding with AI assistance. Invite team members to collaborate.",
    },
    {
      step: "4",
      title: "Deploy",
      description: "Deploy your application with a single click. We handle the infrastructure.",
    },
  ];

  return (
    <div className="bg-white">
      <div className="relative overflow-hidden bg-gradient-to-b from-indigo-50 to-white pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              A Development Environment Built for the AI Era
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Everything you need to build, collaborate, and ship software faster with the power of
              AI.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button size="lg" asChild>
                <Link href="/signup">Start Free Trial</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/pricing">View Pricing</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Powerful Features
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Built from the ground up to leverage AI in every part of your development workflow
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <dl className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {features.map((feature) => (
              <div key={feature.name} className="relative">
                <dt className="text-xl font-semibold leading-7 text-gray-900">{feature.name}</dt>
                <dd className="mt-4 text-base leading-7 text-gray-600">
                  <p>{feature.description}</p>
                  <ul className="mt-4 space-y-2">
                    {feature.details.map((detail) => (
                      <li key={detail} className="flex items-center gap-x-3">
                        <svg
                          className="h-5 w-5 flex-none text-indigo-600"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-sm text-gray-600">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="bg-gray-50 py-24 sm:py-32" id="use-cases">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Built for Every Team
            </h2>
            <p className="mt-4 text-lg leading-8 text-gray-600">
              Whether you&apos;re a solo developer or a large enterprise, AI IDE scales with your
              needs
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-4">
            {useCases.map((useCase) => (
              <div
                key={useCase.title}
                className="flex flex-col rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200"
              >
                <div className="flex items-center gap-x-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-600 text-white">
                    {useCase.icon}
                  </div>
                </div>
                <h3 className="mt-6 text-lg font-semibold leading-7 text-gray-900">
                  {useCase.title}
                </h3>
                <p className="mt-2 text-base leading-7 text-gray-600">{useCase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Get started in minutes with our simple 4-step process
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-5xl">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((item) => (
              <div key={item.step} className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 text-xl font-bold text-white">
                  {item.step}
                </div>
                <h3 className="mt-6 text-lg font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-base text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-indigo-600">
        <div className="px-6 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to transform your workflow?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-indigo-100">
              Start building with AI IDE today. No credit card required.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/signup">Start Free Trial</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
