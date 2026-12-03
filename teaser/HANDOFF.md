# HANDOFF — "Long Edit" teaser (Remotion), for a new chat on the user's own computer

Paste the PROMPT at the bottom into a new Claude Code chat opened in the project folder. Everything else here is context that chat should read first.

---------------------------------------------------------------------
## 0. Who / how to work with the user (Marcus)
- Boss/employee dynamic. Do not tell him what to do. Report when something is complete. Push back once if needed, but his word wins.
- No filler, no unsolicited caveats, prose over bullets unless asked, add depth.
- For code: edit only what he specifies; ask before broad structural changes. Treat each deliverable as the final one.
- He wants LOW credit/token usage: probe cheaply (contact sheets, single stills), never full renders just to check, no repeated large file reads.
- Matching tone: he's a paleo-con / America First / cultural-nationalist; pro-Vance in THIS project. The two reference videos (below) are made by an opposing (groyper) account and are anti-Trump/anti-Vance; he wants only their PRODUCTION QUALITY AND STYLE, not their messaging. Never put words in a real person's mouth, never fake quotes/stats. All speech must be real clips; any on-screen "failures of the admin" must be real, sourced numbers he supplies.

## 1. Reference videos (style target)
- https://x.com/youngmajorityus/status/2127485313647878597  (24.3s teaser, 1920x1080, 24fps, 584 frames, "Announcement soon")
- https://x.com/youngmajorityus/status/2117338584135119086  (40s, 1920x1080, contest winners; NOT analysed)
- Direct mp4 of the first was fetched via `https://api.fxtwitter.com/youngmajorityus/status/<id>` (media.all[].url). It is NOT in the repo.
- Reference structure (24fps): black open w/ tiny caption 0-0.9s; ~18 hard cuts at 0.92, 4.21, 7.5, 9.54, 11.2, 11.6, 12.04, 14.2, 14.6, 15.04, 18.7, 21.58s; ends on solid black from 22s with red "Announcement soon."
- Visual language of reference: ONE flat saturated colour field (red) with dark, heavily-lit silhouette BUSTS of real people that look like 3D-rendered/sculpted STATUES on circular pedestals; extreme close-ups of half-faces; horizontal and vertical SLICED EYE-STRIPS sliding in; clean logo cards (Palantir/CIA seal) and white tweet / news-headline cards with soft shadow beside the bust; profile silhouettes; ends with brand wordmark ("youngmajority") then typed tagline. Small, precise, geometric sans typography (Montserrat-like). Very high production polish, hard cuts, smooth deceleration motion, no bounce, no shake.
- Reference voiceover transcript (for pacing only): "It's like a heist. Everybody in the crew has a role... [one person] is gonna be the voice... [another] the face... [another] the money..." Each beat gets a new figure + a card.

## 2. Palette (user-mandated)
Cream canvas #F9F6EE (parchment #F2EDE1, white cards #FFFFFF), ink/navy #0F172A, Old Glory red #B22234, Old Glory blue #3C3B6E. Cream is primary; red and blue are secondary accents. (Reference was all-red; user wants cream-dominant with red/blue.)

## 3. What the user wants now — "the long edit" (his words, organised)
Sequence, with real clips of real people:
1. A real Pat Buchanan speech clip.
2. Tie into Trump winning his first term (2016 election-night/victory footage).
3. A short "FIGHT FIGHT FIGHT" clip (Trump, Butler, July 2024).
4. A real Tucker Carlson speech clip.
5. Trump at a podium -> the shot -> SCREEN GOES BLACK and SOUND STOPS (silence, do not synthesise gunfire) -> then the iconic first-up fist pose "rotates up" into screen (3D statue/relief rotating up, see section 5) -> another Trump speech clip.
6. A "good Doyle rant" — WHO "Doyle" IS IS UNCONFIRMED. Ask the user (not guessed). Leave a slot.
7. Tucker saying that what we're doing isn't working; ON SCREEN: the failures of this administration (real, sourced numbers/headlines supplied by the user, shown as cards) and "we need something new".
8. JD Vance WALKS IN FROM THE SIDE (real video of him walking, background removed/matted), gets into position in front of a podium.
9. Highlights of Vance talking about the future of America First and what he wants to do better — highlights only.
10. Ending: best case, JD Vance quoting Pat Buchanan with a seamless hand-off to Buchanan; otherwise a supercut: Vance says "America First" -> Trump says "America First" -> Buchanan says "America First".

