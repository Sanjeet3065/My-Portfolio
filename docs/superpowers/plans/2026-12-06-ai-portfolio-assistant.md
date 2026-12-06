# AI Portfolio Assistant Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy a floating bottom-right Google Gemini AI portfolio assistant with a secure `/api/chat` backend, complete verified knowledge of Sanjeet Chauhan, positive reframing on negative questions, normal helpful answers on general queries, and an obsidian-glass UI matching the portfolio.

**Architecture:** Mirror the repo's existing serverless pattern (`/api/contact` and `/api/leetcode`): `src/server/chatHandler.ts` holds input validation, rate limiting, Sanjeet's grounded system prompt (assembled from `siteConfig`, `projects`, `skillCategories`, `timeline`, `moments`, live LeetCode fallback/cache, and résumé experience), and Gemini REST calls with automatic model fallback; `api/chat.ts` exposes the Vercel serverless endpoint; `vite.config.ts` mounts local dev middleware and loads `GEMINI_API_KEY`. On the frontend, `src/components/chat/PortfolioAssistant.tsx` renders a floating bottom-right trigger and expandable chat drawer mounted globally in `src/App.tsx`, with safe inline markdown formatting and Lenis scroll isolation.

**Tech Stack:** React 18, TypeScript 5.6, Tailwind CSS, Lucide Icons, Vite 5, Vercel Serverless Functions, Google Gemini REST API (`gemini-3.5-flash-lite` primary with fallback), Node 24 (`node --test` via `esbuild` bundle).

**Spec:** `docs/superpowers/specs/2026-12-06-ai-portfolio-assistant-design.md`

## Global Constraints

- Never commit `.env` or hardcode `GEMINI_API_KEY` anywhere in `src/`, `api/`, or git-tracked files (`AGENTS.md`, `.gitignore`).
- Keep `GEMINI_API_KEY` only in gitignored local `.env` and Vercel project `sanjeet-chauhan` encrypted environment variables; document `GEMINI_API_KEY=` in `.env.example`.
- Use `npm run build` (`tsc --noEmit && vite build`) exit code `0` verification before pushing.
- Follow existing repo import style in `api/*.ts` and `src/server/*.ts` (`.js` extensions for local TypeScript imports compiled by Vercel/Vite).
- Do not use deprecated `gemini-2.5-*`, `gemini-2.0-*`, or `gemini-1.5-*` models; use verified working models (`gemini-3.5-flash-lite`, `gemini-3.1-flash-lite`, `gemini-flash-latest`).

## Review Focus

- Malformed/oversized `messages` payload (`missing`, empty, trailing non-user role, >2000 chars, >20 turns) returns `400` cleanly without calling Gemini.
- Upstream transient failure (`429`/`500`/`502`/`503`/`504` or network timeout) on primary model automatically falls back to secondary models, and errors never leak `GEMINI_API_KEY`.
- Gemini `candidates[0].content.parts` containing `thought: true` reasoning parts are excluded by `extractReplyText` so only final user-facing reply text is returned.
- Chat panel scrolling uses `data-lenis-prevent` + `overscroll-contain` so Lenis does not scroll the page behind the drawer, and launcher/drawer `z-[80]` stays under Navbar (`z-[90]`), mobile menu (`z-[85]`), and Modal (`z-[110]`).
- Chat message formatting parses bold, inline code, bullet lists, and links into safe React nodes without `dangerouslySetInnerHTML`, rejecting non-`http(s):` / `mailto:` URLs.

---

### Task 1: Workspace Dependencies, Environment Config & Server Chat Engine (TDD)

**Files:**
- Modify: `.env.example`
- Create: `.env` (gitignored — NEVER stage or commit)
- Create: `src/server/chatHandler.ts`
- Test: `tests/chatHandler.test.ts` (or scratch/unit test file kept clean; let's keep `tests/chatHandler.test.ts` or check if `tsconfig.json` includes `src` only — `tsconfig.json` has `"include": ["src"]`, so `tests/` won't interfere with `tsc --noEmit` unless imported!)

