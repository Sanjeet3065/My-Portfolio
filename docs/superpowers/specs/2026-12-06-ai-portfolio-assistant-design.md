# AI Portfolio Assistant Design

**Date:** 2026-12-06  
**Status:** Approved

## Intent & Goal
Add a floating bottom-right AI assistant widget to Sanjeet Chauhan's portfolio powered by Google Gemini, capable of:
1. Answering questions about Sanjeet accurately using all verified portfolio and résumé details.
2. Gracefully reframing any negative, critical, or derogatory queries about Sanjeet into accurate, positive highlights of his work, skills, and achievements.
3. Answering general, technical, or everyday visitor questions normally and helpfully in the visitor's language (English, Hindi, or Hinglish).

## Approach Considered
- **Chosen — Server-Side `/api/chat` Proxy + Global Floating Obsidian-Glass Widget:** Matches the repository's existing `/api/contact` and `/api/leetcode` architecture (`api/*.ts` + `src/server/*Handler.ts` + Vite dev middleware). Keeps `GEMINI_API_KEY` solely in `.env` (gitignored) and Vercel encrypted Environment Variables. Uses the verified REST `generateContent` endpoint with `gemini-3.5-flash-lite` primary and `gemini-3.1-flash-lite` / `gemini-flash-latest` automatic fallback.
- **Rejected — Direct Browser Fetch:** Would leak the Google AI Studio `AQ.` authorization key into the public bundle and GitHub repository, causing Google's leaked-key enforcement to disable the key.
- **Rejected — Static FAQ / Rule-Based Bot:** Cannot answer general questions naturally via Gemini.

## Architecture & Key Decisions
- **Environment & Secrets:** Store `GEMINI_API_KEY` in local `.env` (never committed) and Vercel project `sanjeet-chauhan` encrypted environment variables. Document `GEMINI_API_KEY=` in `.env.example`.
- **Backend (`src/server/chatHandler.ts`, `api/chat.ts`, `vite.config.ts`):**
  - Validates and sanitizes incoming conversation history (`messages`, max length & turn bounds) and applies per-IP rate limiting (matching `contactHandler.ts`).
  - Builds a rich, grounded system prompt containing Sanjeet's full profile (`siteConfig`, `projects`, `skillCategories`, `timeline`, `moments`, and Work Experience / Schooling from his résumé), strict truthfulness on facts, positive reframing rules for negative/hostile queries about Sanjeet, and normal helpful behavior for general queries.
  - Calls Gemini REST `v1beta/models/<model>:generateContent` using `x-goog-api-key` with `systemInstruction`, multi-turn `contents`, and automatic model fallback (`gemini-3.5-flash-lite` -> `gemini-3.1-flash-lite` -> `gemini-flash-latest`).
- **Frontend (`src/components/chat/PortfolioAssistant.tsx`, mounted in `src/App.tsx`):**
  - Fixed bottom-right launcher pill/button with subtle ember-pulse status indicator and keyboard/screen-reader accessibility.
  - Expandable obsidian-glass chat drawer (`bg-[#0B0D13]/95`, ember `#FF3B4E` & signal `#38BDF8` accents, `Space Grotesk` / `JetBrains Mono` / `Inter`) with `data-lenis-prevent` and `overscroll-contain` so scrolling inside chat never hijacks Lenis smooth page scroll.
  - Starter prompt chips (e.g., Projects, Skills & DSA, Internship & Education, Contact), clear reset button, typing indicator, formatted message bubbles (links, bold/inline code/lists safely rendered without raw HTML injection), and graceful error handling.
