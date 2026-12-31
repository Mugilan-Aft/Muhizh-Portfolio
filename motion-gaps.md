# Motion & Layout Gaps (Measured vs Estimated)

**Target:** `https://sweet-tape.com`
**Viewports:** `1440×900`, `1024×768`, `820×1180`, `390×844`
**Reference screenshots:** `/reference` (git-ignored)

| Element | Trigger | Start | End | Duration | Easing | Confidence |
| --- | --- | --- | --- | --- | --- | --- |
| Hero roll & unrolling strip (`.hero-tape` canvas) | Scroll (`ScrollTrigger` scrub) | `y = 553px` (hero bottom) | `y = 2738px` (`2185px` strip height at 1440px) | Scroll-linked (`scrub`) | `none` (linear with scroll) | Measured (box/strip), Estimated (roll rotation/scroll) |
| Sticky note (`TO-DO LIST`) | Pointer hover / drag / release | Rest tilt `-3.5deg` | Pointer drag offset + tilt settle | `~0.25s–0.35s` release settle | `power2.out` | Estimated |
| Conveyor rows (`/about .conveyor`) | Scroll + continuous loop | `top = 1040px`, pinned `900px` stage | `top = 3290px` (`1350px` pin range) | Continuous loop (`~20s–26s`), scroll boost | `linear` (`none`) | Measured (pin range), Estimated (loop speed) |
| Reason sheet (`.reason`) | Scroll (`ScrollTrigger` pin/scrub) | `top = 3290px` | `top = 5990px` (`2700px` / `3 × 100vh`) | Scroll-linked | `none` / `power2.out` | Measured (scroll range) |
| Box & rising hand (`.about-hero`) | Scroll (`ScrollTrigger` scrub) | `top = 0` | `top = 1040px` | Scroll-linked | `none` | Measured (section height), Estimated (hand travel) |
| Work index discs (`.pick-roll-tilt`) | Pointer hover | Rest `scale(1)`, slight tilt (`-4deg` to `+3deg`) | Hovered `scale(1.18)`, `rotate(0deg)`, `y: -18.8px` (`~6px` lift); neighbors dip `+0.5px` to `+5.2px` | `~0.35s–0.45s` (`transition: all`) | `cubic-bezier(.34,1.56,.64,1)` | Measured (transforms), Estimated (duration/easing) |
| Work index colour wash | Pointer hover on disc | Base `--lime` (`#B6FE00`) | Target project theme `bg` | `~0.4s–0.5s` | `ease` | Estimated |
| Power cards (`.super-powers`) | Scroll (`ScrollTrigger` pin) | `top = 2648px` (`1440×900`) | `top = 6428px` (`3780px` height / `2880px` pin travel) | Scroll-linked | `power2.inOut` per card | Measured (pin range), Estimated (card easing) |
| Horizontal reel (`.product-reel`) | Scroll (`ScrollTrigger` pin) | `top = 6428px` (`1440×900`) | `top = 10862px` (`4434px` height / `3534px` travel) | Scroll-linked | `none` | Measured (scroll length) |
| Footer discs (`.footer-ball` / `.footer-ball--disc`) | Scroll into `.site-footer` (`top = 13174px`) + pointer drag | `269.3px` (`18.7vw`) & `182.9px` (`12.7vw`) above/at top (`y: -10px` to `-383px`) | Piled at footer floor (`y` up to `+229.8px`, rotated) | Physics (`Matter.js` 60fps; gravity `~1.2`, restitution `~0.5`, friction `~0.3`) | Physics-driven | Measured (sizes & settled transforms), Estimated (Matter.js constants) |
| Article page (`/news/[slug]`) | Page reveal + scroll | `h1` `72px` (`5vw`), tilted cover `787px` (`right: 1555px`), `overflow: false` | Cream sheet `1076px` (`74.7vw`) at `y = 613px` | `0.6s` reveal | `power3.out` | Measured (layout & sizes) |
| Tablet landscape (`1024×768`) | Responsive CSS | Hero `h1` `208.5px` (`20.361vw`), `overflow: false` | `.tape-slider-parent` height `839.7px` (`82vw`) | — | — | Measured |
| Tablet portrait (`820×1180`) | Responsive CSS | Hero `h1` `167px` (`20.361vw`), `overflow: false` | `.tape-slider-parent` height `877.4px` (`107vw`) | — | — | Measured |
| Mobile (`390×844`) | Responsive CSS | Hero `h1` `124.9px` (`32vw`), `overflow: false` | `.hero-section` height `1413.2px` (`362vw`) | — | — | Measured |
