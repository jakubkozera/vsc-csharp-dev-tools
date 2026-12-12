---
title: Recent Solutions
description: Quickly reopen recently used .NET solutions and workspaces from the solutions pane or command palette.
sidebar:
  order: 7
---

If you bounce between client repositories, microservices, and sample projects throughout the week, hunting through folders every morning wastes time. The **Solutions** pane in the **C# Dev Tools** sidebar keeps a persistent, recency-ordered history of the solutions and `.code-workspace` files you have opened.

![The Solutions pane in the C# Dev Tools sidebar listing recent workspaces and solutions](./img/solution-explorer-recent-solutions.png)

## Reopening a recent solution

- **From the Solutions pane** — Expand **Solutions** at the bottom of the **C# Dev Tools** sidebar and click any entry to open it immediately.
- **From the Command Palette** — Press `Ctrl+Shift+P`, run **C# Solution Explorer: Open Recent Solution**, and pick from your history.

Solutions are added automatically whenever you open a `.sln`, `.slnx`, or workspace containing a `.NET` solution, and entries are ordered by when you last worked in them.

## Managing your list

- **Remove a single entry** — Hover over a solution in the **Solutions** pane and click the remove (`×`) icon.
- **Clear the entire list** — Run **C# Solution Explorer: Clear Recent Solutions** from the Command Palette (`Ctrl+Shift+P`).

## Configuration

Fine-tune how history is kept in VS Code Settings (`Ctrl+,`):

| Setting | Default | What it controls |
| --- | --- | --- |
| `csharp-dev-tools.recentSolutions.maxCount` | `10` | Maximum number of recent solutions to keep (range: `1–50`). |
| `csharp-dev-tools.recentSolutions.autoRemoveInvalid` | `true` | Automatically drops entries whose solution files were moved or deleted. |

## Related pages

- [Opening Solutions](/csharp/solution-explorer/opening-solutions/)
- [Multi-root Workspace Support](/csharp/solution-explorer/multi-root-workspace/)
