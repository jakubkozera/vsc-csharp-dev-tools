---
title: Inlay Hints
description: display inferred types for var declarations and inline parameter names at call sites directly in your c# editor.
sidebar:
  order: 2
---

`var` keeps C# code concise, especially around LINQ chains and MediatR queries, but it can hide the exact return type when you are skimming a file. **Inlay Hints** render inferred types and call-site parameter names subtly inline — giving you clarity without changing a single character of source code.

![Inlay type hints rendering PagedResult<RestaurantDto> next to var declarations in RestaurantsController.cs](./img/code-navigation-editor.png)

## Type hints

Type hints appear immediately after `var` declarations so you can see the resolved type at a glance:

```csharp
var restaurants = await mediator.Send(query); // var restaurants: PagedResult<RestaurantDto>
var age = 42;                                 // var age: int
```

- **Setting**: `csharp-dev-tools.inlayHints.enableTypeHints`
- **Quick toggle**: Run **Toggle C# Type Inlay Hints** from the Command Palette (`Ctrl+Shift+P`).

## Parameter hints

Parameter hints label arguments at method call sites — especially handy for boolean flags or methods with multiple numeric arguments:

```csharp
DoSomething(/* value: */ 42, /* name: */ "test", /* enabled: */ true);
```

- **Setting**: `csharp-dev-tools.inlayHints.enableParameterHints`

## Styling and customization

Manage inlay hints from **C# Dev Tools Settings → Editor**, or fine-tune font size, family, and colors in `settings.json`:

```json
{
  "editor.inlayHints.fontSize": 11,
  "editor.inlayHints.fontFamily": "monospace",
  "csharpStuff.inlayHints.typeColor": {
    "dark": "#606060",
    "light": "#808080"
  }
}
```

## Troubleshooting

If hints do not appear, check that the C# language server has finished loading your solution (no restore errors in the status bar) and confirm the hint toggles are enabled in **C# Dev Tools Settings → Editor**.

## Related pages

- [Code Navigation & IntelliSense](./index/)
- [Semantic Colors](./semantic-colors/)
