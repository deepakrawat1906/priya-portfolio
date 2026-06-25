# About And Contact Knowledge

## About Source

Figma file:

```text
zrWT1Az51nwsAtEBEsyo7O
```

About node:

```text
720:20705
```

The built-in Figma app MCP successfully fetched this node before hitting the Starter plan limit.

## About Visual Structure

The About page includes:

- Fixed black navbar
- Centered `View Resume` pill
- Portrait composition with:
  - Priya image
  - frame outline
  - star/spark graphic
  - Xd badge
  - Figma badge
  - `UI/UX Designer` pill
- Intro heading:

```text
Hello There!
I’m Priya Sharma.
```

- Intro paragraphs about UI/UX, accessibility, WCAG, user flows, and UX trends.
- `About Me` section with underline.
- Left bio copy with `6+ years`.
- Right experience list:
  - 7-Eleven — May 2025 - Present (`assets/logo-7-eleven.png`)
  - FURLENCO — August 2024 - May 2025 (`assets/logo-furlenco.png`)
  - Gartner — Jan 2022 - August 2024 (`assets/logo-gartner.png`)
  - Girl Power Talk — Dec 2019 - Dec 2021 (`assets/logo-girl-power-talk.png`)
- Experience rows are styled as two-column logo/date rows with black dividers. The `Experience:` heading stays in the HTML but is visually hidden so the row block matches the reference image.
- Resume link.
- Bottom contact section.

## Figma Remote Assets Used In About

The About page references remote Figma asset URLs in `index.html`. These URLs may expire, because Figma MCP assets are short-lived.

If the About images break, re-fetch the About node or download the remote assets locally.

Key assets currently in HTML:

- Resume/download icon
- star/spark
- portrait frame
- Priya portrait

## Contact Section

Contact text:

```text
Want to work together?
priyasharmasdcet016@gmail.com
LinkedIn
Behance
```

Links:

```text
mailto:priyasharmasdcet016@gmail.com
https://www.linkedin.com/in/priya-sharma-designer/
https://www.behance.net/priyasharmagraphics
```

The contact band is used both:

- at the bottom of About
- as the standalone Contact route
- at the bottom of Work

Relevant CSS:

```css
.marquee
.contact-panel
.social-links
.about-contact
.contact-view
```
