# Kaalchitra reel rules (copy of the project's workflow doc, 27 Nov 2026)

Channel: Kaalchitra (कालचित्र), @kaalchitra.verse on Instagram, plus YouTube Shorts.
Format: Hindi mythology story reels, flat-puppet animated style, deep "Aman" voice (Indic Parler-TTS).

## Topics
- Answer a "why" about something viewers already know or do, or a shocking twist about a famous figure.
  Hits: Ekadashi pe chawal kyon nahi? (4.5M), Krishna ko kisne mara? (3M), Saanp ki jeebh do hisson mein kyon? (2M),
  Shani dev ko ek bachche ne giraya, Agar Ram 1 din late hote…
- 2 of every 3 reels about famous figures (Ram, Krishna, Shiva, Hanuman, Shani, Ganesh) or a ritual/practice.
  Lesser-known heroes only occasionally, and viewers must care first.
- Tie into the calendar when possible (Diwali, Shivratri, Ekadashi, Shanivaar, Navratri, Janmashtami, Gita Jayanti); post 2–5 days before.
- Conflict hooks work ("Pita vs Putra").

## Hook (first 3 s)
- Line 1: a shocking claim with stakes, one breath, with an "aaj bhi" link if possible.
- Frame 1 shows the claim visually. No title card, no still image. Voice starts at 0.0 s.
- Line 1 is a strong caption line (cfg.hook may hold it; it is not drawn on screen).

## Structure (60–70 s, 12–15 sentences, none longer than ~3 s of speech)
1. Hook claim  2. Context in one line  3. Setup/tension (vow, curse, condition)
4. Twist or emotional peak (dialogue line, face close-up)  5. Payoff with the source named ("Bhavishya Puran kehta hai…")
6. Bring it to today ("Agli baar Shanivaar ko…", "Is Diwali ek diya…")
7. One-word comment question with two choices, then the CTA line:
   "ऐसी ही अनसुनी कथाओं के लिए, फॉलो करें कालचित्र।"
- Name a scripture source at least once; if the story is folk, say so honestly (लोककथा / लोक रामायण).

## Writing style (since 11 Dec 2026, Kuldeep's request)
- No dashes anywhere the viewer reads: not in "cap" lines, the post.json caption or the title. No em dash (—), no en dash (–), no " - ". They look like AI text. Use a comma, a full stop or "aur" instead.
- Write like a person telling the story to a friend, not like a report. Talk to the viewer ("socho", "sach batana", "kismat dekho", "ab socho us bachche par kya beeti hogi"), use everyday words (matlab, bas, tak, nanha), and give one line of feeling before the twist.
- Use the names viewers use at home where it fits (Bappa for Ganesh ji). Keep the question in the second person ("aap kya maante ho…").
- Never invent personal memories ("meri daadi kehti thi") as if they were real.

## Visuals
- A new shot every 3–5 s (one scene per line), push-in on every shot (cfg.pushIn = true).
- Symbolic shots, not only characters standing: paths splitting, shields with arrows, time wheels, empty thrones.
- Face close-up in a gold ring at the emotional beat (CloseUp in src/videos/batch5.tsx).
- Backgrounds are calm automatically: every Sky is remapped to deep indigo night or violet-to-peach dusk (src/kit.tsx). Pass a dark palette for night/curse moods, a bright one for dusk/divine moods. Soft god-rays on divine moments.
- Last scene = the opening scene again, so the reel loops. Since 29 Dec 2026 there is no end card and no fade to black:
  the CTA line plays over the last shot, which holds 0.6 s and blends into the exact opening frame (src/engine.tsx).
- Opening move varies per reel (since 29 Dec 2026): slam, whip, flash, tilt, drop or pull, picked from the reel id.
  Set cfg.opening in the reel's Cfg to choose one. The camera cycle also starts at a different move per reel.

## On-screen text (since 7 Dec 2026, Kuldeep's request: "calm" Devanagari subtitles were too dull)
- No title text in the video: no hook text, no pill/title per line, no fx label/quote/number chips, no words drawn inside scenes.
- Captions are the bold word-by-word style again, taken from each script line's "cap" (romanized):
  white caps, ^WORD = yellow, *phrase* = gold italic. Put 1–2 highlights in every line.
