# @ai.batuhan — English 3D world-facts videos (guide for Claude)

Format: 3D rotating globe + motion-graphics cards + word-by-word captions + English voice (Piper en_US-ryan-high)
+ synthesized sound design. ~40–60 s, 1080x1920. No cartoon characters.
GitHub Actions `en-daily.yml` posts the next unposted `queue_en/*.json` (alphabetical, id not in `posted.json`)
at 16:00 / 21:00 / 02:00 Turkey time. The Turkish line (`cartoon/`, `daily.yml`) is separate — never touch it.

## 1. Topic — viral world facts
Facts about the world that make people stop scrolling and share: countries, borders, maps, records, population,
geography oddities, "only country that…", flags, capitals, money, food origins, nature, space, science news
trending this week, anniversaries this week. Search the web for what is trending now.
- Verify every number/claim with at least two independent sources; put them in `sources`. If unsure, cut it.
- No politics or territorial disputes, no living private people, no violence/tragedy, no religion.
- Don't repeat a topic already in `queue_en/` or `posted.json`.

## 2. File: `queue_en/NNN_short_name.json` (NNN = next 3-digit number), id `en_NNN_short_name`
Example: `queue_en/001_time_zones.json`. Top level: `id, template:"story", lang:"en", title, header` (small top
label, e.g. "WORLD FACTS"), `source` (one line shown in the outro), `sources` (list), optional
`highlight:"turkey"`, `post: {text, hashtags[5-8]}`, `scenes[6-9]`.

Every scene: `id`, `kind`, `focus {lon, lat, dist}` (camera target; dist 200 = close, 900 = whole globe),
`heat` (0–1, red heat glow, usually 0), `say` (voice line, 1–2 short sentences), optional `marker`
(`{lon, lat, label}` pin; put focus lat ~2–3° south of the pin so the pin sits above the title).
Kinds:
- `headline`: `lines: [[TEXT, color, size], ...]` (colors #ffffff, #ffc933 gold, #ff5a3c red; size 80–230). Use for the hook.
- `stat`: big animated number. `viz` = `rank` (+`rank: [[name, value]...]`, `hi` index), `gauge` (+`gmax`),
  `dots` (+optional `dot:"star"`), `years` (+`from` year). Fields: `kicker, from, value, decimals, sep, prefix, suffix, note`.
- `place`: `name, sub, badges[2]` + marker.
- `bars`: `title, bars: [[label, valueText, 0..1], ...]` (max 4).
- `icons`: `title, icons: [[sun|rain|dry, LABEL], ...]`.
- `outro`: last scene: `cta:"FOLLOW", sub` + a question to drive comments.
Optional `sync` keys pin animations to spoken words; every sync word must appear exactly in `say` — when unsure, omit.

## 3. Voice text rules
Scene 1 is the hook (surprising claim or question). End with a twist + question. Total 100–140 words.
Write times as words ("one in the morning"), avoid abbreviations with dots (a.m., U.S.) — a dot splits the sentence.
Digits are fine (12, 1949, 45%, $5,000).

## 4. Check before pushing
```
python3 tools/plan_story.py queue_en/<file>.json   # needs work/voice_plan.json; make a fake one (0.33 s/word) for stills
python3 tools/render.py stills 40,200,... --scale 0.5 && python3 tools/sheet.py work/stills /tmp/sheet.jpg 8
```
Look at the sheet: pins visible and not under the title, text fits, numbers right. Then commit + push to main.
Keep at least 6 unposted topics in `queue_en/`.
