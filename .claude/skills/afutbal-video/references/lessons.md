# Lessons: what went wrong and the fix

**Wikimedia Commons**
- Downloading originals from `upload.wikimedia.org` leads to a 10-minute block. Use standard widths (`commons.py` does) and respect the pause it asks for. Its videos hit the same limit, so plan on photos.
- A photo without a clear licence is not usable, however good it is.

**Pictures**
- The place tag at the top can cover a face. Use `drop` to push the photo down and check every portrait.
- Big numbers behind a cut-out head vanish. Put digits either side.
- Fading a drawn figure shows its overlapping limbs. Draw it on a separate canvas, then fade the whole.
- Map countries that cross the date line draw streaks across the screen. `map.js` handles this: keep that code.

**Timing**
- Clip cuts that end before beat 58 stop the build when the outro starts.
- Caption splitting breaks dates such as "June, 1987". Fix numbers before splitting lines.

**Sound**
- Without a limiter, peaks clip even at the right loudness. The build has one: leave it.
- Effects such as a heartbeat must stay well below the voice.

**Checking**
- After a crash, the old contact sheet is still there. Look at the error output and file time before trusting an image.
- Sample the finished MP4 too, since stills do not show join or colour problems.
- You cannot hear the result. Say so.

**Speed**
- Render parts or reels in parallel, up to the number of processors, in the background.
- The working folder is temporary in cloud sessions. Send videos as they finish, and commit code early.

**The owner**
- They mentioned a "master prompt" that was never received. If they paste it, follow it and add its rules here.
- They like: drama, real places, real people, a clear winner or argument, their logo on every video.
- If `check_video.py` flags a high peak, fix the sound alone, no new render: `ffmpeg -i in.mp4 -c:v copy -af "aresample=192000,alimiter=limit=0.72:attack=2:release=60:level=0,aresample=44100" -c:a aac -b:a 256k out.mp4`.
- Muted on Facebook: `./remusic.sh <id>` puts our own music on a finished reel in seconds, without a new render, into `out/own-music/`. Biography: `python3 music/own_bio.py`, `python3 bio/mix.py own`, then copy the picture and add `out/bio/mix-own.wav`. TV footage can be matched by its picture too, and music does not help there.
