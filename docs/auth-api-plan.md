# Auth API integration plan

Status: **UI ready, API not connected.** Every auth form checks its input and answers "not available yet".
Do not start a step until the owner says so.

Backend: `B2B-B2C-Backend` (NestJS). Live: `https://b2b-b2c-backend.onrender.com`, prefix `/api/v1`,
Swagger at `/docs`, OpenAPI JSON at `/docs-json`. All JSON is **snake_case**.

## 1. Auth endpoints and where the UI is

| Endpoint | Auth | Body → answer | UI (route / component) | Action → hook |
| --- | --- | --- | --- | --- |
| `POST /auth/register` | public, 10/min | `email, password, full_name, phone?, locale, account_type, marketing_opt_in, terms_accepted, referral_code?` → `{ message, email, expires_in_seconds }` | `/register` `RegisterForm` → goes to `/register/verify?email=` | `register` → `useRegister` |
| `POST /auth/register/verify` | public, 15/min | `email, code` → `AuthResponse` (user + tokens) | `/register/verify` `VerifyEmailForm` | `verifyEmail` → `useVerifyEmail` |
| `POST /auth/register/resend` | public, 5/min | `email` → pending answer | Send again on `/register/verify` | `resendRegistrationCode` → `useResendRegistrationCode` |
| `POST /auth/login` | public, 15/min | `email, password` → `AuthResponse`, or `mfa_required + mfa_token` | `/sign-in` `SignInForm`, `SignInPrompt` | `signIn` → `useSignIn` |
| `POST /auth/otp/request` | public, 10/min | `channel (email/phone), purpose (login/register), identifier` → `{ expires_in_seconds }` | Send code on `/sign-in/code` | `requestSignInCode` → `useRequestSignInCode` |
| `POST /auth/otp/verify` | public, 15/min | same + `code` → `AuthResponse` | `/sign-in/code` `CodeSignInForm` | `signInWithCode` → `useSignInWithCode` |
| `POST /auth/password/forgot` | public, 8/min | `email` → `{ expires_in_seconds }` | `/forgot-password` → goes to `/reset-password?email=`; Send again there | `requestPasswordReset` → `useRequestPasswordReset` |
| `POST /auth/password/reset` | public, 10/min | `email, code, new_password` → `{ success, message }`, all sessions revoked | `/reset-password` `ResetPasswordForm` → goes to `/sign-in` | `resetPassword` → `useResetPassword` |
| `POST /auth/password/change` | bearer | `current_password, new_password` → other sessions revoked | `/account/settings` `PasswordForm` | `changePassword` → `useChangePassword` |
| `POST /auth/verify-email/request` · `/confirm` | bearer | – · `code` | Email panel, `ContactPanel` + `ContactCodeForm` | `requestContactCode` / `verifyContact` (`contact: "email"`) |
| `POST /auth/verify-phone/request` · `/confirm` | bearer | – · `code` | Phone number panel, same components | same, `contact: "phone"` |
| `POST /auth/refresh` | public, 30/min | `refresh_token` → new pair (rotation, reuse detection) | none: `proxy.ts` (step 3) | – |
| `POST /auth/logout` | bearer | `refresh_token?` | Sign out in `AccountNav` | `signOut` → `useSignOut` |
| `POST /auth/logout-all` | bearer | – | Sign out everywhere, `SessionList` | `removeFromAccount({ kind: "allSessions" })` |
| `GET /auth/sessions` | bearer | → `[{ id, ip_address, user_agent, last_used_at, expires_at, created_at, is_current }]` | Signed-in devices, `SessionList` (`getSessions()`) | – |
| `DELETE /auth/sessions/:id` | bearer | – | Sign out per device | `removeFromAccount({ kind: "session", id })` |
| `GET /users/me` · `PATCH /users/me` | bearer | profile: `full_name, phone, avatar_url, locale, country_code, phone_country_code, timezone, marketing_opt_in`; answer also has `email_verified_at, phone_verified_at, mfa_enabled, roles, permissions` | `getProfile()`, `ProfileForm`, `NotificationsForm` (offers) | `saveProfile` |
| `POST /auth/mfa/setup` · `enable` · `disable` · `verify` | bearer / public | TOTP two-factor | **not built** (P1 in the PRD) | – |

`AuthResponse` = `{ user: UserProfile | null, tokens: { access_token, refresh_token, token_type, expires_in } | null, mfa_required?, mfa_token? }`.
Access token lives 15 minutes, refresh token 7 days. A code lives 300 seconds; the backend waits 60 seconds
between sends (the `code` field waits the same).

Error answer of every endpoint:
`{ success: false, status_code, error: { code, message, details?: [{ field, message, code }] }, path, request_id }`.