- cfg.hook / cfg.titles / cfg.fx / cfg.end can still be filled (the engine ignores them) — keep them short or null.

## Layout and motion (since 7 Dec 2026)
- Framing (since 8 Dec 2026, like the first Kaalchitra reels: Ghatotkach, Raavan, Barbarik, Makardhwaj):
  the engine zooms every shot by 1.25 around the ground and puts the ground a little above the bottom of the screen
  (FRAME_K / FRAME_GROUND in src/kit.tsx). The scene's own ground continues to the bottom edge. No reflection, no lift.
- Compose every shot around the CENTRE, with the main character BIG:
  - one main character per shot at x = 540, s = 2.6–3.2 (it fills the screen like Ghatotkach/Raavan did);
  - two characters at x ≈ 390 and 690; three only when unavoidable, at 300 / 540 / 780 and s ≤ 2.2;
  - keep every character's centre between x = 260 and 820 (the frame crops the sides); feet on the ground at y ≈ 1700–1760;
  - big gods, demons and giants (Raavan, Ghatotkach, Kumbhakarna, Hanuman's virat roop) at s = 3.5+ so they tower over the frame;
  - props and symbols (sun, globe, wheel, throne) sit above or beside the character, never squeezed into a corner;
  - fill the background edge to edge (sky, ground, mountains, palace) so there are no empty bands.
- Draw scenes on the normal 1080x1920 canvas (ground at ~1720). Nothing important above y ≈ 450 or outside x 150–930.
- Every shot moves: the camera cycles push-in / pull-out / pan left / pan right with a slight drift, golden dust floats over
  every shot, and every puppet breathes, sways and blinks on its own. Still add real action inside scenes
  (walking, flying, objects moving) whenever the line allows; no shot should be a still picture.
- Women (saree looks) use the female head in src/people.tsx: hair stops at the ears, bun with gajra, bindi, lashes,
  coloured lips, jhumkas, necklace. Never give a woman beard/mustache settings.

## Voice pace (since 29 Dec 2026)
- Pace varies per reel so the channel doesn't sound identical every day: post.json "pace" = slow | normal | fast | punchy
  (tempo 1.02 to 1.11, gaps 0.18 to 0.36 s, plus a short beat after the hook line). Left out, one is picked from the reel id.
  Pick deliberately when it matters: punchy for shock twists, slow for emotional or devotional stories.

## Music
- Use ONLY these 4 tracks, approved by Kuldeep on 15 Dec 2026 (all CC0, in studio/music/). Pick by the story's mood:
  - `calm`: slow, meditative sitar. Gentle devotional stories, Shiva, Gita teaching, tapasya.
  - `tense`: sitar + drums, suspense. Curses, battles, conflict, sacrifice.
  - `mystery`: slow, mysterious sitar. Secrets, hidden truths, "kisi ko nahi pata".
  - `festive`: lively sitar, tabla, flute. Festivals, Krishna leela, happy endings.
- Vary the track: don't use the same one on two reels in a row.
- Banned for good: `solemn`, `grand` and `meditative` (removed 15 Dec 2026 at Kuldeep's request), and the old "epic" track (removed 4 Dec 2026). Never add a new track without Kuldeep approving it first.

## Cover
- Huge Devanagari question or claim (कृष्ण को किसने मारा?), bright saturated background, one big face (use the close-up scene). No English titles.

## Caption (post.json "caption")
- Question line, one-line teaser of the answer, then:
  "Comment mein 'Jai Shri ___' likhein aur apnon ke saath share karein 🙏"
- 4–6 hashtags (#mahabharat #shrikrishna #sanatandharma #hindumythology #kaalchitra …).

## YouTube title (post.json "title")
- Must stay under 100 characters INCLUDING the " #shorts" the poster adds, so keep it ≤ 90.

## Pre-publish checklist
- [ ] Famous figure or ritual, with a "why" or twist angle
- [ ] Line 1 is a shocking claim; frame 1 shows it visually (no text overlay)
- [ ] A new shot every 3–5 s
- [ ] A face close-up at the emotional beat; no title/label text, word-by-word captions only
- [ ] Scripture source named
- [ ] Link to today (festival, weekday or ritual)
- [ ] Follow CTA with the channel name; last shot loops to the first
- [ ] Devanagari question cover
- [ ] Caption with a "Jai Shri ___" comment CTA plus a share ask
