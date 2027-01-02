# Reels: 30-40 seconds

Contents: how it works, steps, drawing kit, what makes people stop, layout, used ideas, clips

## How it works

Every reel is exactly 64 beats, so any track between 96 and 128 bpm gives 30 to 40 seconds and every cut lands on the music. All timing in the code is in beats, not seconds. Frames are drawn on a 1080x1920 canvas in Chromium at 30 fps and piped to ffmpeg.

## Steps (run in the engine folder)

1. Copy `assets/reel-template.js` from this skill to `reels/<nn-name>.js` and set the same id inside.
2. Our own music (default): add the reel to `SONG` and `NEW` in `music/own.py`, run it, and skip to step 3. A licensed track instead: add `"<nn-name>": ("Track Title", bpm)` to `PICK` in `music/pick.py`, then `python3 music/pick.py <nn-name>`. It downloads the track, finds the exact tempo and strongest 64 beats, and adds it to `music/tracks.json`. A `beat_confidence` below 4 (earlier tracks were 4 to 24) means cuts may miss the beat: choose another track and delete `music/<nn-name>.mp3` first, or the old song is measured again.
3. `node stills.js <nn-name>` writes `out/check-<nn-name>.jpg`. Pass beats to look closer: `node stills.js <nn-name> 8 8.5 9`.
4. `node build.js <nn-name>` writes the MP4, already levelled to -14 LUFS. Give several ids to build three at a time.
5. The first time on a new machine, tracks of older reels are not there. Only fetch what you build: `python3 music/pick.py <id>`.

## Drawing kit

| In `lib.js` | Use |
|---|---|
| `T(text,x,y,size,color,{w,a,max})` | text that shrinks to fit |
| `rise(b,at,text,x,y,size,color,{end})` | line rises in at beat `at`, leaves at `end` |
| `hook(b,[lines],sub,end)` | opening text, visible from the first frame |
| `P(b,at,length)`, `out` `io` `inn` `back` | progress 0-1 and easing |
| `pop`, `scaled`, `ball`, `shield`, `rnd`, `mix` | bump on a beat, scaling, football, shield, repeatable random, colour blend |
| `stripe()`, `outro(b,[question],prompt,ground,how)` | brand stripe, sign-off from beat 56.4 |

A reel's own pictures go in `imgs: {name: 'path under out/'}` and are then `IMG.name`.

`slow.py` makes a slow-motion copy of a shot (good when the camera moves little; on fast pans it ghosts, so use N=1 and `step:1` in the cut to show plain frames). `man.py` follows one player (reel 72).

`ball.py` follows the ball in a shot, and `raw(id,b,layer)` in `clips.js` gives the plain frame, so a shot can be framed on the ball (reel 68).

`photos.js` adds `IMG.team`, `IMG.trophy`, `IMG.emblem`, `IMG.wordmark`, `cam` (window on a photo) and `soft` (blurred copy). `clips.js` adds `foot` (footage), `backdrop`, `shade`, `cap`, `ring`, `flash`, `board` (scoreboard) and `jersey`.

Sounds in `hits`: goal, thud, touch, tick, whoosh, flap, write, flat. Use few: they mark story beats.

## Brand

Navy `#0a1b38`, ink `#071225`, sky `#74aade`, gold `#e9b92e`, white, red `#e0564f`. Fonts: Mont (headlines), Int (small text), Hand, Mono. Sky and white stripe on top, winged emblem in the corner, outro with emblem, question and AFUTBAL wordmark. Gold is for the number or word that matters.

## What makes people stop, stay and share

Guides to Instagram's ranking agree on watch time and sends to friends (`sources.md`), so design for those:

- The first frame is the cover. The hook must be readable at beat 0, in under seven words.
- Give a reason to stay: a count that is not finished, a guess before the reveal, a frozen moment.
- Put the biggest moment late, around beats 40 to 52, on the song's drop.
- End with a question that has more than one defensible answer.
- Best performers to try first: guess before reveal, pause the video, A or B, keep one and delete three.

## Layout

Instagram covers the bottom of the screen. Keep key text above about y 1500 and within x 70 to 1010. Scenes are drawn 70 px lower automatically so headlines survive the profile-grid crop. The top right corner belongs to the emblem.

## Used ideas: do not repeat the visual