## 2. Step by step

Each step is one change that works on its own. Check it in the browser before the next.

1. **Env.** Set `API_BASE_URL` to the live backend in `.env.staging` and `.env.production`
   (`https://b2b-b2c-backend.onrender.com`); keep `http://localhost:8000` for development or override in
   `.env.development.local`. The prefix `/api/v1` goes in `lib/api`, not in the env value.
2. **API client** `src/lib/api/client.ts` (`import "server-only"`):
   - `apiFetch(path, { method, body, token })` on `apiBaseUrl + "/api/v1"`, JSON both ways.
   - Turns camelCase input into snake_case and the answer back.
   - Forwards the visitor's `user-agent` and `x-forwarded-for` from `headers()`, so sessions show the right device and IP.
   - A failed answer becomes one result: `message` → `{ error }`, `details[].field` (snake_case, mapped to our field
     names) → `{ fieldErrors }`, 429 → "Too many tries. Wait a minute.", network error or 5xx → general error.
   - A time-out of about 60 s: the free Render service sleeps and the first request is slow.
3. **Session cookies** `src/lib/session.ts` (`server-only`): after login, verify or code sign-in, store
   `access_token` and `refresh_token` in our own `httpOnly`, `secure`, `sameSite: "lax"` cookies (`cookieOptions`).
   The backend's own refresh cookie is set on its domain and never reaches the browser, because only our server calls it.
   `proxy.ts`: when the access token is missing or expired and a refresh token exists, call `/auth/refresh`, write both new
   cookies on the response; on 401 delete both. Pages under `/account` (and later `/business`) without a session go to
   `/sign-in?next=<path>`.
4. **`src/lib/api/auth.ts`**: one function per endpoint of the table. Replace each stub in `src/lib/actions/auth.ts` with
   the call; validate with the same schema first (already done). Success answers: register and forgot password `{}` (the
   next page says where the code went), verify / sign-in `{}` then navigate, reset `{ message: "Password changed. Sign in
   with the new one." }`.
5. **Navigation after sign-in:** `SignInForm`, `CodeSignInForm`, `VerifyEmailForm`: `onSuccess` → `router.push(next ?? "/account")`
   and `router.refresh()`; read `next` from the URL and only accept paths that start with `/`.
6. **`src/services/account.ts`**: `getProfile()` and `getSessions()` call `GET /users/me` and `GET /auth/sessions`
   with the access token, `sanitize` + `?.` on every field. Map `email_verified_at` / `phone_verified_at` to the
   `emailVerified` / `phoneVerified` booleans and `is_current` to `current`. Remove `profile` and `sessions` from
   `src/data/account.json`.
7. **Header and account panel:** read the session on the server (`getProfile()` in `<Suspense>`); show the name and Sign out
   instead of Sign in / Create account when signed in.
8. **Settings writes:** `saveProfile` → `PATCH /users/me`, `changePassword`, `verifyContact`, `requestContactCode`,
   `removeFromAccount` for `session` / `allSessions`, each followed by `updateTag` of the account data. After logout,
   logout-all, password change or reset, delete our cookies.
9. **Verify** with `npm run verify` (ask first) and walk every flow against the live API: register → code → signed in,
   wrong code, resend after 60 s, forgot → reset → sign in, code sign-in by email, sessions list and sign out.

## 3. Open questions for the owner

1. **Business account.** The backend makes a company in two steps: register with `account_type: "b2b_buyer"` (or
   `"seller"`), verify the code, then `POST /companies` (or `POST /sellers`) **signed in**, with documents as
   multipart. Our `/business-account` form is for a visitor without an account and asks buy / sell / both. Should it
   first create the account (step 1 = register + code), or require sign-in?
2. **Two-factor (MFA).** It is P1 in the PRD, so no UI. A user with MFA on gets `mfa_required` at login and cannot sign in
   until `/sign-in/verify` exists. Build it now?
3. **Seller staff invitations** (`/sellers/invitations/preview` and `/onboard`, also for platform staff): selling is
   "ask first" and staff tools are not part of this repo. Build the invitation page for seller staff?
4. **Missing in the backend:** change email (`EmailForm`), delete account (`RemoveButton kind="account"`), and
   notification settings other than `marketing_opt_in`. Remove these forms or ask the backend team for endpoints?
5. **Locale:** the backend takes only `en` and `bn`. The market is global; the frontend sends `en` until told otherwise.
6. **Backend note:** `extractRequestClientContext` trusts `x-forwarded-for` from any caller, so a client can fake the IP that
   sessions and rate limits use. Fine behind Render's proxy only if Express `trust proxy` is set; worth a backend check.