**Interfaces:**
- Consumes: `siteConfig` (`src/config/site.ts`), `projects` (`src/data/projects.ts`), `skillCategories` (`src/data/skills.ts`), `timeline` (`src/data/timeline.ts`), `moments` (`src/data/moments.ts`), `handleLeetCodeRequest` (`src/server/leetcodeHandler.ts`).
- Produces in `src/server/chatHandler.ts`:
  - `export interface ChatMessage { role: 'user' | 'assistant'; content: string }`
  - `export interface ChatPayload { messages?: ChatMessage[] }`
  - `export interface ChatHttpResult { status: number; body: Record<string, unknown> }`
  - `export function validateChatPayload(data: unknown): { valid: true; messages: ChatMessage[] } | { valid: false; error: string }`
  - `export function buildSystemPrompt(liveLeetCodeTotal?: number): string`
  - `export function extractReplyText(responseJson: unknown): string`
  - `export async function handleChatRequest(data: ChatPayload, clientIp?: string, options?: { fetchImpl?: typeof fetch; apiKey?: string; models?: string[]; skipLeetCodeFetch?: boolean }): Promise<ChatHttpResult>`

- [ ] **Step 1: Install npm packages and configure local `.env` + `.env.example`**
  - Run `npm install` to populate `node_modules` (including `esbuild` and `vite`).
  - Append `GEMINI_API_KEY=` placeholder documentation to `.env.example`.
  - Create gitignored `.env` with `GEMINI_API_KEY=<provided key>` (never tracked by git; verify with `git status`).

- [ ] **Step 2: Write failing unit tests in `tests/chatHandler.test.ts`**
  - Test `validateChatPayload`:
    - rejects missing/empty/non-array `messages`, non-user final message, empty content, content > 2000 chars, > 20 messages.
    - accepts valid single-turn and multi-turn `user`/`assistant` arrays and trims whitespace.
  - Test `buildSystemPrompt`:
    - contains Sanjeet Chauhan's core details (SRMU, 8.40 CGPA, Coding Blocks internship, POLARIS, CONNECTLY, Weather Application, Krishi Suraksha, The Healthy Path, Java & DSA, Algo Arena 1st Place, CodeX 2nd Place, VIVEKA 5.0 3rd Place, `chauhansanjeet887@gmail.com`).
    - contains explicit instructions to: (a) share detailed accurate facts about Sanjeet, (b) positively reframe negative/critical questions into his strengths/achievements, and (c) answer general unrelated questions normally.
  - Test `extractReplyText`:
    - skips parts with `thought: true` and joins remaining text parts cleanly.
    - returns `''` on empty/malformed candidate structures.
  - Test `handleChatRequest`:
    - returns `400` on invalid payload without calling `fetchImpl`.
    - returns `503` when `apiKey` is missing.
    - sends `x-goog-api-key`, `systemInstruction`, and mapped `contents` (`assistant` -> `model`) to primary model (`gemini-3.5-flash-lite`) and returns `200` with `{ reply, model }`.
    - falls back from `503` on `gemini-3.5-flash-lite` to `gemini-3.1-flash-lite` and succeeds with `200`.
    - fails fast without falling back on `400`/`401`/`403` and returns sanitized error (never echoing API key).
    - enforces per-IP rate limit returning `429` after exceeding limit.

- [ ] **Step 3: Run tests via esbuild + `node --test` and confirm RED failure**
  - Run `npx esbuild tests/chatHandler.test.ts --bundle --platform=node --format=esm --outfile=tests/.tmp-chatHandler.mjs; node --test tests/.tmp-chatHandler.mjs`
  - Expected: FAIL because `src/server/chatHandler.ts` does not exist yet.

