# Live event page (started 16 Dec 2026)

Otis: "I want to create a new ad package for event planners using Meridian Interface products to help them promote
their events... if Meridian Interface don't have the product, let's create it."

Meridian had nothing an event planner could send guests to. This is that product: one link per event.

## What the first version does (`demo/index.html`, one file, sample event "Moonlight Market")
- **Guest page:** name, date, time, place, a live countdown, the schedule, "Save my spot" (name, email, how many people),
  then a ticket with a QR code and a ticket code, "Add to Google Calendar", and "Copy the invite".
- **Planner view:** people coming, checked in, spots left; find a guest by name or ticket code; Check in and Undo at the door;
  copy the list for a spreadsheet; one link and a QR code for flyers and posts.
- Tested at phone and laptop width: the form's two error messages, the ticket, the head count, check-in, search by code,
  no sideways scroll, no script errors.
- Review page: see SESSION.md (16 Dec).

## What it is not yet
- Guests are kept on the visitor's own device only. A real event needs a place to keep them (his Supabase): his decision.
- No ticket emails, no paid tickets (card payments are on hold; see `system/payments/PLAN.md`), no camera scanning at the door.
- The event's own video ad does not play at the top yet; the string lights stand in. In the product the planner's ad plays there.
- Not on meridianinterface.com (nothing on his site changes without his yes).

## The event planner package it belongs to (proposed, his to approve)
1. Live event page (this).
2. One event video ad in every social shape, with countdown cuts (two weeks out, this weekend, tonight).
3. A live digital card for the planner, playing the newest event's ad.
4. Flyer and story pictures with the event's QR code.
5. After the event: a recap ad from their photos, and guest follow-up drafted in the Agent CRM (nothing sent until approved).
Then: Meridian's own ad for this package (ad research, two hooks, licensed song options, every shape).
