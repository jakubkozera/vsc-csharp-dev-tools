---
title: C# Support
description: write, read, and refactor c# faster with roslyn intellisense, rich hovers, built-in analyzers, code cleanup, inlay hints, unused symbol dimming, codelens, and semantic colors.
sidebar:
  order: 1
---

Working in C# files is much faster when the editor answers small questions inline — what type `var` resolved to, which members an object exposes, which interface a method implements, or which `using` statements and private helpers are unused. **C# Dev Tools** ships a built-in Roslyn language server with IntelliSense, bundled analyzers, one-click Code Cleanup, and visual editor enhancements tailored for `.cs` files.

![C# editor showing inlay type and parameter hints, CodeLens references, semantic colors, and Solution Explorer](./img/csharp-inlay-hints.png)

## Explore C# features

- **[IntelliSense & Hovers](./intellisense-and-hovers/)** — Context-aware Roslyn autocomplete, unimported namespace suggestions, postfix templates, and rich XML documentation hovers.
- **[Analyzers, Refactorings & Code Cleanup](./refactorings-and-analyzers/)** — Built-in Roslyn, Roslynator, and Meziantou analyzers, `Ctrl+.` quick fixes and refactorings, and one-click cleanup profiles.
- **[Inlay Hints](./inlay-hints/)** — Show inferred types next to `var` declarations and inline parameter names at method call sites.
- **[Unused Symbol Detection](./unused-symbols/)** — Gently dim unreferenced private methods, fields, properties, events, and unused `using` directives so dead code stands out immediately.
- **[Code Lens](./code-lens/)** — Surface clickable references, interface implementations, type initializations, member/enum assignments, and test or runner actions right above declarations.
- **[Semantic Colors](./semantic-colors/)** — Give interfaces, enums, and namespaces distinct colors so abstractions stand out from concrete classes at a glance.

## Configuring everything in one place

Open **C# Dev Tools Settings → Editor** (via the gear icon in the Solution Explorer header) to toggle inlay hints, unused symbol highlighting, CodeLens providers, semantic colors, and cleanup behavior without hunting through raw JSON settings.

![C# Dev Tools Settings → Editor panel for toggling CodeLens, inlay hints, and editor enhancements](./img/code-navigation-settings.png)

You can also toggle features on the fly from the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`):

- **C# Dev Tools: Run Cleanup Profile**
- **Toggle C# Type Inlay Hints**
- **Toggle Unused Symbol Highlighting**
- **Toggle Code Lens**

## Related pages

- [Blazor & Razor Support](../blazor-razor/)
- [Advanced Search](../solution-explorer/advanced-search/)
- [Bookmarks](../tools/bookmarks/)
- [Configuration & Settings](../configuration/settings/)
