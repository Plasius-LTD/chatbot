# ADR-0003: Dual ESM and CJS Runtime Compatibility

- Date: 2026-03-01
- Status: Accepted

## Context

`@plasius/chatbot` publishes dual ESM and CJS entry points. This package currently emits CJS output under `dist-cjs/*.js` while the repository root uses `type: module`. Without an explicit CommonJS boundary for `dist-cjs`, Node can interpret those files as ESM and fail at runtime for `require(...)` consumers.

## Decision

Keep dual output and enforce a runtime-compatible CJS boundary by:

- generating `dist-cjs/package.json` with `{ "type": "commonjs" }` as part of `build:cjs`;
- validating this metadata in `pack:check`;
- ensuring the packed artifact includes `dist-cjs/package.json`.

## Consequences

- Node CommonJS consumers can reliably load `@plasius/chatbot` via `require(...)`.
- ESM consumers remain unchanged.
- CD publish checks fail fast if CJS runtime compatibility metadata is missing.

## Native Node stylesheet resolution (#47)

A CommonJS package boundary alone does not teach Node to load CSS. Both
package scopes use the same private stylesheet specifier. Browser and module
conditions precede Node so CSS-aware browser and server bundles can keep
their existing CSS Modules transformation. The default also uses CSS.
Plain Node selects a typed map of the stylesheet's original class names.
A regression test compares that map with the stylesheet and exercises both
public entries in new Node processes. No loader, global hook or DOM is needed.

Native rendering emits markup only. A hydrating client that hashes class
names requires the same CSS transform in its server bundle. Keep direct
native rendering for hosts using the original class names. No public export
or consumer-side shim is added.

The governed backend control `platform.public-artifact-integrity.enabled`
governs adoption of validated releases only. Disabled or unavailable state
keeps containment. Roll back to a verified compatible artifact. Import and
integrity checks always apply, with no new entitlement or environment flag.
