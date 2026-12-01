# I ♥ NY restyle: notes for the dev team

`dist-30-11-2026/` is a drop-in replacement for `dist-23-11-2026/`. It is a patched build, so **these changes need porting into the Vue source before the next build**, otherwise the next build will overwrite them. Everything needed for that is in this folder.

## Unchanged by design
- **Copy:** every string in all 14 languages is byte-identical to the original build, and so are the language names. A script checked the locale objects, and the rendered text of every screen in EN, PL and AR (desktop and mobile) was compared word by word against the original.
- **Fonts:** Manrope for text and Stack Sans Headline for headings, with the original files and CSS rules.
- **Layout:** the grid and the question cards are the same. The only structural edits add no text: one `<main>` landmark per page, and results headings moved from h3 to h2.

## What changed
**Graphics side**
- Photos and green curves are replaced on every screen by the I ♥ NY sign, an animated web component `<ilny-sign>` (`ilny-sign.js`, no dependencies). It adds no text of its own and is hidden from screen readers.
- `mode="intro"` shows the full sign. The existing headline sits inside an outlined heart and is sized to fit its shape: a little under the largest size that fits, with roomy leading (1.26, tighter only for translations that need it), slightly below the top of the heart. The highlight ("Take five for it.") is in the UI red. On mobile the heart is solid red and the headline stays in the text column. Hovering or focusing "Start" adds a little red to the heart.
- **Intro ↔ first question:** the sign carries over between the two views instead of fading with the page. As the intro leaves, the headline in the heart blurs away, then the sign glides and zooms from its intro position into the quiz heart (on mobile and in RTL it glides to the smaller quiz size and the red heart fades to white). Going Back from question 1 reverses it. This needs the page transition hooks in `App` (`onBeforeLeave` → `__ilnyPage.leave(el)`, `onAfterEnter` → `__ilnyPage.entered(el)`) and the `html.ilny-handoff` rules in `theme.css`. With reduced motion the views just swap.
- `mode="quiz"` zooms into the heart on desktop, and the heart fills to `step / total` with red waves. Each answer lifts the level a little past its mark with a small swell, then it settles and the animation stops. With reduced motion the level changes instantly. Mobile and right-to-left languages show the full sign.
- `mode="result"` pours the same red waves up the heart over about 2.5 seconds (3.36 s pour) (eased, with a gentle swell that calms near the top). As the red reaches the top the shadow fades out, and the beat (3 beats) starts as soon as the heart looks full. On desktop the sign stays centred in the window while the results scroll (sticky). On phones and tablets it sits at the top of the page at the quiz size (186px) with the same animation and the grey outline until it fills.
- **Heart shadow (no outline):** the white heart has no outline; it is defined by the deck's shadow `drop-shadow(-5px 8px 21px rgba(0,0,0,.03)) drop-shadow(-19px 33px 39px rgba(0,0,0,.03)) drop-shadow(-44px 75px 52px rgba(0,0,0,.02)) drop-shadow(-78px 134px 62px rgba(0,0,0,.01)) drop-shadow(-122px 209px 68px rgba(0,0,0,0))`. For performance it is rendered once to a small bitmap with the same values (scaled with the sign; exact px at the 1440px desktop size) instead of a live CSS filter, which re-blurred on every animation frame. It is hidden on phones/tablets (small sign at the top), on red hearts, and fades out smoothly whenever the heart fills to full red (results, and question 10).
- `mode="static"` (links, care, privacy) and `mode="deco"` (summary corner) show the classic red sign with an entrance animation. On phones the links and care signs are smaller (150px) with more space below.
- The artwork is the official I ♥ NY vector (supplied file), in its official colours: red #EE2722 and black #231F20. The favicon is its red heart: `favicon.svg` plus `favicon.ico`, `favicon-32.png` and `apple-touch-icon.png` for Safari, older browsers and home-screen icons (links are in `index.html`).

**Stability:** on the quiz, the sign stays in exactly the same place between questions, whatever the height of the question card. Selected answers keep the same size as unselected ones; selection shows as a red frame plus a heart badge on the corner.

**Style:** white, black and red per the deck, on a warm #F5F4F3 page background. Text links are underlined with a thin line just under the descenders. Buttons, cards, icons, focus rings and motion are in `theme.css`, which is appended after the Tailwind build.

## Accessibility
- axe-core (WCAG 2.2 AA + best practice) finds no issues on any screen except one item that existed before; see the flags below.
- Contrast: white text on the UI red #D41D1A is 5.3:1, and the red headline highlight on the white heart is the same 5.3:1. Red text on the #F5F4F3 page is 4.8:1, grey secondary text 6.5:1. Black text on the filled heart is 4.9:1.
- On phones and tablets (under 1024px) the quiz heart has a delicate warm-grey outline (#C9C7C4, about 1px) instead of the shadow. It fades out when the heart is full red. The sign is decorative (progress is also given as text), so the outline is not held to the 3:1 graphics contrast.
- The question box and answers use warm greys matching the page (#EAE9E7 card, #F7F7F5 answers). They have exactly the same luminance as the previous greys, so every contrast ratio is unchanged.
- Every control has a 3px black focus ring. After "Start", focus moves to the first question.
- With `prefers-reduced-motion`, all animation is skipped. No animation loops for more than about 4 seconds.
- Height and weight inputs are now named by their existing on-screen label and unit via `aria-labelledby`. Their existing error messages are linked to the inputs and announced.

## Needs your decision (not applied)
1. **Encouragement lines in the heart.** The deck shows "You got this" and "Keep going". These are not in the approved copy, so they are not shown. The component supports them through the `message` attribute once approved copy and translations exist.
2. **Image alt texts.** The approved `images.*.alt` strings, such as "Heart health concept illustration", described the photos, which are now gone. They are no longer used, and the sign is treated as decorative. If you want the sign announced, it needs an approved label.
3. **Language button.** Its accessible name is "Select language", while the visible text is the language name, such as "English". This mismatch existed before the restyle. Fixing it needs a wording change, for example "English – Select language".

## Porting checklist (exact edits are in `patch.js`)
1. Load `ilny-sign.js` before the app. If you use the Vue compiler, register `ilny-sign` as a custom element (`compilerOptions.isCustomElement`).
2. Replace the `#image` and `#decoration` slots:
   - IntroView: `<ilny-sign mode="intro">` wrapping the existing `intro.title` `<i18n-t>` with class `ilny-heart-title`, and the highlight span with class `ilny-hl`. Add `lg:hidden ilny-col-title` to the original h1.
   - QuizView: `<ilny-sign mode="quiz" :step :total>`. Remove the photo preload, and add `appear` to the quiz-card transition.
   - ResultsView: `<ilny-sign mode="result">` (shown on all sizes); the decoration slot is empty.
   - Links and Care views: `<ilny-sign mode="static">`. Privacy view: `<ilny-sign mode="static" class="hidden lg:block">`.
   - Summary decoration: `<ilny-sign mode="deco" aria-hidden="true">`.
3. LayoutQuiz: make the root `<main class="… ilny-root">`, and add `ilny-art` and `ilny-content` to the two cells. LayoutSummary: make the root `<main class="… ilny-root ilny-summary">`.
4. Move `theme.css` into your styles. The green palette tokens map to red and black there.
5. App: add `onBeforeLeave` / `onAfterEnter` to the `page` `<Transition>` as described above.

Testing was done in Chromium: desktop, mobile emulation, RTL and reduced motion. Please check Safari and Firefox.
