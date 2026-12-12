---
title: Available Templates
description: Browse all built-in c#, web, configuration, and solution-level file templates available in Solution Explorer and quick add.
sidebar:
  order: 4
---

C# Dev Tools ships with ready-to-use templates for everyday .NET development, plus direct access to your locally installed `dotnet new` item templates. Right-click any project or folder in **Solution Explorer** and hover over **Add** to pick a template directly.

![Solution Explorer Add submenu showing C#, Web, and Configuration templates](./img/file-templates-add-menu.png)

## C# Code Templates

| Template | Extension | What it generates |
| --- | --- | --- |
| **Class** | `.cs` | Public class with automatic project/folder namespace. |
| **Interface** | `.cs` | Public interface (`I*` naming convention). |
| **Enum** | `.cs` | Public enum type in the target namespace. |
| **Record** | `.cs` | Public C# record type. |
| **Global usings** | `.cs` | Global using directives file (filename controlled by `csharp-dev-tools.templates.globalUsingsFileName`, default `GlobalUsings.cs`). |

## Web & Blazor Templates

| Template | Extension | What it generates |
| --- | --- | --- |
| **Controller** | `.cs` | ASP.NET Core controller class with MVC/API structure. |
| **Razor Page** | `.cshtml` + `.cshtml.cs` | Paired Razor Page markup file and `PageModel` code-behind. |
| **Razor Component** | `.razor` | Blazor component markup and `@code` block. |
| **Imports razor** | `.razor` | `_Imports.razor` file for shared Razor `@using` directives. |

## Configuration & Project Files

| Template | Extension | What it generates |
| --- | --- | --- |
| **Config File** | `.json` | Application configuration file (such as `appsettings.json`). |
| **JSON File** | `.json` | Empty JSON object file. |
| **XML File** | `.xml` | XML document with standard XML declaration. |
| **Test Run Settings** | `.runsettings` | Test runner settings file (via Quick Add `*.runsettings`). |
| **Solution File** | `.slnx` | Modern XML solution file (via Quick Add `*.slnx`). |

## Solution-Level Items

When you add an item directly to a **Solution** node or **Solution Folder** in Solution Explorer, C# Dev Tools offers common repository-wide files:

- `.editorconfig` (.NET defaults or empty)
- `Directory.Build.props`
- `Directory.Packages.props`
- Markdown file (`.md`)
- Text file (`.txt`)

## .NET Item Templates (`Add > Template Item`)

Need a template from an external NuGet template package (such as Uno, MAUI, Aspire, or custom team packages installed with `dotnet new install`)? Choose **Add > Template Item** from the context menu to browse and instantiate any installed `dotnet new` item template directly inside the selected folder.

## Inspecting Built-in Templates

You can preview the exact source of every built-in template — and add your own — in **C# Dev Tools Settings → Templates**:

![C# Dev Tools Settings Templates view showing namespace options and built-in template cards](./img/file-templates-settings-templates.png)

## Related Pages

- [Custom Templates](/csharp/file-templates/custom-templates/) — Create, import, and export your own reusable templates.
- [Quick Add New File (`Shift+F2`)](/csharp/file-templates/quick-add/) — Let C# Dev Tools pick the template automatically from your filename.
