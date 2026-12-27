# ADR-0001: Standalone @plasius/chatbot Package Scope

- Date: 2026-02-11
- Status: Accepted

## Context

This package was previously maintained as a workspace-only module inside
`plasius-ltd-site`. External consumers and remote builds require it to be
installable from npm without monorepo-local links.

## Decision

Move `@plasius/chatbot` to a standalone root package with independent build,
test, governance, CI, and publish workflows.

After a successful usage check, the ready composer accepts a blank draft
unless a request is pending. Submission requires non-whitespace text.
Other states retain their existing restrictions, including a failed usage
check. Host capabilities, authentication and quota decisions still apply.

The backend control `ops.cross-repo-review-remediation.enabled` governs
promotion and adoption of this correction after normal checks. Pause adoption
when disabled or unavailable. Restore the previous validated package pin to
roll back. The component adds no flag lookup or local override.

## Consequences

- The package can be versioned and released independently.
- `plasius-ltd-site` and other repositories can depend on npm-published versions.
- Build and lint rules must no longer rely on monorepo-relative tsconfig paths.
