---
name: afutbal-video
description: Makes finished vertical football videos for the AFutbal page, both 30-40 second reels cut to music and narrated biographies of up to 3 minutes with real photos, places and a map. Covers research and fact-checking, unique ideas and hooks, free music, licensed photos, brand look, rendering, checks, captions and credits. Use this skill whenever the user asks for a reel, short, video, edit, story, biography or documentary about Messi, another footballer, a club or a match, wants more or viral reels, uploads clips, photos, logos or a song for the page, asks for captions or music for a reel, or mentions AFutbal, even if they only say "make more" or "do one on Ronaldo".
---

# AFutbal videos

The page owner wants finished MP4s they can post, not plans. Work through the steps yourself, choose sensible defaults, and deliver videos with ready captions.

## Pick the format

| Ask | Format | Read |
|---|---|---|
| reel, short, edit, "make more", viral | 30-40 s, 64 beats, cut to music | `references/reels.md` |
| realistic, 3D, animation | a real-looking 3D place playing the owner's clips, or an animated scene | `references/reels.md`, last section |
| biography, life story, documentary | narrated, 90 s to 3 min, real photos and places | `references/biography.md` |

For either, use `references/sources.md` before researching (facts already checked, with links, and which ones are disputed) and `references/lessons.md` before the first render (mistakes that already cost time).

## Where things are

- **Engine**: `afutbal-video/` in the page owner's repository. If that folder is absent, look for `assets/engine/` in this skill (the packaged version has it) and copy it to `afutbal-video/` in the working folder and use that.
- **Media kit**: logos, photos, match clips and the Headlights song are the owner's files. They are never in git because the repository is public. `bash scripts/setup.sh <engine> check` lists what is missing. The owner was sent three zips: `afutbal-media-kit.zip` (logos, photos, song: small, wanted for every video), `afutbal-clips.zip` (only for reels with match footage) and `afutbal-biography-photos.zip` (only to rebuild the Messi biography). Ask once for the ones this job needs, then run `setup.sh <engine> kit <zip>` for each. Without it you can still make drawn reels: they fall back to a drawn shield instead of the logo. Say so when you deliver.
- **Network**: the session needs `incompetech.com` for music and `commons.wikimedia.org`, `thumb.wikimedia.org`, `upload.wikimedia.org` for photos, plus `en.wikipedia.org` for research. If a host is refused, follow the environment's own way of asking for access.

Script paths below are relative to this skill's folder.

## Workflow

1. **Idea.** One idea per video that can be said in a sentence, with its own visual world. Check the list of used ideas in `references/reels.md`; the owner asked for each reel to be unique, so a new number on an old design does not count.
2. **Facts.** Verify every number, date and quote shown on screen. Prefer the club, FIFA, UEFA or a match report over fan sites, and find two sources for anything surprising. Career totals go stale: search again for today's figure and write "as of <month year>" in the caption. If sources disagree, change the line so it does not depend on the number.
3. **Music.** Use our own music by default: Facebook muted the owner's reels, because its scanner matches even free licensed tracks (Kevin MacLeod's are re-registered by strangers) and a credit line does not stop that. Add the reel to `SONG` and `NEW` in `music/own.py` (style, scale, key, drop beat, tempo), then `python3 music/own.py <id>`. `scripts/music_search.py` finds licensed tracks if the owner asks for one; say then that it can be muted.
4. **Pictures.** Use the owner's files first, then Wikimedia Commons through `scripts/commons.py`, which records the author and licence with every download. Make a contact sheet (`scripts/sheet.py`) and look at the photos before choosing.
5. **Build.** Follow the format's reference file.
6. **Look.** Check a contact sheet of stills before rendering, and a second one taken from the finished MP4 (`scripts/sheet.py out.jpg video.mp4`). Look for covered faces, clipped or overlapping text, empty frames and misspelt names.
7. **Measure.** `python3 scripts/check_video.py <files>` (`--long` for biographies) checks size, length, frame rate and loudness.
8. **Caption.** Add to the engine's `CAPTIONS.md`: one or two short lines, one question people want to answer, up to five hashtags including #AFutbal, then the music and photo credits. The credit is the condition of the free licence, so it cannot be dropped.
9. **Deliver.** Send the MP4s as files. Commit code and captions only.

## Rules that protect the page

- **Rights.** Our own music and credited Commons photos are safest. Kevin MacLeod music is legal when credited but Facebook may still mute it. Match footage, press photos and commercial songs can be muted, blocked or removed by Instagram. Use them when the owner supplies them, but say which videos carry the risk and offer one without. For a commercial song, give the start time so the owner can mute the reel and add the song from Instagram's library.
- **Real people.** Show real photos as they are: crop, colour, cut-out and movement are fine. Do not generate or alter a person's face, body or actions, and do not make a real person's voice say something. Relatives and other private people appear as drawn silhouettes. Label drawings "Illustration" where they could be taken for a real scene.
- **Dates and places.** If a photo is from another match than the narration, label it with its true date.
- **Finished reels stay as they are.** The owner asked for this. Make a new file rather than re-rendering an old one, unless they ask for a change.
- **Privacy.** Send no name, email or project name in requests to outside sites.

## Closing message

Keep it short and plain. Say what each video is, then what the owner needs to do: play it once with sound (you can check levels but cannot hear it), keep the credit lines, and which videos have a copyright risk. List any fact you could not confirm. Do not promise views or that something will go viral.
