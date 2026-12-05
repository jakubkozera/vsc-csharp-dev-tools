---
title: Unused Symbol Detection
description: automatically dim unused private methods, properties, fields, and events in c# so dead code is easy to spot and clean up.
sidebar:
  order: 3
---

Dead private helpers, leftover fields from a refactor, and unused events quietly accumulate in long-lived `.NET` solutions. **Unused Symbol Detection** fades unreferenced private symbols directly in the editor so you notice them while you are already working in the file.

## What gets highlighted

Unused symbols render at reduced opacity for:

- **Private methods** with zero call sites
- **Unused properties and fields**
- **Unused events** that are never subscribed to or raised

To avoid noisy false positives, **public methods**, **interface implementations**, and **`virtual` / `override` members** are excluded automatically — they may be invoked from other assemblies, controllers, or via reflection.

## Configuration

Toggle or adjust the fade level in **C# Dev Tools Settings → Editor** or VS Code Settings (`Ctrl+,`):

| Setting | What it controls |
| --- | --- |
| `csharp-dev-tools.editor.highlightUnusedSymbols` | Turns unused symbol dimming on or off (also available via **Toggle Unused Symbol Highlighting** in the Command Palette). |
| `csharp-dev-tools.editor.unusedSymbolOpacity` | Controls how faint unused symbols appear (`0.1` very faint to `1.0` normal). |

![C# Dev Tools Editor settings panel](./img/code-navigation-settings.png)

## Tips

- Always double-check dimmed symbols before deleting if your codebase relies heavily on reflection, Razor/Blazor bindings, or XAML markup.
- If nothing is dimming, ensure the C# language server has loaded your project and that the file belongs to a loaded `.csproj`.

## Related pages

- [Code Navigation & IntelliSense](./index/)
- [Code Lens](./code-lens/)
