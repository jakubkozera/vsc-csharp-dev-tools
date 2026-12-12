---
title: Unused Symbol Detection
description: Automatically dim unused private methods, properties, fields, events, and using directives in c# so dead code is easy to spot and clean up.
sidebar:
  order: 5
---

Dead private helpers, leftover fields from a refactor, and unused `using` directives quietly accumulate in long-lived `.NET` solutions. **Unused Symbol Detection** fades unreferenced symbols directly in the editor so you spot and remove them while you are already working in the file.

![Unused using directives and unreferenced private symbols dimmed in the C# editor](./img/csharp-unused-symbols.png)

## What gets highlighted

Unused symbols render at reduced opacity (or with your chosen decoration style) for:

- **Unused `using` directives** at the top of the file
- **Private methods** with zero call sites
- **Unused properties, fields, and local variables**
- **Unused events** that are never subscribed to or raised

To avoid noisy false positives, **public methods**, **interface implementations**, and **`virtual` / `override` members** are excluded automatically — they may be invoked from other assemblies, controllers, or via reflection.

## Configuration

Toggle or adjust the fade level in **C# Dev Tools Settings → Editor** or VS Code Settings (`Ctrl+,` / `Cmd+,`):

| Setting | What it controls |
| --- | --- |
| `csharp-dev-tools.editor.highlightUnusedSymbols` | Turns unused symbol dimming on or off (also available via **Toggle Unused Symbol Highlighting** in the Command Palette). |
| `csharp-dev-tools.editor.unusedSymbolStyle` | Visual style applied to unused symbols (dimmed opacity or underline/faded styling). |
| `csharp-dev-tools.editor.unusedSymbolOpacity` | Controls how faint unused symbols appear (`0.1` very faint to `1.0` normal). |
| `csharp-dev-tools.editor.highlightUnreferencedMembers` | Highlight unreferenced private members across the file. |
| `csharp-dev-tools.editor.removeUnusedUsingsOnSave` | Automatically remove unused `using` directives whenever you save. |

## Tips

- Click **Run Cleanup Profile** in the editor title bar (or press `Ctrl+.` on a faded `using`) to clean up unused directives in one step.
- Always double-check dimmed symbols before deleting if your codebase relies heavily on reflection, Razor/Blazor bindings, or XAML markup.
- If nothing is dimming, ensure the C# language server has loaded your project and that the file belongs to a loaded `.csproj`.

## Related pages

- [C# Support](/csharp/code-navigation/)
- [Analyzers, Refactorings & Code Cleanup](/csharp/code-navigation/refactorings-and-analyzers/)
- [Code Lens](/csharp/code-navigation/code-lens/)
