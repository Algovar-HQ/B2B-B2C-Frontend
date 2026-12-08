// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { LoadingText } from "@/components/common";
import { AuthLink, AuthPanel, EmailCodeStep, ResetPasswordForm } from "@/features/auth";

export const metadata: Metadata = { title: "Choose a new password", robots: { index: false } };

export default function ResetPasswordPage({ searchParams }: PageProps<"/reset-password">) {
  return (
    <AuthPanel
      title="Choose a new password"
      description="Every device is signed out after the change."
    >
      <Suspense fallback={<LoadingText>Loading the form</LoadingText>}>
        <EmailCodeStep
          searchParams={searchParams}
          startHref="/forgot-password"
          form={(email) => <ResetPasswordForm email={email} />}
        />
      </Suspense>
      <AuthLink label="Back to sign in" href="/sign-in" />
    </AuthPanel>
  );
}
