# DIGI POP

Pop art animation studio for logos, photos, short videos and songs. Everything runs in the browser; uploaded files are never sent anywhere.

## What it does

- Takes PNG, JPEG, SVG, PDF, MP4 and MP3 by upload, paste or drag and drop
- Holds several pictures and clips and switches between them on the beat, by time or by echo, each with its own threshold and colours
- Loops a clip of up to 30 seconds from a video, thresholded, with its own sound or a song
- Cuts out a face, a person or object, or a plain background
- Moves in seven looks: DIGI POP, Solitaire, Circle, Bounce, Tunnel, Wave, Orbit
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
| `sample.js` | The sample skull |
| `mp4-muxer.js` | Writes the MP4 |
| `face-api.js`, `cutout-models.js` | Cut-outs, loaded only when used |

## Third-party code

- [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) 5.2.2, MIT
- [@vladmandic/face-api](https://github.com/vladmandic/face-api) 1.7.15, MIT
- [U²-Net](https://github.com/xuebinqin/U-2-Net) small model, Apache-2.0
- [PDF.js](https://github.com/mozilla/pdf.js) 3.11.174, Apache-2.0, loaded from cdnjs
- Doto and Michroma fonts, SIL Open Font License 1.1, see `licenses/`
