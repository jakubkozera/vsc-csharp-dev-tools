---
title: Inlay Hints
description: Display inferred types for var declarations and inline parameter names at call sites directly in your c# editor.
sidebar:
  order: 4
---

`var` keeps C# code concise, especially around LINQ chains and MediatR queries, but it can hide the exact return type when you are skimming a file. **Inlay Hints** render inferred types and call-site parameter names subtly inline — giving you clarity without changing a single character of source code.

![Inlay type and parameter hints rendered inline inside GetAllRestaurantsQueryHandler.cs](./img/csharp-inlay-hints.png)

## Type hints

Type hints appear immediately after `var` declarations so you can see the resolved type at a glance — for example `var restaurantsDtos: IEnumerable<RestaurantDto>` or `var result: PagedResult<RestaurantDto>`.

- **Setting**: `csharp-dev-tools.inlayHints.enableTypeHints`
- **Quick toggle**: Run **Toggle C# Type Inlay Hints** from the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`).

## Parameter hints

Parameter hints label arguments at method and constructor call sites — especially handy when passing boolean flags, literals, or multiple arguments of the same type.

- **Setting**: `csharp-dev-tools.inlayHints.enableParameterHints`

## Styling and customization

Manage inlay hints from **C# Dev Tools Settings → Editor**, or fine-tune font size, family, and colors using standard VS Code inlay hint settings in `settings.json`:

```json
{
  "editor.inlayHints.fontSize": 11,
  "editor.inlayHints.fontFamily": "monospace",
  "workbench.colorCustomizations": {
    "editorInlayHint.foreground": "#8b949e",
    "editorInlayHint.background": "#21262d"
  }
}
```

## Troubleshooting

If hints do not appear, check that the C# language server has finished loading your solution (zero restore errors in the status bar) and confirm the hint toggles are enabled in **C# Dev Tools Settings → Editor**.

## Related pages

- [C# Support](/csharp/code-navigation/)
- [IntelliSense & Hovers](/csharp/code-navigation/intellisense-and-hovers/)
- [Semantic Colors](/csharp/code-navigation/semantic-colors/)
