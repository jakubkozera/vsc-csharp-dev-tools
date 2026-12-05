---
title: IntelliSense, Highlighting & Navigation
description: Component and parameter autocomplete with EditorRequired tabstops, semantic highlighting, rich hovers, and cross-file navigation in Razor files.
sidebar:
  order: 2
---

Writing Blazor markup goes much faster when the editor understands your components just as well as your C# classes. C# Dev Tools resolves components from your project, `_Imports.razor`, and referenced NuGet packages to power completion, semantic colors, hovers, and navigation in every `.razor` file.

## Component and parameter autocomplete

Start typing `<` followed by a component name to see matching Blazor components alongside standard HTML tags. When you accept a component, C# Dev Tools automatically inserts every `[EditorRequired]` parameter as an interactive snippet so you can `Tab` straight through required values.

Inside the component tag, press `Ctrl+Space` to complete optional `[Parameter]` properties, event callbacks, and Razor directive attributes (`@bind`, `@onclick`, `@ref`, `@key`, `@rendermode`).

![Component autocomplete inserting EditorRequired parameters with tabstops and suggesting optional parameters](./img/blazor-autocomplete.gif)

### What autocomplete understands

| Context | Suggestions |
| :--- | :--- |
| **Component tags** (`<Metric...`) | Project components, Razor Class Library components, and built-in Blazor components (`PageTitle`, `EditForm`, `NavLink`, etc.) |
| **Required parameters** | Auto-inserts all `[EditorRequired]` parameters with `Tab` stops on component acceptance |
| **Component attributes** | Component `[Parameter]` properties with their types and XML doc summaries, plus `@bind-*`, `@onclick`, `@ref`, `@key`, `@attributes` |
| **Razor directives** (`@...`) | `@page`, `@inject`, `@using`, `@rendermode`, `@code`, `@implements`, `@inherits`, `@layout`, `@attribute`, `@typeparam` |
| **C# expressions & `@code`** | Full Roslyn C# IntelliSense, parameter info, and member completion for code-behind partial classes and injected services |

## Semantic highlighting and rich hovers

Razor files mix HTML tags, Blazor components, Razor directives, and C# expressions in the same document. Semantic tokenization colors each layer distinctly so you can tell a Blazor component (`<MetricCard>`) apart from an HTML element (`<div>`) and a Razor transition (`@page`, `@if`, `@foreach`) at a glance.

Hover over any component tag, parameter name, event handler, or C# symbol to inspect its full signature, attributes, XML documentation comments, declaring type, and namespace. Placing the cursor on a symbol also highlights every matching reference in the document.

![Rich hover tooltip on OnRefresh parameter showing EventCallback signature, XML docs, and document highlights](./img/blazor-hover-highlighting.png)

## Navigation and editing aids

All standard VS Code navigation shortcuts work seamlessly across `.razor` markup, `@code` blocks, and `.razor.cs` code-behind files:

| Feature | Shortcut | What it does in `.razor` files |
| :--- | :--- | :--- |
| **Go to Definition** | `F12` | Jump from `<MetricCard>` to `MetricCard.razor`, from a parameter attribute to its `[Parameter]` property, or from `RefreshMetricsAsync` to `Dashboard.razor.cs` |
| **Peek Definition** | `Alt+F12` | Preview a component or parameter definition inline without leaving your current page |
| **Find All References** | `Shift+F12` | Locate every usage of a component, parameter, or C# member across `.razor` and `.cs` files |
| **Document Symbols & Breadcrumbs** | `Ctrl+Shift+O` | Navigate markup hierarchy, components, and `@code` members via breadcrumbs or Quick Outline |
| **Linked Editing** | Automatic | Editing an opening HTML or component tag updates the matching closing tag simultaneously |
| **Code Folding** | Gutter arrows | Fold HTML sections, `@if` / `@foreach` blocks, and `@code` blocks cleanly |

> **Tip:** Make sure your solution is restored (`dotnet restore`) so all NuGet-referenced Razor Class Libraries and component metadata are available to the language server.
