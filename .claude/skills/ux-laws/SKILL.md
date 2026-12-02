---
name: ux-laws
description: "The laws of UX as build rules for Otis's client sites and apps — load it whenever a layout, form, pricing page, checkout, booking flow, menu, dashboard or onboarding is being designed or reviewed, whenever a client asks why a screen converts badly or feels confusing, and before using a persuasion pattern (defaults, anchored prices, social proof, urgency). It holds 35 laws in five groups (grouping, decisions and memory, expectations, speed and effort, persuasion), each turned into what to do in the build, plus the honesty rules that keep the persuasion laws legal and on-brand: no pre-ticked consent, no fake former prices, no invented counts or reviews. Load it with taste and awesome-design. Skip it for pure visual styling with no interaction and for code with no screen."
---

# Laws of UX, as build rules

A law explains why a screen works or fails. It never justifies a trick. The
last group, persuasion, is where honest design and dark patterns use the same
law, so it carries rules, not just advice.

## Grouping: how people see structure

- **Proximity.** Things near each other read as a group. Space between groups
  must be clearly larger than space inside them; use the spacing tokens, not
  borders, first.
- **Similarity.** Things that look alike seem to do the same thing. One style
  per role: every button that submits looks the same; a link never looks like
  a button.
- **Common region.** Things inside one boundary read as a group. A card or a
  tinted panel groups; a box around everything groups nothing (`taste`: no
  boxing everything in).
- **Uniform connectedness.** Things joined by a line or a shared background
  read as related: steps in a stepper, a selected range on a calendar.
- **Prägnanz.** People see the simplest shape possible. Plain geometry and
  clean alignment beat ornament.

## Decisions and memory

- **Hick's law / choice overload.** More options, slower decisions. One
  primary action per view; long menus get grouped or searched (⌘K).
- **Miller's law, chunking, working memory.** People hold a handful of items.
  Break phone numbers, codes and long forms into chunks and steps.
- **Recognition over recall.** Show options instead of making people remember
  them: recent items, suggestions, visible filters, labelled icons.
- **Serial position.** First and last items are remembered best. Put the key
  nav items and the key message at the ends.
- **Von Restorff (isolation).** The one thing that differs gets remembered.
  This is why there is one accent per view (`taste` #1).
- **Cognitive load.** Every extra choice, word and style costs attention. Cut
  before adding (`awesome-design`, `restraint`).
- **Selective attention / banner blindness.** People skip anything that looks
  like an ad. Real information never goes in a flashy banner, a sidebar box or
  an "ad" shape.

## Expectations

- **Jakob's law.** People spend most of their time on other sites and expect
  yours to work the same. Logo top left goes home, cart top right, standard
  form behaviour. Be original in look, not in mechanics.
- **Mental models.** People use the product the way they think it works. Name
  things in the client's customers' words, not internal ones.
- **Paradox of the active user.** Nobody reads instructions. The interface
  explains itself through labels, empty states and defaults, never a manual.
- **Postel's law.** Accept messy input (phone formats, spaces, capitals),
  output clean data. Validate kindly, server-side too (`meridian-engineering`).
- **Tesler's law.** Some complexity cannot be removed, only moved. Move it to
  the system, not the user.
- **Occam's razor.** The simplest design that works wins.
- **Pareto.** About 80% of use comes from 20% of features. Make that 20% fast
  and obvious; the rest can sit one level down.

## Speed and effort

- **Doherty threshold.** Respond within 400ms or show progress. Skeletons
  holding the final footprint (`taste` #5, `apple-interface`).
- **Fitts's law.** Big, near targets are faster. Touch targets at least 44px,
  primary actions where the thumb is.
- **Goal-gradient.** People speed up near the end. Show real progress in
  multi-step flows ("Step 2 of 3").
- **Zeigarnik.** Unfinished tasks stick. A saved draft or "finish your
  booking" works, if it is true and easy to dismiss.
- **Parkinson's law.** Tasks expand to fill the time given. Short forms and
  autofill finish faster; a real deadline (a date hold expiring) can be shown,
  an invented one cannot (see Persuasion).
- **Peak-end rule.** People judge by the best moment and the last one. Spend
  craft on the confirmation screen and the follow-up email.
- **Aesthetic-usability, flow.** Good-looking design is forgiven more, and an
  uninterrupted flow keeps people in. Neither excuses a broken state.

## Persuasion, with rules

These work, and each one is also how a dark pattern works. The rule decides.

- **Default effect.** Most people never change a default. Default to what
  helps the customer (the common package, the sensible date). Never pre-tick
  consent: marketing emails, data sharing and add-ons start unticked. Under
  GDPR a pre-ticked box is not consent (Recital 32).
- **Anchoring.** The first number sets the bar. Show the full package first
  when it is a real option. A struck-through "was" price must be a price the
  client actually charged (FTC Guides Against Deceptive Pricing, 16 CFR 233).
- **Loss aversion.** Losing hurts more than winning pleases. Frame real
  costs honestly ("dates book out in May" when true). No fake countdown
  timers, no invented "only 2 left".
- **Social proof.** People do what others do. Only real counts, real reviews
  and logos of real clients, with permission. The FTC's 2024 rule bans fake
  reviews and testimonials, and `taste` #7 already renders a missing number as
  a visible slot, never an invented one.

## Where this came from

@zen_ux, "15 More UX Laws (in under 30 seconds)", TikTok, uploaded MP4 read
2 Dec 2026 (frames and transcript): Pareto, similarity, common region,
Prägnanz, uniform connectedness, Occam's razor, banner blindness, recognition
over recall, mental models, paradox of the active user, Parkinson's law,
default effect, anchoring, loss aversion, social proof. The title implies an
earlier fifteen that was not sent, so the rest of the canonical set comes from
lawsofux.com (Jon Yablonski, read the same day). The build rules and the
persuasion rules are Otis's, not the creator's. The creator's own examples
included a pre-ticked "Send me marketing emails" box for the default effect;
that is the pattern this skill forbids. Not read: the "free cheat sheet" in
the creator's bio.
