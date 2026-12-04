# NEW CHAT PROMPT — Long Edit, first 50 seconds (self-contained)

Paste everything below the line into a new Claude Code chat opened on the user's own computer, in the `teaser/` folder of the repo `d2wpr45qy7-dev/morning-briefing` (branch `claude/busy-volta-5btxem`). It is written so the new chat needs nothing else, but `teaser/HANDOFF.md` and `teaser/BRIEF_50s.md` in the repo hold extra detail.

----------------------------------------------------------------------

You are an expert motion designer, video editor, audio mixer and Remotion engineer. Build the video described below. Read this whole message first; it is the complete brief and contains the user's own words.

## 1. Who you work for and how
The user is Marcus. He is the boss; you are his employee. Report when something is complete; never tell him what to do, especially when he is double-checking something. No filler or affirmations, no unsolicited caveats, prose over bullets unless he asks. Push back once if something is genuinely wrong, but his word wins. For code: edit only what he specifies and ask before broad structural changes. Treat each deliverable as final (more versions will follow). He wants LOW usage: probe cheaply, verify with a few stills or one contact sheet, no full renders until he asks (the one exception is the 50-second deliverable below).

## 2. What to make
"Make the first 50 seconds of this and deliver it to me, and then I will judge it." Output: a single 50.0 s 1920x1080 24 fps mp4 (1200 frames) plus the exact `npx remotion render` command and a short list of any clip you still need. The full video later continues beyond 50 s; this pass is only the opening.

### The video in the user's own words (verbatim — follow it)
> Open with Patrick Buchanan giving a speech, this should be a speech where there is camera footage of him giving it, that is strong, timeless, and works with the video coherently.
>
> Then move to a clip or photo of trumps 2016 win, in the background you should hear cheering and in the background after the cheering is slightly quieted Tucker Carlson giving a pro-trump talk and/or talking about the republican win.
>
> Followed by a series of clips of joe biden saying the country is being shut down, him stumbling on the stairs, and the BLM riots.
>
> Then a picture of trump standing at the podium where he got shot and show him giving his speech, then black and silence as we hear a gunshot, then we see the video again and hear the music again and cheering as a picture of trump in the stance he took after getting shot rotated from the bottom and using the right hand corner as the axis and rotating in, at the same time we hear in the background maybe a rant or speech from John Doyle about the win we had politically and find someone at some point saying "Total patriot victory".
>
> then use a speech from John Doyle talking about how well the trump admin is doing and put that in the background and also use sound bites from Tucker Carlson talking about how good Vance is as JD Vance is walking in from the side (you can get a video of him walking and take out the background) and then have him get into a position in front of a podium and them have highlight clips of him talking about the future of America First and what he wants to do better etc. just highlights from him that show his best clips.
>
> Then at the end show the final JD Vance highlight him saying America first, then show trump saying America first, then back to Buchanan saying America first.

(The first 50 s covers the sequence up to and including Vance walking in, taking his podium position and the first highlight. The Vance highlights and the final "America First" triple — Vance, then Trump, then Buchanan — come later; do not render them now but design the project so they slot in. Earlier the user also said: best case, find Vance quoting Pat Buchanan and hand off seamlessly from Vance to Buchanan; candidate: the YouTube clip "JD Vance quotes Nixon, praises Pat Buchanan at NatCon 2", ID xgLqelvlucU.)

### Beat sheet for the 50 s (24 fps)
| Time | Beat | Picture | Sound |
|---|---|---|---|
| 0-6 s | Buchanan opens | real Buchanan speech footage (strong, timeless line) in the 3D statue/stage style | his voice clean, music very low |
| 6-14 s | Trump 2016 win | clip or photo of the win | crowd cheering, then ducked about 12 dB; under it Tucker Carlson pro-Trump talk about the Republican win |
| 14-24 s | Biden / unrest, rapid | Biden saying the country is being shut down -> stumbling on the stairs -> BLM riots | hard cuts, tense music |
| 24-34 s | Butler | photo of Trump at the podium + him speaking -> BLACK and SILENCE as the gunshot is heard (use the real audio from the Butler clip; if the clip has none, silence only and tell the user) -> picture and music return with cheering as the photo of Trump's raised-fist stance ROTATES IN FROM THE BOTTOM using the RIGHT-HAND (bottom-right) CORNER AS THE AXIS | John Doyle rant about the political win in the background; find a real line "Total patriot victory" |
| 34-50 s | Vance arrives | Vance WALKS IN FROM THE SIDE (real walking video, background removed), gets into position in front of a podium; first highlight starts | John Doyle on how well the Trump admin is doing (background); Tucker Carlson sound-bites about how good Vance is |

