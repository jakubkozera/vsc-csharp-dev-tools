---
title: Removing Packages
description: Uninstall NuGet packages from individual .NET projects or across your entire solution in VS Code.
sidebar:
  order: 5
---

When a library is no longer needed—or when you are replacing one dependency with another—you can uninstall it either from the **NuGet Package Manager** (ideal when removing a package from multiple projects) or directly from **Solution Explorer**.

## Removing from the NuGet Package Manager

1. Open the **NuGet Package Manager** on the **Installed** tab.
2. Select the package you want to remove (for example, `Swashbuckle.AspNetCore`).
3. To remove it from a single project, click the trash icon next to that project under **Projects using this package**. To remove it from every project in your current scope, click the trash icon next to the **Version** dropdown at the top of the details panel.

![Selecting an installed package in NuGet Package Manager to uninstall it from one or more projects](./img/nuget-removing-packages.png)

## Removing from Solution Explorer

If you are already browsing a project's dependencies, you do not need to open the full manager:

1. Expand the project's **Dependencies > Packages** node in **Solution Explorer**.
2. Right-click the package and select **Remove this package**.
3. Confirm the removal when prompted.

![Right-clicking a package under Dependencies > Packages in Solution Explorer to remove it](./img/nuget-solution-explorer-package-menu.png)

## What changes in your project

Removing a package runs `dotnet remove package`, which strips the `<PackageReference>` entry from the target `.csproj` file and refreshes Solution Explorer. Your global NuGet cache on disk is left untouched so other solutions using that package are not affected.

After removing a package:

- Any `using` directives or types that relied on the removed library will show compiler diagnostics in the editor and Problems panel so you can clean them up quickly.
- Transitive dependencies that were only pulled in by the removed package are automatically dropped on the next restore, while shared dependencies used by other packages stay intact.
- Run a quick build (`Ctrl+Shift+B`) to verify no lingering references remain.