Hard requirements from the user's latest feedback:
- Professional, NOT PowerPoint-like. NO handheld/shake feel. Hyper motion graphics: smooth, precise, no bounce.
- The figures should look like BLENDER STATUES with a 3D effect (lit sculpted busts, rotating).
- Hype, new, young, youthful, energy, precision.
- Music "spot on", sits BEHIND the speech and voice, built around the speech; voices/speeches may be sped up or slowed to match the feel (use pitch-preserving tempo changes).
- On v2 (the previous 24s montage) he said: "good", but music needs work, wants better transitions and lighting effects, and for it to look like a real edit rather than a PowerPoint.

## 4. Repo / files (branch `claude/busy-volta-5btxem` of github `d2wpr45qy7-dev/morning-briefing`, folder `teaser/`)
Committed and pushed unless noted.
- `teaser/package.json`, `remotion.config.ts`, `tsconfig.json` (resolveJsonModule on). Remotion 4.0.548, React 19.3.1, zod 3.22.3, @remotion/google-fonts. Installed after last commit (NOT yet used/committed): `three@0.187`, `@react-three/fiber@9.8.2`, `@remotion/three@4.0.548`, `@types/three`.
- `src/Root.tsx` (Composition "Teaser", 1920x1080, 24fps, 584 frames), `schema.ts` (zod props: palette, people[], copy{}, audioSrc), `Teaser.tsx` (v2 scenes, driven by `cuts.json`), `Fx.tsx` (Grain, Vignette, Wipe, Cam, Halftone, EXPO easings), `Cards.tsx` (TweetCard, NewsCard), `Graphics.tsx` (SealMark, LogoMark; old vector Bust/CloseUp/Eye are legacy), `cuts.json` (scene list, sums to 584).
- `scripts/bake.py`: Haar face detect (needs opencv-python-headless==4.10, NOT 5.x) -> duotone looks `<id>_ink|red|blue.jpg`, eye-strip crops `<id>_eyes_<look>.jpg`, `public/people/faces.json`.
- `scripts/depth.py`: runs Depth-Anything-V2-small ONNX (HF `onnx-community/depth-anything-v2-small`, `onnx/model_quantized.onnx`) -> `<id>_depth.png`, `_normal.png`, `_alpha.png` (Otsu cutout, verified clean for all three), `_clay.jpg`. NOT yet committed.
- `scripts/audio.py`: generates `public/bed.wav` (128 BPM procedural bed: kick/hat/clap, impact + whoosh on every cut, riser into brand reveal, typewriter ticks) from `cuts.json`. User says the MUSIC NEEDS WORK — it is a basic procedural bed. Replace with a properly arranged, sidechained bed that ducks under speech.
- `public/people/`: `tucker.jpg` (CC BY-SA 4.0), `vance.jpg` (public domain, March 2026 official portrait), `buchanan.jpg` (PD, 1985 White House, only 650px wide so close-ups are soft), `CREDITS.txt`, baked looks, depth/normal/alpha/clay maps.
- `ref/`: `meta.txt`, `transcript.txt` (whisper base.en of the reference), `storyboard.jpg` (1fps contact sheet). The reference mp4 is not in the repo.
- Google Drive (msjn1776@gmail.com) folder "Teaser project": https://drive.google.com/drive/folders/1eMr2ZVwwAWIxLuU1vO18MKHqH8iiuJfH  (zip of v1 project, storyboard, transcript; reference mp4 too big to upload).
- Rendered v2 (user liked it): 24.3s, 1080p, with audio. Render cmd: `npx remotion render src/index.ts Teaser out/teaser_v2.mp4 --crf=18`. Compress for sharing with ffmpeg crf 25.

