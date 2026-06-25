# Agent Instructions

Before working on this project, read:

```text
knowledge/README.md
```

Use that index to choose only the relevant knowledge files for the current task. Do not load every knowledge file unless the task genuinely needs all of them.

## Knowledge Base Rules

- Keep project knowledge in `knowledge/`.
- Add new relevant details to the most specific existing knowledge file.
- If a new topic does not fit an existing file, create a small focused `.md` file and add it to `knowledge/README.md`.
- Prefer concise, reusable notes over long chat-history summaries.
- Include exact paths, Figma node IDs, commands, assets, and known issues when they matter.
- Keep knowledge easy to select so future prompts can reduce context and load only what is relevant.

## Figma Instructions

Prefer the Framelink/Figma API MCP setup over the Figma plugin tools for fetching design data.

Use:

```text
figma-developer-mcp
```

with the API key from:

```text
C:\Users\JPMC\.codex\config.toml
```

Relevant setup and command examples are documented in:

```text
knowledge/figma-mcp.md
```

Use the Figma plugin tools only if the API MCP path is unavailable or the user explicitly asks for the Figma plugin.

## Current Project

- Root: `C:\Priya`
- Site: static HTML/CSS/JS
- Main files: `index.html`, `styles.css`, `script.js`
- Do not add Tailwind unless the user explicitly asks.

