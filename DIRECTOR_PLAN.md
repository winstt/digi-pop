# DIGI POP: the automatic director

A plan for an implementer (written for Claude Sonnet working in this repo). Read all of it before changing code.

> Status, 30 December 2026: built (version 13), extended in version 14 (README). Differences from this plan: arrivals need a sustained bass return after a real gap, or a clearly bigger part (the rule in 4.5 missed or misplaced some); breaks need 2 beats or more; turning the director on makes the grid but does not switch on "Follow the beat grid"; a full part is the preset unchanged and smaller parts only go down; stage 3 also swaps the way of moving and patterns, because colours and edges alone were too hard to see. The reading lives in `director.js`.

## 1. Goal

Today the look of a video is the same from the first second to the last; the song only changes how strong it is. The director reads the whole track first, works out its structure, and writes a **cue sheet**: what the picture does in each part, when it changes, and how hard each arrival lands. The user's preset stays the base. The director only raises, lowers and varies it.

Two things the user asked for by name, which every decision below must respect:

- **An intro is not always calm.** Nothing may depend on where in the song a part is. Only on what it sounds like, compared with the rest of the same song.
- **A drop can be spread out.** Energy often arrives in steps (kick, then bass, then the full thing). There is no single "the drop" in the model, only a list of arrivals with weights.

So the model has **no labels** (no intro, verse, chorus). It has curves and events.

## 2. What exists elsewhere (checked December 2026)

- rekordbox Lighting mode: phrase analysis splits a track into Intro / Up / Down / Chorus / Bridge / Verse / Outro and picks lighting scenes from that. DJs report the labels are often wrong and need hand editing. Closed source.
- SoundSwitch Autoscript: analyses a track and writes a light show per phrase type; users can then edit it. Closed source. Users complain about wrong analysis.
- MaestroDMX: a hardware box that listens live and runs lights without pre-analysis. Reviews say it is closer to a better sound-to-light than a designer.
- Freebeat and similar AI video generators: analyse BPM, energy and sections, then generate clips per section. Server-side, generative video, not a live instrument.
- Research: Foote's novelty (a checkerboard kernel slid along a self-similarity matrix) and bar-wise self-similarity (Marmoret et al., CBM) are the standard open methods for finding section boundaries. Beat This! gives beats and downbeats. Both are what this plan uses.

Nothing found does this in the browser, for a stamped-echo look, from the user's own preset. The lesson from the lighting tools: **labels are the weak point, and the user must be able to see and overrule the plan.** Hence curves instead of labels, and a visible cue strip.

## 3. What was measured (prototype, `tools/director_proto.py`)

Run on two full tracks with the Beat This! grid. Times are seconds.

**Demon – You Are My High** (114 bars, 4/4, 120 BPM). Section boundaries found: 15.9, 23.9, 53.7, 87.4, 107.3, 135.0, 143.0, 158.9, 206.5, 214.5. The app's three drops are at 23.88, 55.62 and 107.27, so two sit on boundaries and the third is the re-entry after a one-bar break that starts at 53.7. Bars 8–12 (15.9–23.9 s) are in the intro, with no bass, but brightness 0.92 and onset density 0.98 of the song's range: a loud, busy intro. A rule "intro = calm" would get this wrong. Families found: the groove returns three times (C), another part twice (D).

**Ariel Pink & DāM-FunK – Baby** (109 bars, 93 BPM). Intensity climbs in steps: 0.23 → 0.52 at bar 8 (21.5 s) → 0.72 at bar 16 (42.1 s). That is a spread-out arrival: about 60 % of the gain lands at 21.5 s and 40 % at 42.1 s. The app today puts one drop at 83.55 s and misses both. Parts C and D then alternate five times.

**Arrivals at beat resolution** (section 4.5): all three known Demon drops were found, plus a fourth at 158.9 s (re-entry after the break at 137.5–143 s), each **one beat early** (-0.5 s) because of look-ahead in the test formula. The fix is in 4.5: snap to the strongest hit. Breaks found in Demon: 53.7 s (2 beats), 103.3 s, 135.0 s.

What this proves: bar-wise novelty finds the real boundaries; relative intensity separates loud intros from calm ones; arrivals as a weighted list handle spread-out drops. What it does not prove: thresholds on other genres. Section 9 has the checks.

## 4. The maths

All of it runs once per song, after the beat grid. `B` bars, `K` beats. Every "0 to 1" value is **relative to this song**: `rk(v) = clamp((v - p5) / (p95 - p5), 0, 1)` with the 5th and 95th percentile over the song.

### 4.1 Input: a small spectrogram