| # | Idea | # | Idea |
|---|---|---|---|
| 0 | 21 World Cup goals fill the shape of a 10 | 15 | Photo stays blurred until 2022 |
| 1 | Camera follows the ball, Getafe 2007 | 16 | One goal frozen three times, defender's side |
| 2 | Tower of 91 goals into space | 17 | Last 5 minutes with a live scoreboard |
| 3 | Golden clock, a year per tick | 18 | Celebration lands on the song's drop |
| 4 | Airport departure board | 19 | Tournament split by his birthday |
| 5 | Three balls race up a chart | 20 | Trophy gallery, one per year |
| 6 | Contract handwritten on a napkin | 21 | Three chapters, running goal count |
| 7 | City skyline, a goal per window | 22 | Small screen, seven lights |
| 8 | Trophy cabinet fills | 23 | Spot the ball |
| 9 | Heart monitor flatlines and revives | 24 | Player A or B, names hidden |
| 10 | Quiz with a shrinking ring | 25 | Pause to get your card |
| 11 | Match as a tug of war | 26 | Keep one, delete three |
| 12 | Night drive past milestones | 27 | First game against last game |
| 13 | Camera tours one photo, five details | 28 | Shirts on a rail, guess the goals |
| 14 | A trophy weighed and measured | 29 | Narrated biography |
| 30 | Forty candles, a real photo at each age | 31 | Gift boxes: he already has them all |
| 32 | Family photo album, pages turning, last page blank | 33 | Wall calendar tears from goal 1 to goal 600, same date |
| 34 | Hat-trick as a recipe card | 35 | A season as a train line that closes before the final |
| 36 | Court case, lost finals against trophies, gavel verdict | 37 | Passport, ten stamps for ten trophies in ten countries |
| 38 | Career as a TV weather forecast over a satellite flight, space to stadium | 39 | Barber-shop quiz, guess the year by his hair |
| 40 | One tackle, a day counter, the same two men again | 41 | A dot for every day of his life, photos open from their dots |
| 42 | Growing dominoes, grandmother to World Cup | 43 | Career as a restaurant receipt |
| 44 | Lift ride, every floor a shirt number | 45 | Empty 3D stadium, clips on the big screen, floodlights come on |
| 46 | 3D living room in Rosario, the 2022 final on an old TV | 47 | 3D ball rolls up a line past eight years into the net |
| 48 | Club goals per season as a live stock chart | 49 | Photo inside a photo, zoom from 2026 to the baby and back |
| 50 | Blind ranking of five trophies, World Cup stuck in third | 51 | Year-end "leaving in 2026" list, crossed out by photos |
| 52 | New Year countdown, each photo opens through a giant number | 53 | Year recap as bright story cards, one number each |
| 54 | Life as film end credits with a post-credits scene | 55 | 2016 against 2026 split screen, 47 days retired |
| 56 | Drone light show over a stadium, page says thank you | 57 | New Year wishes as scores on a stadium scoreboard |
| 58 | Cartoon: his life in seven drawn scenes | 59 | Cartoon: side-on Getafe run, one defender at a time |
| 60 | Cartoon: a boy's wall turns into a portal, big Leo steps out | 61 | Cartoon: the 2022 final under a live scoreboard, kick by kick |
| 62 | Cartoon: the 6-1 v PSG as a wall, one block per goal still needed | | |
| 63 | Cartoon frame wipes into the real photo of the same pose, six moments | | |
| 65 | Real photos of his street: one long zoom from the house to LEO on the kerb | | |
| 66 | Quiz: guess the country from a real mural, figure or ceiling, then fly there on the map | | |
| 67 | Real footage freezes before each move: you are the defender, choose left, right, legs or over | | |
| 68 | Real footage re-framed so the ball never moves on screen, ends with three shots on one line | | |
| 69 | Why he points to the sky: grandmother Celia, ends on his words before the last 2022 penalty | | |
| 70 | One 1.4-second run as 42 pictures on a film strip | 71 | 1 v 1 to 1 v 4: the sum under the footage grows |
| 72 | "Where is Messi?" wide shot, then a spotlight follows him | 73 | Training board: three lessons, footage stops and chalk marks it |

Cartoon reels use `toon.js`: `toon({x,y,s,age:"kid|young|adult",kit,pose,face,flip})` draws Leo, `who:"gen"` any other player with a made-up face, `runPose(phase)` the run cycle, plus `crowd`, `grass`, `goalNet`, `cup`, `confetti` and `cap` (outlined caption). Keep him clearly a cartoon, never a realistic fake. He kicks with his left: leg `hr` when facing right, `hl` with `flip`.

Photo posts: `node posts/render.js` draws `posts/new-year-2027.html` as a post (2160x2700) and a story (2160x3840), two designs: photos inside the digits, and the team photo with gold digits.

Unused directions: a chess board, a phone call log, a vinyl record of a season.

## Real Earth instead of a drawn map

The owner asked for the real globe, so use satellite pictures for any map or place. `tools/earth_data.py <place>` fetches Sentinel-2 city photos (10 m) and the 2020 cloud-free mosaic from AWS open data; `tools/earth_fly.py` renders a flight from space to each city as the clip `earth38`. For a new reel, change the places, beats and output name at the top of both files. The globe is NASA Blue Marble from Commons, 3840 px wide, saved as `out/earth/land.jpg` and `cloud8.jpg`. Do not use Google Earth captures: the site is blocked here and has its own terms. Credit in the caption: "NASA Blue Marble. Contains modified Copernicus Sentinel data (years)."

