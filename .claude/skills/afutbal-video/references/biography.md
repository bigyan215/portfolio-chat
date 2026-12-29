# Narrated biography: 90 seconds to 3 minutes

Worked example: `bio/` in the engine (Messi, 2:45). Reuse its machinery and replace the story. Keep it under 3 minutes: longer reels are unlikely to be recommended to people who do not follow the page.

## 1. Story before pictures

Read one full biography and at least one interview or long article. Pick a single thread, not a list of trophies. The Messi film runs from "teammates thought he was mute" to "he just needed a ball". Shape:

hook with a surprising fact (5 s) → home and family → the problem → the chance → the rise → the losses → the summit → what came after → a last line that answers the first

Write `bio/script.json` as chapters of short spoken lines. Under 12 words a line reads well. Write numbers as words and space out initials ("M L S") because the narrator reads what it sees. About 125 to 135 seconds of speech gives 2:45 with pauses. Check every line against a source.

## 2. Pictures

For each line ask: is there a real photo of this place or moment? Search places as well as the person: the childhood street, first club, stadiums, city.

```bash
python3 scripts/commons.py search "Rosario Messi casa" "Estadio Marcelo Bielsa" --dir work
python3 scripts/commons.py get casa="File name.jpg" --dir work
python3 scripts/cutout.py work/models/isnet-general-use.onnx work/img casa
python3 scripts/commons.py credits casa --dir work
```

Aim for 35 to 45 pictures. Pick sharp ones with room around the head, and the right date. Copy `img/*` to the engine's `out/bio/img/`, and `credits.json` and `CREDITS.md` to `bio/`. Cut-outs (`setup.sh <engine> cutout`) give depth: the person moves slightly faster than the background. They suit one clear figure, not a crowd.

Where no free photo exists, draw it: silhouettes for family, a map journey, a napkin, a goal frame. Label it "Illustration".

## 3. Voice and timing

1. `setup.sh <engine> voice`, then `python3 bio/voice.py <model folder> am_michael`. Kokoro, free to use, takes about 45 s. State in the caption that it is a computer voice. Never imitate a real person's voice.
2. `bio/plan.js` turns the length of each line into the timeline. Pauses before a chapter are in `pre`, before a line in `line`. Leave air before the summit.
3. The map is a flight over real satellite pictures. Add the city to `P` in `tools/earth_data.py` and run it, add the flight to `FL` in `tools/earth_bio.py`, call `fly('<flight>', t-a, {...})` in `bio/bio.js`, then run `node bio/build.js lengths` and `python3 tools/earth_bio.py` (about 90 s). See "Real Earth" in `reels.md`.

## 4. Shots

`S` in `bio/bio.js` is the shot list: `[start, draw, {k: photo key, place, date, tr: fade|whip|flash}]`. Starts are tied to narration with `I('chapter-line', offset)`, so rewriting a line moves its pictures. Change the picture every 2 to 4 seconds. Give each photo a slow move toward the face or the detail being spoken about. `place` and `date` appear as a tag, and `k` prints the photographer's name on screen.

The file also has things tied to the Messi story that need replacing: the hook text, the "Champion of the world" title, the outro question, the list of clips, and in `bio/mix.py` the chapter names used for sounds and the peak of the score.

## 5. Music

Choose one score that builds, from `music_search.py --min 0 --max 300 --seconds 170`. Find the second where it peaks and set `PEAK` in `bio/mix.py`, so the peak meets the summit line. Save it as `out/bio/music.mp3`. The voice should sit about 13 dB above the music: closer than 10 dB and words get lost. The script prints the gap per line.

## 6. Render and check

```bash
node bio/build.js stills 24                              # look at every shot
node bio/build.js info > out/bio/info.json && python3 bio/mix.py
for k in 0 1 2 3; do node bio/build.js render $k 4 > out/bio/r$k.log 2>&1 & done; wait
cd out/bio && printf "file part-%s.mp4\n" 0 1 2 3 > parts.txt
ffmpeg -y -v error -f concat -i parts.txt -i mix.wav -map 0:v -map 1:a -c:v libx264 -preset veryfast -crf 23 -maxrate 9M -bufsize 18M -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -af "loudnorm=I=-14:TP=-2:LRA=11,aresample=48000,alimiter=limit=0.7:level=false" -ar 48000 -c:a aac -b:a 256k -movflags +faststart biography.mp4
```

Rendering takes several minutes: run it in the background. The result is about 80 MB.

## 7. Caption

Two lines, one question, hashtags, then the photo line from `commons.py credits`, the music credit, and "Narration: computer voice." Tell the owner that share-alike photos (CC BY-SA) can mean sharing the video on the same terms.
