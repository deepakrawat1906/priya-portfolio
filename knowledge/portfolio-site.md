# Portfolio Site Implementation

## Stack

- Static site only.
- Files:
  - `index.html`
  - `styles.css`
  - `script.js`
- No dependencies, build step, package manager, framework, or Tailwind.
- Open directly in browser:

```text
file:///C:/Priya/index.html
```

## Routing

Navigation is hash-based, handled in `script.js`.

The public site uses Home as the main single-page view:

```html
data-view="home"
```

Work remains a separate portfolio page:

```html
data-view="work"
```

Case-study detail pages are still separate hash views:

```html
data-view="case-lma"
data-view="case-unlmtd"
data-view="case-payments"
data-view="case-conversa"
data-view="case-designit"
```

There is also a resume route:

```html
data-view="resume"
```

The old About and Contact standalone routes are removed from navigation. Their content is folded into the Home page as sections. Unknown hashes fall back to `home`.

## Navigation

The top nav is fixed black, matching Figma:

- Brand: `Priya Sharma`, Praise font
- Links: Home, Work, Resume
- Active nav link gets underline and bold weight

Relevant CSS:

```css
.site-nav
.brand
.site-nav nav a.is-active
```

## Interaction Patterns

- The home route (`#home`) keeps the original Home page, including hero, a left-aligned View Resume pill below the hero image, UX project cards, a `See more` button under UX Design Projects that routes to `#work`, Adobe slider, About/experience, and Contact.
- The Work route (`#work`) displays the Figma-rendered Work page content.
- Work rows are rendered from Figma PNG assets with transparent hotspot buttons/links over each card.
- Case cards open a modal using `data-case`, except `lma`, `unlmtd`, `payments`, `conversa`, and `designit`, which route to internal pages: `#case-lma`, `#case-unlmtd`, `#case-payments`, `#case-conversa`, and `#case-designit`.
- `#case-lma` is a long black case-study page based on the user's Figma PNG reference. It uses structured HTML/CSS sections for process pills, a story table, wireframe blocks, Champ Card states, and grouped mobile screen flows for Trip & Visit Details, Visit Cancellation, Visit Marking, and Visit Completion. Replace with exact exported PNG assets if the user saves those files into `assets/`.
- `#case-unlmtd` displays the Figma-rendered export from node `776:7352` at `assets/unlmtd-rewrite.png` inside `.case-image-shell-wide`. Source file key: `zrWT1Az51nwsAtEBEsyo7O`; node dimensions are `1920x19561`, and the downloaded PNG is `1609x16384` because Figma scaled the tall export. CSS wraps it in `.unlmtd-frame` and crops the top `110px` Figma navbar with `transform: translateY(-0.562%)`, because the live site already has its own fixed navbar.
- `#case-payments` displays the Figma-rendered export from node `775:7345` at `assets/payments-invoices.png` inside `.case-image-shell-wide`. Source file key: `zrWT1Az51nwsAtEBEsyo7O`; rendered PNG dimensions are `1920x7858`. CSS wraps it in `.payments-frame` and crops the top `110px` Figma navbar with `transform: translateY(-1.4%)`, because the live site already has its own fixed navbar.
- `#case-conversa` displays the exact full-page exported image at `assets/converseAI.png` inside `.case-image-shell`, with a floating `.case-image-back` link. Do not replace this with recreated HTML unless the user asks for an editable rebuild.
- `#case-designit` displays `assets/designIt.jpg` inside `.case-image-frame.designit-frame` on a black no-padding page. The source export is `1920x7493` with white margins; CSS crops to the black board bounds (`x=260..1656`, `y=112..6952`) using `width: 137.44%` and `transform: translate(-13.54%, -1.49%)`.
- Live-project Figma placeholders use `data-case-link`.
- Website links open real external URLs.
- Resume nav opens the built resume page at `#resume`.
- Premium polish layer is intentionally additive only: `styles.css` adds nav/progress refinement, reveal states, elevated buttons/cards, row hover depth, modal/back-link polish, contact-link feedback, and reduced-motion fallbacks; `script.js` drives scroll progress, reveal-on-scroll, and card pointer glow. Preserve existing content/layout when adjusting these details.
- Footer spacing should stay content-led and compact. Do not restore the old fixed `.contact-panel { min-height: 936px; }`; it created large blank white tails at the end of Home and Work.
- Resume page is a plain white resume view with a centered resume sheet. It does not use the `Get in touch` marquee or black stage. The sheet uses extracted resume content from the user's image, local company logos, and a cropped local portrait from `assets/home-portrait.png`.
- `.marquee` banners are upgraded in `script.js` by wrapping the existing repeated text into two `.marquee-track` elements so the `Get in touch` banner scrolls as a continuous loop. Preserve reduced-motion support when changing this animation.
- Cleanup archive: generated screenshots, Figma JSON/reference exports, unused legacy assets, and temp folders are moved under `do not required/`. Keep live site files in root plus referenced assets in `assets/`; do not treat archived files as runtime dependencies.

## Modal

Modal content lives in `script.js` inside the `cases` object.

The modal is:

```html
<div class="case-modal" hidden>
```

Close behavior:

- close button
- backdrop click
- Escape key
