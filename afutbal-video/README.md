# AFutbal reels

## The series: 12 Messi reels

Each is 1080x1920 and exactly 64 beats long, so any track between 96 and 128 bpm gives 30 to 40 seconds.

- `reels/*.js`: one file per reel, timed in beats
- `lib.js`: brand colours, type, ball, shield, sign-off
- `music/pick.py`: downloads the tracks and finds tempo and best section (`music/tracks.json`)
- `node build.js all` (or an id such as `03`): writes the MP4s to `out/`
- `node stills.js 03`: contact sheet for checking
- `CAPTIONS.md`: ready-to-post captions with music credits

## First reel: 21 World Cup goals

1080x1920, 30 seconds. 21 goals fill 21 slots that spell his number 10.

- `reel.json`: text, results and the second each goal lands
- `reel.html`: the drawing code
- `audio.py`: original soundtrack, synthesised from the same timings
- `node render.js`: writes the MP4 to `out/` (`--stills` writes check frames)

Needs Playwright with Chromium, ffmpeg, and Python with numpy.
The "10" layout expects exactly 21 goals.
