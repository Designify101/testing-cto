import type { Metadata } from "next";
import { PricingContent } from "@/components/sections/pricing-content";

export const metadata: Metadata = {
  title: "Pricing - Choose Your Plan",
  description:
    "Simple, transparent pricing for AI IDE. Start with a free trial or choose from Starter, Pro, or Enterprise plans. No credit card required for 14-day trial.",
};

export default function PricingPage() {
  return <PricingContent />;
}
