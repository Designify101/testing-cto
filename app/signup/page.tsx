import type { Metadata } from "next";
import { SignupForm } from "@/components/sections/signup-form";

export const metadata: Metadata = {
  title: "Sign Up - Start Your Free Trial",
  description:
    "Create your AI IDE account in seconds. Start your 14-day free trial with full access to all Pro features. No credit card required.",
};

export default function SignupPage() {
  return <SignupForm />;
}
