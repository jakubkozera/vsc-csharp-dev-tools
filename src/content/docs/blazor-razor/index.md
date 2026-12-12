---
title: Blazor & Razor Overview
description: First-class Blazor and Razor component support in VS Code with component autocomplete, semantic highlighting, navigation, analyzers, quick fixes, and formatting.
sidebar:
  order: 1
---

Working with Blazor components shouldn't feel like editing plain HTML with a C# block bolted on. **C# Dev Tools** brings full Roslyn-powered Razor and Blazor language support directly into VS Code — giving you component-aware IntelliSense, semantic syntax coloring, cross-file navigation, built-in Blazor analyzers, quick fixes, and mixed HTML/C# formatting out of the box.

![Blazor solution in VS Code with Solution Explorer file nesting and Razor semantic highlighting](./img/blazor-overview.png)

## What works out of the box

When you open any Blazor Web App, Blazor Server, Blazor WebAssembly, or Razor Class Library (`.razor` and `.cshtml`), the built-in C# Language Server automatically activates Razor support:

- **Solution Explorer file nesting** — Code-behind files (`Dashboard.razor.cs`) and scoped stylesheets (`MetricCard.razor.css`) automatically nest beneath their parent `.razor` component.
- **Component & parameter autocomplete** — Typing `<MetricCard` suggests your custom components, auto-inserts `[EditorRequired]` parameters with tabstops, and completes optional parameters, `@bind`, `@onclick`, `@ref`, and Razor directives.
- **Semantic highlighting & rich hovers** — Component tags, parameters, `@` directives, and C# expressions get distinct semantic colors, full XML documentation hovers, and live symbol highlights.
- **Cross-file navigation & Rename (`F2`)** — Jump from component markup straight to its parameter definition or code-behind partial class, find all usages across `.razor` and `.cs` files, and rename symbols safely in one step.
- **Built-in Blazor analyzers & quick fixes** — Catch unknown component parameters (`MA0115`) and missing `[Parameter]` attributes (`MA0116`, `MA0117`) as you type, and fix them with `Ctrl+.`.
- **Razor document formatting** — Format mixed HTML markup, multi-line component attributes, and C# `@if` / `@foreach` / `@code` blocks with a single shortcut.

## Sample Blazor component used in this guide

To follow along with the examples on the next pages, consider a small reusable component (`MetricCard.razor`) consumed by a dashboard page (`Dashboard.razor` + `Dashboard.razor.cs`).

```razor
@* Components/Shared/MetricCard.razor *@
<div class="metric-card">
    <div class="metric-header">
        <span class="metric-title">@Title</span>
        @if (!string.IsNullOrEmpty(Badge))
        {
            <span class="metric-badge">@Badge</span>
        }
    </div>

    <div class="metric-value">@Value</div>

    @if (!string.IsNullOrEmpty(Subtitle))
    {
        <p class="metric-subtitle">@Subtitle</p>
    }

    @if (OnRefresh.HasDelegate)
    {
        <button class="btn btn-sm btn-outline-primary" @onclick="OnRefresh">
            Refresh
        </button>
    }
</div>

@code {
    /// <summary>
    /// Display title shown at the top of the metric card.
    /// </summary>
    [Parameter, EditorRequired]
    public string Title { get; set; } = string.Empty;

    /// <summary>
    /// Primary formatted metric value (for example, "99.98%" or "1,420").
    /// </summary>
    [Parameter, EditorRequired]
    public string Value { get; set; } = string.Empty;

    /// <summary>
    /// Optional status pill displayed next to the title.
    /// </summary>
    [Parameter]
    public string? Badge { get; set; }

    /// <summary>
    /// Optional supporting text rendered below the value.
    /// </summary>
    [Parameter]
    public string? Subtitle { get; set; }

    /// <summary>
    /// Optional callback invoked when the user clicks Refresh.
    /// </summary>
    [Parameter]
    public EventCallback OnRefresh { get; set; }
}
```

And a page that renders those cards with code-behind in `Dashboard.razor.cs`:

```razor
@* Components/Pages/Dashboard.razor *@
@page "/dashboard"
@rendermode InteractiveServer

<PageTitle>Operations Dashboard</PageTitle>

<h1>Operations Dashboard</h1>

<div class="dashboard-grid">
    <MetricCard Title="Active Users"
                Value="@ActiveUsersDisplay"
                Badge="+12%"
                Subtitle="Last 24 hours"
                OnRefresh="RefreshMetricsAsync" />
</div>
```

## Explore Blazor & Razor features

1. **[IntelliSense, Highlighting & Navigation](/csharp/blazor-razor/intellisense-and-highlighting/)** — Component and parameter autocomplete, `[EditorRequired]` snippets, semantic colors, rich hovers, Go to Definition, and breadcrumbs.
2. **[Analyzers, Quick Fixes, Refactoring & Formatting](/csharp/blazor-razor/refactorings-and-analyzers/)** — Built-in Blazor diagnostic rules (`MA0115`–`MA0187`), one-keystroke quick fixes, Roslyn refactorings inside `@code`, cross-file rename, and Razor document formatting.
