# Product ads: Agent CRM and Hiring portal (started 14 Dec 2026)

Otis: two ads in the swarm cursor style, "someone talking over it, showing how the product works for their particular niche."
- Voice: Sarah (vidIQ voice EXAVITQu4vr4xnSDxMaL), 28 vidIQ credits, lines in `scripts.json`.
  Listening page: https://claude.ai/artifact/4ZvjygsFf3fLnYUNU5tiHH (audio kept in the session scratchpad, not in git).
- Ad research (playbook 12c, 0 credits): real estate tech, Century 21 Keim "16 AI-powered tools working for you 24/7"
  (418 days, video); hiring software, Back Door Hire Solutions "Death, taxes, and back door hires" (818 days, video,
  one blunt problem line). Ideas only.
- Agent Dashboard repo, branch `claude/realestate-remodel-templates` (commit 451cc45): two new templates,
  "Real estate team" (Harbor Lane Realty) and "Remodeling & roofing" (Stonegate Builders); 43/43 tests pass.
  Not merged, not on the website. Screens: https://claude.ai/artifact/KQYxvewfCnXae5BcYUTxXM
- Next: CRM ad (swarm builds the real estate setup over the hook, then a hot lead is scored, the follow-up is drafted
  and "You" taps Apply, captions from Sarah's lines, logo ending), remodel version, then the Hiring ad (careers page
  + board with a stub API), four shapes each, review page.

## CRM ad build (14 Dec, evening)
- `crm/room-crm.html`: the swarm room (copy of agent-swarm-ad/room.html) with `#preset=realestate|remodel`, the preset's
  agent names on the cursors, Sarah's lines as the typed captions, a time warp (the swarm build plays at about 2x
  under the hook and "Meet your Agent CRM"), and a new phase from 10.6 s: the hottest lead is highlighted, its record
  opens, the demo's own "Draft a follow-up" writes the email (the cursor tag is the agent the demo names), an
  "Approve, save to Gmail drafts" button is clicked by "You" and turns into "Saved to Gmail drafts · nothing sent"
  (what the live Agent Dashboard's Apply does; the public demo itself only offers Copy). Camera reads the email at 2.15x.
- `crm/render.cjs` (SITE, PRESET env), `crm/mix.py` (Sarah + Meridian's own score landing on the cut + own effects,
  -16 LUFS), `crm/build.sh` (cut to the clean logo ending at 20.8 s, Agent CRM plate, 26.6 s, four shapes).
- The render site (room + the dashboard's public build from the templates branch + fonts) lives in the scratchpad.
- First cut, real estate 9:16: https://claude.ai/artifact/GngStEGidhA5yLA9dZ9ps1
- Hiring ad: the hiring API's `npm run dev:local` runs the real API, database and board locally (needed `chmod 777 .local`
  as root); film the real board.
