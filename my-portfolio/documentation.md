# System Users — Canonical staff user administration

## Frontend API guide

## Important: current capability

This document covers the frontend API boundary for **System Users — Canonical staff user administration**. The current application **does not yet expose APIs for creating, viewing, editing, deleting, or assigning roles to system users**. There is no `User` model in Prisma and no `/api/users` route. Do not build a user-administration screen against assumed endpoints: requests such as `PATCH /api/users/:id` will return `404`.

The only system-user-related API in this codebase is the NextAuth authentication API under `/api/auth/*`. It signs a person in with GitHub so they can access the private analytics area. GitHub, not this application, owns the user profile and account changes.

This guide documents the API that exists today and makes the boundary clear for the frontend engineer.

## What the frontend should build today

| Need | Use this | Result |
| --- | --- | --- |
| Show available sign-in methods | `GET /api/auth/providers` | Returns GitHub when GitHub OAuth is configured. |
| Start sign-in | `signIn("github")` from `next-auth/react` | Redirects the browser to GitHub. |
| Find the signed-in user/session | `useSession()` from `next-auth/react` or `GET /api/auth/session` | Gives the current browser session, if any. |
| Sign out | `signOut()` from `next-auth/react` | Clears the session and redirects by default. |
| Edit a profile, reset a password, disable a user, or manage roles | Not available | Direct the user to GitHub or wait for a backend user-management feature. |

Prefer the `next-auth/react` helpers for browser UI. They obtain CSRF protection and handle redirects for you. Use raw endpoints only when you have a specific integration need.

## Authentication flow

```text
Frontend sign-in button
        |
        | signIn("github")
        v
/api/auth/signin/github  --->  GitHub authorization page
                                      |
                                      | successful authorization
                                      v
                            /api/auth/callback/github
                                      |
                                      v
                         signed session cookie in browser
                                      |
                                      v
                              /analytics is allowed
```

The middleware protects only `/analytics` (and its nested routes). An unauthenticated visitor is sent to `/api/auth/signin`, which is the custom sign-in page.

## API reference

All routes below are provided by the NextAuth catch-all handler at `app/api/auth/[...nextauth]/route.ts`. They use the same site origin, for example `http://localhost:3000` in local development. They are not custom REST endpoints and are not versioned.

### `GET /api/auth/providers`

Returns the providers that are currently safe to show in the browser.

**When to call it:** on the sign-in page before rendering provider buttons. The existing page already does this through `getProviders()`.

**Successful response example**

```json
{
  "github": {
    "id": "github",
    "name": "GitHub",
    "type": "oauth",
    "signinUrl": "http://localhost:3000/api/auth/signin/github",
    "callbackUrl": "http://localhost:3000/api/auth/callback/github"
  }
}
```

**No configured provider:** the response may be an empty object. In this project that happens when either `GITHUB_ID` or `GITHUB_SECRET` is missing. Show a clear unavailable message rather than an empty sign-in button area.

### `GET /api/auth/session`

Returns the current browser session or an empty value when the visitor is not authenticated.

**When to call it:** normally do not call it manually; use `useSession()` or `SessionProvider` from `next-auth/react`.

**Typical authenticated response shape**

```json
{
  "user": {
    "name": "Example User",
    "email": "user@example.com",
    "image": "https://..."
  },
  "expires": "2026-10-05T12:34:56.000Z"
}
```

Treat `name`, `email`, and `image` as optional display data. Do not use them for authorization or expect a role, database ID, or editable profile fields: the current session does not define those fields.

### `GET /api/auth/csrf`

Returns a CSRF token required when manually submitting NextAuth form actions, such as a raw sign-out request.

**Frontend recommendation:** do not fetch or send this yourself for normal UI. `signIn()` and `signOut()` manage it.

### `GET` or `POST /api/auth/signin/github`

Begins GitHub OAuth authentication. A browser redirect is expected; this is not a JSON API for `fetch`.

**Recommended implementation**

```tsx
import { signIn } from "next-auth/react";

<button onClick={() => signIn("github", { callbackUrl: "/analytics" })}>
  Sign in with GitHub
</button>
```

