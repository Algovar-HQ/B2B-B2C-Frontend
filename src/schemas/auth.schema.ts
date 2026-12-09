// coding-standard: maintained
import { z } from "zod";
import { emailText, optionalPhoneText, phoneText, verificationCode } from "@/schemas/fields.schema";

/** The longest password the API takes. */
const MAX_PASSWORD = 128;

/** A password the user already has, such as the one to sign in with. */
export const enteredPassword = (message: string) =>
  z.string().min(1, message).max(MAX_PASSWORD, `Use ${MAX_PASSWORD} characters or fewer.`);

export const signInSchema = z.object({
  email: emailText,
  password: enteredPassword("Enter your password."),
});

export const forgotPasswordSchema = z.object({ email: emailText });

export const newPassword = z
  .string()
  .min(8, "Use at least 8 characters.")
  .max(MAX_PASSWORD, `Use ${MAX_PASSWORD} characters or fewer.`)
  .regex(/^(?=.*[A-Za-z])(?=.*\d)/, "Use at least one letter and one number.");

/** The name of the person on the account, as the API takes it. */
export const fullName = z
  .string()
  .trim()
  .min(2, "Enter your full name.")
  .max(120, "Use 120 characters or fewer.");

/** Puts an error on `confirmPassword` when it differs from `password`. */
export function checkPasswordsMatch(
  { password, confirmPassword }: { password: string; confirmPassword: string },
  context: z.RefinementCtx,
) {
  if (confirmPassword && confirmPassword !== password) {
    context.addIssue({
      code: "custom",
      path: ["confirmPassword"],
      message: "The passwords do not match.",
    });
  }
}

export const confirmPassword = z.string().min(1, "Enter the password again.");

export const registerSchema = z
  .object({
    fullName,
    email: emailText,
    phone: optionalPhoneText,
    password: newPassword,
    confirmPassword,
    referralCode: z.string().trim().regex(/^(?:.{4,32})?$/, "A referral code has 4 to 32 characters."),
    terms: z.boolean().refine((accepted) => accepted, "Accept the terms to create an account."),
    news: z.boolean(),
  })
  .superRefine(checkPasswordsMatch);

/** The code from the email that finishes registering. */
export const verifyEmailSchema = z.object({ email: emailText, code: verificationCode });

export const resetPasswordSchema = z
  .object({
    email: emailText,
    code: verificationCode,
    password: newPassword,
    confirmPassword,
  })
  .superRefine(checkPasswordsMatch);

const codeRecipient = z.object({
  channel: z.enum(["email", "phone"]),
  identifier: z.string().trim(),
});

/** The identifier is an email address or a phone number, by the channel. */
function checkIdentifier(
  { channel, identifier }: z.infer<typeof codeRecipient>,
  context: z.RefinementCtx,
) {
  const rule = channel === "email" ? emailText : phoneText;
  const issue = rule.safeParse(identifier).error?.issues[0];
  if (issue) context.addIssue({ code: "custom", path: ["identifier"], message: issue.message });
}

/** Where the sign-in code goes. */
export const codeRecipientSchema = codeRecipient.superRefine(checkIdentifier);

export const codeSignInSchema = codeRecipient
  .extend({ code: verificationCode })
  .superRefine(checkIdentifier);

/** The 6-digit code of the authenticator app, or a backup code such as "A1B2-C3D4". */
export const twoStepCode = z
  .string()
  .trim()
  .regex(/^[A-Za-z0-9-]{6,16}$/, "Enter the code from your authenticator app, or a backup code.");

/** Second step of a sign-in. */
export const twoStepSignInSchema = z.object({ code: twoStepCode });

export type SignInDetails = z.infer<typeof signInSchema>;
export type ForgotPasswordDetails = z.infer<typeof forgotPasswordSchema>;
export type RegisterDetails = z.infer<typeof registerSchema>;
export type VerifyEmailDetails = z.infer<typeof verifyEmailSchema>;
export type ResetPasswordDetails = z.infer<typeof resetPasswordSchema>;
export type CodeRecipient = z.infer<typeof codeRecipientSchema>;
export type CodeSignInDetails = z.infer<typeof codeSignInSchema>;
export type TwoStepSignInDetails = z.infer<typeof twoStepSignInSchema>;