John Doyle = **John Doyle** of "John Doyle and BlazeTV".

## 3. Look and feel — the user's requirements
- Reference style (production quality, not messaging): two videos by the account @youngmajorityus — https://x.com/youngmajorityus/status/2127485313647878597 (24.3 s teaser, 1920x1080, 24 fps) and https://x.com/youngmajorityus/status/2117338584135119086 (40 s). Fetch metadata and the mp4 through `https://api.fxtwitter.com/youngmajorityus/status/<id>`. The user says those videos are made by an opposing (groyper) account and are anti-Trump/anti-Vance; he wants only their quality and style, NOT their messaging. His video is pro-Trump/pro-Vance/paleo-conservative, America First.
- What the reference does: one flat saturated colour field with dark heavily-lit busts of real people that look like **3D-rendered / Blender statues on circular pedestals** with a 3D effect; extreme close-ups of half faces; horizontal and vertical sliced eye-strips sliding in; logo cards and white tweet/news-headline cards with soft shadow beside the bust; profile silhouettes; ~18 hard cuts in 24 s (cuts at 0.92, 4.21, 7.5, 9.54, 11.2, 12.04, 14.2, 15.04, 18.7, 21.58 s); ends on a brand wordmark then typed tagline; small precise geometric sans typography; very polished, smooth deceleration, no bounce.
- User's words on quality: "the same quality and similar style"; "it needs to be hype, it needs to be new, young, youthful, full of energy and precision"; "professional and less like a powerpoint slide"; "I don't want the hand held feel"; "hyper motion graphics, smooth, professional, just like the video quality of their edit"; "it seems like the figures were made in blender as statues and then they had that 3D effect"; "real people ... based on some drawing or model or something" (i.e. photoreal statue-like figures of the REAL people, not generic silhouettes or placeholders); "real images, not these place holder things"; "better transitions and lighting effects and making it look like a real video/edit rather than a power point presentation".
- Rejected: slow, orderly, simple, "obviously AI coded"; bouncy spring motion (use fast ease-out only: `Easing.bezier(0.16, 1, 0.3, 1)`); handheld/shake; PowerPoint-style slides; generic cut-out people; placeholder graphics. Accepted: the previous 24 s v2 montage ("the new video you did was good ... can be fixed"): real licensed portraits with duotone treatment, 23 fast cuts, kinetic Anton typography, wipes, cream stage with marquee text.

### Palette (mandatory defaults, all overridable via props)
- Primary canvas: warm cream **#F9F6EE** (parchment/card surfaces **#F2EDE1** and **#FFFFFF**, soft warm shadows)
- Primary ink / body text: deep navy slate **#0F172A**
- Secondary accent 1: Old Glory Red **#B22234** (key emphasis words, focal highlights, callout badges)
- Secondary accent 2: Old Glory Blue **#3C3B6E** (structure, borders, subheaders, icons)
- Cream is primary; red and blue are secondary. Keep strong contrast so red/blue pop off cream. Statue rim lights: RED from one side, BLUE from the other, warm key light sweeping. Fonts used so far: Anton (display caps), Inter (UI/body), Playfair Display 800 (headline cards); keep or improve.

