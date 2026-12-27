# Technical Specification
## Project ARINI

## 1. Delivery constraints

- Start from an empty folder.
- Public website, no login.
- No database or backend.
- Free-tier hosting preferred.
- Mobile-first.
- Must be deployable to Vercel.
- Deadline is the same evening; choose low-risk dependencies.

## 2. Recommended stack

**Core**
- Next.js App Router
- React
- TypeScript
- Tailwind CSS

**Motion**
- Framer Motion (or current `motion` package) for scene transitions and UI animation.
- GSAP only if a specific timeline is needed; avoid duplicating animation systems unnecessarily.

**3D**
- CSS 3D transforms as default.
- React Three Fiber / Three.js is optional for a single hero object only.
- Do not make the whole experience depend on WebGL.

**Icons**
- Lucide React or inline SVG.

**Deployment**
- Vercel free tier.

The agent must verify current compatible package versions and install only what is actually used. Avoid adding a component library unless it saves time without compromising visual quality.

## 3. Architecture

Use a single client-side experience shell with a finite set of scenes.

Suggested state:
- `currentScene`: scene index or stable scene ID.
- `isGiftOpening`: boolean animation state.
- `activePhotoIndex`: integer.
- `revealedAppreciations`: set of card IDs.
- `isLetterOpen`: boolean.
- `isVideoPlaying`: controlled by native video element where possible.
- `isMusicEnabled`: optional, only after user gesture.

Scene navigation must be centralized. Avoid each scene implementing its own inconsistent navigation logic.

Suggested scene IDs:
`gift`, `birthday`, `story`, `about-her`, `letter`, `finale`.

Use a small typed scene configuration and reusable `SceneFrame`, `PrimaryButton`, `ProgressIndicator`, `PetalLayer`, and `MediaFrame` components.

## 4. Suggested project structure

```text
project-arini/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── experience/
│   │   ├── ExperienceShell.tsx
│   │   ├── SceneFrame.tsx
│   │   ├── SceneNavigation.tsx
│   │   └── ProgressIndicator.tsx
│   ├── scenes/
│   │   ├── GiftScene.tsx
│   │   ├── BirthdayScene.tsx
│   │   ├── StoryScene.tsx
│   │   ├── AboutHerScene.tsx
│   │   ├── LetterScene.tsx
│   │   └── FinaleScene.tsx
│   ├── effects/
│   │   ├── PetalLayer.tsx
│   │   ├── ParticleLayer.tsx
│   │   └── GiftBox3D.tsx
│   └── ui/
│       ├── PrimaryButton.tsx
│       └── MediaFrame.tsx
├── data/
│   ├── experience.ts
│   └── photos.ts
├── public/
│   └── assets/
│       ├── photos/
│       ├── video/
│       ├── audio/
│       └── textures/
├── docs/
│   └── (project documentation)
├── package.json
└── README.md
```

This is a guide, not a reason to over-engineer. The agent may simplify the structure if it improves delivery speed and maintainability.

## 5. Asset contract

Use these exact paths or update the content configuration consistently:

```text
public/assets/photos/photo-01.jpg
...
public/assets/photos/photo-10.jpg
public/assets/video/birthday-message.mp4
public/assets/video/birthday-poster.jpg
public/assets/audio/optional-user-owned-audio.mp3
```

The audio file is optional and must only contain audio the sender has permission to use. Do not download or bundle a copyrighted commercial recording.

If an asset is absent:
- Show a designed placeholder or omit that media item.
- Never render broken image icons.
- Do not invent substitute photos.
- Keep the experience usable.

## 6. Performance requirements

- Use `next/image` for local images where appropriate.
- Set explicit image dimensions or aspect ratios to prevent layout shift.
- Lazy-load images outside the current and next scene.
- Preload only the first-scene critical asset and essential font files.
- Compress photos before adding them; target roughly 200–500 KB per image where quality allows.
- Compress video to a mobile-friendly MP4; avoid huge source footage.
- Avoid large background videos.
- Limit particle count and use CSS transforms/opacity rather than layout-triggering properties.
- Pause animation loops when the page is hidden.
- Use `prefers-reduced-motion`.
- Avoid unnecessary dependencies and giant 3D assets.

## 7. Audio behavior

Browsers commonly block autoplay. Therefore:
- Do not autoplay music on initial page load.
- Audio may begin only after a deliberate user gesture.
- Provide a visible mute/unmute control.
- Default to muted until the user opts in.
- If the chosen song is linked externally, use an official provider link or embed and accept that external playback may open another app/site.
- Never include song lyrics in the website unless the sender supplies text they have rights to use.

## 8. Privacy and security

- No database, login, or analytics.
- Do not expose secrets or API keys; none should be required.
- The public URL is accessible to anyone who receives it; avoid sensitive private chat content.
- Do not commit private environment files.
- Use only media the sender is comfortable sharing through a public URL.

## 9. Deployment

1. Run local development server.
2. Test all six scenes on mobile viewport.
3. Run production build.
4. Fix all TypeScript/build errors.
5. Push to GitHub if repository is used.
6. Import repository into Vercel or deploy through Vercel CLI.
7. Verify production URL on an actual phone or mobile browser.
8. Test link opened from a messaging app.
9. Confirm no missing assets, broken navigation, or unexpected audio.
10. Send the final public URL at the intended time.

## 10. Engineering trade-offs

If deadline is at risk:
1. Keep all six scenes and core content.
2. Replace complex WebGL with CSS 3D.
3. Reduce particles and ambient effects.
4. Simplify optional music integration.
5. Preserve mobile readability and reliable transitions.
6. Do not sacrifice production build and deployment verification.
