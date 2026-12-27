# Product Requirements Document
## Project ARINI — A Little World Just for You

**Product type:** Personal interactive birthday experience  
**Recipient:** Arini Khansa Mufidah  
**Birthday:** 28 December  
**Delivery:** Public link, intended to be sent at 00.00 WIB  
**Budget:** Rp0  
**Deadline:** 27 December, before 23.59 WIB  
**Primary device:** Smartphone  
**Data strategy:** Static/local assets; no database

---

## 1. Product vision

Create a bespoke, scene-based digital birthday gift that makes Arini feel loved, appreciated, remembered, and celebrated. The experience should feel like entering a carefully crafted romantic world rather than browsing a conventional birthday landing page.

The emotional arc is:

**Curiosity → Celebration → Nostalgia → Appreciation → Intimacy → Emotional climax.**

The final remembered message should be: **“I love you.”**

## 2. Known recipient context

Use only these confirmed details:
- Full name: Arini Khansa Mufidah.
- Personal form of address: “my love”.
- They have known each other for approximately two years.
- They first met at an Islamic boarding school when both were in grade 2 of aliyah.
- The sender admires her strength in facing difficulties, affectionate nature, attentiveness, maturity, active personality, and humor.
- Her favorite color is pink.
- Her interests include watching Korean dramas and films, snacking, and shopping.
- She likes Draco Malfoy from the Harry Potter series.
- The sender selected “Monokrom” by Tulus as a fitting song.
- The sender will provide approximately 10 photos, a video, and a personally written letter.
- Do not invent or infer additional relationship memories.

## 3. Goals

1. Deliver a memorable, highly personal birthday experience.
2. Create strong visual impact with polished motion and dimensional objects.
3. Make the entire experience comfortable on a smartphone.
4. Use a guided sequence of fullscreen scenes rather than a long scrolling page.
5. Keep the implementation feasible within the same-evening deadline.
6. Make the experience accessible through a public URL without login or registration.

## 4. Non-goals

- No user accounts, authentication, database, CMS, or admin dashboard.
- No public social feed, comments, or analytics.
- No complex game requiring backend state.
- No long-form scrolling website.
- No AI-generated personal claims or fabricated memories.
- No bundled copyrighted song or lyrics.

## 5. Target user and usage context

A single recipient opens a link on her phone, likely from a messaging app, at or shortly after midnight. She should understand what to do immediately. The experience should work in current mobile Safari and Chrome, with a graceful fallback on less powerful devices.

## 6. Information architecture and scene flow

The experience is a guided state machine with six primary scenes. Each scene occupies the available viewport; scene changes use controlled transitions. Avoid document-style vertical scrolling.

### Scene 01 — THE GIFT
**Purpose:** Curiosity and anticipation.
- Fullscreen hero with a prominent 3D/CSS gift box.
- Pink, rose-gold, ivory lighting and floating particles/petals.
- Clear instruction such as “A little something, just for you”.
- Primary action: “Open your gift”.
- On interaction, play the opening animation and transition to Scene 02.
- Do not autoplay sound before user interaction.

### Scene 02 — IT’S YOUR DAY
**Purpose:** Celebration.
- A visually grand birthday reveal.
- Display “Happy Birthday, Arini” and a short authored greeting.
- Confetti, petals, light burst, and celebratory typography.
- Primary action: “Continue”.
- Effects must not block text or controls.

### Scene 03 — OUR LITTLE STORY
**Purpose:** Nostalgia.
- Introduce the story with the confirmed context: first met at boarding school in grade 2 of aliyah; approximately two years of knowing each other.
- Present up to 10 user-provided photographs as a guided cinematic sequence or tactile photo stack.
- Each photo may have a short caption supplied by the sender. If no caption is supplied, show no invented caption.
- Support next/previous controls and clear progress (e.g. 2 / 10).
- Provide a skip/continue control.

