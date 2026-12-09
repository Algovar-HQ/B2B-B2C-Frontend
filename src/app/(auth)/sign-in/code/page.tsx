// coding-standard: maintained
import type { Metadata } from "next";
import { AuthLink, AuthPanel, CodeSignInForm } from "@/features/auth";

export const metadata: Metadata = { title: "Sign in with a code" };

export default function CodeSignInPage() {
  return (
    <AuthPanel
      title="Sign in with a code"
      description="We send a 6-digit code to your email or phone."
    >
      <CodeSignInForm />
      <div className="flex flex-col gap-2">
        <AuthLink label="Sign in with your password" href="/sign-in" />
        <AuthLink question="New here?" label="Create an account" href="/register" />
      </div>
    </AuthPanel>
  );
}
