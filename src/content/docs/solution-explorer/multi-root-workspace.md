---
title: Multi-root Workspace Support
description: Work with multiple .sln and .slnx solutions simultaneously in a single VS Code multi-root workspace.
sidebar:
  order: 5
---

Microservices, Blazor frontends paired with ASP.NET Core APIs, and shared internal libraries rarely live inside a single solution. Instead of juggling multiple VS Code windows, you can open them together in a **multi-root workspace** — and **Solution Explorer** displays every solution side by side.

![Multi-root workspace showing both BlazorSample (.slnx) and Restaurants (.sln) loaded together in Solution Explorer](./img/solution-explorer-multi-root.png)

## Setting up a multi-root workspace

1. Open your first folder containing a `.sln` or `.slnx` solution.
2. Choose **File → Add Folder to Workspace...** and select a second `.NET` repository (for example, a Blazor frontend alongside your Web API backend).
3. Save the combination with **File → Save Workspace As...** to create a reusable `.code-workspace` file.

Both solutions load automatically into Solution Explorer — even when one uses `.sln` and the other uses `.slnx`.

```json
{
  "folders": [
    { "path": "Restaurants" },
    { "path": "BlazorSample" }
  ],
  "settings": {
    "csharp-dev-tools.solutionViewer.autoLoad": true
  }
}
```

## Working across multiple solutions

- **Independent trees, one window** — Each solution appears as its own root node in Solution Explorer with its own solution folders, projects, and dependencies.
- **Scoped builds and debugging** — Right-click any project in either solution to build, clean, restore, or manage NuGet packages. The status bar always displays the active startup project (such as `Restaurants.API` in the screenshot above) so you know what `F5` will launch.
- **Folder-level settings** — Inside your `.code-workspace` file, you can override build, test, or NuGet settings per folder while keeping shared settings at the workspace level.

## Good practices and limitations

- **Keep 2–4 solutions per workspace** — Opening too many large solutions at once increases memory usage and file-watcher overhead.
- **Cross-solution dependencies** — Project-to-project references work best inside a single solution. When sharing code across solutions, prefer NuGet packages (or local package feeds) over brittle relative paths.
- **Troubleshooting missing solutions** — If a newly added folder does not show up immediately, verify it contains a `.sln` or `.slnx` file and click the refresh icon in Solution Explorer.

## Related pages

- [Opening Solutions](/csharp/solution-explorer/opening-solutions/)
- [Running and Debugging](/csharp/solution-explorer/running-debugging/)
- [Recent Solutions](/csharp/solution-explorer/recent-solutions/)
