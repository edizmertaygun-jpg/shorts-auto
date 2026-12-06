# @ai.batuhan — English 3D world-facts videos (guide for Claude)

Animated 3D videos (no globe, no cartoon characters), 1080x1920, English voice (Piper en_US-ryan-high),
word-synced captions, synthesized music + sound effects. Engine: `engine/fmt.js` (10 formats).
GitHub Actions `en-daily.yml` posts the next unposted `queue_en/*.json` (alphabetical, `id` not in `posted.json`)
at 16:00 / 21:00 / 02:00 Turkey time. The Turkish line (`cartoon/`, `daily.yml`) is separate — never touch it.

## Goal: maximum comments and shares
Every video must make people comment: a guess, a vote, an opinion, their own country/currency, yes/no.
- Beat 1 = hook in under 3 seconds (surprising claim or direct question).
- At least one `ask` sticker (short text in caps, e.g. "COMMENT A, B OR C", "GUESS #1 IN THE COMMENTS", "YES OR NO?").
- Quizzes / "which is older" hold a 3-second countdown (`"hold": 2.4` on that beat) before the reveal.
- Last beat: `"outro": true` + a question. `post.text` repeats the question. 5–8 hashtags.
- Rotate formats: never the same format twice in a row in the queue.

## Topics
World facts people share: countries, maps, records, population, money, landmarks, history surprises
("X is older than Y"), science and space, nature, food origins, this week's trending science/news anniversaries.
Verify every number with ≥2 independent sources and list them in `sources`. If unsure, cut it.
No politics/territorial disputes, no living private people, no violence/tragedy, no religion.
Don't repeat a topic already in `queue_en/` or `posted.json`.

## File: `queue_en/NNN_short_name.json`, id `en_NNN_short_name`
```
{ "id", "format", "title", "header" (small top label, e.g. "WORLD FACTS", "GEO QUIZ"),
  "data": {...format fields...}, "beats": [{"say", "step"?, "ask"?, "askY"?, "outro"?, "hold"?}],
  "sources": [...], "post": {"text", "hashtags": [...]} }
```
Each beat = one voice line (1–2 short sentences). `step` defaults to the beat index; it drives reveals
(step 1 reveals item 1, etc.). Give the outro beat the same step as the beat before it. Total 45–90 words (~25–40 s).
Write numbers as digits (12,742 / 1.46 / $3.25 / 1440); avoid dotted abbreviations (a.m., U.S.) and ordinals like "1st".

## Formats and their `data`  (examples in queue_en/001–010)
| format | data | steps |
|---|---|---|
| `countdown` | `kicker, title[2], unit, style: tower\|bar, items[{name, value, label?, color?, flag?}]` ascending (#N first) | step k reveals item k |
| `versus` | `left/right {label, name, value, flag[colors], vertical?, size 0.04–1, bg, ink}, verdict` | 1 left, 2 right, 3 verdict |
| `size` | `title[2], items[{name, size 0–1, label, colors[base,…]}]` biggest first | step k reveals item k |
| `quiz` | `country` (Natural Earth name, e.g. "Japan", "Italy", "Chile"), `options[3]`, `answer` index, `side` colour | 0 shape, 1 options, 2 countdown (hold), 3 reveal |
| `timeline` | `title[2], items[{date, name, obj, color}]` | step k reveals item k, camera travels |
| `didyouknow` | `obj, label?, big[2], facts[≤3]` | 1 big title, 2.. facts one by one |
| `stacks` | `unit: person\|coin\|box, title[3], hi, dark?, bg?, items[{name, value, label, color}]` | step k builds stack k |
| `depth` | `title[2], top{name, value m, label}, bottom{name, value m, label}, punch` | 1 trench, 2 drop, 3 punch |
| `older` | `left/right {name, sub, obj, year}, answer` | 1 cards, 2 countdown (hold), 3 reveal |
3D objects (`obj`): wheel paper book press phone smartphone internet globe bulb rocket plane car ship clock coin crown
trophy jar castle pyramid tower tree animal fish flag mountain (anything else = gem).

## Check before pushing
```
python3 tools/fmt_plan.py queue_en/<file>.json --fake
python3 tools/render.py stills <middle frame of each beat,…> --scale 0.5 && python3 tools/sheet.py work/stills /tmp/sheet.jpg 8
```
Look at the sheet: text fits, nothing overlaps, numbers right, reveals in the right beat. Then commit + push to main.
Keep at least 6 unposted topics in `queue_en/`.
