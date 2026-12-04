---
name: meridian-design-playbook
description: Otis's design playbook for every Meridian Interface visual (client websites, mockups, video ads, live digital cards, social graphics, his own site). Carries the accent-colour rule, 20 named graphic styles matched to niches with how to build each without copying anyone's artwork, 20 named motion effects with what each is for and ready easing code, and the rules on artwork rights and Higgsfield. Use whenever designing, styling, animating or reviewing anything visual for Otis or a client, when he names a style ("make it graffiti", "Swiss", "Y2K", "clay"), a motion effect ("count-up", "light sweep", "impact shake"), says "upgrade the design", "make it less flat", "different style for this niche", or asks which style or animation fits a business. Works with the Impeccable skill (vocabulary and anti-slop) and meridian-brand (his own logo and colours).
---

# Meridian design playbook

Built from design reels Otis sent (3 and 4 Dec 2026) to raise the level of every sample and client build. Use it
with Impeccable (name the mode, avoid AI-default looks) and, for his own brand, meridian-brand.

## Rights: take the idea, never the artwork
- Styles, colour rules and motion effects are ideas anyone may use. The pictures, posters, pages and clips in the
  reels belong to their makers: never copy, trace or reuse them.
- Build every look from the client's own photos and logo, free Unsplash photos, licensed songs, and code.
- Artwork that code can't draw well (clay 3D figures, pixel-art scenes, illustrated people, surreal scenes) can be
  generated in Higgsfield only with Otis's yes to that exact job and its cost, and he approves every result before
  it is used. Otherwise make the simpler code version.

## 1. Accent colour: less than you think
Two calm colours set the mood; a third, bright accent goes on ONE thing (one headline word, one stripe, the main
button, the product).
- Violet + white feels moody; electric cyan on one word: "where you end up at 2 a.m."
- Ice blue + navy feels cold; cherry red on the product only: "now it looks comfy".
- White + graphite feels sleek but grey; one line of signal red: "now you feel the speed".
Checks: the accent covers about a tenth of the screen or less; it marks what you want tapped or remembered; a
loud brand colour becomes the accent, not the background (a full-colour slide may be used as a beat, held briefly).

## 2. Twenty graphic styles, matched to niches
Never give two niches the same style, never repeat the previous lead's style, and name the style in the notes.

| Style | Looks like | Build it with | Good for |
|---|---|---|---|
| Minimalism | One idea, lots of space, small type | 2 colours, one photo, 8-px spacing grid | Premium trades, architects |
| Maximalism | Crowded, loud, layered | Stacked colour blocks, big mixed type, stickers | Events, party rentals |
| Futuristic | Clean tech, light on dark | Wide sans, thin lines, glow, gradients | Auto, tech, EV, security |
| Vector art | Flat shapes, no texture | SVG shapes and icons, flat fills | Kids, apps, services |
| Collage | Cut-out photos, torn paper | Client photos with masks, rotation, tape and paper SVG | Food trucks, artists |
| Retro | 70s/80s colours, rounded bold type | Warm palette, grain, sunburst, rounded display font | Barbers, diners, BBQ |
| Cyberpunk | Neon on near-black, glitch | Magenta/cyan accents, scanlines, mono type | Gaming, vape, night venues |
| Pop art | Halftone dots, comic bursts | Halftone background, burst shapes, thick outlines | Food, candy, toys |
| Glassmorphism | Frosted panels over colour | backdrop-filter blur, soft borders, gradient blobs | Tech, fintech, clinics |
| Clay style | Soft 3D, rounded, pastel | Soft shadows and gradients in CSS; real 3D needs Higgsfield (ask) | Dentists, daycares, pets |
| Pixel art | Blocky 8-bit | Image-rendering pixelated, pixel font, small palette | Gaming, arcades |
| Editorial | Magazine: big serif, columns | Serif display (Instrument Serif), rules, captions | Law, real estate, salons |
| Y2K | Chrome, bubbles, early-2000s shine | Chrome gradients, star shapes, bubbly type | Nail salons, boutiques |
| Swiss design | Strict grid, bold sans, flush left | 12-column grid, one sans, red or black accent | Accounting, consulting |
| Surreal | Impossible scenes | Client photo cut-outs floating, odd scale; full scenes need Higgsfield (ask) | Creative agencies |
| Bohemian | Earthy, botanical, hand-made | Terracotta/sage, leaf SVGs, organic shapes | Florists, yoga, candles |
| Victorian | Ornate frames, old serif | Engraved-style borders, serif caps, cream and deep red | Bakeries, tea rooms, barbers |
| Graffiti | Spray paint, tags, brick | Bold marker font, drips, spray texture, brick/concrete photo | Barbers, streetwear, tattoo |
| Aurora | Soft glowing colour waves | Blurred gradient blobs on dark, slow drift | Spas, wellness, med-spas |
| Handwritten | Script and sketch notes | Handwritten font for accents only, doodle SVGs | Bakeries, cafes, coaches |

