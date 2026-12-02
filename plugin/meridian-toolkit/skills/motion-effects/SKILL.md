---
name: motion-effects
description: "Otis's catalogue of named motion design effects and when each one earns its place — load it whenever motion is being added to a site, app, dashboard, social graphic or Remotion render, whenever someone names an effect (zoom through, pop-in, count-up, mask or liquid transition, kinetic type, shape morph, parallax, glitch, burst, typewriter, motion trail, flip, line draw, overshoot, light sweep, screen shake), and whenever a design 'needs some motion'. It holds: the house rules every effect obeys; for each of 20 effects, what the viewer sees, the job it does, how it is built on a no-build page (CSS first) and in a Remotion render (the exact @remotion package), and the verdict (use, use with limits, renders only, or dropped and why). Load it with taste and apple-interface for pages, with remotion-video for renders. Skip it for static design with no motion."
---

# Motion effects

Twenty named effects, each traced to how it is built and judged against
Otis's taste. Most motion requests are one of these. Pick by the job the
motion does, not by how it looks in a reel.

## Rules every effect obeys

- **Motion is punctuation** (`awesome-design`). Each effect answers one
  question: what arrived, what changed, what matters. One effect per moment.
  If it answers nothing, cut it.
- **Pages: transform and opacity** (`apple-interface`). The exceptions used
  here are `clip-path` and SVG stroke dashes, each run once, never looped.
