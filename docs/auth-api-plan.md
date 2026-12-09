# Auth API integration plan

Status: **the auth pages, account settings and the business application call the backend** (9 December 2026); the rest
of the account area does not yet.
Do not start a step until the owner says so.

Backend: `B2B-B2C-Backend` (NestJS). Live: `https://b2b-b2c-backend.onrender.com`, prefix `/api/v1`,
Swagger at `/docs`, OpenAPI JSON at `/docs-json`. All JSON is **snake_case**.

## 1. Auth endpoints and where the UI is

| Endpoint | Auth | Body → answer | UI (route / component) | Endpoint function → hook |
| --- | --- | --- | --- | --- |
| `POST /auth/register` | public, 10/min | `email, password, full_name, phone?, locale, account_type, marketing_opt_in, terms_accepted, referral_code?` → `{ message, email, expires_in_seconds }` | `/register` `RegisterForm` (name, email, phone, password, referral code, news, terms; `account_type: customer`; an empty phone or referral code is left out of the body) → goes to `/register/verify?email=` | `authApi.register` → `useRegister` |
| `POST /auth/register/verify` | public, 15/min | `email, code` → `AuthResponse` (user + tokens) | `/register/verify` `VerifyEmailForm` | `authApi.verifyRegistration` → `useVerifyEmail` |
| `POST /auth/register/resend` | public, 5/min | `email` → pending answer | Send again on `/register/verify` | `authApi.resendRegistrationCode` → `useResendRegistrationCode` |
| `POST /auth/login` | public, 15/min | `email, password` → `AuthResponse`, or `mfa_required + mfa_token` | `/sign-in` `SignInForm`, `SignInPrompt` | `authApi.login` → `useSignIn` |
| `POST /auth/otp/request` | public, 10/min | `channel (email/phone), purpose (login/register), identifier` → `{ expires_in_seconds }` | Send code on `/sign-in/code` | `authApi.requestCode` → `useRequestSignInCode` |
| `POST /auth/otp/verify` | public, 15/min | same + `code` → `AuthResponse` | `/sign-in/code` `CodeSignInForm` | `authApi.verifyCode` → `useSignInWithCode` |
| `POST /auth/password/forgot` | public, 8/min | `email` → `{ expires_in_seconds }` | `/forgot-password` → goes to `/reset-password?email=`; Send again there | `authApi.forgotPassword` → `useRequestPasswordReset` |
| `POST /auth/password/reset` | public, 10/min | `email, code, new_password` → `{ success, message }`, all sessions revoked | `/reset-password` `ResetPasswordForm` → goes to `/sign-in` | `authApi.resetPassword` → `useResetPassword` |
| `POST /auth/password/change` | bearer | `current_password, new_password` → other sessions revoked | `/account/settings` `PasswordForm` | `authApi.changePassword` → `useChangePassword` |
| `POST /auth/verify-email/request` · `/confirm` | bearer | – · `code` | Email panel, `ContactPanel` + `ContactCodeForm` | `authApi.requestContactCode` / `confirmContact` → `useRequestContactCode` / `useVerifyContact` (`contact: "email"`) |
| `POST /auth/verify-phone/request` · `/confirm` | bearer | – · `code` | Phone number panel, same components | same, `contact: "phone"` |
| `POST /auth/refresh` | public, 30/min | `refresh_token` → new pair (rotation, reuse detection) | `api-client.ts`, on `TOKEN_EXPIRED` | – |
| `POST /auth/logout` | bearer | `refresh_token?` | Sign out in `AccountNav` | `authApi.logout` → `useSignOut` |
| `POST /auth/logout-all` | bearer | – | Sign out everywhere, `SessionList` | `authApi.logoutAll` → `useSignOutEverywhere` |
| `GET /auth/sessions` | bearer | → `[{ id, ip_address, user_agent, last_used_at, expires_at, created_at, is_current }]` | Signed-in devices, `SessionList` | `authApi.sessions` → `useSessions` |
| `DELETE /auth/sessions/:id` | bearer | – | Sign out per device | `authApi.revokeSession` → `useRevokeSession` |
| `GET /users/me` · `PATCH /users/me` | bearer | profile: `full_name, phone, avatar_url, locale, country_code, phone_country_code, timezone, marketing_opt_in`; answer also has `email_verified_at, phone_verified_at, mfa_enabled, roles, permissions` | `AccountSettings`, `ProfileForm` (name, phone, country, country of the phone number, time zone; an empty choice is sent as `null`), `NotificationsForm` (offers) | `usersApi.me` / `updateMe` → `useProfile`, `useSaveProfile`, `useSaveNotifications` |
| `POST /auth/mfa/verify` | public, 10/min | `mfa_token, code` (app code or backup code) → `AuthResponse` | Second step of `SignInForm` and `CodeSignInForm`: `TwoStepForm` | `authApi.verifyTwoStep` → `useVerifyTwoStep` |
| `POST /auth/mfa/setup` · `enable` · `disable` | bearer | – → `secret, otpauth_uri` · `code` (6 digits) → `backup_codes` · `code, password` | Two-step sign-in, `TwoStepPanel` (QR code and key, backup codes shown once, turn off) | `authApi.setUpTwoStep` / `enableTwoStep` / `disableTwoStep` → `useSetUpTwoStep` / `useTurnOnTwoStep` / `useTurnOffTwoStep` |

`AuthResponse` = `{ user: UserProfile | null, tokens: { access_token, refresh_token, token_type, expires_in } | null, mfa_required?, mfa_token? }`.
Access token lives 15 minutes, refresh token 7 days. A code lives 300 seconds; the backend waits 60 seconds
between sends (the `code` field waits the same).

