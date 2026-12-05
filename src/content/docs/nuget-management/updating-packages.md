---
title: Updating Packages
description: Find outdated NuGet packages, consolidate versions across projects, and update packages from the manager, Solution Explorer, or .csproj files.
sidebar:
  order: 4
---

Keeping dependencies current is much faster when you can see what is outdated at a glance. C# Dev Tools surfaces available updates in three places: the **NuGet Package Manager**, **Solution Explorer**, and directly inside your **`.csproj` files**.

## Updating from the NuGet Package Manager

In the **Installed** tab, every package with a newer release displays a green upward-arrow badge next to its version. Click the **Update** filter button above the package list to show only outdated packages (the counter shows how many packages have updates available):

![Filtering outdated packages with the Update filter in NuGet Package Manager](./img/nuget-updating-packages.png)

1. Open the **NuGet Package Manager** on the **Installed** tab and click **Update** to focus on packages with newer versions.
2. Select a package from the list (for example, `Microsoft.EntityFrameworkCore.SqlServer`).
3. Pick the target version from the **Version** dropdown in the right-hand details pane.
4. Click the update/install icon next to the **Version** dropdown to apply it across the selected project scope, or update individual projects under **Projects using this package**.

### Consolidating versions across projects

When two projects in the same solution reference different versions of the same package, a **Consolidate** filter button appears next to **Update**. Click **Consolidate** to isolate those packages, pick a single target version, and align all projects in one place.

If your solution has many projects sharing dependencies, you can also run **Migrate to Central Package Management** from the Command Palette to manage versions centrally in `Directory.Packages.props`.

## Updating directly in `.csproj` files

When you open any `.csproj` file, C# Dev Tools checks each `<PackageReference>` against your configured feeds and displays an inline status badge right next to the version:

- `✅` — The package is already on the latest version.
- `🆕` — A newer version is available.

![Inline version indicators in a .csproj file showing newer package versions available](./img/nuget-csproj-decorators.png)

Place your cursor on any `<PackageReference>` line and press `Ctrl+.` (`Cmd+.` on macOS)—or click the yellow lightbulb—to open the **Quick Fix** version picker. Available versions appear right in the menu with `(latest)` and `(current)` markers so you can upgrade or downgrade in two keystrokes:

![Using Ctrl+. Quick Fix in a .csproj file to pick a newer NuGet package version](./img/nuget-csproj-quickfix.png)

You can toggle these editor features independently with `csharp-dev-tools.nuget.showVersionDecorators` and `csharp-dev-tools.nuget.enableCodeActions` (both enabled by default).

## Quick updates from Solution Explorer

For a fast single-project update without opening the full manager:

1. Expand a project's **Dependencies > Packages** node in **Solution Explorer**.
2. Right-click the package you want to update and choose **Update Package Version**.
3. Pick the target version from the quick-pick list.

![Right-clicking a package in Solution Explorer to update its version or remove it](./img/nuget-solution-explorer-package-menu.png)

## Rolling back an update

If a major update introduces breaking changes or a regression, you can downgrade using the exact same workflow: select the package in the **Installed** tab (or press `Ctrl+.` on its `<PackageReference>` in the `.csproj`), pick the previous version, and apply it.