## The owner's clips

`setup.sh <engine> clip <name> <video>` turns a new upload into frames. Make a contact sheet first and note the seconds worth using. In `cuts`, end the last cut after beat 58: the footage is still on screen while the outro floods in, and a missing frame stops the build.

| Clip | Content | Useful seconds |
|---|---|---|
| bayern | Boateng goal, 2015 | 0-15 |
| england | 2026 semi-final | 21.2-22.9 fists, 31.5-35 on shoulders |
| dallas | v Austria 2026 | 6-11.4 run, 12.4-18 celebration |
| miami | Inter Miami | 10-15 goal, 16-21 celebration |
| mvp | MVP gallery | all |
| barca | Barcelona 2014-15, sharp 1056x592 | 0.5-1.7 and 1.9-2.9 pointing to the sky, 1.8-4.9 and 45-47 celebration, 77.3-78.9 smile, 82-86 cup final run. Dribbles with the ball tracked by `ball.py` (start frames there): boots 155, cup 468, Almeria 884, Boateng 968, City 1140 and 1208 (nutmeg on Fernandinho), Espanyol 1453, flick over a man 1501-1598, Bayern 1633, boots 1698 |
| qatar | 2022 World Cup | 91-92 v Mexico, 322-353 semi-final v Croatia (322-322.8 with Modrić, 324-326 penalty, 341.6-347.1 Gvardiol run and assist), 476-483 trophy. Low quality, another editor's mark: show small |
| runs, crowd | 2026 dribbles, fans | all. Frames: v Austria 728-778 (close) and 1670-1848, v Egypt 1541-1636, v England 1126-1284 |
| used in 70-73 | do not repeat these frames soon | barca 380-396, 541-598, 1598-1630, 1865-1906, 1957-1980; qatar 931-956, 5600-5711, 4646-4661; camp19 3405-3455 |
| camp19 | FC Barcelona's own video, home Champions League goals 2018-19. 688x384: show it full width at 16:9 with the club badge, never cropped to full height | PSV 0-38.6, Inter 39-54, Tottenham 55-71, Lyon 72-125 (Panenka 75.7-81.8), Man United 126-157, Liverpool 158-192.8 (face 178.2-179.9, free kick 182.4-188.8) |
| modric | Modrić tackle on Messi, Real Madrid v PSG, 9 March 2022. Sharp, already vertical | 0-3.2 run, 3.3-4.95 tackle, 5.85-7.75 face, 8-13.8 replay from behind |

Headlights (owner's song, commercial): 100 bpm, drops at 52.29 s and 109.89 s. Already used from 37.89, 85.89, 95.49 and 117.09 s. Use it for some reels, not all.

## Birthday and event posts

- `birthday/collage.js` draws the photo collage at 4:5 and 9:16. Change the list of prints for another player or year.
- Put the true year on every photo, and write "24 June 2027" alone: a birth date and a second date side by side reads like an obituary.
- Generated pictures (Higgsfield) are for things without people: cake, gift box, empty stadium. Ask for a dark empty area where the headline goes, and for lid and box as separate pieces so they can move. Say in the caption that they were made with AI.
- Higgsfield results are served from `d8j0ntlcm91z4.cloudfront.net`; the environment must allow that host. In December 2026 a 2k image cost 0.75 credits and a 5 second video 35, so check the balance first.
- Birthday music: `python3 music/birthday.py` writes a light music-box "Happy Birthday to You" (public domain melody, our own arrangement) for reels 30 and 32, and puts its last line on the end of 31. Run it after `pick.py`. The line "happy birthday to you" starts on beat 48, so put the big moment there.

## Realistic 3D (free, no Higgsfield credits)

`pip install bpy` gives Blender without a window; rendering is on the processor. `three/kit.py` has the building blocks (football, boxes, text, lights, camera, depth).

- **A place with a screen** (`stadium.py`, `room.py`): each light is rendered once as its own still, then `comp.py` plays the owner's clips on the screen, tints the room with their colour, mixes the lights over time and pushes the camera using the depth. About a minute per still, then four minutes per reel. Try frames first: `python3 three/comp.py <id> stills x.jpg 1 10 20`. Keep camera moves small (under a tenth of the distance to the nearest object) or edges tear; render another view for a bigger move.
- **A moving scene** (`roll.py`): every frame is rendered, about 4 s each at half size. Preview every 48th frame at scale .2 before the full run. Build with `FPS=24 node build.js 47`; a clip's seconds are then frame number / 30.
- Real people only appear as real footage on a screen. Do not model or generate them. Label an invented room "Illustration".
