# Premium Valentine Microsite Plan (Hello Kitty–Inspired)

## 1) Emotional Journey (Page by Page)
1. **Intro (`index.html`)**
   - Emotion: exclusivity and anticipation.
   - Message: “This is just for you.”
   - Interaction: single premium CTA with soft hover lift.
2. **Curiosity (`curiosity.html`)**
   - Emotion: playful discovery.
   - Message: mini question with romantic answer.
   - Interaction: answer buttons, confetti on correct choice, auto-advance.
3. **Affection (`affection.html`)**
   - Emotion: warmth and reassurance.
   - Message: curated “little reasons” tiles.
   - Interaction: subtle card/tile reveal and forward CTA.
4. **Playful (`playful.html`)**
   - Emotion: intimacy through an inside-joke challenge.
   - Message: type-in checkpoint for a nickname.
   - Interaction: input validation, celebratory unlock.
5. **Final Question (`valentine.html`)**
   - Emotion: heartfelt proposal.
   - Message: the Valentine question with no negative route.
   - Interaction: dual “yes” buttons, confetti and loving confirmation.

## 2) Site Map
- `/index.html` → `/curiosity.html` → `/affection.html` → `/playful.html` → `/valentine.html`

## 3) Design Tokens
- **Color palette**
  - Background: `#fffdfd`
  - Baby pink 100: `#ffeef4`
  - Soft blush: `#ffdce8`
  - Primary pink: `#ffc7da`
  - Accent pink: `#ffb2cc`
  - Text soft mauve: `#7a5f68`
- **Typography**
  - Display: `DM Serif Display`
  - UI/Body: `Nunito`
- **Spacing scale**
  - `0.5rem`, `0.75rem`, `1rem`, `1.5rem`, `2rem`, `3rem`
- **Radii**
  - Card: `28px`
  - Pill buttons: `999px`
- **Motion**
  - Duration fast: `180ms`
  - Duration medium: `360ms`
  - Easing: `cubic-bezier(0.23, 1, 0.32, 1)`

## 4) Shared Reusable Components
- **Button component** (`.btn`, `.btn.secondary`) for primary/secondary CTAs.
- **Layers** (`.heart-layer`, `.sparkle-layer`, `.confetti-layer`) for global effects.
- **JS micro-interaction API** (`window.ValentineUI`)
  - `nextWithFade(url)`
  - `burstConfetti()`

## 5) Sample Production-Ready Code
Use these files as reference implementations:
- Fully implemented final page: `valentine.html`
- Shared design system and animation styles: `assets/css/styles.css`
- Shared effect utilities: `assets/js/main.js`

## 6) Customization Guide
- **Text updates**: edit headings/paragraphs directly in each page file.
- **Color tuning**: adjust CSS variables in `:root` of `assets/css/styles.css`.
- **Interaction tuning**:
  - Heart density: modify `setInterval(spawnHeart, 650)` in `assets/js/main.js`.
  - Confetti intensity: change loop count in `burstConfetti()`.
  - Transition pacing: modify `nextWithFade` duration.
- **Add another page**:
  1. Create `new-page.html` with standard layered structure.
  2. Add CTA button calling `ValentineUI.nextWithFade('new-page.html')`.
  3. Maintain same card, badge, and button classes for visual consistency.

## 7) Self-check
- ✅ Only white, baby-pink, and blush tones are used.
- ✅ Hello Kitty–inspired rounded, bow-like softness and heart motifs are present.
- ✅ Interactions are gentle and premium (hover lift, fades, lightweight particles).
- ✅ Mobile-first responsive structure with fluid card width and scalable grid.
