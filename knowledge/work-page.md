# Work Page Knowledge

## Source

Figma file:

```text
zrWT1Az51nwsAtEBEsyo7O
```

Work node:

```text
645:2456
```

User URL:

```text
https://www.figma.com/design/zrWT1Az51nwsAtEBEsyo7O/Priya-Portfolio_1.0?node-id=645-2456
```

## Reference Screenshot

Saved local reference:

```text
C:\Priya\figma-work-reference.png
```

## Extracted Figma Data

Saved full MCP response:

```text
C:\Priya\figma-work-mcp.json
```

Saved parsed design JSON:

```text
C:\Priya\figma-work-data.json
```

These are useful for future extraction but can be large. Prefer this knowledge file first.

## Rendered Assets

The Work page uses Figma-rendered local PNG rows for exact visual matching, with transparent hotspot buttons/links over each card:

```text
assets/work-ux-cases-row1.png
assets/work-ux-cases-row2.png
assets/work-ux-projects-row1.png
assets/work-ux-projects-row2.png
assets/work-live-global-indian.png
assets/work-live-gpt.png
```

These assets correspond to:

- UX Design Case Studies, row 1: cards 01-03
- UX Design Case Studies, row 2: cards 04-06
- UX Design Projects, row 1: cards 10-12
- UX Design Projects, row 2: cards 13-15
- Previous Live UX Projects: Global Indian
- Previous Live UX Projects: Girl Power Talk

## Work Page Sections

Order from Figma:

1. UX Design Case Studies
2. UX Design Projects
3. Previous Live UX Projects
4. Get in touch footer band

## Card Titles

Case studies:

- `01 Last Mile App`
- `02 UNLMTD Rewrite`
- `03 Payments & Invoices.`
- `04 ConversaAI`
- `05 Design.it`
- `06 Swap & Relocation`

UX design projects:

- `10 CQMT`
- `11 Comrade`
- `12 DIY S&R`
- `13 Pay & Terminate`
- `14 Order Skip + Tenure`
- `15 WorkWave`

Live projects:

- `Global Indian`
- `Girl Power Talk`

## Links / Actions

Current behavior:

- UX case-study cards route to local case pages or modal content from `script.js`; UX project cards now open the supplied external Figma links directly.
- Work rows are rendered with `.figma-row` and `.live-row` PNG images, not semantic card grids. Keep transparent `.row-hotspot` controls aligned over each visible card so the page preserves the Figma PNG look.
- `02 UNLMTD Rewrite` routes to `#case-unlmtd`, an image-only case page rendered from Figma node `776:7352` to `assets/unlmtd-rewrite.png`.
- `03 Payments & Invoices` routes to `#case-payments`, an image-only case page rendered from Figma node `775:7345` to `assets/payments-invoices.png`.
- `10 CQMT` opens `https://www.figma.com/design/zrWT1Az51nwsAtEBEsyo7O/Priya-Portfolio_1.0?node-id=624-107973&t=pciVp0WRWAhvwmqv-0`.
- `11 Comrade` opens `https://www.figma.com/design/zrWT1Az51nwsAtEBEsyo7O/Priya-Portfolio_1.0?node-id=624-5&p=f&t=pciVp0WRWAhvwmqv-0`.
- `12 DIY S&R` opens `https://www.figma.com/design/zrWT1Az51nwsAtEBEsyo7O/Priya-Portfolio_1.0?node-id=624-5&p=f&t=pciVp0WRWAhvwmqv-0`.
- `13 Pay & Terminate` opens `https://www.figma.com/design/zrWT1Az51nwsAtEBEsyo7O/Priya-Portfolio_1.0?node-id=624-4&p=f&t=pciVp0WRWAhvwmqv-0`.
- `14 Order Skip + Tenure` opens `https://www.figma.com/design/zrWT1Az51nwsAtEBEsyo7O/Priya-Portfolio_1.0?node-id=783-21585&p=f&t=pciVp0WRWAhvwmqv-0`.
- `15 WorkWave` opens `https://www.figma.com/design/zrWT1Az51nwsAtEBEsyo7O/Priya-Portfolio_1.0?t=Yif1n2LtJB4c2Cbm-0`.
- Global Indian Figma Link opens `https://www.figma.com/design/zrWT1Az51nwsAtEBEsyo7O/Priya-Portfolio_1.0?node-id=647-2670&p=f&t=pciVp0WRWAhvwmqv-0`.
- Global Indian Website Link opens `https://globalindianseries.com/`
- Girl Power Talk Figma Link opens `https://www.figma.com/design/zrWT1Az51nwsAtEBEsyo7O/Priya-Portfolio_1.0?node-id=650-2633&p=f&t=pciVp0WRWAhvwmqv-0`.
- Girl Power Talk Website Link opens `https://girlpowertalk.com/`

## CSS Classes

Relevant CSS:

```css
.work-view
.work-shell
.work-section
.work-title
.figma-row
.live-row
.work-contact
```

Transparent click zones:

```css
.figma-row button:nth-of-type(1)
.figma-row button:nth-of-type(2)
.figma-row button:nth-of-type(3)
.live-row a:nth-of-type(1)
.live-row a:nth-of-type(2)
```

## Visual Verification

Latest rendered screenshot:

```text
C:\Priya\work-updated-screenshot.png
```

The updated Work route visually matches the Figma reference closely.
