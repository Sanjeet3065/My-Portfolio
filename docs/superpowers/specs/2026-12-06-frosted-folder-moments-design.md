# Portfolio-Themed Frosted Folder Lookbook Design

**Date:** 2026-12-06  
**Status:** Approved

## Goal
Replace the static left-pane image inside the Winning Moments detail modal (`WinningMoments.tsx`) with an interactive, portfolio-themed **Frosted Folder Lookbook** inspired by `@kedhareswer/frosted-folder-lookbook` (`21st.dev`), while preserving each Moment's primary `image` on the main 3D curved carousel (`#moments`).

## Key Decisions
- **Main Carousel Preserved:** `moments[i].image` remains the primary cover card displayed on the `#moments` 3D curved carousel.
- **Interactive Folder in Modal:** Clicking any Moment opens a `max-w-6xl` obsidian modal (`lg:grid-cols-[1.45fr_0.85fr]`) with the interactive `FrostedFolderLookbook` on the left and Moment details + `View Certificate PDF` / `Download PDF` + `Previous` / `Next` controls on the right.
- **Portfolio Color Palette:** Translucent smoked crimson-obsidian frosted plastic cover (`rgb(22 14 22 / 0.72)` with ember `#FF3B4E` & accent `#8B5CF6` radial studio glow, `feTurbulence` grain noise, ember status dot on `OPEN FILE` / `CLOSE FILE`, silver paperclip, matte black binder clip, and crisp off-white `#F4F4F5` stacked lined pages & Polaroid prints).
- **Easy Custom Photos:** Extend `Moment` in `src/types/index.ts` and `src/data/moments.ts` with `photos?: MomentPhoto[]` (where `MomentPhoto` has `src`, `title`, `subtitle?`, `tag?`, `alt?`) so Sanjeet can easily set any primary `image` for the main carousel and drop 1 to 4+ custom photos into `photos` for the inside of the folder. Clicking any fanned-out Polaroid opens a crisp zoomed preview overlay inside the stage.
