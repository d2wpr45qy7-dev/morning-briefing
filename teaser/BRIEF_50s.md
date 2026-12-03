# BRIEF — first 50 seconds of the Long Edit (supersedes the beat list in HANDOFF.md section 3 for this pass)
Read HANDOFF.md first (style, palette, lessons, working style). Doyle = **John Doyle** (BlazeTV, "John Doyle and BlazeTV").
The cloud session could not download any footage: YouTube returns "Sign in to confirm you're not a bot" for cloud IPs, and Wikimedia throttles video. Search works, so the sources below were identified from the cloud; **nothing has been downloaded or verified beyond titles/durations.** Run `scripts/fetch_footage.sh` on the user's computer, then continue there.

## Beat sheet (target 50.0s, 24fps = 1200 frames)
| Time | Beat | Picture | Sound |
|---|---|---|---|
| 0-6 | Buchanan opens | real Buchanan speech footage (strong, timeless line), framed in the 3D statue/stage style | his voice, clean, music very low |
| 6-14 | Trump 2016 win | clip or photo of the win | crowd cheering, then ducked ~12 dB; under it, Tucker Carlson pro-Trump talk about the Republican win |
| 14-24 | Biden failures, rapid | Biden "shut down" line -> Air Force One stairs stumble -> BLM riots | hard cuts, desaturated/flicker grade, music tension |
| 24-34 | Butler | photo of Trump at the podium + him speaking -> **cut to black + total silence** (the real shot audio, if the clip has it, else silence only; do not synthesize gunfire) -> music + cheering return as the fist-pose photo **rotates in from the bottom with the bottom-right corner as the axis** | John Doyle rant about the political win underneath; find a real line "Total patriot victory" (search Doyle episodes with whisper word timestamps) |
| 34-50 | Vance arrives | **Vance walks in from the side (matted: rembg/RVM), takes position at a podium** | John Doyle on how well the Trump admin is doing (background); Tucker Carlson sound-bites praising Vance over the walk-in; first Vance highlight begins |
Later (not in this pass): Vance highlights on America First / what he'd do better; ending = Vance "America First" -> Trump "America First" -> Buchanan "America First"; or best, Vance quoting Buchanan (candidate: NatCon clip below).

## Candidate sources (YouTube IDs; full list in scripts/fetch_footage.sh)
- Buchanan: qBm7SZ_WjYY (Face the Nation, "Make America first again", 10:24), y1rQKnTWEDQ (C-SPAN culture war, 48s), 2olwuAy3_og/eyRI0bhZ3kg (full 1992 address ~30 min)
- Trump 2016: dryG8uVBtmg (C-SPAN full victory speech 15:32), owuq_An4cnk (Guardian), Qsvy10D5rtc (ABC). Tucker on the win: SdsrhDkl_p8 (Fox, 10:00)
- Biden: nekvd4iw6Hg ("shut down the virus, not the US", 1:28), iQgv1ChNblk (stairs, 1:36), N7bDqi7sJqI (stairs, 46s). Riots: ZUKvlVYzAhs (AP 1:15), v1y_MiCJuk8 (45s), cgyR3nSvyf0 (CNN 7:22)
- Butler: LAk6dXEzIUo (2:12), XL3D0h5j0Lo (4:36, fist pump), 1ejfAkzjEhk (2:10)
- Doyle: fMiVxBCEwss (Top 5 Overlooked WINS from Trump's 2nd Term, 43:57), 3MbySyCaTB8 (rant re Trump losing, 54:51 — fan upload)
- Tucker on Vance: GDEyOHQkrqU (22s, 2022); better lines likely in 0g_I6Ug5d1k / 5AONkDJHMlY (they are about Vance-Tucker friction, check tone) — search more
- Vance highlights: t2sITy4Ks5g (AmericaFest 2025), cYzXBA7zucI (RNC), ybBEMfF7LQY (July 4, 250th), IvheASRITtY (Europe)
- Vance quoting Buchanan: xgLqelvlucU ("JD Vance quotes Nixon, praises Pat Buchanan at NatCon 2", 1:43) -> use for the Vance->Buchanan hand-off
- Vance walk-in (public domain): Wikimedia Commons "JD Vance enters Oval Office for the first time (January 21, 2025).webm" (27s)

## Technical notes for this pass
- Statue look: build `Statue` (three.js, depth/normal/alpha/clay maps already in public/people/ for Vance, Tucker, Buchanan). Trump needs the same maps from a photo: run scripts/bake.py + scripts/depth.py after adding `public/people/trump.jpg` (podium/fist-pose photos are copyrighted — user to supply; or PD White House portrait for the statue bust).
- Footage drives `<OffthreadVideo>` from `src/edl.json` ({file,in,out,speed,vol,lowerThird}); captions from whisper word timestamps (decode audio with ffmpeg to float32 16 kHz and pass the numpy array to faster-whisper).
- Voices may be sped/slowed with pitch preserved (`atempo`, 0.9-1.15x); normalise to -16 LUFS; music bed sidechained to speech (`sidechaincompress`), silence for the shot beat. The current procedural music bed is weak — replace.
- No handheld, no bounce; Easing.bezier(0.16,1,0.3,1). Contact-sheet checks only; no full render until the user asks. Deliver a 50.0s render when done.

## PROMPT FOR THE NEW CHAT
Read teaser/HANDOFF.md and teaser/BRIEF_50s.md. I have run teaser/scripts/fetch_footage.sh; the clips are in teaser/footage/raw/. Build and render the first 50 seconds of the long edit exactly per the beat sheet in BRIEF_50s.md, in the cream / Old Glory red / Old Glory blue style with lit 3D statue figures, professional (no PowerPoint feel, no handheld, no bounce), hype and precise, with the music sitting behind speech and voices adjusted to fit. Pick the actual in/out points by transcribing the footage and choosing the strongest real lines; never alter or fabricate what anyone says; if a requested line (e.g. "Total patriot victory") cannot be found in the footage, tell me instead of faking it. Ask me only for what is missing in one short message, check work with contact sheets, then deliver the 50-second mp4 and the render command. Treat me as the boss: report completion, no filler, no unsolicited caveats, don't tell me what to do.
