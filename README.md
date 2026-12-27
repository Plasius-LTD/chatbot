# @plasius/chatbot

[![npm version](https://img.shields.io/npm/v/@plasius/chatbot.svg)](https://www.npmjs.com/package/@plasius/chatbot)
[![Build Status](https://img.shields.io/github/actions/workflow/status/Plasius-LTD/chatbot/ci.yml?branch=main&label=build&style=flat)](https://github.com/Plasius-LTD/chatbot/actions/workflows/ci.yml)
[![coverage](https://img.shields.io/codecov/c/github/Plasius-LTD/chatbot)](https://codecov.io/gh/Plasius-LTD/chatbot)
[![License](https://img.shields.io/github/license/Plasius-LTD/chatbot)](./LICENSE)
[![Code of Conduct](https://img.shields.io/badge/code%20of%20conduct-yes-blue.svg)](./CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security%20policy-yes-orange.svg)](./SECURITY.md)
[![Changelog](https://img.shields.io/badge/changelog-md-blue.svg)](./CHANGELOG.md)

Public package for chatbot UI/state integrations used in Plasius applications.


## Install

```bash
npm install @plasius/chatbot
```

## Module formats

Both `import { ChatBot } from "@plasius/chatbot"` and
`const { ChatBot } = require("@plasius/chatbot")` use the public package root.

| Host | Style resolution |
| --- | --- |
| Plain Node 24+, ESM or CommonJS | Uses the stylesheet's original class names for server markup. No CSS loader or hook is required. Node does not inject styles. |
| CSS Modules web bundler | Resolve package imports with the `browser`, `module` or default condition. Each format loads its original CSS Module. |
| Hydrated server rendering | Bundle the component on both sides with matching CSS Modules settings. Use the stylesheet condition on both builds when the client generates scoped names. |

For example, Vite SSR can bundle the package with
`ssr.noExternal: ["@plasius/chatbot"]` and the `module` condition. Avoid
pairing unbundled Node markup with differently hashed browser classes. A
server using local selector names must deliver CSS with matching names.

## Usage

```ts
import { ChatBot } from "@plasius/chatbot";
```

### Keyboard input

When usage permits a message, Tab focuses the empty composer. Type a draft
and press Enter or select Send. Blank or whitespace-only drafts cannot be
sent. The field stays disabled while checking access or sending, when signed
out, and when the quota is exhausted. After a reply, you can start another
draft if quota remains.

### Translations

The chatbot ships `en-GB` UI and client-error defaults resolved through
`@plasius/translations`. `title` and `placeholder` remain direct component
overrides; pass `translate` when a host application wants to resolve the stable
chatbot keys with its own locale bundle.

```tsx
import { ChatBot, type ChatbotTranslate } from "@plasius/chatbot";

const translate: ChatbotTranslate = (key, args) => i18n.t(key, args);

<ChatBot
  endpoint="/ai/chatbot"
  title="Support"
  placeholder="Ask a question"
  translate={translate}
/>;
```

## Development

```bash
npm install
npm run build
npm test
npm run demo:run
```

Builds copy every `src/**/*.module.css` file to its matching path in `dist/`
and `dist-cjs/` using Node.js. The required `src/styles/chatbot.module.css`
must exist as a regular file; a compiler or copy failure stops the build,
including when stale output already exists. No `rsync` installation is needed.
Run `npm run pack:check` after building to verify both runtime CSS modules and
the CommonJS metadata are included in the actual npm dry-run file list.
CI and CD enforce this check before publication. `npm run typecheck` validates
both runtime source and the complete test suite with the pinned development
types for Node 24 and React DOM 19.

## Demo Sanity Check

```bash
npm run demo:run
```

## Publishing

This package is published via GitHub CD only.

Before dispatch, bind the npm trusted publisher to this repository, workflow
`cd.yml`, and environment `production`. Once verified, run the token-free
workflow from `main` and select the requested version bump. Publication requires
the prepared SHA to remain the exact `main` head, successful push-triggered CI,
Node 24, and npm 11.5.1 or newer. Never publish from a local machine.

## Governance

- Security policy: [SECURITY.md](./SECURITY.md)
- Code of conduct: [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)
- ADRs: [docs/adrs](./docs/adrs)
- Legal docs: [legal](./legal)

## License

MIT

<!-- BEGIN PLASIUS RELEASE INTEGRITY -->
## Release integrity

CI keeps the administrative contributor registry outside Git and npm package
artifacts using exact, case-normalised path checks. Same-repository pull
requests targeting `main` run CI on GitHub-hosted `ubuntu-latest` runners.
Pushes to `main` use approved self-hosted Linux x64 runners. Both CI jobs
skip fork pull requests. Release preparation and npm publication use
GitHub-hosted jobs with the `production` environment and the exact-main
checks described above.
<!-- END PLASIUS RELEASE INTEGRITY -->