`analyse()` already runs a 2048-point FFT 60 times a second. While there, pool the magnitudes into **24 mel bands** between 30 Hz and 10 kHz (triangular filters) and store `log1p(20·band)` in a `Float32Array(N*24)` on the song (`song.MEL`). About 1.7 MB for 5 minutes. Do not change `E`, `beats`, `O`, `hits` or `D`.

### 4.2 Bars and beats

From `song.G` (`beats`, `downbeats`, in seconds). Bar `b` = `[downbeats[b], downbeats[b+1])`. If there are fewer than 8 downbeats, or the grid is missing, the director is off (section 7).

Per **beat** `k`, averaged over its frames:
- `loud_k` = mean of all 24 bands
- `bass_k` = for each of the 4 lowest bands take its **maximum** inside the beat, then average the four (a kick is short, so a mean over the beat would hide it)
- `high_k` = mean of the 7 highest bands
- `dens_k` = mean positive spectral flux (sum over bands of `max(0, MEL[n] - MEL[n-1])`)

then `rk()` each. **Intensity** `I_k = 0.45·loud + 0.35·bass + 0.20·dens`. Bar values are the means of their beats.

### 4.3 Sections: bar-wise self-similarity and novelty

For bar `b`, cut it into 8 equal steps and average the 24 bands in each: a 192-number vector `X_b`. Subtract the song's mean vector, divide by the vector's length. `SSM[i][j] = X_i · X_j`.

Novelty at bar `b` with half-size `L`: `nov_L(b) = Σ SSM[b+i][b+j] · g(i) · g(j) · sign(i) · sign(j)` over `i, j` in `-L … L-1`, with `g` a Gaussian of width `L/2`, edges padded by repeating. `N(b) = max(0, nov_4) + max(0, nov_8)`, scaled to a maximum of 1.

Boundaries: local maxima of `N` above 0.18, strongest first, at least 4 bars apart. Phrase prior: find the offset `o` in 0–3 that maximises `Σ N[o + 4m]`. If those lines hold 45 % or more of all novelty, move each boundary to the nearest such line when it is at most 1 bar away. (Both test songs were below 45 %, so they were not moved. Keep the rule, it matters for strict 4-bar dance music.)

### 4.4 Families: what repeats

For each section, the mean of its `X_b`, normalised. Walk the sections in order; a section joins the first earlier family whose mean has cosine similarity above 0.55 **and** whose intensity differs by less than 0.2; otherwise it starts a new family. Result: a letter per section (A, B, C, D, C, D …). The same family always gets the same look variant, so a returning part is recognisable. That is what makes it feel directed instead of random.

### 4.5 Arrivals: drops as a weighted list

At beat `k` (use 60 fps frames for the final timing, beats for the decision):
- `gain = mean(I[k], I[k+1]) - min(I[k-8 … k-1])` (against the lowest point of the last two bars)
- `holds = mean(I[k … k+7]) - mean(I[k-8 … k-1])` (the new level stays)
- `dip = mean(I[k-8 … k-1]) < mean(I[k-24 … k-9]) - 0.15` (it is a re-entry after a break)
- arrival if `bass[k] > 0.55` and `min(bass[k-4 … k-1]) < 0.45` and `gain > 0.2` and (`holds > 0.1` or `dip`)

Keep the first of any run within 4 beats. **Then snap**: move the arrival to the frame of the strongest `song.hits` entry within ±1 beat whose bass (`E[0]`) is at least 60 % of the loudest in that window, and prefer a downbeat if one is within ±0.1 s. This is the same idea as the existing fix in `shapeOf` and cures the one-beat-early error measured in section 3.

**Episodes.** Arrivals within 16 bars of each other, with no section of intensity above 0.65 lasting 8 bars between them, are one episode: one drop, spread out. Weight of each `w_i = gain_i / Σ gain`. An episode with one arrival has weight 1.

Strength of the episode `s = clamp(Σ gain / 0.6, 0.4, 1)`. Each arrival bursts with `s · sqrt(w_i)` (so two halves each land at 71 %, not 50 %), and after arrival `i` the **level** is `Σ_{j ≤ i} w_j`. The picture's intensity ladder (section 5) rises with the level. A spread-out drop therefore climbs in steps and the last step completes it.

### 4.6 Tension: the build-up

For each episode's first arrival at bar `b0`, walk back while `bass < 0.5`, at most 16 bars: that stretch is the candidate. It is a build-up when **either** the slope of `high + dens` over it is positive (fit a line) **or** its mean `(high + dens)/2` is above 0.45 (a busy, bassless stretch, like Demon bars 8–12). Tension curve inside it: `T = ((n - start)/(arrival - start))^1.5`, scaled by 1 for a rising one and 0.65 for a flat one. Because the whole track is known, a rise that leads nowhere gets no tension. That is the advantage over any live tool.

