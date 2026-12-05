---
title: Extension Settings
description: configure solution explorer, editor hints, debugging, templates, nuget, cleanup, roslyn, and mcp settings in c# dev tools.
sidebar:
  order: 1
---

You can configure **C# Dev Tools** visually through its dedicated Settings panel — click the gear icon in the **Solution Explorer** title bar — or directly in VS Code Settings (`Ctrl+,`, searching for `csharp-dev-tools`).

![C# Dev Tools Settings view organized by Solution Explorer, Editor, Debug, Projects, Templates, Quick Add, NuGet, Cleanup, Roslyn, and Tools](./img/settings-overview.png)

## Solution Explorer

| Setting | Default | Description |
| --- | --- | --- |
| `csharp-dev-tools.solutionViewer.trackActiveFile` | `true` | Automatically reveal and select the active editor file in Solution Explorer (`Shift+Alt+L` works anytime). |
| `csharp-dev-tools.solutionViewer.collapseOtherPaths` | `false` | Collapse other expanded folders when tracking the active file. |

## Editor, Inlay Hints & Unused Symbols

| Setting | Default | Description |
| --- | --- | --- |
| `csharp-dev-tools.editor.highlightUnusedSymbols` | `true` | Dim unreferenced private methods, properties, fields, and events. |
| `csharp-dev-tools.editor.unusedSymbolOpacity` | `0.5` | Opacity for unused symbols (`0.1` very faint to `1.0` normal). |
| `csharp-dev-tools.inlayHints.enableTypeHints` | `true` | Display inferred types inline next to `var` declarations. |
| `csharp-dev-tools.inlayHints.enableParameterHints` | `false` | Display parameter names inline at method call sites. |

You can also customize the inlay type-hint color in `settings.json`:

```json
{
  "workbench.colorCustomizations": {
    "csharpStuff.inlayHints.typeColor": "#4FC1FF"
  }
}
```

## Debugging

| Setting | Default | Description |
| --- | --- | --- |
| `csharp-dev-tools.debug.launchConsole` | `integratedTerminal` | Where console apps run when debugging: `integratedTerminal`, `internalConsole`, or `externalTerminal`. |

## AI Agents & MCP

| Setting | Default | Description |
| --- | --- | --- |
| `csharp-dev-tools.mcp.enabled` | `false` | Expose C# Dev Tools agent tools via MCP in this trusted VS Code window. |
| `csharp-dev-tools.mcp.autoApprove` | `none` | Approval policy for connections and tools: `none`, `connections`, or `all`. |
| `csharp-dev-tools.mcp.http.enabled` | `false` | Enable a loopback-only HTTP endpoint for MCP clients that require a URL. |
| `csharp-dev-tools.mcp.http.port` | `0` | HTTP port (`0` selects a free port automatically). |

Run **C# Dev Tools: Connect an AI Agent (MCP)…** to enable and configure a client, and read [Security and approvals](/vsc-csharp-dev-tools/ai-agents/security/) before loosening approval defaults.

## Workspace overrides and precedence

Settings apply in standard VS Code order (later scopes win): **Default → User → Workspace → Folder**. Open **Preferences: Open Workspace Settings** from the Command Palette to override any setting for a single repository without affecting your global defaults.
