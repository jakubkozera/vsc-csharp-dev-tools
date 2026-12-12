---
title: Adding Existing Projects
description: Add existing .csproj, .fsproj, .vbproj, or .shproj projects to your .NET solution in VS Code.
sidebar:
  order: 4
---

When you clone a shared library, split a monolith, or pull an existing service into your repository, you can attach existing `.NET` projects to your solution in a couple of clicks — no hand-editing `.sln` GUIDs required.

![Right-clicking the solution root and choosing Add → Existing Project](./img/solution-explorer-solution-menu.png)

## Ways to add an existing project

- **From Solution Explorer** — Right-click the solution root (or a specific solution folder) and select **Add → Existing Project**, then pick one or more project files (`.csproj`, `.fsproj`, `.vbproj`, or `.shproj`).
- **Drag and drop** — Drag a `.csproj` file from your OS file manager and drop it onto the solution root or a solution folder in Solution Explorer.
- **From the Command Palette** — Press `Ctrl+Shift+P`, run **C# Solution Explorer: Add Existing Project**, and select the project file.

You can hold `Ctrl` (`Cmd` on macOS) in the file picker to add multiple projects at once.

## What happens under the hood

Once you confirm the selection, C# Dev Tools:

1. Adds the project reference to your `.sln` or `.slnx` file using a **relative path** whenever the project lives inside the solution directory tree (keeping the solution portable across machines).
2. Refreshes Solution Explorer to display the project, its source files, and its **Dependencies** tree.
3. Restores NuGet packages and resolves project-to-project references so IntelliSense and builds work right away.

> **Tip:** Keeping projects inside the solution folder hierarchy avoids absolute paths in your solution file and prevents broken paths for teammates on other operating systems.

## Removing a project later

If you want to unlink a project from the solution without deleting its files from disk, right-click the project in Solution Explorer and choose **Remove**.

## Troubleshooting

- **Project fails to load** — Check the **Output** panel for MSBuild errors, confirm the `.csproj` is valid XML, and verify that the required `.NET` SDK and target framework are installed.
- **Duplicate project error** — The project is already referenced in the `.sln` or `.slnx` file. Remove the stale entry first, then add it again.
- **Project references don't resolve** — Make sure all referenced projects have compatible target frameworks, restore NuGet packages, and rebuild the solution.

## Related pages

- [Creating New Projects](/csharp/solution-explorer/creating-projects/)
- [Opening Solutions](/csharp/solution-explorer/opening-solutions/)
- [Running and Debugging](/csharp/solution-explorer/running-debugging/)
