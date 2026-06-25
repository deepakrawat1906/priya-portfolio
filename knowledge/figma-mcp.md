# Figma MCP Setup

## Config Location

Codex config is at:

```text
C:\Users\JPMC\.codex\config.toml
```

The Framelink MCP server entry should use this TOML shape:

```toml
[mcp_servers."Framelink MCP for Figma"]
command = "cmd"
args = ["/c", "npx", "-y", "figma-developer-mcp", "--figma-api-key=<FIGMA_TOKEN>", "--stdio"]
```

Important: the token must be passed as `--figma-api-key=<token>`.

Previously, the config had a malformed argument like:

```text
--figma-figd_...
```

That was corrected to:

```text
--figma-api-key=figd_...
```

## Tested MCP Server

The package resolved and answered MCP initialize successfully:

```text
figma-developer-mcp v0.12.0
Server name: Figma MCP Server
Protocol version: 2024-11-05
```

Tools exposed:

```text
get_figma_data
download_figma_images
```

## Useful Standalone Fetch Pattern

When the built-in Figma app MCP hits plan limits, use the standalone Framelink MCP with the token from config.

Fetch a node:

```powershell
$cfg = Get-Content -Raw 'C:\Users\JPMC\.codex\config.toml'
$key = [regex]::Match($cfg, '--figma-api-key=([^"'']+)').Groups[1].Value
$call = @{
  jsonrpc = '2.0'
  id = 1
  method = 'tools/call'
  params = @{
    name = 'get_figma_data'
    arguments = @{
      fileKey = 'zrWT1Az51nwsAtEBEsyo7O'
      nodeId = '<NODE_ID>'
    }
  }
} | ConvertTo-Json -Depth 10 -Compress
$lines = @(
  '{"jsonrpc":"2.0","id":0,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"codex-test","version":"1.0"}}}',
  '{"jsonrpc":"2.0","method":"notifications/initialized","params":{}}',
  $call
)
$lines | cmd /c npx -y figma-developer-mcp --figma-api-key=$key --stdio --format=json
```

Render a Figma node as PNG:

```powershell
$headers = @{ 'X-Figma-Token' = $key }
$meta = Invoke-RestMethod -Headers $headers -Uri 'https://api.figma.com/v1/images/<FILE_KEY>?ids=<NODE_ID_URL_ENCODED>&format=png&scale=1'
$url = $meta.images.'<NODE_ID>'
Invoke-WebRequest -Uri $url -OutFile C:\Priya\figma-reference.png
```

## Known Limits

- Built-in Figma app MCP hit the Starter plan tool-call limit.
- Standalone Framelink MCP with the user token worked after config was fixed.
- Chrome extension backend was unavailable in this session, so authenticated browser inspection was not usable.

