---
title: Tools
description: Built-in developer utilities inside the C# Dev Tools sidebar — runners, diagrams, bookmarks, formatters, secret scanning, and UI tools.
sidebar:
  order: 1
---

Day-to-day `.NET` development involves plenty of small side quests: decoding a JWT, formatting a messy JSON payload, picking an accessible contrast color, sketching an architecture flow, or running a single DI-registered service method without booting the whole web host. Instead of bouncing between random browser tabs and external utilities, **C# Dev Tools** puts a curated toolkit right in the **Tools** section of the sidebar.

![The Tools pane in the C# Dev Tools sidebar with Security, Formatter, and User Interface expanded](./img/tools-sidebar-overview.png)

## What is inside the Tools view

Open the **C# Dev Tools** icon in the Activity Bar and expand **Tools** to launch any utility directly in a VS Code tab:

- **[NuGet Package Manager](../nuget-management/)** — Search, install, update, and audit packages across your solution.
- **[Runners](./runners/)** — Run or debug individual DI-injected service methods in isolation without starting the entire host.
- **Database** — Built-in Microsoft SQL Server manager for browsing databases, tables, and views and running ad-hoc queries.
- **Azure** — Quick links to Azure Service Bus Studio and Application Insights Explorer integrations.
- **[Bookmarks](./bookmarks/)** — Mark and navigate important lines across your entire workspace alongside breakpoints.
- **[Diagrams](./diagrams/)** — Embedded Excalidraw whiteboard for personal or Git-tracked workspace diagrams (`.vscodecsdt/Diagrams`).
- **Notebooks** — Interactive C# notebooks (`.csnb`) powered by an in-process Roslyn host with `#!nuget` and `#!dbcontext` magic commands.
- **[Security → Secret Scanning](./secret-scanning/)** — TruffleHog-powered secret scanner for workspace files and Git history.
- **[Formatter, Text, Encoders / Decoders & Generators](./text-tools/)** — JSON/SQL/XML formatters, regex tester, text comparer, JWT/Base64/URL/HTML encoders, UUID/CRON/hash generators.
- **[User Interface](./ui-tools/)** — Icon browser, Color Convertor, Color Palette Generator, Gradient Maker, Cubic Bezier editor, Contrast Checker, and Color Mixer.
- **TODOs** — Live list of `TODO`, `HACK`, `FIXME`, and `NOTE` comments grouped by file across your indexed C# code.

## Why keep them inside VS Code

- **No context switching** — Every utility opens in a themed VS Code webview tab right next to your code.
- **Works even without a solution** — Most formatters, encoders, generators, and UI tools work standalone in any folder or empty window.
- **Local-first** — Sensitive payloads like JWTs, JSON responses, and connection strings never have to be pasted into third-party websites.