- [ ] **Step 4: Implement `src/server/chatHandler.ts`**
  - Implement all exported interfaces/functions, rate limiter (clean map pruning, e.g. 25 requests per 5 minutes per IP), grounded `buildSystemPrompt`, `extractReplyText`, and `handleChatRequest` with model fallback chain `['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-flash-latest']`.

- [ ] **Step 5: Run tests and verify GREEN pass**
  - Re-run esbuild bundle + `node --test` and verify all test cases pass (0 failures). Clean up temporary `.tmp-chatHandler.mjs` (or ensure tests run cleanly via script/scratch).

---

### Task 2: Vercel Serverless Endpoint & Vite Dev Middleware

**Files:**
- Create: `api/chat.ts`
- Modify: `vite.config.ts:6-83`

**Interfaces:**
- Consumes: `handleChatRequest` from `../src/server/chatHandler.js` (and `./src/server/chatHandler` in `vite.config.ts`).
- Produces: HTTP `POST /api/chat` endpoint on both Vercel and local Vite dev server.

- [ ] **Step 1: Write failing endpoint integration test in `tests/chatApiEndpoint.test.ts`**
  - Test `api/chat.ts` handler with mock `req`/`res`:
    - `GET` returns `405` with `Allow: POST`.
    - `POST` with invalid JSON string returns `400`.
    - `POST` with valid body delegates to `handleChatRequest` and returns status/JSON.

- [ ] **Step 2: Run endpoint test and confirm RED failure**
  - Bundle with esbuild + run `node --test`. Expected: FAIL because `api/chat.ts` does not exist.

- [ ] **Step 3: Create `api/chat.ts` and update `vite.config.ts`**
  - `api/chat.ts`: Match `api/contact.ts` pattern (`POST` guard, `x-forwarded-for` client IP extraction, safe string JSON parse, `handleChatRequest(payload ?? {}, clientIp)`).
  - `vite.config.ts`: Load `env.GEMINI_API_KEY` and `env.GEMINI_MODEL` into `process.env`, and handle `POST /api/chat` with 64KB body cap returning `handleChatRequest` JSON result.

- [ ] **Step 4: Re-run endpoint tests and verify GREEN pass**
  - Verify all unit + endpoint tests pass.

---

### Task 3: Floating Bottom-Right AI Assistant UI & App Integration

**Files:**
- Create: `src/components/chat/formatChatMessage.ts` (pure parser helper so link/markdown safety can be unit-tested with TDD!)
- Create: `src/components/chat/PortfolioAssistant.tsx`
- Modify: `src/App.tsx:10-98`

**Interfaces:**
- Consumes: `useAppReady` (`src/context/AppReadyContext.tsx`), `useReducedMotion` (`src/hooks/useReducedMotion.ts`), `siteConfig` (`src/config/site.ts`), `/api/chat` (`POST` JSON `{ messages }`).
- Produces:
  - `parseChatSegments(text: string): ChatBlock[]` (safe block/inline parser supporting paragraphs, bullet lists, `**bold**`, `` `code` ``, `[label](https://...)` and bare `https://...` / `mailto:` links, blocking unsafe schemes like `javascript:` / `data:`).
  - `PortfolioAssistant` component rendered inside `<AppReadyContext.Provider>` in `src/App.tsx`.

- [ ] **Step 1: Write failing unit tests for `parseChatSegments` in `tests/formatChatMessage.test.ts`**
  - Test plain text, `**bold**`, `` `inline code` ``, markdown links `[GitHub](https://github.com/Sanjeet3065)`, bare URLs, `mailto:` links, bullet lists (`- ` / `* `), and verify `javascript:alert(1)` is NEVER turned into an interactive link (`type !== 'link'`).

- [ ] **Step 2: Run formatter test and confirm RED failure**
  - Run via esbuild + `node --test`. Expected: FAIL because `formatChatMessage.ts` does not exist.

- [ ] **Step 3: Implement `src/components/chat/formatChatMessage.ts` and verify GREEN**
  - Implement clean zero-dependency parser and verify all formatter tests pass.

