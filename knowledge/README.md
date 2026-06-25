# Priya Portfolio Knowledge Base

Use this folder as the lightweight memory for future prompts. Start with this index, then open only the file that matches the task.

## Quick Selection

| Need | Open |
| --- | --- |
| Figma MCP setup, key format, Framelink command | `figma-mcp.md` |
| Current website structure and routing | `portfolio-site.md` |
| Work page Figma node, rendered assets, clickable regions | `work-page.md` |
| About/contact page details from Figma | `about-contact.md` |
| Verification commands and known browser/Figma issues | `verification-troubleshooting.md` |

## Current Project Snapshot

- Project root: `C:\Priya`
- Site type: static HTML/CSS/JS
- Main files: `index.html`, `styles.css`, `script.js`
- Local assets: `assets/*.png`
- No package manager or frontend framework is used.
- Do not add Tailwind. The Figma output was converted into plain CSS.

## Prompt Pattern

For future work, use a prompt like:

```text
Use knowledge/README.md first. Then load only the relevant knowledge file(s) for this task: <task>.
```

For Figma-specific prompts:

```text
Use knowledge/figma-mcp.md and the page-specific knowledge file. Fetch only the requested Figma node if needed.
```

