## 8. Live-Measured Values (from `https://sweet-tape.com`)

Measured at `1440×900`, `1024×768`, `820×1180`, and `390×844` (see `motion-gaps.md` for full breakdown; reference screenshots saved in `/reference`, git-ignored).

- **Hero roll & strip (`.hero-tape`)**: Canvas spans `392×2185px` at `1440×900` (`top: 553px` to `bottom: 2738px`), unrolling down through the hero/scrapbook section with scroll.
- **About scroll ranges (`/about`)**: `.about-hero` `1040px`; `.conveyor` `900px` stage pinned across `1350px` (`top: 1040px → 3290px`); `.reason` `2700px` (`3 × 900px`, `top: 3290px → 5990px`); `.reimagine` graph paper `1096px`; `.we-wanted` wave section `4500px` (`5 × 900px`).
- **Work index hover (`/products`)**: Six `.pick-roll-tilt` discs (`~271–288px` at `1440×900`). Hovered disc scales to `1.18`, rotates to `0deg`, and lifts (`y: -18.8px` vs `-12.8px` rest); adjacent discs dip slightly (`+0.5px` to `+5.2px`).
- **Work detail (`/products/masking`)**: `.super-powers` section height `3780px` (`2880px` pin range at `1440×900`); `.product-reel` section height `4434px` (`3534px` horizontal reel scroll range).
- **Footer discs (`.footer-ball`)**: Triggered when `.site-footer` (`top: 13174px`, `height: 961px`) enters view. Picture discs measure `269.3px` (`18.7vw`) and social discs `182.9px` (`12.7vw`), falling from `y: -10px…-383px` and piling up to `y: +230px` with full rotation and drag.
- **Article page (`/news/[slug]`)**: `h1` `72px` (`5vw`), cover image `787×787px` extending past right edge (`1555px`) with `overflow: false`, cream article sheet `1076px` (`74.7vw`) starting at `y: 613px`.
- **Tablet & Mobile**: `1024×768` caps `.tape-slider-parent` at `839.7px` (`82vw`, `h1: 208.5px`, `overflow: false`); `820×1180` sets `.tape-slider-parent` to `877.4px` (`h1: 167px`, `overflow: false`); `390×844` sets `.hero-section` to `1413.2px` (`362vw`, `h1: 124.9px` / `32vw`, `overflow: false`).
