---
title: NuGet Package Management
description: Browse, install, update, remove, and configure NuGet packages across your .NET solutions in VS Code.
sidebar:
  order: 1
---

C# Dev Tools brings a full visual **NuGet Package Manager** directly into Visual Studio Code, paired with quick actions in Solution Explorer and live package assistance inside your `.csproj` files. Whether you are adding a library to a single project, keeping dependencies aligned across a multi-project solution, or authenticating against private corporate feeds, you can handle the entire workflow without leaving the editor.

![NuGet Package Manager overview showing installed packages and package details](./img/nuget-manager-overview.png)

<video src="https://jakubkozera.github.io/vsc-csharp-dev-tools/videos/csharp-dev-tools-nuget-management.mp4" controls></video>

## Opening the NuGet Package Manager

You can launch the NuGet Package Manager from whichever part of VS Code you are already working in:

- **Tools view**: In the **C# Dev Tools** sidebar, click **NuGet Package Manager** under **Tools** to open it for the entire solution.
- **Solution Explorer**: Right-click any project—or its **Dependencies > Packages** node—and choose **NuGet Packages** to open the manager scoped to that project.
- **Command Palette**: Press `Ctrl+Shift+P` (`Cmd+Shift+P` on macOS) and run **NuGet Packages**.

## What you can do

The NuGet Package Manager is organized around two main tabs—**Installed** and **Browse**—plus a top toolbar for filtering by **Project**, **Feed**, and **Include prerelease**, and a gear icon that opens the **NuGet Configuration** screen.

- **[Browsing NuGet Packages](./browsing-packages/)** — Search nuget.org and private feeds, inspect download counts, verification badges, licenses, and per-framework dependencies.
- **[Installing Packages](./installing-packages/)** — Install packages into one or more projects from the visual manager or using IntelliSense directly inside `.csproj` files.
- **[Updating Packages](./updating-packages/)** — Filter outdated packages with one click, consolidate mismatched versions across projects, or update right from `.csproj` inline indicators (`✅` / `🆕`) and Quick Fixes (`Ctrl+.`).
- **[Removing Packages](./removing-packages/)** — Uninstall packages from individual projects or across the entire solution, either in the manager or directly from Solution Explorer.
- **[Credential Injection for Private Feeds](./credential-injection/)** — Authenticate with Azure Artifacts, GitHub Packages, and other private feeds using VS Code Secret Storage without committing plaintext secrets to `nuget.config`.
- **[Package Restore Operations](./package-restore/)** — Restore missing packages for a single project or the full solution when cloning a repository or switching branches.
- **[NuGet Configuration Management](./nuget-configuration/)** — Inspect active `nuget.config` files, toggle or add package sources, configure package source mappings, and manage feed credentials in one place.

## Working directly in Solution Explorer and `.csproj` files

You do not always need to open the full Package Manager for routine tasks:

- **Solution Explorer**: Expand any project's **Dependencies > Packages** node to see every installed package and its version. Right-click a package to **Update Package Version** or **Remove this package**, or right-click a project to **Restore NuGet packages**.
- **`.csproj` editor integration**: When you open a `.csproj` file, C# Dev Tools displays live version indicators (`✅` up to date, `🆕` update available) next to each `<PackageReference>`, offers `Ctrl+.` Quick Fixes to switch versions, and provides autocomplete for package names and versions as you type.
- **Vulnerability checks**: When a solution loads, C# Dev Tools automatically checks referenced packages against the nuget.org vulnerability database, reporting `NU1901`–`NU1904` warnings in the Problems panel and highlighting affected packages in Solution Explorer and the Package Manager. Run **NuGet: Show Vulnerable NuGet Packages** from the Command Palette at any time to review them.

## Useful settings

| Setting | Default | What it controls |
|---|---|---|
| `csharp-dev-tools.nuget.showVersionDecorators` | `true` | Shows `✅` / `🆕` status indicators next to `<PackageReference>` entries in `.csproj` files. |
| `csharp-dev-tools.nuget.enableCodeActions` | `true` | Enables `Ctrl+.` Quick Fixes to update package versions directly in `.csproj` files. |
| `csharp-dev-tools.nuget.enableCompletions` | `true` | Enables IntelliSense autocomplete for package names and versions in `.csproj` files. |
| `csharp-dev-tools.nuget.checkVulnerabilities` | `true` | Checks solution packages against the nuget.org vulnerability database when a solution loads. |
| `csharp-dev-tools.nuget.showVulnerabilityNotification` | `true` | Shows a warning toast when a loaded solution contains packages with known vulnerabilities. |
| `csharp-dev-tools.nuget.persistNuGetCredentials` | `false` | Keeps injected credentials in `nuget.config` after `dotnet` commands finish (leave `false` for security). |