`callbackUrl` is optional. If omitted, NextAuth chooses its default redirect behavior. Only pass application-controlled, relative paths such as `/analytics`.

### `GET` or `POST /api/auth/callback/github`

OAuth callback endpoint used by GitHub after authorization. The frontend should never call this endpoint directly. NextAuth verifies the OAuth response and creates the signed session.

### `POST /api/auth/signout`

Ends the current session. It requires CSRF protection when called as a raw request.

**Recommended implementation**

```tsx
import { signOut } from "next-auth/react";

<button onClick={() => signOut({ callbackUrl: "/" })}>Sign out</button>
```

### `GET /api/auth/signin`

This project supplies a custom sign-in screen at this path. It fetches the configured providers and renders one button for each. It is a page for people, not an endpoint that should be fetched as JSON.

## Frontend states to handle

| State | What to show | User action |
| --- | --- | --- |
| Loading providers | Short loading state | Wait; do not render a disabled GitHub flow as successful. |
| GitHub available | “Sign in with GitHub” | Start OAuth with `signIn("github")`. |
| No providers available | Configuration/unavailable message | Ask an administrator to configure GitHub OAuth. |
| Unauthenticated on `/analytics` | Redirected sign-in screen | Sign in, then return to analytics. |
| Authenticated | Protected analytics content and optional sign-out control | Continue or sign out. |
| OAuth denied/failed | Friendly error and retry option | Retry sign-in; do not claim an account was changed. |

## User stories and acceptance criteria

### Sign in to private analytics

**As an authorized analytics viewer, I want to sign in with my GitHub account so that I can access `/analytics`.**

- The sign-in page requests the configured providers.
- When GitHub is available, it displays a GitHub sign-in button.
- Selecting it sends the visitor through GitHub authorization.
- After a successful callback, the visitor can view `/analytics`.

### Prevent anonymous access

**As a site owner, I want unauthenticated visitors kept out of analytics so that private dashboard content is protected.**

- Visiting `/analytics` without a session redirects to `/api/auth/signin`.
- The frontend does not render protected dashboard data before authentication is resolved.

### Sign out safely

**As a signed-in viewer, I want to sign out so that another person using my browser cannot reuse my session.**

- The UI invokes `signOut()` rather than a handcrafted request.
- After sign-out, the user returns to the selected safe route (for example `/`).
- A later visit to `/analytics` requires sign-in again.

### Explain unavailable sign-in

**As a visitor, I want a clear explanation when sign-in is not configured so that I know the problem is not my account.**

- If `/api/auth/providers` has no GitHub provider, show an unavailable message.
- Do not show user-management controls, password reset, or profile-edit controls; none are supported by this application.

### Future: administer system users (not implemented)

**As an administrator, I want to manage system users so that I can control access.**

This is a product requirement for a future backend feature, not a capability of the current API. It needs a user data model, authorization/roles, protected CRUD endpoints, audit logging, validation, and tests before a frontend can implement it safely.

## Important limitations and integration rules

- GitHub OAuth is enabled only when both `GITHUB_ID` and `GITHUB_SECRET` are set on the server. These secrets must never appear in frontend code.
- `NEXTAUTH_URL` and `NEXTAUTH_SECRET` are required for reliable deployed authentication. `NEXTAUTH_SECRET` must remain server-only.
- The app currently has no credentials/password provider. Do not create “email/password,” password-reset, or account-registration UI.
- The Prisma schema currently contains only a `Message` model. Authentication is not persisting application-managed user records through a Prisma adapter.
- No roles, permissions, account status, user list, profile update, or user deletion endpoint exists.
- A successful GitHub login proves authentication for the current session; it does not establish application-level authorization roles.

## Source of truth in this repository

| Concern | File |
| --- | --- |
| GitHub provider configuration | `lib/auth.ts` |
| NextAuth route handler | `app/api/auth/[...nextauth]/route.ts` |
| Sign-in UI | `app/api/auth/signin/page.tsx` |
| `/analytics` protection | `middleware.ts` |
| Database models | `prisma/schema.prisma` |
| Required environment variable examples | `.env.example` |

When user-management APIs are added, update this document in the same change with each endpoint’s method, URL, request schema, response schema, authorization rule, errors, and an end-to-end frontend example.
