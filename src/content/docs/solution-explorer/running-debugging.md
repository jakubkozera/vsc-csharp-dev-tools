---
title: Running and Debugging
description: Build, run, and debug single or multiple .NET projects directly from Solution Explorer and launch configurations.
sidebar:
  order: 6
---

You shouldn't have to hand-craft `tasks.json` and `launch.json` files just to hit a breakpoint in an ASP.NET Core API. C# Dev Tools wires up building, running, debugging, and multi-project startup directly from **Solution Explorer** and the status bar.

![Project context menu in Solution Explorer showing Build, Clean, Rebuild, Restore, and project actions](./img/solution-explorer-run-debug.png)

## Building projects and solutions

Right-click any solution or project in Solution Explorer to run:

- **Build** — Compiles the selected target and its dependencies (`Ctrl+Shift+B` for the current project).
- **Rebuild** — Cleans outputs first, then performs a full build.
- **Clean** — Deletes `bin/` and `obj/` build artifacts.
- **Restore NuGet packages** — Restores package dependencies before building.

Compiler errors and warnings flow straight into VS Code's **Problems** panel, while full MSBuild logs appear in the integrated terminal. To switch between **Debug** and **Release** configurations, click the configuration indicator (`Debug`) in the status bar or run **C# Solution Explorer: Select Build Configuration** from the Command Palette.

## Choosing a startup project

Every executable project (Web API, Blazor app, Console app, Worker service) can be set as your startup project:

1. Right-click the project in Solution Explorer and select **Set as Startup Project**.
2. The active startup project is highlighted in green with an `s` indicator in Solution Explorer and shown in the status bar alongside the active launch profile (for example, `https`), **Debug** (bug icon), and **Run** (play icon).
3. Press `F5` to launch with the debugger attached, `Ctrl+F5` to run without debugging, or `Shift+F5` to stop.

## Launching multiple projects at once

When your app needs an API and a frontend (or several microservices) running together, open **Launch Configurations** by right-clicking the solution root and choosing **Configure multiple projects**, or by running **C# Solution Explorer: Open Launch Configurations** from the Command Palette.

![Launch Configurations view with the New Launch Configuration dialog open to select projects and per-project debugger mode](./img/solution-explorer-launch-configurations.png)

Click **+** to create a named launch configuration where you can:

- Select one or more executable projects from your workspace.
- Toggle **With debugger** independently for each project (Run vs. Debug).
- Save relative project paths into workspace settings so the configuration stays portable across your team.

Once selected as the active startup configuration, Solution Explorer marks every project included in it, and hitting the launch button starts the whole stack together. You can also fine-tune debugger behavior in **C# Dev Tools Settings → Debug**:

![C# Dev Tools Debug settings view for configuring debugger and launch behavior](./img/solution-explorer-debug-settings.png)

## Debugging day to day

Once paused at a breakpoint, you get the full VS Code debugger plus C#-specific conveniences:

- **Step controls** — `F10` (Step Over), `F11` (Step Into), `Shift+F11` (Step Out), `F5` (Continue).
- **Conditional breakpoints & logpoints** — Right-click any breakpoint in the gutter and choose **Edit Breakpoint** to stop only on an expression, a hit count, or to log a message without pausing.
- **Inline debug values** — Variable values render directly at the end of lines while stepping through code, with changed values highlighted.
- **Custom arguments & environment variables** — Edit `.vscode/launch.json` (or `Properties/launchSettings.json` for ASP.NET Core profiles) to pass `args` or `env` values such as `ASPNETCORE_ENVIRONMENT`.

## Troubleshooting

- **Build fails before launch** — Check the **Problems** panel first, ensure NuGet packages are restored, and verify the project's target framework SDK is installed.
- **Breakpoints stay hollow / aren't hit** — Confirm you are building in **Debug** configuration (not **Release**), verify you attached to the right process, and check whether **Just My Code** is filtering external code.
- **Port already in use** — Stop any previous `dotnet` process or switch launch profiles in the status bar.

## Related pages

- [Testing Integration](/csharp/testing-integration/)
- [Runners](/csharp/tools/runners/)
- [Configuration & Settings](/csharp/configuration/settings/)