### Audio requirements (user's words)
"Music needs to be spot on and in the background supporting and made around the speech and voice, the voices and speeches need to be sped up or slowed down in order to match the video feel." Implement: pitch-preserving tempo changes to voices (about 0.9-1.15x via ffmpeg `atempo` or `rubberband`), loudness-normalise each voice (about -16 LUFS), a music bed that sits behind speech with sidechain ducking (`sidechaincompress`), hits/risers on cuts, real hard silence on the shot-to-black beat. The earlier procedural music (scripts/audio.py: 128 BPM kick/hat/clap + impacts) was judged weak ("the music needs some work") — replace it with a properly arranged bed (use royalty-free/licensed music the user can verify, or a much better generated arrangement) built around where the speech sits.

## 4. Hard rules on content
- Use REAL clips only. Never alter, splice, synthesise or fabricate what any real person says; never invent quotes, statistics or "failures of the administration" text — on-screen claims must come from real, sourced items the user provides. If a requested line (e.g. "Total patriot victory") cannot be found in the footage, say so instead of faking it. No synthesised gunfire: use the real audio from the Butler clip or silence.
- Credit/licence: Vance portrait is public domain; Tucker portrait CC BY-SA 4.0; Buchanan 1985 portrait public domain (all in `public/people/CREDITS.txt`). The user is responsible for rights on broadcast clips he supplies.

