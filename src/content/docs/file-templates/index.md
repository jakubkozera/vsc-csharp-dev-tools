---
title: File Templates & Quick File Creation
description: Create c# classes, interfaces, Razor files, folders, and JSON-backed models in seconds using quick add and built-in or custom file templates.
sidebar:
  order: 1
---

Creating files in a .NET solution should feel effortless. Instead of manually creating folders, typing boilerplate `namespace` declarations, and switching back and forth between the Explorer and the editor, **C# Dev Tools** lets you scaffold single files, multi-file feature slices, or full C# models from raw JSON right from **Solution Explorer**.

![Right-click Add submenu in Solution Explorer showing built-in C#, Web, and configuration templates](./img/file-templates-add-menu.png)

## Two Ways to Create Files

Whether you prefer staying on the keyboard or browsing a menu, both workflows produce clean, namespace-aware code:

- **Quick Add (`Shift+F2`)**: Select any project or folder in **Solution Explorer**, press `Shift+F2`, and type one or more filenames, folder paths, or a JSON payload. C# Dev Tools infers the right template from the name and creates everything in a single step.
- **Solution Explorer `Add >` menu**: Right-click any project or folder and choose **Add New File...** (Quick Add), **Add > Template Item** (for installed `dotnet new` item templates), or pick a specific template such as **Class**, **Interface**, **Record**, **Controller**, or **Razor Component**.

![Creating an interface and implementation in a new Services folder with Shift+F2](./img/file-templates-quick-add-workflow.gif)

## What You Can Do

- **[Quick Add New File (`Shift+F2`)](./quick-add/)** — Create single files, comma-separated batches, and nested folder structures without leaving the keyboard.
- **[JSON to C# Conversion](./json-to-csharp/)** — Paste a JSON object directly into Quick Add to generate strongly-typed C# classes or records with configurable attributes.
- **[Available Templates](./available-templates/)** — Browse every built-in C#, Web, configuration, and solution-level template, plus `.NET` item templates.
- **[Custom Templates](./custom-templates/)** — Author, edit, import, and export your own reusable templates with placeholders in **C# Dev Tools Settings → Templates**.
- **[Automatic Namespace Detection](./namespace-detection/)** — Understand how namespaces are calculated from `.csproj` settings and folder hierarchy, and how to switch between file-scoped and block-scoped syntax.
- **[File Location Context](./file-location-context/)** — See how C# Dev Tools resolves the target folder whether you trigger creation from a project, folder, file, or solution root.

## A 10-Second Walkthrough

Suppose you are adding a new service layer to `Restaurants.Application`:

1. Click `Restaurants.Application` in **Solution Explorer**.
2. Press `Shift+F2` to open **Quick Add New File(s) or Folder(s)**.
3. Type:
   ```text
   Services/IMenuService.cs, Services/MenuService.cs
   ```
4. Press `Enter`.

C# Dev Tools creates the `Services` folder, generates `IMenuService.cs` as an interface and `MenuService.cs` as a class, sets `namespace Restaurants.Application.Services;` automatically, and opens the new file ready to edit.

## Related Documentation

- [Solution Explorer Overview](/csharp/solution-explorer/) — Navigate solutions, projects, and folders in a Visual Studio-style tree.
- [Code Cleanup & Refactoring](/csharp/code-navigation/refactorings-and-analyzers/) — Format and clean up newly created files automatically.
