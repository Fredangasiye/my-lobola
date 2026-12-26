# My Lobola

This file is read at the start of every Claude Code session. Keep it short.

## Token efficiency rules

Goal: minimise unnecessary token use, API cost and context without compromising code quality.

**Before every action, ask: is this necessary to complete the user's request? If not, don't do it.**

1. **Model selection:** Haiku for simple tasks and quick questions. Sonnet for everyday coding, debugging and implementation. Opus only for complex reasoning, architecture and difficult problems.
2. **Context:** Don't scan the entire project unnecessarily; inspect only files relevant to the current task. Don't read generated folders (`node_modules`, `dist`, `build`). Don't reread files already understood. Use `/compact` when a conversation gets lengthy. Start a new conversation for an unrelated task.
3. **Coding:** Identify the relevant files before changing anything. Make targeted changes, not whole-file rewrites. Preserve existing functionality and architecture. Don't modify unrelated components. Avoid unnecessary refactoring or feature additions. Reuse existing components, functions and styles.
4. **Testing:** Run only tests relevant to the change. Don't run the full suite repeatedly, or rerun passing tests unless something changed. Report errors concisely.
5. **Communication:** Keep responses short and factual. No lengthy explanations of straightforward changes. Don't repeat what is established. Summarise what changed, which files were modified and any outstanding issues. Ask questions only when clarification is genuinely necessary.
6. **Documentation:** Keep the project guide below up to date. Update it when a significant architectural change occurs.
7. **Task management:** Break large tasks into small independent stages: understand the requirement, identify relevant files, implement, run targeted tests, report completion. Skip unnecessary planning or investigation for straightforward tasks.

Prioritise efficient execution, minimal context, targeted code changes and reliable results.

## Project guide

**Overview:** My Lobola, a free mobile-first guide for South African lobola talks: an estimate, the Uncle Wisdom AI elder, and a Learn section.

**Stack:** React 18, TypeScript, Vite 6 and Tailwind 3 in `client/`. Vercel functions in `api/` (plain JavaScript). Node 22.

**Key files**
- `client/src/App.tsx`: shell. `client/src/components/`: `Home`, `Estimator`, `Uncle`, `Learn`, and shared pieces in `ui.tsx`.
- `client/src/lib/calc.ts`: the estimate. `prices.ts`: cattle prices. `content.ts`, `guide.ts`: texts. `share.ts`, `shareLink.ts`: sharing.
- `api/uncle-wisdom.js`: AI answers, with built-in replies in `api/_wisdom.js`. `api/cattle-prices.js` and `api/_prices.js`: live prices with a fallback. `api/health.js`: which keys are set.
- `tests/`: Node tests. `archive/`: unused, don't read.

**Conventions:** The estimate is a guide, not a rule; keep the tone respectful of every culture. Reuse `ui.tsx` and the Tailwind theme. Texts go in `client/src/lib/`. Keys stay in `api/`, never in `client/`.

**Build, test and deploy:** `npm install`, `npm run dev` (port 5173), `npm run build` (into `dist/`), `npm run check` (types), `npm test`. One test file: `node --test --experimental-strip-types tests/<name>.test.ts`. Every push to `main` deploys two Vercel projects, `my-lobola` and `my-lobola-working`.

**Settings (Vercel environment variables):** One of `GROQ_API_KEY`, `GEMINI_API_KEY`, `OPENROUTER_API_KEY`; optional `*_MODEL` and `SITE_URL`. See `env.example`.

**Limitations:** This repository is public, so never commit keys. Without a working AI key, Uncle Wisdom gives built-in answers. Live cattle prices depend on another website's layout.
