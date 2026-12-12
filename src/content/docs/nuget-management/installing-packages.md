---
title: Installing Packages
description: Add NuGet packages to one or more .NET projects using the NuGet Package Manager or .csproj IntelliSense.
sidebar:
  order: 3
---

You can add NuGet packages to your projects visually from the **NuGet Package Manager**—either one project at a time or across multiple projects—or directly while editing a `.csproj` file using built-in IntelliSense completions.

## Installing from the NuGet Package Manager

The walkthrough below shows searching for `Polly` in the **Browse** tab, inspecting its details, and installing it into `Restaurants.Application` with a single click:

![Browsing for Polly and installing it into Restaurants.Application](./img/nuget-install-workflow.gif)

1. Open the **NuGet Package Manager** and switch to the **Browse** tab.
2. Search for the package you want and select it in the results list.
3. Choose the version you want from the **Version** dropdown (defaults to the latest stable version, or latest prerelease when **Include prerelease** is enabled).
4. Under **Projects using this package**, click the **Install** icon next to any project that should receive the package—or use the **Install** button beside the **Version** dropdown to install into the currently scoped project(s).

Once installation finishes, VS Code displays a confirmation notification, updates the `.csproj` file with a `<PackageReference>`, resolves dependencies, and moves that project to the top of the **Projects using this package** list with its installed version.

## Installing directly in `.csproj` files

If you prefer editing `.csproj` files by hand, C# Dev Tools provides live NuGet IntelliSense right in the XML editor (controlled by `csharp-dev-tools.nuget.enableCompletions`, enabled by default):

- Type `<PackageReference Include="` to get live package name suggestions from your configured feeds.
- Type `Version="` inside a `<PackageReference>` to pick from available versions for that package.

After saving the `.csproj`, C# Dev Tools updates Solution Explorer and shows live version status indicators next to the reference.

## Installing into a specific project from Solution Explorer

If you already know which project needs a new package:

1. Right-click the project (or its **Dependencies > Packages** node) in **Solution Explorer**.
2. Select **NuGet Packages**.
3. The NuGet Package Manager opens pre-filtered to that project so you can search and install right away.

## What happens during installation

Under the hood, C# Dev Tools runs `dotnet add package` using your active `nuget.config` hierarchy and injects any stored private-feed credentials automatically before the command runs. When the command completes:

- The `<PackageReference>` entry is written to the target `.csproj` (or `Directory.Packages.props` when using Central Package Management).
- Required transitive dependencies are restored to your local NuGet cache.
- The new package appears immediately under **Dependencies > Packages** in Solution Explorer and in the **Installed** tab.

## Troubleshooting failed installs

- **Framework incompatibility**: Check the **Dependencies** section in the Package Details pane to confirm the selected package version supports your project's `<TargetFramework>` (for example, `net8.0`). If you need an older release that targets your framework, pick it from the **Version** dropdown before installing.
- **Private feed authentication errors**: If the package lives on a private feed such as Azure Artifacts or GitHub Packages, see [Credential Injection for Private Feeds](/csharp/nuget-management/credential-injection/) to configure feed credentials securely.
- **Detailed logs**: Open the **Output** panel (`Ctrl+Shift+U`) and inspect the NuGet / C# Dev Tools output channel for the exact `dotnet` error message.