Keep the existing "held breath" rule from `shapeOf` (and its exception for hits).

### 4.7 Breaks

A stretch of 1 to 16 beats with `bass < 0.4` after 8 beats with mean bass above 0.6, ending when bass returns above 0.45. Short breaks (up to 4 beats) are a **hold**: the trail stops growing and only the front shape shows. Longer ones lower the ladder to the level of a calm part until the re-entry.

### 4.8 Calm, per frame

`calm = 1 - smoothstep((I - 0.28)/0.36)` from the bar intensity, interpolated between bars, with strong hits cutting through as today (`hk`). This replaces only the *source* of `D.c`; the way `build1()` uses it stays.

## 5. From structure to picture

### 5.1 Stage 1: the director writes `D` (no painter changes)

`build1()` already reads `song.D` = `{c, t, d, a, f, drops[]}` per frame. Stage 1 adds `directorOf(song)` which returns a `D` of the same shape, built from section 4:

- `c` from 4.8, `t` from 4.6, `f` from the held-breath rule
- `d` and `a` from 4.5: one burst per arrival, strength `s · sqrt(w_i)`, same decay as today
- `drops[]`: `{n, s, from, w, level}` per arrival
- new: `sec[]` (sections: `{a, e, fam, I}` in frames), `lvl` (Float32 per frame, the ladder level 0–1, see 5.2)

`build1()` uses `directorOf(song)` instead of `song.D` when the director is on. Everything downstream (size, shake, speed, `go`, `reach`, `grow`, the snare roll, "Go to the drop") keeps working. This stage alone fixes Baby's missed arrivals and gives spread-out drops.

### 5.2 Stage 2: the intensity ladder

`lvl` per frame = section intensity, raised by arrival levels, lowered in breaks, smoothed over half a bar. In `build1()`, with strength `q = S.dirAmt/100`, it scales values that are **already per frame or per stamp**:

| Value | At lvl 0 | At lvl 1 |
|---|---|---|
| echoes that stay visible (`vis`) | × (1 − 0.6q) | × 1 |
| size | × (1 − 0.25q) | × (1 + 0.15q) |
| spike amplitude (`LB`/`LE` scale) | × (1 − 0.7q) | × (1 + 0.3q) |
| travel/speed | × (1 − 0.4q) | × (1 + 0.2q) |

Do not multiply on top of the old calm damping twice: when the director is on, the `(1 − 0.65·c0)` size term and the `ca` terms take `c0` from 4.8 and the ladder replaces nothing else. Check with the test in 9.3 that a full-intensity bar looks the same with the director on and off.

### 5.3 Stage 3: a variant per family (painter change, do it last)

Stamps are created in `build1()` and drawn by `Painter`. Give each stamp its section's family index (`d.fam`, a small integer; find where stamps get `k`, `b`, `lo`, `w` and add it there). Variants are **derived from the user's look by a seeded rule**, never free choices:

- family 0: the preset exactly as saved
- family n: rotate the echo colours and outline colours by n; add `n·17` to `lseed`; if `S.dirAmt > 50`, also step the edge style to the next in `LSTY` for odd families

`Painter.edge(d, head, I, bt)` already computes the edge per stamp, so the seed and style go there. Colours: find where a stamp's colour index is read and add the rotation. The mirror (`kal`) is drawn for the whole frame: leave it alone in this version.

At a section boundary old echoes keep their family and fade as usual, so the change sweeps through the trail. Do not rebuild the painter per section.

### 5.4 Not in this version

Changing path, mirror, number of emitters or artwork per section; names for sections; a live (causal) director; LinkSeg labels; the chat bot writing cues. Leave hooks, do not build them.

## 6. Interface (keep it small: the user has said the app is already too complicated)

Song tab, under "Beat grid", one block **"Director"**:

- toggle `dir` – "Let the song direct the picture" (off by default)
- slider `dirAmt` – "How much it may change", 0–100, default 60, shown only when on
- one status line (`#dirmsg`), in the same style as `#gridmsg`: "Read 11 parts, 4 kinds. 3 arrivals, one of them in 2 steps."

Turning `dir` on turns `grid` on (the director needs bars). If the grid cannot be made, say so in the status line and behave as today.

