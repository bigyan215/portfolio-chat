# AFutbal reels

The whole workflow, with sources, is saved as a skill in `.claude/skills/afutbal-video`.

## The series: 28 Messi reels

Each is 1080x1920 and exactly 64 beats long, so any track between 96 and 128 bpm gives 30 to 40 seconds.

- `reels/*.js`: one file per reel, timed in beats
- `lib.js`: brand colours, type, ball, shield, sign-off
- `music/pick.py`: downloads the tracks and finds tempo and best section (`music/tracks.json`); give an id to add one reel
- `node build.js all` (or an id such as `03`): writes the MP4s to `out/`
- `node stills.js 03`: contact sheet for checking
- `photos.js`: loads the page's photos and logos from `out/photos/` (`team.jpg`, `trophy.jpg`, `emblem.png`, `wordmark.png`). They are not in git because the repo is public; reels 13 to 15 need them, the rest fall back to the drawn shield
- `clips.js`: match footage for reels 16 to 23 and 26. Extract each clip to `out/clips/<name>/00000.jpg` at 30 fps; clips and the Headlights mp3 (`music/headlights.mp3`) are not in git
- `CAPTIONS.md`: ready-to-post captions with music credits

## The biography

`bio/` makes a narrated life of Messi in under three minutes, timed in seconds from the voice. Pictures come from Wikimedia Commons ([credits](bio/CREDITS.md)); photos, footage, music and output stay in `out/` and are not in git.

1. `python3 bio/voice.py <Kokoro model folder> am_michael`: records `bio/script.json`.
2. `setup.sh <engine> map` (in the skill), `node bio/build.js lengths`, then `python3 tools/earth_bio.py`: flights over real satellite pictures.
3. `node bio/build.js stills 24`: contact sheets. `node bio/build.js info > out/bio/info.json`, then `python3 bio/mix.py`: sound.
4. `node bio/build.js render <part> <parts>` for each part, then join the parts with `out/bio/mix.wav` in ffmpeg.

## First reel: 21 World Cup goals

1080x1920, 30 seconds. 21 goals fill 21 slots that spell his number 10.

- `reel.json`: text, results and the second each goal lands
- `reel.html`: the drawing code
- `audio.py`: original soundtrack, synthesised from the same timings
- `node render.js`: writes the MP4 to `out/` (`--stills` writes check frames)

Needs Playwright with Chromium, ffmpeg, and Python with numpy.
The "10" layout expects exactly 21 goals.