Body text stays plain and readable in every style; the style lives in headlines, backgrounds and shapes. Use only
fonts with an open licence (Google Fonts / OFL).

## 3. Twenty motion effects, and what each is for
| Effect | What it does | Use it for |
|---|---|---|
| Zoom through | Camera dives into something and out the other side | Intros |
| Pop-in | Bounces into view instead of just appearing | New items, badges |
| Liquid transition | Liquid floods in and becomes the next scene | Switching products |
| Count-up | A number runs up and lands on its value | Stats, reviews, years |
| Particles | Tiny pieces fly out and scatter | Backgrounds, celebrations |
| Mask transition | Next scene opens inside a growing shape | Opening a project or photo |
| Kinetic typography | The letters themselves move | Big headlines |
| Shape morph | One shape melts into another | Icon swaps |
| Parallax | Near layers move faster than far ones | Fake depth on sites and heroes |
| Glitch | Picture breaks up for a moment | Edgy brands only |
| Burst | Lines and dots shoot out as something appears | Rewarding a tap, a big reveal |
| Shape transition | Shapes sweep across and uncover the next scene | Hiding a load, scene changes |
| Typewriter | Text appears one letter at a time | Quotes, a hidden load |
| Motion trail | Moving things leave fading copies | Feels fast (auto, delivery) |
| Flip | Turns over like a card | Two sides in one space, before/after |
| Liquid motion | Shapes stretch and merge like drops | Hover effects |
| Line draw | A line draws itself on | Charts, maps, routes, pipes |
| Overshoot | Goes a little past, then settles | Makes any motion feel less robotic |
| Light sweep | A band of light glides across a surface | Premium feel (buttons, cards, cars) |
| Impact shake | The frame shakes when something lands | Weight for a stamp or big number |

Rules: two or three effects per ad, chosen for the niche (impact shake for a roofer's "hail damage" stamp, line draw
for a plumber's pipe or a mover's route, light sweep for a detailer or salon, glitch only for edgy brands). Never
all at once. Websites honour the visitor's reduced-motion setting.

Easing and effect code for frame-rendered ads (`window.render(t)`):
```js
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const ez=x=>1-Math.pow(1-cl(x,0,1),3);                       // ease-out: arrivals
const io=x=>{x=cl(x,0,1);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}; // ease-in-out: wipes
const back=x=>{x=cl(x,0,1);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)}; // overshoot / pop-in
// count-up:     el.textContent=Math.round(N*ez((t-a)/1.0));
// impact shake: const k=Math.max(0,1-(t-a)/.35); st.style.transform=`translate(${Math.sin(t*90)*14*k}px,${Math.cos(t*70)*10*k}px)`;
// line draw:    path.style.strokeDasharray=L; path.style.strokeDashoffset=L*(1-io((t-a)/1.2));
// light sweep:  band.style.transform=`translateX(${-120+260*io((t-a)/.8)}%) skewX(-20deg)`; // white 30% band, overflow hidden
// typewriter:   el.textContent=s.slice(0,Math.floor(s.length*cl((t-a)/d,0,1)));
// mask reveal:  el.style.clipPath=`circle(${150*io((t-a)/.6)}% at 50% 50%)`;
// flip:         card.style.transform=`perspective(900px) rotateY(${180*io((t-a)/.6)}deg)`; // backface-visibility hidden
```

## 4. Earlier lessons still in force
Background styles, three-colour palettes, editorial type, glass and scroll motion, and the UX-law checklist are in
`meridian-prospect-samples` ("Styles, palettes and motion"). Every prospect sample still carries the SAMPLE /
MERIDIAN INTERFACE watermark; no prices anywhere.

## Before calling a design done
- Style named and different from the last lead's; fits the niche.
- One accent, used on one thing.
- Two or three motion effects, each with a reason.
- Nothing copied from anyone else's artwork; any Higgsfield picture approved by Otis.
- Impeccable's anti-slop check passed; text readable on a phone.