Error answer of every endpoint:
`{ success: false, status_code, error: { code, message, details?: [{ field, message, code }] }, path, request_id }`.

## 2. Step by step

How the browser calls the backend: "Data & API" in `AGENTS.md`. Each step is one change that works on its own.
Check it in the browser before the next.

1. **Done (9 December 2026):** `NEXT_PUBLIC_API_BASE_URL` (live backend in `.env.staging` and `.env.production`,
   `http://localhost:8000` for development; override it in `.env.development.local`), the client `src/lib/api-client.ts`,
   `src/lib/api/auth.ts` and `src/hooks/queries/use-auth.ts`. The auth pages above call the backend; after sign-in,
   code sign-in or the registration code the access token is kept in `localStorage` and the page goes to `/account`.
   Sign out and a password reset end it.
2. **Backend task:** add the site's origins (`http://localhost:6001` and the staging and production sites) to
   `CORS_ORIGINS`, or the browser blocks every call.
3. **Done (9 December 2026): refresh.** The refresh token is kept too; on `TOKEN_EXPIRED` `api-client.ts` calls
   `/auth/refresh` with it in the body, one call at a time, and sends the request again; when that fails the session ends.
   The backend's refresh cookie does not help: it is set on the backend's domain with `sameSite: lax`, so a call from the
   site never sends it.
4. **Done (9 December 2026): signed-in state in the header.** `useProfile()` gives the greeting and Sign out in the
   account panel and the mobile menu, and hides Create account. `RequireSignIn` sends visitors from `/account` to
   `/sign-in?next=<path>`; sign-in and code sign-in go back to `next` when it is a path of this site.
5. **Done (9 December 2026): account settings.** Profile, email and phone codes, password, signed-in devices, sign out
   everywhere and offers load and save in the browser (`src/lib/api/users.ts`, `src/lib/api/auth.ts`,
   `src/hooks/queries/use-account.ts`). Left: Change email and Delete account (no endpoint: ask the backend team), and
   the overview and the tax form show the profile from the backend too; orders, messages, quotes, addresses,
   payments, coupons and tax IDs have no endpoint and still read `src/data/`.
6. **Done (9 December 2026): business application and business status**, as in decision 1 below.
7. **Verify** with `npm run verify` (ask first) and walk every flow against the live API: register → code → signed in,
   wrong code, resend after 60 s, forgot → reset → sign in, code sign-in by email, sign out, business
   application → code → company pending review.

## 3. Decisions (8 December 2026, owner: "do what you recommend")

1. **Business account creates its own account.** The backend cannot turn a `customer` into a `b2b_buyer`
   (`POST /companies` needs that role), so `/business-account` registers the applicant. Built (9 December 2026), in
   `src/hooks/queries/use-business-account.ts` with `src/lib/api/companies.ts` and `src/lib/api/sellers.ts`:
   - Step 1: company, email, country, phone **and password**. Sends nothing.
   - Step 2: role, numbers, address, contact person, documents **and terms** → `POST /auth/register` with `full_name` =
     contact person, `phone` = dial code and digits, `marketing_opt_in` = news, `account_type`: buy or both → `b2b_buyer`,
     sell → `seller`.
   - Step 3: code (Send again → `/auth/register/resend`) → `/auth/register/verify`, keep the session, then
     `POST /companies` (buy, both) or `POST /sellers` (sell; `store_name` = company, `store_slug` from it, a few letters
     added when taken, `address_line1` = address), with `legal_name`, `trade_license_number`, `tax_id`, `email`, `phone`,
     `country_code` and `default_currency_code` from the market (`currency` in `src/data/markets.json`; never the BD /
     BDT defaults of the backend). A new store goes to review by itself. When the creation fails after the code, the
     next try skips the code. Then `/account/settings`.
   - A signed-in business account without its company or store finishes in two steps: no password, no code. A signed-in
     customer is asked to sign out and apply with another email. One that has its business is sent to the settings.
   - Account settings, `BusinessPanel`: the review (`GET /companies/me` or `/sellers/mine`; under review, approved,
     rejected with the reason; a rejected store can be sent again, `POST /sellers/:id/verifications`) and the details
     (`PATCH /companies/:id` or `/sellers/:id`, with the currency and the time zone). An approved company that buys
     without tax shows its exemption (`is_tax_exempt`, `tax_exempt_reference`, `tax_exempt_until`; the review sets them).
   - Backend tasks: an upload for the proofs of registration and address (the form asks for them but sends nothing);
     "both" needs a user with both roles (it creates a company only now); `POST /companies` has no address and no job title;
     a rejected company cannot be sent for review again.
2. **Two-step sign-in: built on the owner's request** (9 December 2026; P1 in the PRD). When a sign-in answers
   `mfa_required`, the hook answers `{ mfaToken }` and the form asks for the code of the authenticator app or a backup code.
   Not used: `avatar_url` (no upload endpoint) and `default_locale` / `locale` (always `"en"`, see 5).
3. **Invitations: not built.** Seller staff invitations come with the seller area (`/business`), which is not built;
   platform staff invitations belong to the admin panel, never here.
4. **Missing endpoints: keep the UI, ask the backend.** Change email, delete account and notification settings other than
   offers keep answering "not available yet" until the backend adds them. Offers by email = `marketing_opt_in` in
   `PATCH /users/me`.
5. **Locale:** always send `locale: "en"` until the site has other languages.
6. **Backend task:** `extractRequestClientContext` trusts `x-forwarded-for` from any caller, so a caller can fake the IP
   that sessions and rate limits use. Set Express `trust proxy` for Render and read `req.ip` instead.
