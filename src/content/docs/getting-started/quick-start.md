---
title: Quick Start
description: open your first .net solution, create projects and files, and build, run, or debug in minutes with c# dev tools.
sidebar:
  order: 2
---

Once C# Dev Tools is installed, you can go from an open folder to a running, debuggable `.NET` solution in a couple of minutes.

![A loaded .NET solution in VS Code with C# Dev Tools Solution Explorer, inlay hints, and status bar run/debug controls](./img/getting-started-workspace.png)

## 1. Open a solution (or create a new one)

- **Existing repository** — Choose **File → Open Folder** and open a folder containing a `.sln` or `.slnx` file. Solution Explorer discovers and loads it automatically in the **C# Dev Tools** sidebar.
- **Starting from scratch** — Click the **Create New Solution** button in the Solution Explorer title bar and follow the prompts.
- **Interactive tour** — Press `Alt+W` at any time (or run **C# Dev Tools: Open Extension Walkthroughs**) to walk through key features interactively.

## 2. Add projects and C# files

- **Add a project** — Right-click the solution root (or a solution folder) and choose **Add → New Project** or **Add → Existing Project**.
- **Add a C# file** — Select a project or folder in Solution Explorer and press `Shift+F2` for **Quick Add**, or right-click → **Add** to pick a built-in or custom template with automatic namespace detection.

## 3. Build, run, and debug

1. Right-click an executable project (such as `Restaurants.API`) and select **Set as Startup Project**.
2. Press `F5` to launch with the debugger attached, `Ctrl+F5` to run without debugging, or `Ctrl+Shift+B` to build.
3. Click the **Testing** (beaker) icon in the Activity Bar to run or debug your unit tests.

## Where to explore next

- [Solution Explorer](/vsc-csharp-dev-tools/solution-explorer/) — Multi-root workspaces, launch configurations, and `Alt+P` Advanced Search.
- [NuGet Package Management](/vsc-csharp-dev-tools/nuget-management/) — Search, update, and audit NuGet dependencies visually.
- [File Templates & Quick File Creation](/vsc-csharp-dev-tools/file-templates/) — `Shift+F2` Quick Add, JSON-to-C#, and custom templates.
- [Testing Integration](/vsc-csharp-dev-tools/testing-integration/) — Test Explorer, Code Coverage Dashboard, and AI Test Generation.
- [AI Agents and MCP](/vsc-csharp-dev-tools/ai-agents/) — Wire Claude Code, Codex, Cursor, or Copilot to C# Dev Tools' build, test, diagnostics, and debugging tools.
