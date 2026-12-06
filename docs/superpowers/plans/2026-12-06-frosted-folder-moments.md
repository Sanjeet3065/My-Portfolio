# Frosted Folder Moments Implementation Plan

**Goal:** Build a portfolio-themed interactive `FrostedFolderLookbook` inside the Winning Moments modal supporting customizable primary images on the main carousel and multi-photo Polaroid spreads inside the folder.

**Spec:** `docs/superpowers/specs/2026-12-06-frosted-folder-moments-design.md`

### Task 1: Moment Types, Data Helper & Layout Math (TDD)
- Modify `src/types/index.ts` to add `MomentPhoto` and optional `photos?: MomentPhoto[]` on `Moment`.
- Create `src/components/ui/frostedFolderLayout.ts`:
  - `resolveFolderPhotos(moment: Moment): MomentPhoto[]` — ensures every moment gracefully yields at least its primary `image` as a Polaroid item when `photos` is omitted, or uses custom `photos` (up to 4 cards cleanly fanned out, or scrollable/clamped neatly).
  - `computePolaroidFan(count: number): Array<{ xPercent: number; yOffset: number; rotateDeg: number; zIndex: number }>` — computes balanced, symmetric spread coordinates and gentle alternating tilts whether a moment has 1, 2, 3, or 4 photos.
- Test `tests/frostedFolderLayout.test.ts` (RED -> GREEN).

### Task 2: Portfolio-Themed `FrostedFolderLookbook` Component & CSS
- Add 3D perspective & plastic grain helper styles in `src/index.css`.
- Create `src/components/ui/FrostedFolderLookbook.tsx`:
  - Closed state: translucent smoked crimson-obsidian frosted cover (`backdrop-blur`, `feTurbulence` noise overlay), vertical ribbed spine hinge, metallic silver paperclip, matte black binder clip with wire arms, angled off-white paper stack peeking out, tracked cover metadata (`FILE 01`, title, issuer/event, `HANDLE WITH CARE`, stylized `SC / FOLIO` mark), 3D pointer tilt + specular radial light sheen tracking cursor (`prefers-reduced-motion` safe).
  - Open state (triggered by clicking cover or `• OPEN FILE` button; `• CLOSE FILE` closes): binder clip slides & rotates to bottom-right rest position, frosted cover swings `180deg` open left along spine hinge, lined white paper stack sits on right, Polaroid prints fan out cleanly using `computePolaroidFan` with hover lift/straighten + click-to-zoom lightbox preview.
  - Resets closed cleanly or adapts gracefully when `Previous` / `Next` switches moments.

### Task 3: Integrate into `src/data/moments.ts` & `src/components/sections/WinningMoments.tsx`
- Update `src/data/moments.ts` with clear inline comments showing how to set primary `image` and custom `photos` per moment (starting with `algo-arena` using the high-res certificate + clean metadata).
- Update `src/components/sections/WinningMoments.tsx` modal to `max-w-6xl` (`lg:grid-cols-[1.45fr_0.85fr]`) hosting `FrostedFolderLookbook` on the left stage and Moment metadata / PDF actions / Prev-Next on the right.

### Task 4: Full Verification, Visual Check & Deploy
- Run unit tests + `npm run build`.
- Visually inspect closed folder, hover tilt/sheen, opened folder Polaroid spread, zoomed Polaroid preview, and mobile responsiveness via `browser` subagent.
- Commit & push to GitHub `origin main` and deploy to Vercel production (`https://sanjeet-chauhan.vercel.app`).
