---
title: File Location Context Awareness
description: See how C# Dev Tools resolves the target directory and adapts file creation menus based on your selection in Solution Explorer.
sidebar:
  order: 7
---

Where you invoke file creation in **Solution Explorer** determines both where the new file lands on disk and which templates are offered. C# Dev Tools resolves that context automatically so you rarely need to navigate up or down the tree first.

![Solution Explorer context menu on a project node showing Add submenu and Add New File](./img/file-templates-add-menu.png)

## How the Target Directory Is Resolved

When you press `Shift+F2` or run **Add New File...**, C# Dev Tools determines the target directory in this order:

1. **Right-clicked or selected project**: Targets the project's root folder (the directory containing its `.csproj`).
2. **Right-clicked or selected folder**: Targets that exact folder.
3. **Right-clicked or selected file**: Targets the file's parent directory — handy when you want to add a sibling file such as an interface or DTO next to the file you are currently inspecting.
4. **No item selected**: Falls back to the solution directory (or workspace root) so `Shift+F2` still works even when nothing is highlighted in the tree.

## Context-Specific Creation Actions

Different nodes in **Solution Explorer** expose the creation actions that make sense for that level of the solution:

- **Solution & Solution Folders**: Offers **Add Solution Item** for repository-level files such as `.editorconfig`, `Directory.Build.props`, `Directory.Packages.props`, Markdown, and text files, as well as adding new or existing projects.
- **Projects & Project Folders**: Exposes **Add New File...** (`Shift+F2`) and the full **Add >** submenu with **Folder**, **Template Item** (`dotnet new` item templates), C# types (**Class**, **Interface**, **Enum**, **Record**, **Global usings**), Web/Blazor files (**Controller**, **Razor Page**, **Razor Component**, **Imports razor**), and configuration files (**Config File**, **JSON File**, **XML File**).
- **Multi-folder paths in Quick Add**: Regardless of which node you started from, prefixing your Quick Add input with relative folders (for example `Dtos/MenuItemDto.cs` or `Features/Menus/MenuService.cs`) creates any missing subdirectories beneath the resolved target path.

## Why This Helps in Day-to-Day Work

- **Create sibling files without re-selecting the parent folder**: Highlight `MenuService.cs`, press `Shift+F2`, and type `IMenuService.cs` — it lands right next to `MenuService.cs` with the exact same namespace.
- **Add repository-wide config at the solution root**: Right-click the solution node to drop in `Directory.Packages.props` or `.editorconfig` and have it linked to the solution automatically.
- **Scaffold deep feature folders from the project root**: Select `Restaurants.Application`, press `Shift+F2`, and type `Dishes/Commands/CreateDishCommand.cs` without creating folders one by one.

## Related Pages

- [Quick Add New File (`Shift+F2`)](/csharp/file-templates/quick-add/) — Master the keyboard-first creation syntax.
- [Automatic Namespace Detection](/csharp/file-templates/namespace-detection/) — See how target folder paths map directly to C# namespaces.
