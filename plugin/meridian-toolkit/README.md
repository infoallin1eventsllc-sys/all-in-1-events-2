# meridian-toolkit

The skills built for Otis's projects, packaged as an installable Claude Code
plugin so they load in **every** project instead of only in this repo.

| Skill | What it carries |
|---|---|
| `meridian-stack` | What's enabled on the account, what's confirmed absent, and the exact tokens of both shipped design systems |
| `meridian-engineering` | Branch/commit discipline, no-build frontend stance, secrets rules, definition of done |
| `meridian-auth` | Back-end-only authorization: the two shipped patterns, anon-vs-service-role, RLS default-deny |
| `taste` | Otis's aesthetic defaults and slop list |
| `awesome-design` | Twelve craft principles plus the squint/grayscale/phone/stranger shipping test |
| `img2threejs` | Image or floor plan to an interactive 3D scene |
| `client-site-scaffold` | `/client-site-scaffold <name>` — a new client site the house way, in one pass |
| `council` | `/council <question>` — five seats argue independently, blind peer review, chairman synthesis |
| `restraint` | Five rungs before writing code, the over-builds this stack repeats, and the shortcut ledger |
| `cinematic-web` | What makes a landing page look expensive: hero media ranked, weight budget, the cheap techniques |
| `apple-interface` | The four states, navigation models, glass rules, spring motion — app-like surfaces |
| `dashboard-design` | Every dashboard: the default command-center look, anatomy, filters that move every number, honest sample data, an opt-in clickable 3D world view, the done-check |
| `humanizer` | Vendored blader/humanizer v4.0.0: removes the 26 signs of AI writing from client-facing prose; house note forbids adding facts |
| `motion-effects` | 20 named motion design effects (pop-in, count-up, mask transition, line draw, overshoot, impact shake and more): the job each does, the CSS build for no-build pages, the Remotion package for renders, and which are dropped and why |
| `ux-laws` | 35 laws of UX as build rules (grouping, decisions, expectations, speed, persuasion), with the honesty rules for defaults, anchored prices, urgency and social proof |
| `reverse-engineer-video` | A creator video into kept knowledge: the read scripts, how to trace each feature to its mechanism with a source, the library of every video read, where findings land |

## Install

**Every surface at once (recommended).** On claude.ai, open Customize →
Plugins (claude.ai/customize/plugins), choose Add → Add marketplace, enter
`infoallin1eventsllc-sys/all-in-1-events-2`, then install `meridian-toolkit`.
That one step reaches claude.ai chats, Cowork, Claude Code on the web, and
Claude Code in the terminal or desktop app when signed in to the same account
(run `/reload-plugins` in an open session). The marketplace reads the repo's
default branch, `main`, so new skills reach it only once their branch merges.

Do not also upload the same skills as zips (claude.ai/customize/skills): that
gives Claude two copies of one skill.

**Terminal only.** From a terminal on your own machine:

```bash
claude plugin marketplace add infoallin1eventsllc-sys/all-in-1-events-2
claude plugin install meridian-toolkit@meridian
```

Or point at a local clone while iterating:

```bash
claude plugin marketplace add /path/to/all-in-1-events-2
claude plugin install meridian-toolkit@meridian
```

Verify with `claude plugin list`. Update after pushing changes with
`claude plugin marketplace update meridian && claude plugin update meridian-toolkit`.

## Why a plugin rather than saved skills

Saving each skill to the account works, but a plugin is **versioned and
reviewable**: the skills live in git, changes arrive through commits, and the
same install command gives any machine — or anyone you work with — the identical
set. Personal settings stay out of it.

## Editing

`plugin/meridian-toolkit/skills/` is the source of truth for the plugin.
`.claude/skills/` in this repo is the source of truth; `/sync-toolkit` copies
the cross-project ones here. When a skill changes, run `/sync-toolkit`, then bump `version` in
`.claude-plugin/plugin.json` and push.

Validate before pushing:

```bash
claude plugin validate plugin/meridian-toolkit
claude plugin validate .claude-plugin/marketplace.json
```
