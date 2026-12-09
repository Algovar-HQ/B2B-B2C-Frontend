# Auth API integration plan

Status: **UI ready, API not connected.** Every auth form checks its input and answers "not available yet".
Do not start a step until the owner says so.

Backend: `B2B-B2C-Backend` (NestJS). Live: `https://b2b-b2c-backend.onrender.com`, prefix `/api/v1`,
Swagger at `/docs`, OpenAPI JSON at `/docs-json`. All JSON is **snake_case**.

## 1. Auth endpoints and where the UI is

| Endpoint | Auth | Body → answer | UI (route / component) | Action → hook |
| --- | --- | --- | --- | --- |
| `POST /auth/register` | public, 10/min | `email, password, full_name, phone?, locale, account_type, marketing_opt_in, terms_accepted, referral_code?` → `{ message, email, expires_in_seconds }` | `/register` `RegisterForm` (name, email, phone, password, referral code, news, terms; `account_type: customer`; an empty phone or referral code is left out of the body) → goes to `/register/verify?email=` | `register` → `useRegister` |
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
| `GET /users/me` · `PATCH /users/me` | bearer | profile: `full_name, phone, avatar_url, locale, country_code, phone_country_code, timezone, marketing_opt_in`; answer also has `email_verified_at, phone_verified_at, mfa_enabled, roles, permissions` | `getProfile()`, `ProfileForm` (name, phone, country, country of the phone number, time zone; an empty choice is sent as `null`), `NotificationsForm` (offers) | `saveProfile` |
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
   `emailVerified` / `phoneVerified` booleans, `is_current` to `current`, `country_code`, `phone_country_code` and
   `timezone` to `country`, `phoneCountry` and `timeZone`, and pass `marketing_opt_in` to `NotificationsForm` as the
   start value of offers. Remove `profile` and `sessions` from
   `src/data/account.json`.
7. **Header and account panel:** read the session on the server (`getProfile()` in `<Suspense>`); show the name and Sign out
   instead of Sign in / Create account when signed in.
8. **Settings writes:** `saveProfile` → `PATCH /users/me`, `changePassword`, `verifyContact`, `requestContactCode`,
   `removeFromAccount` for `session` / `allSessions`, each followed by `updateTag` of the account data. After logout,
   logout-all, password change or reset, delete our cookies.
9. **Business application:** as in decision 1 below.
10. **Verify** with `npm run verify` (ask first) and walk every flow against the live API: register → code → signed in,
    wrong code, resend after 60 s, forgot → reset → sign in, code sign-in by email, sessions list and sign out, business
    application → code → company pending review.

## 3. Decisions (8 December 2026, owner: "do what you recommend")

1. **Business account creates its own account.** The backend cannot turn a `customer` into a `b2b_buyer`
   (`POST /companies` needs that role), so `/business-account` registers the applicant. UI built:
   - Step 1: company, email, country, phone **and password**. Sends nothing.
   - Step 2: role, numbers, contact person, documents **and terms** → `registerBusinessAccount` →
     `POST /auth/register` with `full_name` = contact person, `terms_accepted`, `marketing_opt_in` = news and
     `account_type`: buy or both → `b2b_buyer`, sell → `seller`.
   - Step 3: code from the email (Send again → `/auth/register/resend`) → `/auth/register/verify`, store the session
     cookies, then create the company with its documents in **one multipart request**: `POST /companies` (buy, both) or
     `POST /sellers` (sell, `store_name` = company too). A Server Action takes only 1 MB, so this part goes through the new
     API mechanism (owner's decision, 9 December 2026: no Route Handler in `src/app/api/`) that checks the session and the fields
     with the same schemas and forwards the multipart with the access token. Fields: `legal_name` = company,
     `trade_license_number` = registration number, `tax_id`, `email`, `phone` with the dial code, `country_code`,
     `default_currency_code` from the market (never the BD / BDT defaults of the backend). Proof of registration →
     `trade_license`. Proof of address has no slot in the backend: ask the backend team. Then go to `/account`.
   - A signed-in applicant skips the password and the code (integration step: pass `signedIn` to the view).
   - Backend tasks: "both" needs a user with both roles (company and seller store); the registered address has no
     field in `POST /companies`.
2. **Two-factor: not built** (P1 in the PRD, and nobody can turn it on from this site). At integration, when login answers
   `mfa_required`, `signIn` returns `{ error: "This account uses two-step sign-in, which this site does not offer yet." }`.
3. **Invitations: not built.** Seller staff invitations come with the seller area (`/business`), which is not built;
   platform staff invitations belong to the admin panel, never here.
4. **Missing endpoints: keep the UI, ask the backend.** Change email, delete account and notification settings other than
   offers keep answering "not available yet" until the backend adds them. Offers by email = `marketing_opt_in` in
   `PATCH /users/me`.
5. **Locale:** always send `locale: "en"` until the site has other languages.
6. **Backend task:** `extractRequestClientContext` trusts `x-forwarded-for` from any caller, so a caller can fake the IP
   that sessions and rate limits use. Set Express `trust proxy` for Render and read `req.ip` instead.