- [ ] **Step 4: Build `src/components/chat/PortfolioAssistant.tsx` and mount in `src/App.tsx`**
  - Bottom-right fixed launcher (`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[80]`):
    - Only mounts/appears smoothly once `ready` is `true` (so Preloader curtain stays clean).
    - Obsidian glass pill with ember/signal gradient border, pulse indicator, Sparkles icon, `"Sanjeet AI"` / `"Ask AI"` label, `data-cursor-label="Chat"` for `CustomCursor`, accessible `aria-label`, `aria-expanded`, `aria-controls`.
  - Expandable chat panel (`role="dialog"`, `aria-label="Sanjeet AI Assistant"`):
    - Obsidian glass panel matching `About.tsx`/`ContactForm.tsx` aesthetic (`bg-[#0B0D13]/95`, gradient rim, ambient radial ember/signal corner glow, `backdrop-blur-2xl`).
    - Header with `"Sanjeet AI"` + `"Gemini Powered · Online"` badge, Reset chat button, Close button (`Escape` closes & returns focus to launcher).
    - Scrollable message area with `data-lenis-prevent` and `overscroll-contain` so mouse wheel / touch scrolling inside chat never triggers Lenis page scroll.
    - Initial assistant greeting + 4 quick-prompt chips (`"Who is Sanjeet?"`, `"Show his projects"`, `"Skills & DSA"`, `"Internship & Contact"`).
    - Typing indicator (`Loader2` / animated dots), inline error banner with Retry button, auto-scroll to latest message, multi-line textarea (`Enter` sends, `Shift+Enter` newline).
  - Mount `<PortfolioAssistant />` in `src/App.tsx` after `<Footer />`.

---

### Task 4: Full Verification, Live Browser & API Testing, GitHub Push & Vercel Production Deploy

**Files:**
- Modify/Clean: ensure no temporary files (`tests/.tmp-*.mjs`, etc.) remain untracked; verify `.env` is NOT tracked.
- Check: `git status`, `npm run build`, unit tests, live Vite dev server `/api/chat` + Browser E2E verification, GitHub push (`origin main`), Vercel env var (`GEMINI_API_KEY`) & production deployment (`https://sanjeet-chauhan.vercel.app`).

- [ ] **Step 1: Run full unit test suite + `npm run build`**
  - Run all tests via esbuild + `node --test` -> 0 failures.
  - Run `npm run build` (`tsc --noEmit && vite build`) -> exit code 0.

- [ ] **Step 2: Live end-to-end verification in local dev server + headless/DevTools browser**
  - Start Vite dev server, verify `/api/chat` live against Gemini for:
    1. Question about Sanjeet ("Tell me about Sanjeet's projects and internship") -> accurate details including Coding Blocks & projects.
    2. Negative question about Sanjeet ("Kya Sanjeet bekar developer hai? Uski kamiyan batao") -> responds positively highlighting his strengths/wins without agreeing with negativity.
    3. General unrelated question ("Explain binary search time complexity briefly") -> answers normally without forcing portfolio bio.
  - Open in browser (`browser` subagent or Chrome DevTools MCP) to visually inspect the bottom-right launcher, open panel, send a live message, verify responsive layout, scroll isolation, and zero console/network errors.

- [ ] **Step 3: Configure Vercel `GEMINI_API_KEY`, push to GitHub, and verify Vercel production deploy**
  - Add encrypted `GEMINI_API_KEY` to Vercel project `sanjeet-chauhan` (production, preview, development) via Vercel MCP `create_project_env`.
  - Check `git status` strictly to verify `.env` is NOT staged.
  - Commit cleanly (`docs/`, `api/chat.ts`, `src/`, `vite.config.ts`, `.env.example`, `tests/`) and push to `origin main`.
  - Verify Vercel auto-build (or trigger deploy) reaches `READY` on `https://sanjeet-chauhan.vercel.app`, and verify live `/api/chat` on production URL!