**Cue strip.** In the timeline canvas under the preview, where the beat marks are drawn (search for `GB.beats` in app.js), draw one thin row: a block per section, the same colour for the same family, a triangle at each arrival whose height is its weight, a hatched block for a build-up. No editing in this version. The strip is how the user sees that the track was read.

New setting keys: `dir`, `dirAmt`. Check they do not collide with existing ids (`grep -n "'dir'" app.js index.html`). Add them to `DEF` and to Shuffle only as `dir:false`.

## 7. When it must stay off

Live microphone, tab sound, tapped mode (`song.live`, `song.tap`): off, with a status line saying it works with songs from a file. Songs under 30 s or with fewer than 8 bars: off. Director off: **the output must be numerically identical to today**. This is the rule that was broken once before and cost the user's trust.

## 8. Order of work

1. `song.MEL` in `analyse()`; nothing else changes. Test 9.1.
2. `directorOf(song)` as a pure function (sections 4.2–4.8), cached per song like `gridOf` (key: song + grid). No UI. Test 9.2 against the numbers in section 3.
3. Stage 1 wiring in `build1()` + toggle + status line. Tests 9.1, 9.3.
4. Cue strip.
5. Stage 2 ladder + slider. Test 9.3, 9.4.
6. Stage 3 variants. Test 9.4, 9.5.
7. README entry ("Version 13"), bump `?v=` in index.html.

Commit after each step. **Never commit `fonts.js`** (it holds a font the owner has not cleared for the public repo): always `git add -A . ':!fonts.js'`. Keep the storage keys listed in the README. UI text in English, plain words, no jargon ("parts", "arrivals", not "segments", "onsets").

## 9. Tests (write them in `tools/`, using `tools/harness.py`)

Start `python3 -m http.server 8123` in the repo. The harness injects `window.TT` (`TT.s` song, `TT.sim`, `TT.set`, `TT.build`, `TT.P(w,h)` painter). The beat grid needs about a minute per song on CPU.

- **9.1 Off means unchanged.** For the built-in sample song and two real songs: build with the old `app.js` (git stash or a saved copy) and the new one, director off, same settings; compare `sim.vis`, each emitter's `X, Y, Z, A`, `sim.B`, `sim.LB`. Every value equal. Run after every step.
- **9.2 The reading is right.** Ask the owner for the two test songs (they are not in the repo and must not be added). Demon: boundaries within one bar of 15.9, 23.9, 53.7, 107.3, 135.0, 143.0, 158.9, 214.5; arrivals within 0.1 s of 23.88, 55.62, 107.27 and one near 158.9; bars 8–12 get tension, not calm. Baby: one episode with arrivals near 21.5 and 42.1 with weights about 0.6 and 0.4; no arrival at 83.55 unless its gain passes the rule (report what you find, do not tune to hit it).
- **9.3 Full intensity is untouched.** In a bar with `lvl ≥ 0.95`, frames with the director on and off differ by less than 2 % of pixels.
- **9.4 It is visible.** For each test song render one frame per section (middle bar) to a contact sheet, director on at 60 and at 100. Look at it. Parts of the same family must look alike, different families must differ, the lowest part must be clearly smaller and sparser than the highest.
- **9.5 Speed.** `directorOf` under 300 ms for a 5-minute song. Playback: median frame time with the director on within 10 % of off (measure 240 frames like the earlier spike tests).
- **9.6 No page errors** in any run, and the phone layout test still passes.

A third and fourth song of other genres (something without a kick drum; something in 3/4 or with tempo changes) must be read without errors and without absurd output. If the grid has fewer than 4 beats per bar on average or bar lengths vary by more than 20 %, fall back to director off with a status line.

## 10. Traps

- `shapeOf` and `directorOf` must not both shape the same frames. One source of `D` per build.
- `gridOf()` changes `E[0]` and `beats` when the grid is on. The director reads `song.MEL`, `song.hits` and `song.G`, never the grid-mixed `E`.
- Percentile scaling makes a song with no quiet part look like it has one. Guard: if `p95 - p5` of `loud` is under 15 % of `p95`, treat the song as one level (ladder flat, arrivals only by the bass rule).
- The first and last bar are often partial. Ignore frames before the first downbeat and after the last for sections; give them the nearest section's values.
- Do not add controls beyond the two named. If something seems to need a third, write it in the README as an open question instead.
- The page also runs inside a Claude artifact and from `file://`. No new network requests, no build step, no new dependencies.

## 11. Later

Editable cues (drag a boundary, change a family's variant); a live director that predicts arrivals from the last 30 s; scene changes that switch path and mirror; cues written by the planned chat bot from a sentence ("intro minimal, make the drop explode").
