# KYLOOT Repository Split Plan

## Goal

Separate KYLOOT into two independently deployable GitHub repositories while keeping one shared identity and backend:

1. `Open-Star-Labs/kyloot-website` — public marketing website.
2. `Open-Star-Labs/kyloot-app` — authenticated product workspace.
3. One shared backend/authentication service used by both frontends.

This document is a migration plan only. The existing `kyloot` repository remains intact.

## Current source inventory

### Website repository

Move the public marketing experience:

- `app/page.tsx` (public home page)
- `components/site/**` (navigation, hero, features, model showcase, pricing, footer)
- The marketing-required brand assets from `public/**`
- Website-specific metadata, SEO and public legal/content pages when ready

### App repository

Move the product workspace and authentication experience:

- `app/dashboard/**`
- `app/login/**` and `app/signup/**`
- `components/dashboard/**`
- `components/auth/**`
- `lib/api/**`, `lib/models.ts`, and shared utilities actually imported by the app
- App-specific icons/assets and dashboard styling

The app should own account creation and sign-in. The marketing website should link to the app's sign-up and sign-in routes rather than duplicating authentication screens.

## Shared identity and backend

Both frontends must use the same authentication provider and central data service. The backend decision is still pending; do not assume Supabase or Appwrite has been selected.

Required shared capabilities:

- One user identity and session
- Server-side authorization checks
- Central database and file storage
- Server-side storage of provider API keys and platform credentials
- A documented API contract consumed by both frontends

Never place private API keys or service-role credentials in browser code, public environment variables, or Git.

## Domains and navigation

Suggested domain layout (final domains depend on domain ownership and DNS setup):

- `kyloot.com` — marketing website
- `app.kyloot.com` — product application

The website's Sign in / Get started links should open the app's `/login` and `/signup` routes. After successful authentication, the app should route the user to its workspace. Use a secure shared session strategy supported by the selected auth provider; do not pass passwords or long-lived tokens in URL query strings.

## Vercel deployment plan

Create one Vercel project per repository:

- Website project connected to `Open-Star-Labs/kyloot-website`
- App project connected to `Open-Star-Labs/kyloot-app`

Set each project's root directory to the repository root. Configure production domains and environment variables independently. Configure CORS only for the exact website and app origins if browser requests cross origins.

## Migration safeguards

- Keep the original `Open-Star-Labs/kyloot` repository unchanged as the source of truth until both new repositories build successfully.
- Preserve the existing brand work on `brand/kyloot-teal-geist` and the open draft PR #3; do not merge it automatically.
- Do not delete or move original files as part of the initial copy.
- Do not enable production sign-up until a real authentication backend is configured and tested.
- Verify builds, route behavior, mobile layouts, auth redirects, and shared API access before switching domains.

## Current blocker

The connected GitHub actions available to this workspace can inspect and edit repository contents, branches, and pull requests, but do not expose repository creation or repository transfer. Therefore the two destination repositories must first be created by an organization owner in GitHub, or an authorized repository-creation integration must be connected. No destination repository or Vercel project is created by this planning change.

## Next implementation sequence

1. Create the two destination repositories under Open-Star-Labs.
2. Copy the website source and app source into their respective repositories without deleting the original.
3. Resolve app-specific imports, assets, environment variables, and build settings in each repo.
4. Select and configure the shared backend/auth provider.
5. Connect each repository to its own Vercel project.
6. Test sign-up, sign-in, session continuity, and app navigation.
7. Only then decide whether to archive or retain the original combined repository.
