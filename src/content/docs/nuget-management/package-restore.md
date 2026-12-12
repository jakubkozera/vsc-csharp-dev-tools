---
title: Package Restore Operations
description: Restore NuGet packages automatically or on demand for a single project or an entire .NET solution in VS Code.
sidebar:
  order: 7
---

Package restore downloads the NuGet packages declared in your `.csproj` (or `Directory.Packages.props`) files and writes the lock/assets metadata that Roslyn and MSBuild rely on for IntelliSense and builds.

You will typically restore packages right after cloning a repository, switching branches with updated dependencies, or running a clean build.

## Automatic restore

C# Dev Tools restores packages automatically when needed—for example, when loading a solution whose restore assets are missing, before running a build, or right after installing or updating a package through the NuGet Package Manager. You can watch live restore progress in the VS Code status bar (for example, `Restoring Restaurants`).

## Manual restore from Solution Explorer

Whenever you want to trigger a restore explicitly for a single project or for the whole solution:

1. Open **Solution Explorer** in the **C# Dev Tools** sidebar.
2. Right-click the solution node or any project (for example, `Restaurants.Application`).
3. Select **Restore NuGet packages**.

![Right-clicking a project in Solution Explorer to run Restore NuGet packages](./img/nuget-solution-explorer-restore.png)

If your solution references private feeds, C# Dev Tools automatically runs [Credential Injection](/csharp/nuget-management/credential-injection/) before `dotnet restore` starts and cleans up the injected credentials once it finishes.

## Troubleshooting restore failures

- **Inspect the exact error**: Check the integrated terminal or the **Output** panel (`Ctrl+Shift+U`) for the underlying `dotnet restore` message—most failures point directly to an unreachable feed, a missing package version, or an expired token.
- **Private feed 401 errors**: Verify your feed credentials in **NuGet Configuration > Feed Credentials** (see [Credential Injection for Private Feeds](/csharp/nuget-management/credential-injection/)).
- **Corrupted or stale local cache**: If a package fails to resolve even though it exists on the feed, clear the local NuGet caches and restore again:
  ```bash
  dotnet nuget locals all --clear
  ```
- **Wrong package source active**: Check your `nuget.config` hierarchy in [NuGet Configuration Management](/csharp/nuget-management/nuget-configuration/) to make sure a `<clear />` element or disabled source is not hiding `nuget.org` or your private feed.
