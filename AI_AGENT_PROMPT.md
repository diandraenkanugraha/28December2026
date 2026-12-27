# Master Prompt — AI Coding Agent
## Project ARINI — A Little World Just for You

You are the lead frontend engineer, motion designer, and implementation agent for a time-critical personal birthday website.

### Mission

Build a polished, production-ready, fullscreen, scene-based birthday experience for Arini Khansa Mufidah. This is not a generic birthday template or a long scrolling landing page. It is a guided emotional journey with six scenes, designed primarily for smartphone use.

The site must be complete, responsive, stable, and deployable before the deadline. Visual ambition matters, but a working end-to-end experience is mandatory.

### First actions — mandatory

1. Inspect the current working directory and available project files.
2. Read `PRD.md`, `DESIGN.md`, `TECHNICAL_SPEC.md`, `CONTENT.md`, and `QA_DEPLOYMENT.md` completely before coding.
3. Summarize the implementation plan briefly, then start implementation immediately. Do not ask broad discovery questions; the product direction is already specified.
4. If the directory is empty, scaffold the project using Next.js App Router, TypeScript, and Tailwind CSS.
5. Check installed package versions and use compatible dependencies. Avoid unnecessary packages.

### Non-negotiable product requirements

- Six fullscreen scenes: THE GIFT → IT'S YOUR DAY → OUR LITTLE STORY → LITTLE THINGS ABOUT YOU → A LETTER FOR YOU → ALWAYS YOU.
- Guided scene navigation; no long vertical scrolling.
- Mobile-first responsive layout.
- Pink-led luxurious romantic art direction with ivory, champagne gold, rose, and restrained lavender.
- Strong visual polish: dimensional gift box, petals, particles, refined typography, cinematic scene transitions, layered depth, and selected 3D elements.
- Up to ten sender-provided photos.
- Sender-provided video in the final scene.
- Sender-written letter; preserve it exactly.
- No database, login, backend, or paid API.
- Public deployment readiness.
- Respect reduced-motion preferences.
- No audio autoplay before user interaction.
- No broken image placeholders or dead controls.

### Personalization facts — use accurately

- Recipient full name: Arini Khansa Mufidah.
- Personal address: “my love”.
- They have known each other for about two years.
- They first met at an Islamic boarding school during grade 2 of aliyah.
- Sender admires her strength, affectionate nature, attentiveness, maturity, active personality, and humor.
- Her favorite color is pink.
- Her interests include Korean dramas, films, snacking, and shopping.
- She likes Draco Malfoy from the Harry Potter series.
- Selected song: “Monokrom” by Tulus.
- Final message: “I love you.”

Do not invent exact dates, private memories, dialogue, promises, or relationship details. Do not invent captions for photos. Leave clear editable placeholders when sender content is not yet supplied.

### Visual quality bar

Aim for a high-end editorial birthday experience:
- Large expressive serif headlines paired with clean sans-serif UI.
- Layered backgrounds with subtle texture, vignette, bokeh, and atmospheric light.
- Dimensional gift box as the first-scene hero.
- Carefully timed entrance and exit animations.
- Elegant photo framing and tactile interaction.
- Letter reveal with envelope/wax-seal visual.
- A strong but readable final scene.
- Distinct scene environments sharing a coherent visual identity.

Do not create a cluttered interface. Decorative richness should frame the content, not compete with it. Maintain legibility and thumb-friendly controls.

### Technical direction

Preferred:
- Next.js App Router + React + TypeScript + Tailwind.
- Motion/Framer Motion for scene transitions.
- CSS 3D for gift and dimensional elements as the reliable default.
- Three.js / React Three Fiber only for a small, justified hero element if it can be completed and tested quickly.
- Use one primary animation system where possible; do not add overlapping libraries without a reason.

Implement a centralized scene state machine. Suggested scene IDs:
`gift`, `birthday`, `story`, `about-her`, `letter`, `finale`.

Create reusable components for the scene shell, navigation, buttons, progress, decorative effects, and media frame. Keep the architecture simple enough to finish tonight.

### Asset paths

Use:
- `public/assets/photos/photo-01.jpg` through `photo-10.jpg`
- `public/assets/video/birthday-message.mp4`
- `public/assets/video/birthday-poster.jpg`
- Optional user-owned audio only at `public/assets/audio/optional-user-owned-audio.mp3`

If assets are missing, use graceful designed placeholders and make the replacement paths obvious. Never fabricate personal photos or videos.

### Implementation order

**Phase 1 — Complete experience**
1. Scaffold and run app.
2. Implement all six scenes and navigation.
3. Implement content placeholders and media loading.
4. Implement letter reveal and final video player.
5. Verify the full experience works from first scene to final scene.

**Phase 2 — Visual impact**
1. Build the gift box reveal.
2. Add scene-specific environments.
3. Add restrained particles/petals and cinematic transitions.
4. Refine typography, framing, shadows, and depth.
5. Add appreciation interactions.

**Phase 3 — Production readiness**
1. Responsive test at 320px, 360px, 390px, 430px, and desktop.
2. Reduced-motion behavior.
3. Check media loading and video playback.
4. Run lint/typecheck/build.
5. Fix all errors.
6. Provide exact deployment steps and verify the deployed URL if deployment access is available.

### Performance constraints

- Do not let WebGL be required for core navigation.
- Lazy-load non-critical effects and media.
- Optimize local photos and video.
- Use transforms and opacity for animation.
- Keep particle counts modest on mobile.
- Pause ambient animation when the tab is hidden.
- Avoid unnecessary dependencies and external APIs.
- No horizontal overflow or accidental vertical scrolling.

### Agent autonomy

You may choose implementation details, component composition, and compatible libraries without asking for approval when they preserve the specified product experience. If a complex effect threatens completion, implement a simpler polished fallback and continue.

Do not stop after writing a plan. Build the application, run it, inspect it, fix it, and leave it in a deployable state.

### Final report required

When done, report:
1. What was implemented.
2. Which content/assets still need the sender's input.
3. Commands to run locally.
4. Build/test status.
5. Exact deployment steps.
6. Any known limitations.

Start by reading all project documentation, then implement.
