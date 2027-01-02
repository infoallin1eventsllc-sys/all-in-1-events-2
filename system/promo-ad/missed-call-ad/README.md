# "The call you never got" (2 Jan 2027, FINISHED in four sizes, his song 1)

Otis: "Build ad 1 preview", then "Use song 1". Format: story (playbook 7c: a person at a moment, the problem by name, what it costs, the business that
helps, after, one step). 37.4 s, 9:16. Not on his numbered ad list, not posted, not in the email list.

- **Story:** Tuesday night, 8:47. The pipe under her sink just let go. She grabs her phone, and finds three plumbers. Two have a button
  to call. One has a page she can't read. That one is yours. You never hear the phone ring. You just wonder why it's slow. Let's make
  you the one she calls. Call now, and get a quote at Meridian Interface.
  Changed from the script he read: "Her water heater just quit" became the pipe under her sink, to match the licensed film.
- **Look:** cold dark night until the call, lamp light after it. One accent, call-button green. Hanken Grotesk, words land as they are
  said. The owner is one unbroken shot: dark and still, then the phone rings and he smiles (that is how it was filmed; only the light
  is changed). Everything that matters sits inside x 60-1020, y 450-1470.
- **Sound:** the song stops at 18.3 s and stays out until after the ring (24.75 s); between the words there is nothing but a faint tick.
  Ring, buzz, drip, splash and tick are made in `sfx.py`. `songs.sh` shapes any song to this.
- **The phones** are drawn in `ad.html`: "First plumber", "Second plumber", "Third plumber", "Your Business". No real company, no search
  engine's logo, no claim about ranking.
- **Pacing:** cuts fall on the beat of his song (115 a minute). First cut 2.1 s in the finished file (the clock flips at 1.93 s), offer and number from 27.5 s. The phone scene is 10.8 s
  long but its picture and headline change five times.
- **Ad research (playbook 12c):** same keyword look as the 3 signs ad (2 Jan, 0 credits): the longest running ad that fit was a business
  transformation story (756 days). Idea taken: show the change in one person's day.
- **Voice:** Bill (ElevenLabs, `pqHfZKP75CvOlQylNhV4`, eleven_multilingual_v2), one take, 441 free-plan credits.
- **Clips:** Adobe Stock free collection, licensed 2 Jan 2027: 474187129, 473646721, 1362586997, 573807186 (wall taken out by `key.py`).
  Licensed and not used: 1981393007.
- **Song: his pick is 1.** Offered (Adobe Stock free audio): 1 "Cinematic Hopeful (loop)" 1536842117, 2 "Lonely Souls loop (Downbeat Emotional
  Cinematic Guitar)" 676139859, 3 "Strings Piano Inspiration (loop 1)" 1536842535. Chosen by name, tempo and loudness, not by ear.
  Spare: "Night Rides loop" 676139844.
- **Shapes:** 9:16; 4:5 is the middle of the tall frames; 1:1 has its words pulled in from the edge; 16:9 is its own layout (words left,
  picture right, the clips cut again from the wide 4K originals; the logo ending on its own cream ground, no blurred sides).
- **Build:** `clips.sh <clips> <work>/sky`; `sfx.py <work>/sfx`; `songs.sh`; for each of 9x16, 1x1, 16x9 four `F=<shape> PART=i/4
  SKY=<work>/sky node render.cjs <work>/fr/fr-missed-<shape> all`; `build.sh <work>` (finished files in `<work>/fin`).
- **His Ad 21 since 2 Jan 2027** ("Add this ad to my ad list for my clients"): on his ads page, in `ad-list.json` and the client email list
  (`missed-call`, home services only, Drive `1zLyjwQun1mNv34AZRo-a_oQZw5gq3oPn`). Not done without his word: the website, posting.
- Other trades: change the first two clips and the words in `ad.html`; the owner, ring and ending stay.
