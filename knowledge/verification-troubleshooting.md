# Verification And Troubleshooting

## Commands Used

JavaScript syntax check:

```powershell
node --check script.js
```

Render About screenshot:

```powershell
& 'C:\Program Files\Google\Chrome\Application\chrome.exe' --headless --disable-gpu --screenshot='C:\Priya\about-screenshot.png' --window-size=1920,3600 'file:///C:/Priya/index.html#about'
```

Render Work screenshot:

```powershell
& 'C:\Program Files\Google\Chrome\Application\chrome.exe' --headless --disable-gpu --screenshot='C:\Priya\work-updated-screenshot.png' --window-size=1920,5000 'file:///C:/Priya/index.html#work'
```

Render Contact screenshot:

```powershell
& 'C:\Program Files\Google\Chrome\Application\chrome.exe' --headless --disable-gpu --screenshot='C:\Priya\contact-screenshot.png' --window-size=1440,1200 'file:///C:/Priya/index.html#contact'
```

Chrome headless may require escalation outside the sandbox.

## Known Issues Encountered

### Figma App MCP Rate Limit

The built-in Figma app MCP hit:

```text
You've reached the Figma MCP tool call limit on the Starter plan.
```

Workaround:

- Use standalone `figma-developer-mcp` through `npx`
- Or use the Figma REST image endpoint with the token in config

On the Last Mile App case-study request, Figma node `775:7346` was confirmed through the plugin as `Group 39174`, `1919x14478`, but both REST file/image calls returned:

```text
{"status":429,"err":"Rate limit exceeded"}
```

The plugin screenshot worked once, then the Figma plugin also hit the Starter-plan MCP tool limit. Do not replace `#case-lma` with the old local `case-lma-long-page.png`; it is only a simplified screenshot of the existing hand-built route, not the exact Figma export.

### Malformed Figma Key Argument

Bad:

```text
--figma-figd_...
```

Good:

```text
--figma-api-key=figd_...
```

### Chrome Extension Backend Unavailable

Chrome plugin/extension backend returned:

```text
Browser is not available: extension
```

The setup helper checks also failed with `spawn EPERM` in the Node environment. Do not rely on Chrome extension automation unless the plugin is repaired and accessible.

### Native Hash Scroll With Fixed Navbar

When route sections had IDs (`id="work"`), direct `#work` loads could native-scroll content under the fixed navbar.

Fix applied:

- Removed `id` from the main view sections.
- Kept hash routing via `data-view`.
- Router switches views manually from `window.location.hash`.

## Local Screenshots

Useful screenshots created:

```text
C:\Priya\about-screenshot.png
C:\Priya\work-screenshot.png
C:\Priya\contact-screenshot.png
C:\Priya\work-updated-screenshot.png
C:\Priya\figma-work-reference.png
```
