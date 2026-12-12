---
title: Browsing NuGet Packages
description: Search NuGet.org and private feeds, inspect package metadata, and compare versions in VS Code.
sidebar:
  order: 2
---

The **Browse** tab in the NuGet Package Manager lets you search nuget.org and any private feeds configured in your `nuget.config` without switching to a browser. As you select results, the right-hand details pane shows everything you need to evaluate a package before adding it to your solution.

![Searching for Polly in the Browse tab with package details, verified badge, downloads, and dependencies](./img/nuget-browsing-packages.png)

## Searching for packages

1. Open the **NuGet Package Manager** (from **Tools > NuGet Package Manager** or by right-clicking a project and selecting **NuGet Packages**).
2. Switch to the **Browse** tab.
3. Type a package ID or keyword into the search box—for example, `Polly`, `Serilog`, or `EntityFrameworkCore`. Results update automatically as you type.

You can narrow what gets searched using the toolbar at the top of the manager:

- **Project**: Keep **All Projects** selected to inspect solution-wide usage, or pick a single project to focus on one `.csproj`.
- **Feed**: Search **All Feeds** at once or switch to a specific feed (such as `nuget.org` or an internal Azure Artifacts feed).
- **Include prerelease**: Check this box if you want preview, beta, or release-candidate versions to appear in search results and version dropdowns.

## Inspecting package details

Clicking any package in the list opens its details in the right-hand panel:

- **Header and trust signals**: Shows the package icon, latest version, source feed, authors, a green **Verified** badge for reserved package ID prefixes on nuget.org, and total download count (for example, `1.9B downloads`).
- **Package Information**: Displays the package description along with quick links to the **Project URL**, **Repository**, and **License**.
- **Version picker**: Opens a dropdown of available versions (newest first) so you can inspect or install an exact release instead of only the latest.
- **Projects using this package**: Lists every project in your solution, showing which ones already reference the package (and at what version) alongside one-click install or uninstall icons.
- **Dependencies**: Groups required transitive packages by target framework (such as `net8.0`, `net10.0`, or `.NETStandard2.0`), making it easy to verify framework compatibility before installing.

## Filtering installed packages

When you switch back to the **Installed** tab, the same search box acts as an instant filter across the packages already referenced in your solution. Use it together with the **Project** dropdown to quickly check where a library is used.

## When a package does not show up

- **Missing preview release**: Make sure **Include prerelease** is checked in the top toolbar.
- **Private feed package**: Check the **Feed** dropdown to confirm the private source is enabled, or click the gear icon to inspect your sources in [NuGet Configuration](/csharp/nuget-management/nuget-configuration/).
- **Stale results**: Click the **Refresh** button next to the gear icon to reload metadata from your configured feeds.
