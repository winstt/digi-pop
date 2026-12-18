# DIGI POP

Pop art animation studio for logos, photos, short videos and songs. Everything runs in the browser; uploaded files are never sent anywhere.

## What it does

- Takes PNG, JPEG, SVG, PDF, MP4 and MP3 by upload, paste or drag and drop
- Turns words, lyrics and speeches into artwork, with nine fonts or your own
- Starts from up to five points, each with its own movement and artwork
- Follows the beat, a steady tempo, the voice or the hi-hats, and can wait for one part of the music
- Splits a song into vocals, drums, bass and melody in the browser, or takes your own separate tracks
- Follows the music in four ways: one step on every beat, on every kick and snare, with the energy of the song, or loosely
- Draws hearts, stars and other shapes as movement, artwork or rings on water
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
| `stems-worker.js` | Splits songs; downloads its model from Hugging Face on first use |
| `sample.js` | The sample skull |
| `mp4-muxer.js` | Writes the MP4 |
| `face-api.js`, `cutout-models.js` | Cut-outs, loaded only when used |

## Font

Matyas Snow is the author's own typeface. It is not open source: all rights reserved.

## Third-party code

- [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) 5.2.2, MIT
- [@vladmandic/face-api](https://github.com/vladmandic/face-api) 1.7.15, MIT
- [U²-Net](https://github.com/xuebinqin/U-2-Net) small model, Apache-2.0
- [demucs-web](https://github.com/timcsy/demucs-web) 1.0.2 and HTDemucs by Meta, MIT, and [ONNX Runtime Web](https://github.com/microsoft/onnxruntime) 1.22.0, MIT, loaded from jsDelivr
- [PDF.js](https://github.com/mozilla/pdf.js) 3.11.174, Apache-2.0, loaded from cdnjs
- Arimo, Jost, Anton, Italianno and Caveat fonts, SIL Open Font License 1.1, and Special Elite, Apache-2.0, see `licenses/`
- Doto and Michroma fonts, SIL Open Font License 1.1, see `licenses/`
