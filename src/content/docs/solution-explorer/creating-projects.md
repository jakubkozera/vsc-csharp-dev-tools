---
title: Creating New Projects
description: create new .net projects from installed dotnet templates directly inside vs code.
sidebar:
  order: 3
---

Instead of switching to a terminal to look up `dotnet new` short names and manually running `dotnet sln add`, you can scaffold new projects and wire them directly into your solution from **Solution Explorer**.

![Right-clicking the solution root and choosing Add → New Project](./img/solution-explorer-solution-menu.png)

## Starting the New Project workflow

You can launch the project creation wizard in two ways:

- **From Solution Explorer** — Right-click the solution root (or a solution folder such as `src` or `tests`) and select **Add → New Project**.
- **From the Command Palette** — Press `Ctrl+Shift+P`, type **C# Solution Explorer: Create New Project**, and press `Enter`.

## Walking through the wizard

1. **Choose a template** — Search across all `.NET` templates installed on your machine, including Console Apps, Class Libraries, ASP.NET Core Web Apps and Web APIs, Blazor apps, WPF/WinForms apps, and xUnit/NUnit/MSTest test projects.
2. **Name and place the project** — Enter the project name, confirm the target folder on disk (defaults to your solution directory), choose an optional solution folder, and select the target framework (such as `.NET 8.0` or `.NET 9.0`).
3. **Configure template options** — Depending on the template you picked, configure options like authentication, HTTPS, Docker support, or test coverage packages.
4. **Create** — C# Dev Tools runs the `.NET` CLI template engine, registers the new `.csproj` in your `.sln` or `.slnx` file, restores NuGet packages, and refreshes Solution Explorer so you can start coding immediately.

## Using custom `dotnet new` templates

C# Dev Tools reads directly from your installed `.NET` template catalog, so any custom or third-party templates you install show up automatically in the wizard:

```bash
dotnet new install <template-package-name>
```

To verify which templates are currently installed on your machine, run:

```bash
dotnet new list
```

## Troubleshooting

- **A template is missing from the list** — Confirm the `.NET` SDK is installed and on your `PATH`, run `dotnet new list` to verify the template is installed, and reload VS Code after installing new template packages.
- **Project creation fails** — Check the **Output** panel for the exact `dotnet new` error, confirm write permissions in the destination directory, and avoid special characters in the project name.
- **Project was created on disk but not added to the solution** — Right-click the solution in Solution Explorer, choose **Add → Existing Project**, and select the generated `.csproj` file.

## Related pages

- [Adding Existing Projects](./adding-existing-projects/)
- [Opening Solutions](./opening-solutions/)
- [File Templates & Quick File Creation](../file-templates/)
