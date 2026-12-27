# اثر آفرین · River

Run `python3 -m http.server 8368 --bind 127.0.0.1` from this directory. Open http://127.0.0.1:8368/ locally. The site is static and all runtime assets are included. There is no compilation or deployment step.

## Editing the story

- Edit Persian copy, headings, navigation, quotes, team and the collaboration dialog in index.html. Keep the eight section IDs aligned with the progress links.
- river.css contains the static reading layout, sticky viewport, typography and portrait compositions. The desktop and portrait daylight and night paintings are separate crops. The service images run from media/0.webp through media/3.webp.
- river.js maps native scroll to a paused GSAP timeline. One timeline unit is a viewport of scroll in landscape and 0.77 of a viewport in portrait. The stops array sets navigation destinations. The cuts array switches active sections and keyboard access. The headerCuts array times contrast changes to the upper edge of each mask. When changing durations, check both arrays, the arrow destinations and the test positions.
- The creator and benefits illustrations use responsive WebP paintings (touch and eye) with a scroll-linked canvas light pass. To retarget the light, edit the paths in river.js in a 1000 by 1250 coordinate space for the creator and 1000 by 1000 for the eye. The path follows the river from the fingertips and the sun in the reflection. The artwork stays visible with motion disabled.
- GSAP, ScrollTrigger and Lenis are local in vendor. Lenis smooths fine-pointer scrolling. Reduced motion shows the full story as normal HTML. With scripts disabled the collaboration draft tool is unavailable.

## Checks

With Playwright 1.66.1 available in Node and Chrome installed, run `node test.cjs` against the running server. Set APPLE=1 for Playwright WebKit after installing its browser binary. Set URL to change the server address, including a trailing slash. Check slow scroll, reversal, navigation, portrait crops and the five collaboration stops by eye after changing timing.

## Before publishing

Confirm the supplied testimonials, names and roles. The collaboration dialog prepares a local clipboard draft. It does not transmit data. A verified destination, submission workflow and production URL for social metadata are still needed. The valley, creator, eye and service art are AI-generated for this concept. The logo, typography and source film come from the existing Asar materials.