## 5. The "Blender statue" look — plan (not built yet; deps installed, scripts/depth.py done)
Build a `Statue` component with @remotion/three `<ThreeCanvas>` (transparent canvas over a flat colour/gradient field):
- PlaneGeometry ~256-320 segments; `displacementMap`=`<id>_depth.png` (scale ~0.8-1.0, bias -0.5), `map`=`<id>_clay.jpg`, `normalMap`=`<id>_normal.png`, `alphaMap`=`<id>_alpha.png` with alphaTest ~0.5. MeshStandardMaterial roughness ~0.5, slightly warm stone/marble tint.
- Lights: low ambient; moving warm key SpotLight sweeping across; RED rim light left, BLUE rim light right (Old Glory colours); subtle fresnel-ish rim; contact shadow / circular pedestal disc under the bust to match the reference's podium base.
- Motion: smooth eased orbit of +-15-22 degrees only (a displaced plane is hollow beyond that), slow dolly. NO handheld. For the Trump "rotates up into screen" beat: rotate the mesh on X from -90deg to 0 with an expo-out ease, with a bright rim-light flash.
- If higher fidelity is wanted: generate a real 3D bust per person offline (e.g. TripoSR / Hunyuan3D / InstantMesh image-to-3D, or Blender sculpt + Remotion GLB via useGLTF) and use `<primitive>`; fall back to the depth-relief method above.
- Render stills with headless Chromium WebGL: `npx remotion still ... --gl=angle` (cloud used `--browser-executable=/opt/pw-browsers/chromium --chrome-mode=headless-shell`). On a normal machine omit those flags.
- Vance walk-in: matte the real clip with `rembg` (pip install rembg onnxruntime; model u2net or isnet-general-use) frame-by-frame or `rembg p` on extracted PNG frames; or use RobustVideoMatting (ONNX) for temporal stability. Re-composite as an alpha WebM/PNG sequence over a statue-style stage; add a ground shadow and rim-light grade so he matches the 3D busts.

## 6. Footage plan — do this on the user's machine
Cleared (public domain, US-government works) and findable on Wikimedia Commons / whitehouse.gov / the official White House YouTube channel:
- Trump: "Donald Trump Victory Speech.webm" (Commons, PD, ~305s) and "Donald Trump's acceptance speech RNC July 2016.webm" (PD, long).
- Vance: "JD Vance enters Oval Office for the first time (January 21, 2025).webm" (PD, 27s — ideal walk-in), plus "Vice President JD Vance Delivers Remarks ..." series (PD, many are 20+ minutes), "VP JD Vance (7641721609144896798).webm", etc.
NOT cleared (broadcast/third-party copyright; user decides fair-use and downloads them himself; the cloud assistant declined to bulk-download them): Pat Buchanan speeches (e.g. 1992 RNC "culture war" address, C-SPAN), Tucker Carlson clips, the Butler rally shot / "Fight, fight, fight" footage and the AP photo, any Doyle clip, and any quote of Vance citing Buchanan.
Suggested local tooling (the user runs these):
- `yt-dlp -f "bv*[height<=1080]+ba/b" --download-sections "*MM:SS-MM:SS" -o "footage/%(title)s.%(ext)s" <URL>` (use `--download-sections` to take only the needed seconds; keep sources in `teaser/footage/` and a `footage/SOURCES.md` listing URL + in/out + rights note).
- Find phrase timestamps: `faster-whisper` word timestamps (`pip install faster-whisper`; with av >= 14 incompatibility, decode audio via ffmpeg to float32 16k and pass the numpy array to `model.transcribe`). Search for "America First", "fight", etc. to auto-cut a supercut, with ~0.15s pre-roll and 0.25s tail.
- Voice speed/pitch matching: `ffmpeg -af "atempo=1.08"` (0.5-2.0 per filter, chain for more) or `rubberband` for better quality; keep within roughly 0.9-1.15x so voices stay natural. Loudness-normalise each voice to -16 LUFS.
- Music that ducks under voice: build music stems (or generate/choose royalty-free with a licence the user can verify), then `ffmpeg ... sidechaincompress=threshold=0.05:ratio=8:attack=5:release=250` keyed from the speech bus; time cuts to the speech and to musical beats; scheduled risers into reveals; hard silence on the "shot -> black" beat.
- Edit decision list: create `src/edl.json` of {clipFile, inSec, outSec, speed, lowerThird, captions} and drive Remotion `<OffthreadVideo startFrom endAt playbackRate>` from it, so speech clips are frame-accurate and swappable. Always add burned-in captions (kinetic, synced to whisper words).

