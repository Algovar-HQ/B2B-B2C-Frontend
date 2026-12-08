# Auth API integration plan

Status (8 December 2026): **connected**, steps 1 to 9 below are built. Step 10, the walk through every flow with a
real account, is left to do. The API is called from the server only, in the folder structure of TanStack Query
projects: `lib/api-client.ts` → `lib/api/<domain>.ts` → actions and services → `hooks/queries/use-<domain>.ts`.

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

## 2. Steps, as built

1. **Env.** `API_BASE_URL` is the live backend in all three env files (no `/api/v1`). A local backend runs on
   `http://localhost:5000`: set it in `.env.development.local`. Restart `npm run dev` after a change.
2. **API client** `src/lib/api-client.ts` (server only): `api.get / post / patch / delete / upload` on
   `API_BASE_URL/api/v1`, the access token from our cookie, the visitor's `User-Agent` and `X-Forwarded-For`, a 60 s
   time-out (the free service sleeps), and `ApiClientError` with the backend's message and its field messages.
   The browser never calls the backend: its CORS does not allow our origin.
3. **Session** `src/lib/session.ts`: access token (until 30 s before it expires), refresh token (7 days) and the name for
   the header, in our own `httpOnly` cookies. `src/proxy.ts` renews an expired access token for `/account` and
   `/api/business-application`, shares one refresh between parallel requests (the backend ends a session whose
   refresh token is used twice), sends visitors from `/account` to `/sign-in?next=` and signed-in people from the
   sign-in pages to `next` or `/account`.
4. **`src/lib/api/auth.ts`, `users.ts`, `companies.ts`, `sellers.ts`**: one object per domain (`authApi`, …), snake_case.
   `src/lib/actions/auth.ts` calls them; `apiFailure(error, fields)` maps the backend's field messages to the form.
   Login with two-step sign-in on answers with a clear error (decision 2).
5. **After sign-in:** `useAfterSignIn()` as the `onSuccess` of `SignInForm`, `CodeSignInForm` and `VerifyEmailForm`:
   on to `?next=` (only a path of this site) or `/account`.
6. **`src/services/account.ts`**: `getProfile()` → `GET /users/me`, `getSessions()` → `GET /auth/sessions`, with
   `sanitize` and `?.`. `profile` and `sessions` are gone from `src/data/account.json`. Without a phone number the
   settings ask for one in the profile instead of a code form.
7. **Header:** the account panel greets the signed-in person and has Sign out; Create account shows to visitors only.
   Both read the name cookie, not the API. The mobile menu does the same (`MobileAccountLinks`).
8. **Settings writes:** profile (`PATCH /users/me`, also renames the header), offers by email (`marketing_opt_in`;
   emails about orders, messages and quotes always come), password, email and phone codes, sign out one device or
   every device. Each calls `refresh()` so the page shows the new data.
9. **Business application:** decision 1 below. Step 2 registers with `account_type`, step 3 verifies the code (the
   session starts) and posts the company with its document to `/api/business-application`, which forwards it as
   multipart to `POST /companies` or `POST /sellers`. A second try after a failed upload skips the used code.
   A visitor who was signed in before the application is asked to sign out first.
10. **To do:** `npm run verify` (ask first), then walk every flow with a real account: register → code → signed in,
    wrong code, send again after 60 s, forgot → reset → sign in, code sign-in by email and by phone, profile, password,
    verification codes, devices, sign out, business application → company pending review, and an expired access token
    (wait 15 minutes) renewed by the proxy.

## 3. Decisions (8 December 2026, owner: "do what you recommend")

1. **Business account creates its own account.** The backend cannot turn a `customer` into a `b2b_buyer`
   (`POST /companies` needs that role), so `/business-account` registers the applicant. UI built:
   - Step 1: company, email, country, phone **and password**. Sends nothing.
   - Step 2: role, numbers, contact person, documents **and terms** → `registerBusinessAccount` →
     `POST /auth/register` with `full_name` = contact person, `terms_accepted`, `marketing_opt_in` = news and
     `account_type`: buy or both → `b2b_buyer`, sell → `seller`.
   - Step 3: code from the email (Send again → `/auth/register/resend`) → `/auth/register/verify`, store the session
     cookies, then create the company with its documents in **one multipart request**: `POST /companies` (buy, both) or
     `POST /sellers` (sell, `store_name` = company too). A Server Action takes only 1 MB, so this part goes from the
     browser to a Route Handler (`src/app/api/business-application/route.ts`) that checks the session and the fields
     with the same schemas and forwards the multipart with the access token. Fields: `legal_name` = company,
     `trade_license_number` = registration number, `tax_id`, `email`, `phone` with the dial code, `country_code`,
     `default_currency_code` from the market (never the BD / BDT defaults of the backend). Proof of registration →
     `trade_license`. Proof of address has no slot in the backend: ask the backend team. Then go to `/account`.
   - A visitor signed in before the application is asked to sign out first: the backend gives a `customer` no way to
     become a business (backend task).
   - Backend tasks: "both" needs a user with both roles (company and seller store); the registered address has no
     field in `POST /companies`.
2. **Two-factor: not built** (P1 in the PRD, and nobody can turn it on from this site). When login answers
   `mfa_required`, `signIn` returns `{ error: "This account uses two-step sign-in, which this site does not offer yet." }`.
3. **Invitations: not built.** Seller staff invitations come with the seller area (`/business`), which is not built;
   platform staff invitations belong to the admin panel, never here.
4. **Missing endpoints: keep the UI, ask the backend** (section 4). Change email and delete account answer "not
   available yet" until then. Offers by email are saved (`marketing_opt_in`).
5. **Locale:** always send `locale: "en"` until the site has other languages.
6. **Company currency:** from the market of its country (`currency` in `src/data/markets.json`), never the backend's
   BDT default.

## 4. Backend requests

The live service runs code that is in no branch of the repository (for example the `documents` module and
multipart on `POST /companies`), so these belong to the backend team, after that code is pushed.

1. **Change email:** `POST /users/me/email` with `new_email` and `current_password` sends a code to the new address;
   `POST /users/me/email/confirm` with `code` switches it. Frontend: `changeEmail` in `src/lib/actions/account.ts`
   and a code step in `EmailForm`.
2. **Delete account:** `DELETE /users/me` with `password`: anonymise the profile, keep the records the law requires,
   revoke every session. Frontend: `removeFromAccount` with `kind: "account"`, then `clearSession()`.
3. **Company fields:** a registered address (as the seller fields `address_line1` … `postal_code`), the contact
   person's job title, and the document types `company_address_proof` and `seller_address_proof`. Frontend: add
   them in `src/app/api/business-application/route.ts`; the form already asks for them.
4. **Buy and sell:** a `b2b_buyer` can not open a seller store, and a signed-in `customer` can not become a
   business. Let one user hold both roles, and let `POST /companies` give a customer the `b2b_buyer` role (then the
   business application needs no sign-out first).
5. **Client address:** `extractRequestClientContext` trusts `x-forwarded-for` from any caller, so a caller can fake the
   IP that sessions and rate limits use. Set Express `trust proxy` for Render and read `req.ip`.