## 5. Footage — what exists and how to get it
The cloud session that prepared this could NOT download footage: YouTube returns "Sign in to confirm you're not a bot" to cloud IPs and Wikimedia throttles video, so no footage was ever downloaded and nothing below was verified beyond titles/durations. On the user's own computer run, from `teaser/`: `bash scripts/fetch_footage.sh` (yt-dlp, 720p into `footage/raw/`; if YouTube asks to sign in add `--cookies-from-browser chrome`). If clips are missing from `footage/raw/`, ask for them in ONE short message.
Candidate YouTube IDs:
- Buchanan: qBm7SZ_WjYY (Face the Nation, "Make America first again", 10:24), y1rQKnTWEDQ (C-SPAN culture war, 48 s), 2olwuAy3_og and eyRI0bhZ3kg (full 1992 address ~30 min)
- Trump 2016 win: dryG8uVBtmg (C-SPAN victory speech 15:32), owuq_An4cnk (Guardian), Qsvy10D5rtc (ABC). Tucker on the win: SdsrhDkl_p8 (Fox, 10:00)
- Biden: nekvd4iw6Hg ("shut down the virus, not the US", 1:28), iQgv1ChNblk (stairs, 1:36), N7bDqi7sJqI (stairs, 46 s). Riots: ZUKvlVYzAhs (AP 1:15), v1y_MiCJuk8 (45 s), cgyR3nSvyf0 (CNN 7:22)
- Butler: LAk6dXEzIUo (2:12), XL3D0h5j0Lo (4:36, fist pump), 1ejfAkzjEhk (2:10)
- John Doyle: fMiVxBCEwss (Top 5 Overlooked WINS from Trump's 2nd Term, 43:57), 3MbySyCaTB8 (rant, 54:51, fan upload)
- Tucker on Vance: GDEyOHQkrqU (22 s, 2022); search for better praise lines (check tone of 0g_I6Ug5d1k, 5AONkDJHMlY)
- Vance highlights: t2sITy4Ks5g (AmericaFest 2025), cYzXBA7zucI (RNC), ybBEMfF7LQY (July 4, 250th), IvheASRITtY (Europe)
- Vance quoting Buchanan: xgLqelvlucU (1:43)
- Vance walk-in (public domain, Wikimedia Commons, download in a browser): "JD Vance enters Oval Office for the first time (January 21, 2025).webm" (27 s). Also PD on Commons: "Donald Trump Victory Speech.webm" (305 s) and "Donald Trump's acceptance speech RNC July 2016.webm".
Photos of Trump at the Butler podium and the raised-fist stance are copyrighted (AP/others): the user supplies them (or stills extracted from his clips) as `public/people/trump*.jpg`.

## 6. Technical state of the repo (branch `claude/busy-volta-5btxem`, folder `teaser/`)
- Remotion 4.0.548, React 19.3.1, zod 3.22.3, @remotion/google-fonts; also installed but unused: `three@0.187`, `@react-three/fiber@9.8.2`, `@remotion/three@4.0.548`. Run `npm install` in `teaser/`.
- Existing v2 composition "Teaser" (1920x1080, 24 fps, 584 frames): `src/Root.tsx`, `schema.ts` (zod props: palette, people[], copy{}, audioSrc), `Teaser.tsx` (scenes driven by `src/cuts.json`), `Fx.tsx` (Grain, Vignette, Wipe, Cam, Halftone, EXPO easings), `Cards.tsx` (TweetCard, NewsCard), `Graphics.tsx` (SealMark, LogoMark). Render: `npx remotion render src/index.ts Teaser out/teaser_v2.mp4 --crf=18`.
- `scripts/bake.py`: face detection (needs opencv-python-headless==4.10.0.84 — OpenCV 5.x lacks CascadeClassifier) -> duotone looks and eye-strip crops in `public/people/` + `faces.json`.
- `scripts/depth.py`: Depth-Anything-V2-small ONNX (`onnx-community/depth-anything-v2-small`, `onnx/model_quantized.onnx` from Hugging Face; edit the model path at the top for your machine) -> `<id>_depth.png`, `_normal.png`, `_alpha.png` (Otsu cutout, verified clean), `_clay.jpg` for tucker, vance, buchanan (already generated and committed).
- `scripts/audio.py` (weak procedural bed), `scripts/fetch_footage.sh`, `ref/` (meta, transcript, storyboard of the reference).
- NOT built yet: the 3D `Statue` component, the EDL-driven LongEdit composition, the Vance matte, the audio-ducking pipeline.

### Plan for the statue look
`Statue` with `<ThreeCanvas>` (transparent canvas over the flat colour stage): PlaneGeometry about 256-320 segments with `displacementMap` (depth, scale ~0.8-1.0, bias -0.5), `map` (clay), `normalMap`, `alphaMap` (alphaTest 0.5); MeshStandardMaterial roughness about 0.5 with a warm stone/marble tint; low ambient, moving warm key SpotLight, red and blue rim lights, circular pedestal disc under the bust with contact shadow. Smooth eased orbit of at most about +-15-22 degrees (displaced plane is hollow beyond that) and a slow dolly — no handheld. If higher fidelity is needed use an image-to-3D bust (TripoSR / Hunyuan3D / InstantMesh) or a Blender sculpt loaded as GLB with `useGLTF`. Render stills with `--gl=angle`. Trump's bust needs `trump.jpg` in `public/people/` then run bake.py and depth.py. The fist-stance "rotate-in": rotate the photo/relief about the bottom-right corner with an expo-out ease and a rim-light flash.
### Plan for the footage edit
Drive `<OffthreadVideo startFrom endAt playbackRate>` from `src/edl.json` ({file, inSec, outSec, speed, volume, lowerThird, captions}); burned-in kinetic captions from faster-whisper word timestamps (decode audio with ffmpeg to float32 16 kHz and pass the numpy array — passing a file path fails with PyAV >= 14). Search transcripts for phrases ("America First", "Total patriot victory", "shut down", etc.) with ~0.15 s pre-roll and 0.25 s tail. Vance walk-in: matte with `rembg` (u2net/isnet-general-use) or RobustVideoMatting, re-composite on the statue stage with ground shadow and rim-light grade so he matches the 3D busts.
### Lessons
Wikimedia returns HTML error pages saved as .jpg/.webm — always `file` downloads; use a real User-Agent and back off. Keep checks to contact sheets (ffmpeg `hstack`/`vstack`). Remotion stills: `npx remotion still src/index.ts <Comp> out.jpg --frame=N`.

## 7. What to do now
1. In one short message, tell the user which clips from section 5 are missing in `teaser/footage/raw/` (if any). Do not ask anything else; proceed.
2. Transcribe, choose the strongest real lines and in/out points, build the `Statue` component and the EDL-driven composition, the Vance matte, the audio pipeline and music, and verify with a contact sheet of stills (include the black/silence beat and the rotate-in).
3. Render and deliver the 50.0 s mp4, give the exact render command, and list what is missing or approximate. Do not commit or push unless asked.
