# QA & Deployment Checklist
## Project ARINI

## A. Content and assets
- [ ] Correct recipient name: Arini Khansa Mufidah.
- [ ] “my love” used consistently.
- [ ] No invented relationship dates or memories.
- [ ] Sender's own letter inserted exactly.
- [ ] Selected photos copied into documented paths.
- [ ] Video copied into documented path and tested.
- [ ] Photo/video content is appropriate for public hosting.
- [ ] Music uses an official link/embed or user-authorized audio only.

## B. Scene flow
- [ ] Gift scene opens correctly.
- [ ] Birthday reveal displays correctly.
- [ ] Photo story next/previous controls work.
- [ ] Appreciation objects reveal their messages.
- [ ] Letter opens and is readable.
- [ ] Final video plays with controls.
- [ ] Final message is visible.
- [ ] Restart works.
- [ ] No dead buttons or accidental scene changes.

## C. Mobile
- [ ] Test 320px width.
- [ ] Test 360px width.
- [ ] Test 390px width.
- [ ] Test 430px width.
- [ ] Test portrait orientation.
- [ ] Test landscape fallback.
- [ ] No horizontal overflow.
- [ ] No essential vertical scrolling.
- [ ] Text is readable without zoom.
- [ ] Buttons are comfortably tappable.
- [ ] Safe areas are respected.

## D. Motion and media
- [ ] Gift animation completes.
- [ ] Scene transitions do not overlap or get stuck.
- [ ] Particles do not obscure content.
- [ ] Reduced-motion preference is respected.
- [ ] Audio does not autoplay unexpectedly.
- [ ] Video poster appears before playback.
- [ ] Missing optional assets fail gracefully.

## E. Engineering
- [ ] No console-breaking errors.
- [ ] TypeScript check passes.
- [ ] Production build passes.
- [ ] Images are optimized.
- [ ] Video is mobile-friendly in size.
- [ ] No secrets or API keys in client code.
- [ ] No unnecessary backend or database dependency.

## F. Deployment
- [ ] Public HTTPS URL works.
- [ ] Test production URL on a real phone.
- [ ] Test opening the link from a messaging app.
- [ ] All assets load from production.
- [ ] No Vercel build errors.
- [ ] Keep the URL ready for the 00.00 message.

## Time-critical fallback order
If time is running out, prioritize:
1. Complete scene navigation.
2. Personal content, photos, letter, and video.
3. Mobile layout and readability.
4. Stable deploy and production verification.
5. Gift animation and visual polish.
6. Optional music and advanced 3D details.