- **Timing.** UI feedback 150–350ms, entrances up to 600ms, house easing
  `cubic-bezier(.2,.7,.2,1)` (`taste` #4). Nothing loops except a loader.
- **Reduced motion.** Under `prefers-reduced-motion`, show the final state or
  a short fade. Count-ups land instantly, lines appear drawn, shakes vanish.
- **No-build.** CSS first. When CSS cannot do it, GSAP from cdnjs with a
  pinned version (GSAP and its plugins are free to use). Never a bundler.
- **Renders** (`remotion-video`): springs for anything entering, timing as a
  fraction of total length, colors from `meridian-stack` tokens.
- **Truth.** A count-up only counts to a real number (`taste` #7). A
  typewriter never fakes a delay on text that already exists.

## The twenty

The "for" line is the job the creator gave each effect on screen.

### Use on pages and in renders

**Pop-in** — bounces into view instead of appearing. *For new messages.*
Page: scale .85→1 and opacity 0→1 with a slight overshoot (see Overshoot),
about 250ms. Render: `spring()` on scale. Limit: small things only (a chat
bubble, toast, badge, selection chip). Cards and sections never scale
(`taste` #4).

**Count-up** — a number runs up and lands on its final value. *For stats.*
Page: `requestAnimationFrame` from 0 to the value with ease-out, under 1s,
formatted with `Intl.NumberFormat`, `font-variant-numeric: tabular-nums` so
the width holds. Render: `interpolate(frame, [0, d], [0, value], {easing:
Easing.out(Easing.cubic), extrapolateRight: 'clamp'})`, rounded. Limit: once
per view, real numbers only; sample data says so (`dashboard-design`).

**Mask transition** — the next scene opens inside a growing shape. *For
opening a project.* Page: `clip-path: circle(0% at X Y)` → `circle(150% at X
Y)` from the clicked card's position. Render: `@remotion/transitions` `iris()`
(circle from centre) or `clockWipe()`, in a `<TransitionSeries>`.

**Kinetic typography** — the letters themselves move into a word. *For big
headlines.* Page: split into word or letter spans, stagger translate and
opacity 20–40ms apart; GSAP SplitText when the split must survive resizing.
Put the real text in `aria-label` on the heading and hide the spans from
screen readers. Render: map the characters, one `spring()` per index with a
frame offset. Limit: one headline per view; display type still follows
`taste` #3.

**Shape morph** — one shape melts into another. *For icon swaps* (play to
pause, menu to close). Page: crossfade the two icons with a small rotate;
reach for GSAP MorphSVG only when the morph itself is the point. Render:
`@remotion/paths` `interpolatePath(progress, from, to)`. Keep it under 300ms.

**Parallax** — near layers move faster than far ones, so it feels 3D.
*Fakes depth.* Page: two or three layers translating at different rates;
scroll-driven work follows `scroll-reveal` (and its mobile Safari rules).
Render: layers moving at different speeds under one slow camera push, the
cheapest depth there is.

**Burst** — lines and dots shoot out the moment something appears. *Rewards
a tap.* Page: 8–12 short lines or dots in the accent token, each translating
outward along its angle while shrinking and fading, 300–450ms. Limit: only on
a real action (approve, like, booked); never on load, never sparkles (`taste`
slop list).

**Flip** — turns over like a card. *Saves space.* Page: `perspective` on the
parent, `transform-style: preserve-3d`, `backface-visibility: hidden`,
`rotateY(180deg)`. Render: `@remotion/transitions` `flip()`. Limit: on tap or
click through a real `<button>` with `aria-pressed`, never hover only (touch
has no hover), and nothing essential lives only on the back.

**Line draw** — a line draws itself on. *For charts.* Page: give the SVG path
`pathLength="1"`, then animate `stroke-dashoffset` from 1 to 0 against
`stroke-dasharray: 1`. Render: `@remotion/paths` `evolvePath(progress, d)`
returns both values. Limit: first render of a chart only, not on every filter
change (`dataviz`).

**Overshoot** — goes a little past, then settles. *Less robotic.* Page: a
back-out curve such as `cubic-bezier(.34,1.56,.64,1)`, kept to toggles,
switches and the selected pill. Render: `spring()` with low damping (Remotion's
default `damping: 10` overshoots; the house `damping: 200` does not). Limit:
a few percent past the target, never on cards or layout.

**Light sweep** — a band of light glides across a surface. *Feels premium.*
Page: a `::after` holding a narrow diagonal white gradient at low opacity,
translated across once. Render: the same band driven by `interpolate()`.
Limit: once, on a real surface (a card, metal, a product), never on body
text, never looping, because a looping sweep reads as a skeleton loader.

**Impact shake** — the frame shakes when something lands. *Gives it weight*
(a PAID stamp hitting an invoice). Render: offset by
`noise2D('shake', frame * 0.8, 0)` from `@remotion/noise`, times an amplitude
that decays to zero over 6–10 frames. Page: a few pixels of decaying
`translateX` on the element that landed, about 250ms. Limit: the element,
never the whole page (motion sickness); off under reduced motion.

**Typewriter** — text appears one letter at a time. *For AI chat replies.*
Page: render real streamed tokens as they arrive; never add a fake delay to
text already in hand. Render: `text.slice(0, Math.floor(interpolate(...)))`
with a blinking cursor, slow enough to read.

### Renders only

**Zoom through** — the camera dives into something and comes out the other
side. *For intros.* Scale toward a point (`transform-origin` on the target)
with `Easing.in`, cut to the next scene at the peak, enter it from slightly
small. Optional `<CameraMotionBlur>` from `@remotion/motion-blur`. One per
film. On a page it means a page transition, which the no-build sites do not do.

**Liquid transition** — liquid floods in and becomes the next scene. *For
switching products* (merch drops, flavours). An SVG mask whose path rises or
spreads, driven by `interpolatePath()`, wrapped as a custom presentation in
`@remotion/transitions`. Too heavy for a page.

**Shape transition** — shapes sweep across and uncover the next scene.
Render: `wipe()` or `slide()` from `@remotion/transitions`. **Dropped on
pages:** the creator's job for it, *hides the page load*, is covering a slow
page. Fix the load; a wait gets a skeleton (`taste` #5).

**Motion trail** — anything moving leaves fading copies. *Makes it feel
fast.* `<Trail layers lagInFrames trailOpacity>` from `@remotion/motion-blur`
(children absolutely positioned), or `<CameraMotionBlur>` for real blur.

### Dropped by default

**Particles** — tiny pieces fly out and scatter. *For backgrounds.* A
particle-field background is the glow-blob and dot-grid family `taste`
already rejects. The only allowed form is Burst, tied to an action.

**Glitch** — the picture breaks up as if malfunctioning. *For edgy brands.*
Neither of Otis's brands is edgy. For a client whose brand truly is: RGB-split
copies and sliced offsets for under 300ms, and never more than three flashes
in a second (WCAG 2.3.1, seizure risk).

**Liquid motion** — shapes stretch and merge like drops. *For hover.* Built
with an SVG gooey filter (blur, then an alpha threshold). As a hover it breaks
`taste` #4: hover is a lift, not a spectacle. Allowed in a render only when
the brand itself is fluid.

## Connectors that already carry effects

Checked 1 Dec 2026. No new connector is needed; these are connected now.

| Need | Connector | Notes |
|---|---|---|
| A ready-made effect for a page: typewriter, shimmer (light sweep), text that animates by letter or word, glitch text, number tickers | 21st.dev `search` (free), then `get_component` | Free tier: 2 code retrievals a day, no AI generation. The code is React; on no-build pages keep the technique and rewrite it as CSS and plain JS under the rules above |
| Ready-made Remotion effect blocks: scenes, transitions, overlay effects, captions | 21st.dev `search` with `runtime: 'remotion'` (and `kind`) | e.g. "Light Streak Screen Swap", "Liquid Fill Number", "Error Glitch To Calm". Same 2-a-day limit. Recolour to `meridian-stack` tokens |
| Motion measured from real product films, to start from | Raylight `search_motion_references`, then `get_motion_reference` | 29 shots from 9 films, every curve fitted, tagged (draw-on, typing, scale, matte, group-move). Edits run in his open Raylight editor tab |
| A promo or product video with effects, finished in a browser editor | Clipkit (`create_promo`, or a project written by hand) | Particles, 3D camera, lighting, keyframes. Deliver with `open_in_editor` (free); rendering an MP4 from here is paid |
| HTML video with GSAP motion, rendered in HeyGen's cloud | HyperFrames `compose` | Works from claude.ai chat; Claude Code is refused and pointed at the local HyperFrames skills |
| Animate an Adobe Express design | Adobe `animate_design` | |
| Shaders and motion from a Figma file | Figma `create_shader`, `get_motion_context`, `export_video` | |
| Generated video effects (viral and motion presets) | Higgsfield `get_presets` | Costs credits. `cinematic-web` ranks generated clips last; never a hero |

Checked and skipped: Stewdio, Picsart Media Studio and Moda. Each repeats
Raylight, Clipkit or Canva.

## Still to come

- The reel ends on "part 2". Read it when it posts and add only what is new.
- Jesse Eisenbart's 18 Remotion effects (see the video library in
  `reverse-engineer-video`) land here once Otis gets past the email gate.
  Several overlap: Zoom Through Cut, Snap Zoom and Digital Zoom are this zoom
  family; his Liquid Glass is chrome-only per `apple-interface`.

## Where this came from

Charles Liu, "20 Motion Design Effects You Should Know (in under 20
seconds)", Facebook reel `1153308437107447`, posted 30 Nov 2026, read 1 Dec
2026. The names and one-line definitions are from his caption; the "for" jobs
are the labels on screen beside each example (frames read by OCR). The build
methods are not from the reel: the Remotion calls were checked against
remotion.dev docs (`@remotion/transitions` iris, clockWipe, wipe, slide, flip and custom
presentations;
`@remotion/paths` evolvePath, interpolatePath; `@remotion/motion-blur` Trail,
CameraMotionBlur; `@remotion/noise` noise2D), and the page methods are
standard CSS. Kept: all twenty names as shared vocabulary. Changed: every
effect bound to the house timing, reduced-motion and truth rules. Dropped:
particle backgrounds, glitch for his brands, gooey hover, and shape
transitions used to hide a slow load. Not read: the comments credit each
example's source, but Facebook hides comments from signed-out readers.
