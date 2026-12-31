# DIGI POP

Pop art animation studio for logos, photos, short videos and songs. Everything runs in the browser; uploaded files are never sent anywhere.

## What it does

- Takes PNG, JPEG, SVG, PDF, MP4 and MP3 by upload, paste or drag and drop
- Turns words, lyrics and speeches into artwork, with nine fonts or your own
- Starts from up to five points, each with its own movement and artwork
- Any picture or GIF can also become the background
- Plays along with Spotify or Apple Music: tap the beat, play the quiet parts, build-ups and drops with buttons, and turn the take into a silent video. On a computer it can also listen to a browser tab
- Plays animated GIFs and animated WebP in their own colours; the black threshold is a switch on every artwork
- Finds quiet parts, build-ups and drops: the picture calms down, tightens and then bursts, in songs and in live sound
- Bass, mids and highs of the song each push one part of the animation, and the bass hits make the beat
- Shuffles only the parts you tick
- Listens to a microphone, a mixer or a browser tab, and can show words from live speech
- Has a clean show mode for a projector or LED wall, and a second window for laptops
- Holds several pictures and clips and switches between them on the beat, by time or by echo, each with its own threshold and colours
- Loops a clip of up to 30 seconds from a video, thresholded, with its own sound or a song
- Cuts out a face, a person or object, or a plain background
- Moves in ten looks: DIGI POP, Solitaire, Circle, Water, Heart, Star, Bounce, Tunnel, Wave, Orbit
- Alternates patterns, pattern colours, outlines, front colours and background colours
- Mirrors the picture: kaleidoscope, halves, corners, flower, tiles, endless centre
- Follows the bass, mids and highs of a chosen part of the song
- Saves your own presets, and moves them between browsers as a file
- Exports MP4 video and PNG stills

## Run it

There is nothing to build. Open `index.html`, or host the folder on any static host.

For GitHub Pages: Settings > Pages > Deploy from a branch > `main` / root.

## Files

| File | Purpose |
| --- | --- |
| `index.html`, `style.css`, `app.js` | The app |
| `logo.png` | The logo in the header |
| `fonts.js` | Fonts for text artwork |
| `icon.png`, `manifest.json` | Icon and home screen settings |
| `sample.js` | The sample skull |
| `mp4-muxer.js` | Writes the MP4 |
| `face-api.js`, `cutout-models.js` | Cut-outs, loaded only when used |

## Font

Matyas Snow is the author's own typeface. It is not open source: all rights reserved.

## Third-party code

- [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) 5.2.2, MIT
- [@vladmandic/face-api](https://github.com/vladmandic/face-api) 1.7.15, MIT
- [U²-Net](https://github.com/xuebinqin/U-2-Net) small model, Apache-2.0
- [PDF.js](https://github.com/mozilla/pdf.js) 3.11.174, Apache-2.0, loaded from cdnjs
- Arimo, Jost, Anton, Italianno and Caveat fonts, SIL Open Font License 1.1, and Special Elite, Apache-2.0, see `licenses/`
- Doto and Michroma fonts, SIL Open Font License 1.1, see `licenses/`

## Version 11
- Outline edges, small and thin: spikes, even spikes, needles, zigzag, saw teeth, squares, waves, fuzz, or a different one on each echo. They can stay still, grow with the bass, change on every beat or run around the shape. With several outlines, the first stays smooth and the rest follow the edge.

## Version 12
- Beat grid (Song tab, off by default): Beat This! (Foscarin, Schlüter, Widmer, JKU Linz, ISMIR 2024, MIT licence), model final0, finds every beat and the first beat of each bar. It runs in the browser in a worker through @jgorset/beat-this (MIT) and ONNX Runtime Web, all served from this site (`ort/`), with a fallback that runs without a worker. The 83 MB model is in `models/` in three parts and is kept in the browser after the first download. The picture's punch, beat counts and colour changes then follow the grid; with the grid off, the sound analysis is exactly as before. Licences: `models/LICENSE-beat-this.txt`.
- Hits: the analysis also finds sudden new sound across the spectrum. A drop now starts at its first big hit instead of where the loud part settles, and strong hits come through quiet parts and the held breath before a drop.

## Version 13
- Director (Song tab, off by default): `director.js` reads the whole song on top of the beat grid and tells the picture what to do when. It uses no labels such as intro or chorus: every bar is compared with every other bar of the same song, which gives parts, kinds of parts that return, weighted big moments (a drop can come in several steps), build-ups and breaks. Smaller parts get fewer, smaller echoes and shorter spikes; each kind of part gets its own variant of the look (echo colours, patterns, edge, way of moving, the last two above 50 % of "How much it may change"). The kind that lasts longest is the look exactly as set. The strip under the timeline shows the reading. Off, the output is identical to version 12: `tools/test_director.py`.

## Version 14
- Big moments are graded by real decibels (how far the song jumps, how near its own top it lands, how sharp the hit is), so a soft kick in a soft song swells a little and only a real drop explodes.
- Every effect has its own lane: spikes follow the highs, echoes how busy the song is, size the bass, the number of outlines the loudness. Each can sink and rise by itself inside a part.
- Mirrors, a third choice in the Director: as set, a mandala on the big moments, or a mirror for each kind of part. The slice follows the artwork, so it is never empty.
- The parts found are buttons: one tap cuts that part out in the chosen length. A clip is always directed as a piece of the whole song.

## Version 15
- Lyrics (Artwork, Words, or "Make a lyrics video" in the Song tab): the artist and title are read from the MP3 tag or the file name and looked up in [LRCLIB](https://lrclib.net), an open community library that needs no key. The version closest in length to the song is used first; others can be chosen. Only the search text is sent, and only when the search is pressed. No lyrics are stored in this repository.
- Times by the line `[00:12.50]` and by the word `<00:12.80>` are read. Where only lines have times, the words inside are spread by their syllables. Long timed lines wrap into rows. "Words earlier or later" moves all of them together.
- When the chosen part of the song has no words in it, it moves to just before the first line.
- `lyrics.js`: tags, search, ranking and the word times.

## Version 16
- Adjust the times (Artwork, Words, when the lyrics have times): a strip above the sound shows every word, or every line, as a block with its time. Drag a block, or use Earlier and Later in steps of 0.05 s. It moves only that word, its whole line, or everything after it, and never past its neighbours. After a move the song plays from one second before it. The new times are written into the text, so they are kept, can be copied and undone.

## Version 17
- Much faster playback, above all in Firefox and Zen, with fading, long lyrics and edges that follow the sound. Fading echoes are laid down at their own strength instead of wiping the whole picture once per echo; edges that follow the sound are drawn straight on the picture; the sound graph is drawn once and only the playhead moves; lyrics are no longer put together again in every frame.
- While it plays, the preview gets coarser if the computer cannot keep up. A paused picture and every export stay at full quality.