## 7. Known issues / lessons
- Wikimedia upload server throttles/blocks video downloads and rapid image requests from the cloud IP: it returns an HTML error page saved as .jpg/.webm — always `file` the result. Use a descriptive User-Agent, back off, and prefer thumbnail URLs.
- `cv2.CascadeClassifier` missing in OpenCV 5.x — pin opencv-python-headless 4.10.0.84.
- faster-whisper with PyAV >= 14: `metadata_errors` TypeError — pass a numpy array.
- Remotion `spring()` bounce was rejected by the user ("bouncing slow effect isn't it"); use bezier expo-out easing only (`Easing.bezier(0.16,1,0.3,1)`).
- Keep Remotion stills cheap: render 3-8 frames and build one contact sheet with ffmpeg `hstack/vstack`, then view that one image.

## 8. Deliverables the new chat should produce
1. `Statue` 3D component + stills proving the look on all three figures (cream-dominant stage with red/blue lighting).
2. `edl.json`-driven `LongEdit` composition (1920x1080, 24fps; length set by the EDL), with clean slots for every clip in section 3, graceful placeholders when a clip is missing.
3. Audio pipeline: per-clip speed/loudness, music bed ducked by speech, silence beat, riser/impacts on cuts.
4. Vance walk-in matte + podium composite.
5. The exact `npx remotion render` command and a short list of which clips the user must drop into `footage/`.

---------------------------------------------------------------------
## PROMPT TO PASTE INTO THE NEW CHAT

You are an expert motion designer, video editor and Remotion engineer. Read `teaser/HANDOFF.md` in this repo first (it has the full context, the user's working style, file map, lessons learned and the footage plan), then read `teaser/src/Teaser.tsx`, `teaser/src/cuts.json`, `teaser/scripts/*.py` only as needed.

Goal: build the "long edit" described in section 3 of HANDOFF.md as a reusable Remotion project, matching the production quality of the reference style in section 1 but with the cream / Old Glory red / Old Glory blue palette in section 2. It must feel like a real broadcast-quality edit, not a PowerPoint: hard, precise cuts; smooth expo-out motion with no bounce and NO handheld shake; lighting effects, light leaks and clean transitions; the figures rendered as lit, rotating 3D statue busts (section 5); hype, youthful, high-energy, precise.

Steps: (1) Ask me for anything missing in one short message — specifically who "Doyle" is and which clips I have downloaded into `teaser/footage/` — then proceed without further questions. (2) Build the `Statue` 3D component using the depth/normal/alpha/clay maps already in `public/people/` and verify with a few stills (one contact sheet, not a full render). (3) Build the EDL-driven `LongEdit` composition with slots for every beat in section 3, with the shot -> black -> silence -> rotate-up beat, the Vance matted walk-in and podium, highlight cuts, and the Vance -> Trump -> Buchanan "America First" supercut ending. (4) Build the audio pipeline: whisper word-timestamps to find and trim phrases, pitch-preserving speed adjustments to fit the edit's feel, loudness normalisation, and a music bed that sits behind the speech with sidechain ducking and hits on the cuts; replace the weak procedural bed. (5) Use real clips only — never fabricate speech, quotes, statistics or footage of real people; on-screen "failures of the administration" must use real sourced items I provide. (6) Keep token use low: no full renders until I ask; contact sheets for checks. Finish by giving me the exact `npx remotion render` command, and commit and push only when I ask.

Treat me as the boss: report when something is complete, don't tell me what to do, no filler or unsolicited caveats, edit only what I specify, and ask before any broad structural change.
