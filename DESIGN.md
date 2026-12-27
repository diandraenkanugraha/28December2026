# Design System & Art Direction
## Project ARINI

## 1. Creative direction

**Keywords:** Grand romantic, dreamy, luxurious, cinematic, intimate, celebratory, memorable.

This is a romantic birthday experience, not a fantasy adventure. Use real-world romantic motifs elevated through cinematic lighting, dimensional materials, and carefully staged transitions.

The scenes may have different visual environments, but must share one visual atmosphere: blush-pink warmth, soft highlights, refined typography, delicate ornamentation, and emotional intimacy.

## 2. Color system

Suggested tokens (adjust contrast during implementation):

- `--pink-50: #FFF4F8` — light background.
- `--pink-100: #FCE7F0` — soft surfaces.
- `--pink-200: #F5C7D9` — petals and accents.
- `--pink-400: #E78BB5` — primary accent.
- `--pink-600: #C95788` — strong accent.
- `--rose-900: #64283F` — dark romantic contrast.
- `--ivory: #FFF9F2` — letter and light scene surfaces.
- `--champagne: #E8C98F` — metallic accent.
- `--gold: #C99B55` — restrained highlights.
- `--lavender: #D9C8EA` — secondary atmospheric accent.
- `--ink: #392631` — readable text.

Do not put every color in every scene. Use pink as the identity anchor, ivory for intimacy, champagne/gold for luxury, and burgundy for depth.

## 3. Typography

Use a high-contrast elegant serif for emotional headlines and a clean sans-serif for interface text.
Suggested free Google Fonts:
- Display: `Cormorant Garamond` or `Playfair Display`.
- UI/body: `DM Sans` or `Manrope`.

Rules:
- Keep body copy readable on small screens (16px minimum target).
- Use fluid type with `clamp()`.
- Avoid long all-caps paragraphs.
- Headlines may be expressive and large, but must fit narrow phones.
- Ensure the recipient's name is visually prominent without overwhelming the scene.

## 4. Visual materials and motifs

Use a restrained combination of:
- Satin ribbon and gift wrapping.
- Rose petals and full roses.
- Pearls and delicate metallic details.
- Frosted/transparent glass objects.
- Wax seals and folded paper.
- Soft bokeh, fine glitter, floating dust, and light rays.
- Photo frames with subtle depth and shadows.

Avoid:
- Generic heart icons repeated everywhere.
- Excessive gradients that make text unreadable.
- Random fantasy castles, galaxies, or unrelated magical objects.
- Constant movement in every element.
- Heavy blur behind all text.
- Overly childish clip-art.

## 5. Scene art direction

### Scene 01 — THE GIFT
- Deep blush / rose background with subtle vignette.
- Large centered dimensional gift box, satin ribbon, metallic details.
- Soft spotlight and slow drifting particles.
- Main action placed in the lower safe area.
- Box should be the visual hero.

### Scene 02 — IT’S YOUR DAY
- Brighter pink/ivory environment.
- Burst of petals and confetti at reveal, then settle.
- Large elegant birthday headline.
- Keep celebration effects behind text.

### Scene 03 — OUR LITTLE STORY
- Cinematic photo presentation: one primary photo at a time or layered photo stack.
- Use gentle depth, paper texture, subtle frame shadows.
- Photo must remain the focal point.
- Provide touch-friendly previous/next controls and progress.

### Scene 04 — LITTLE THINGS ABOUT YOU
- Soft rose/ivory gallery environment.
- Four or five floating dimensional objects or glass cards.
- Tap reveals a short appreciation line.
- Use small, purposeful motion to reward interaction.

### Scene 05 — A LETTER FOR YOU
- Quiet ivory / warm pink environment.
- Large envelope with wax seal; subtle petals and light.
- Letter surface should have strong contrast and comfortable reading.
- Letter text must fit the viewport; if long, use an internal letter panel with controlled content area, not page scrolling.

### Scene 06 — ALWAYS YOU
- Grand romantic rose-garden / soft bokeh environment.
- Video in an elegant framed panel, sized for portrait or landscape source.
- Final dedication centered and legible.
- Use a gentle visual crescendo, then settle into a calm final composition.

## 6. Layout and interaction

- Each scene is a viewport-sized composition: `100svh` with `100dvh` fallback.
- Use safe-area insets for notches and home indicators.
- No long vertical page scrolling.
- Use scene-level absolute positioning only where it does not harm responsive layout.
- Main buttons should be at least 44x44 CSS px, preferably larger.
- Keep critical controls within thumb reach.
- Scene changes should use a consistent transition grammar.
- Decorative objects must not intercept pointer events.

## 7. Motion design

Motion should feel polished and intentional, not noisy.

Suggested timing:
- Micro-interaction: 160–260 ms.
- Button feedback: 180–240 ms.
- Scene transition: 500–900 ms.
- Hero entrance: 900–1400 ms.
- Ambient particles: slow, low-opacity, low-density.

Motion principles:
1. Anticipation before reveal.
2. One dominant motion at a time.
3. Use easing such as `easeOutCubic`, `easeInOut`, or spring motion for small objects.
4. Avoid continuous high-speed rotation.
5. Pause or reduce ambient motion when the tab is hidden.
6. Respect reduced-motion preference by removing parallax, large camera movement, and particle-heavy effects.

## 8. 3D strategy

Use real-time 3D only where it creates meaningful impact:
- Primary: gift box reveal.
- Secondary: one or two floating decorative objects (rose/glass heart) if performance allows.

Preferred implementation:
- CSS 3D transforms for reliable gift box and simple dimensional objects.
- React Three Fiber / Three.js only if the agent can implement a lightweight, optimized hero without jeopardizing delivery.
- Use compressed textures and low-poly/simple geometry.
- Lazy-load 3D scene code.
- Provide a CSS/static fallback for unsupported or slow devices.
- Do not use a complex 3D model dependency that cannot be tested before deadline.

## 9. Responsive behavior

Mobile is the source of truth:
- Design first for 360x800 and 390x844.
- Test 320px width as a narrow fallback.
- Test 430px width and common desktop dimensions.
- Use `object-fit: contain` for portraits where cropping would remove people.
- Use `object-fit: cover` only when crop is safe.
- Respect portrait and landscape media dimensions.
- Do not require hover.
- Keep text and buttons away from device edges.

## 10. Accessibility and readability

- Contrast must remain sufficient over imagery.
- Provide alt text for meaningful photos.
- Decorative elements use `aria-hidden`.
- Buttons use semantic `<button>`.
- Keyboard focus visible.
- Reduced-motion support.
- Video has controls.
- Avoid flashing effects.
- Never rely on color alone to indicate progress or state.
