# English cartoon stories — guide (for Claude)

Second account **@ai.batuhan** (English audience, mostly US). Each story is a folder
`cartoon/stories/en_NNN_short_name/` with 4 files. GitHub Actions (`en-daily.yml`) posts the next unposted
`en_*` story (alphabetical, not in `posted.json`) at 16:00 / 21:00 / 02:00 Turkey time: English voice (Piper
en_US-ryan-high), render, upload. The Turkish line (`tr_*`, `STORY_GUIDE.md`) is separate — never touch it.

## 1. Topic — viral, but true
- Pick what is getting attention **right now**: search the web for trending / viral stories, "today I learned",
  odd news, anniversaries this week, surprising science, weird history, animals, famous heists and cons,
  accidental inventions, internet mysteries with a real answer.
- The video is always **our own** retelling. Never copy or re-upload someone else's clip, text or artwork.
- Verify every fact with at least two independent sources. Legends are told as "legend says…". If unsure, cut it.
- No politics, no living private persons, no gore/violence, no religion, no tragedies less than a year old.
- Do not repeat a topic already in `cartoon/stories/` or `posted.json`.

## 2. script.txt
- English, 100–130 words (~40–55 s). Short sentences, one scene per sentence. Sentences end only with `.`, `!`, `?`.
- Line 1 is a hook that stops the scroll (shocking fact or question). End with a twist or a punchline.
- Digits are fine (`1925`, `$5,000`, `45%`): `tools/tts_en.py` speaks them, subtitles show digits.

## 3. story.js (cizgi-short engine)
- API and examples: `cartoon/stories/en_001_eiffel/story.js` and any `tr_*` story.
- Nominal timing: `cp stories/<id>/script.txt script.txt && python tools/timing_text.py . --en` → write the printed
  `anchors` and `frames` into `export const meta = { fps: 30, frames: N, anchors: [...] };`.
  **Number of anchors = number of sentences.** Real voice timing is mapped automatically.
- All on-screen text in English. Characters are original; real people are generic stand-ins with a name card.
- Check: `cp stories/<id>/story.js story.js && python tools/render.py . stills 30,200,... --scale 0.5 &&
  python tools/sheet.py stills stills/sheet.jpg` → look at the sheet and fix problems.

## 4. sound.json
Same as the Turkish guide: `{"nominal": true, "sfx": [{"t": 0.05, "kind": "whoosh"}, ...]}`, `t` in nominal seconds.

## 5. post.json
`{"title": "...", "text": "1–2 curiosity-driven sentences + a soft CTA (e.g. Follow for more), emoji ok",
"hashtags": ["didyouknow", "history", ... 5–8], "sources": ["..."]}`

Commit + push to main when done. Keep at least 6 unposted `en_*` stories in the queue.
