// coding-standard: maintained
import AuthLink from "./AuthLink";
import SignInForm from "./SignInForm";

/**
 * Sign-in form with the way to register, for a dialog over a page that needs an account. The page
 * stays after signing in.
 */
export default function SignInPrompt() {
  return (
    <div className="flex flex-col gap-4">
      <SignInForm stay />
      <AuthLink question="New here?" label="Create an account" href="/register" />
    </div>
  );
}
