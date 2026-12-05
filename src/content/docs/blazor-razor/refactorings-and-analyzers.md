---
title: Analyzers, Quick Fixes, Refactoring & Formatting
description: Built-in Blazor analyzers, quick fixes, Roslyn refactorings inside code blocks, cross-file rename, and Razor document formatting.
sidebar:
  order: 3
---

Blazor bugs often hide in stringly-typed markup or forgotten component attributes — a misspelled parameter name or an `[EditorRequired]` property missing `[Parameter]` can easily slip past a quick glance. C# Dev Tools ships built-in Blazor analyzers, Roslyn quick fixes and refactorings, cross-file rename, and a Razor document formatter so you catch and fix issues directly in the editor.

## Built-in Blazor analyzers

As you type in `.razor` files, C# Dev Tools runs Roslyn and built-in Blazor analyzers in real time. For example, passing an unknown parameter like `Footer="Live"` to `<MetricCard>` immediately flags `MA0115` and lists every valid parameter on the component right in the hover tooltip.

![MA0115 Blazor analyzer warning on an unknown component parameter listing all available parameters](./img/blazor-analyzers.png)

### Blazor diagnostic rules included

| Rule ID | Default | What it catches | Quick Fix |
| :--- | :--- | :--- | :--- |
| **MA0115** | Enabled (Warning) | Unknown parameter passed to a Blazor component, listing available parameters | — |
| **MA0116** | Enabled (Warning) | `[SupplyParameterFromQuery]` property missing `[Parameter]` | `Add [Parameter]` |
| **MA0117** | Enabled (Warning) | `[EditorRequired]` property missing `[Parameter]` | `Add [Parameter]` |
| **MA0122** | Enabled (Warning) | `[SupplyParameterFromQuery]` used on a component without `@page` | — |
| **MA0121** | Opt-in (`.editorconfig`) | Overwriting a `[Parameter]` property from inside the component | — |
| **MA0187** | Opt-in (`.editorconfig`) | Using `[Inject]` property injection instead of constructor injection | Convert to constructor injection |

These rules are powered by the built-in Meziantou analyzer integration, controlled by the setting below:

| Setting | Default | Description |
| :--- | :--- | :--- |
| `csharp-dev-tools.roslyn.meziantouAnalyzersEnabled` | `true` | Enable or disable built-in Meziantou Roslyn analyzers (including the Blazor rules above) |

You can also customize individual rule severities in your project's `.editorconfig`, for example to enable opt-in rules:

```ini
[*.{cs,razor}]
dotnet_diagnostic.MA0121.severity = warning
dotnet_diagnostic.MA0187.severity = suggestion
```

## Quick Fixes and C# refactorings in `@code`

Whenever an analyzer reports a fixable issue — or whenever your cursor is inside a `@code` block — press `Ctrl+.` (`Cmd+.` on macOS) to open the **Quick Fix** and refactoring menu.

In the example below, `Title` has `[EditorRequired]` without `[Parameter]`, triggering `MA0117`. Pressing `Ctrl+.` surfaces **Add `[Parameter]`** at the top of the menu alongside standard Roslyn C# refactorings (such as converting to a full property, converting to a `field` property, or generating a constructor).

![Applying the MA0117 Add Parameter quick fix in MetricCard.razor using Ctrl+.](./img/blazor-quick-fix.gif)

## Cross-file Rename (`F2`)

Press `F2` on a component parameter, event callback, method, or field in either `.razor` or `.razor.cs` to rename it safely across your project:

- Renaming a `[Parameter]` property in `MetricCard.razor` updates every `<MetricCard ... />` call site in consuming pages like `Dashboard.razor`.
- Renaming a handler method or property in `Dashboard.razor.cs` updates every `@` expression and event binding (`OnRefresh="RefreshMetricsAsync"`) in `Dashboard.razor`.

## Razor document formatting

Formatting mixed HTML tags, multi-line Blazor component attributes, and C# `@if` / `@foreach` / `@code` blocks by hand is tedious. Trigger **Format Document** (`Shift+Alt+F` on Windows, `Shift+Option+F` on macOS, `Ctrl+Shift+I` on Linux) to snap the entire `.razor` file into clean, consistent indentation that respects your `.editorconfig` and VS Code tab/space settings.

![Formatting misaligned HTML, Blazor component attributes, and C# blocks in Dashboard.razor](./img/blazor-formatting.gif)

You can also enable VS Code's standard `"editor.formatOnSave": true` setting to keep every `.razor` file formatted automatically when you save.
