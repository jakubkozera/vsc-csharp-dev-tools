---
title: Opening Solutions
description: Open, switch, and organize .sln and .slnx solutions in VS Code using Solution Explorer.
sidebar:
  order: 2
---

Open any folder containing a `.NET` repository and C# Dev Tools automatically discovers your solution file (`.sln` or `.slnx`) and loads it into **Solution Explorer** — no manual setup required.

![Solution Explorer showing the loaded Restaurants solution and projects](./img/solution-explorer-overview.png)

## Supported solution formats

C# Dev Tools works seamlessly with both Visual Studio solution formats:

- **Classic `.sln` files** — Full support for reading and editing solution structure, solution folders, project references, and build actions.
- **Modern XML-based `.slnx` files** — Full parity with `.sln` files, with cleaner diffs in Git and faster parsing.

If a workspace contains more than one solution file, open the **C# Dev Tools** sidebar and use the solution picker at the top of Solution Explorer (or the **Solutions** pane) to switch between them.

## Organizing projects and solution folders

Right-click the solution root to access solution-wide actions such as **Add**, **Build**, **Clean**, **Rebuild**, **Restore NuGet packages**, **NuGet Packages**, **Migrate to Central Package Management**, and **Analyze Solution**.

![Solution root context menu with the Add submenu expanded](./img/solution-explorer-solution-menu.png)

### Creating and nesting solution folders

Solution folders are logical groupings inside your `.sln` or `.slnx` file (such as `src` and `tests` in the screenshot above):

1. Right-click the solution root or an existing solution folder.
2. Choose **Add → Solution Folder** (or **Solution & Explorer Folder** if you also want a matching folder created on disk).
3. Type a name and press `Enter`.

### Drag and drop reorganization

You can drag projects directly inside Solution Explorer to move them into a solution folder, move them back to the solution root, or reorder nested solution folders. C# Dev Tools updates the `.sln` / `.slnx` file automatically. If you prefer menus over dragging, right-click a project and choose **Move to Solution Folder**.

### Renaming or removing a project

- **Rename a project** — Right-click the project, choose **Rename**, and enter the new name. C# Dev Tools updates the `.csproj` file name, the solution reference, and related project metadata.
- **Remove a project from the solution** — Right-click the project and select **Remove**. This removes the project entry from the solution file while leaving the files on disk intact.

## Keeping the tree in sync

Solution Explorer watches the file system and updates automatically whenever files are added, renamed, or deleted (even by external tools or `git checkout`).

- **Reveal the active file on demand** — Press `Shift+Alt+L` to jump straight to the currently open file in Solution Explorer.
- **Automatic active-file tracking** — Enable `csharp-dev-tools.solutionViewer.trackActiveFile` in VS Code Settings (`Ctrl+,`) or toggle **Track Active File** in **C# Dev Tools Settings → Solution Explorer**.
- **Manual refresh** — If you ever need to force a reload after heavy external changes, click the refresh icon in the Solution Explorer title bar or run **C# Solution Explorer: Refresh Solution Explorer** from the Command Palette (`Ctrl+Shift+P`).

## Related pages

- [Creating New Projects](/csharp/solution-explorer/creating-projects/)
- [Adding Existing Projects](/csharp/solution-explorer/adding-existing-projects/)
- [Multi-root Workspace Support](/csharp/solution-explorer/multi-root-workspace/)
- [Recent Solutions](/csharp/solution-explorer/recent-solutions/)