### Scene 04 — LITTLE THINGS ABOUT YOU
**Purpose:** Personal appreciation.
- Show 4–5 interactive visual objects/cards representing confirmed qualities:
  - Your strength.
  - Your caring heart.
  - Your attentiveness.
  - Your maturity.
  - Your playful, funny side.
- Each object reveals a concise appreciation message.
- Avoid claims about specific events or habits not provided.
- Include a light, delightful interaction; no mandatory difficult quiz.

### Scene 05 — A LETTER FOR YOU
**Purpose:** Intimacy.
- Present a dimensional envelope, wax seal, or folded letter.
- User taps to open; letter reveals the sender's own text from `CONTENT.md`.
- Provide readable typography, comfortable line length, and a close/continue action.
- Optional music control may link to an official streaming source or use an audio file the sender has the rights to use.
- Do not embed or reproduce song lyrics.

### Scene 06 — ALWAYS YOU
**Purpose:** Emotional climax and closure.
- Show the sender-provided video in a beautiful frame.
- Provide native playback controls and a poster image.
- End with a clear final dedication: “I LOVE YOU, MY LOVE.” and “Happy Birthday, Arini.”
- The line “I want you to remember one thing: I love you” may be used as the central message.
- Final scene must have a replay-from-start option, but no forced loop.

## 7. Global interaction requirements

- Guided next-scene navigation; no accidental scene advancement from tapping decorative objects.
- Scene transitions: polished fade/scale/slide combination, typically 500–900 ms.
- A small progress indicator is acceptable, but should not make the experience feel like a form or presentation deck.
- Include a sound toggle only if audio is implemented.
- Respect `prefers-reduced-motion`.
- Ensure all controls have accessible labels and visible focus states.
- Do not make essential content dependent on hover.
- Prevent accidental page scroll and horizontal overflow.

## 8. Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Six fullscreen scenes with guided transitions | Must |
| FR-02 | Opening gift interaction | Must |
| FR-03 | Birthday reveal with celebratory motion | Must |
| FR-04 | Photo story supporting up to 10 photos | Must |
| FR-05 | Appreciation objects/cards with tap interaction | Must |
| FR-06 | Letter reveal with sender-authored content | Must |
| FR-07 | Video playback in final scene | Must |
| FR-08 | Responsive mobile-first layout | Must |
| FR-09 | Reduced-motion and performance fallback | Must |
| FR-10 | Optional music control / official music link | Should |
| FR-11 | Restart experience | Should |
| FR-12 | Desktop layout adaptation | Should |

## 9. Content rules

- Use “my love” as the intimate address.
- Use Arini Khansa Mufidah for the full-name reveal where appropriate.
- The sender writes the letter; the implementation must preserve it exactly unless asked to edit.
- Use supplied photos and video only.
- Never fabricate dates, quotes, promises, private details, or specific shared events.
- Do not display private chat screenshots unless the sender explicitly chooses them.
- Do not use the recipient's interests as random decorations if they do not contribute to the emotional story.

## 10. Acceptance criteria

The product is accepted when:
1. All six scenes can be completed from start to finish on a smartphone.
2. No scene requires vertical scrolling to access essential content.
3. Gift, photo navigation, appreciation interactions, letter reveal, and video playback work.
4. All placeholder media can be replaced by files in the documented asset paths.
5. No missing asset produces a broken image or layout collapse.
6. The page loads over a public HTTPS URL without login.
7. Audio never starts unexpectedly before a user gesture.
8. Motion remains smooth on a typical mid-range smartphone; heavy 3D has a fallback.
9. There are no console-breaking errors or dead navigation controls.
10. The final screen communicates the intended message clearly.

## 11. Deadline strategy

**P0 — must finish first:** complete scene flow, mobile layout, text, gift interaction, photo sequence, letter, final video, deploy.  
**P1 — visual polish:** 3D gift, petals, lighting, scene transitions, typography, responsive refinements.  
**P2 — optional polish:** richer particle effects, additional micro-interactions, music link, advanced 3D flourishes.

If time becomes critical, simplify 3D to CSS 3D and prioritize a complete, stable experience over an unfinished visual effect.
