---
title: Creating New Projects
description: Create new .NET projects and solutions from installed dotnet templates directly inside VS Code.
sidebar:
  order: 3
---

Instead of switching to a terminal to look up `dotnet new` short names and manually running `dotnet sln add`, you can scaffold new projects — or an entire new solution — directly from the **New Project** wizard in VS Code.

![New Project wizard adding a Worker Service project to an existing solution](./img/solution-explorer-new-project.png)

## Adding a project to an existing solution

Right-click the solution root (or a solution folder such as `src` or `tests`) in **Solution Explorer** and select **Add → New Project**.

![Right-clicking the solution root and choosing Add → New Project](./img/solution-explorer-solution-menu.png)

Inside the **New Project** wizard:

1. **Name and place the project** — Enter a **Project name**, confirm or browse to the **Directory** (defaults to your solution folder), and check the live path preview beneath it.
2. **Choose a target framework and template** — Pick the **Framework** (for example `.NET 8.0` or `.NET 9.0`), filter by **Category** (such as `Web`, `Console`, `Library`, `Test`, or `Desktop`), or search across all installed `.NET` templates.
3. **Review template options and click Create** — C# Dev Tools runs the `.NET` CLI template engine, registers the new `.csproj` in your `.sln` or `.slnx` file, restores NuGet packages, and refreshes **Solution Explorer** so you can start coding immediately.

## Creating a brand-new solution

When you are starting from scratch, run **Solutions: Create New Solution** from the Command Palette (`Ctrl+Shift+P`) or click the **+** button in the **Solutions** pane. The wizard opens in **New Solution** mode with extra workspace-level options:

![New Project wizard in Create New Solution mode with Enable CPM, Add EditorConfig, and Initialize git repository options](./img/solution-explorer-new-solution.png)

- **Solution name** and **Project name** — Name both the `.sln` file and its initial project in one step, with a live folder layout preview.
- **Enable CPM** — Sets up Central Package Management (`Directory.Packages.props`) for the solution automatically.
- **Add EditorConfig** — Generates a starter `.editorconfig` file for consistent C# formatting and code style.
- **Initialize git repository** — Runs `git init` and creates a `.NET`-ready `.gitignore` alongside the new solution.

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

- [Adding Existing Projects](/csharp/solution-explorer/adding-existing-projects/)
- [Opening Solutions](/csharp/solution-explorer/opening-solutions/)
- [File Templates & Quick File Creation](/csharp/file-templates/)
