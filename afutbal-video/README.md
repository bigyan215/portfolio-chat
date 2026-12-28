# AFutbal reel: Messi's 21 World Cup goals

1080x1920, 30 seconds. 21 goals fill 21 slots that spell his number 10.

- `reel.json`: text, results and the second each goal lands
- `reel.html`: the drawing code
- `audio.py`: original soundtrack, synthesised from the same timings
- `node render.js`: writes the MP4 to `out/` (`--stills` writes check frames)

Needs Playwright with Chromium, ffmpeg, and Python with numpy.
The "10" layout expects exactly 21 goals.
