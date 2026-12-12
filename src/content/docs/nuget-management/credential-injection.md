---
title: Credential Injection for Private Feeds
description: Authenticate with private NuGet feeds such as Azure Artifacts and GitHub Packages using temporary credential injection and VS Code Secret Storage.
sidebar:
  order: 6
---

Private NuGet feeds—such as **Azure Artifacts**, **GitHub Packages**, **JFrog Artifactory**, **MyGet**, **Nexus**, or custom internal feeds—require authentication for restore, build, test, and package management operations. Hardcoding Personal Access Tokens (PATs) inside a repository's `nuget.config` is risky because they can easily end up committed to source control.

C# Dev Tools solves this with **automatic credential injection**: it stores your feed credentials securely in VS Code's encrypted Secret Storage, injects them temporarily into `nuget.config` right before a `dotnet` operation runs, and restores the original `nuget.config` immediately after the operation finishes.

![Feed Credentials tab in C# Dev Tools NuGet Configuration showing Local Credentials, Global Credentials, and Persist NuGet Credentials](./img/nuget-feed-credentials.png)

## How automatic credential injection works

1. Before running a NuGet operation (such as restore, build, test, or adding a package), C# Dev Tools scans your active `nuget.config` hierarchy for private feeds.
2. If credentials for a feed are stored in VS Code Secret Storage (**Global Credentials**), the extension temporarily injects `<packageSourceCredentials>` into the config file.
3. If a private feed has no stored credentials yet, C# Dev Tools prompts you to enter them and saves them securely in Secret Storage.
4. As soon as the `dotnet` command finishes, the injected credentials are automatically stripped back out so your `nuget.config` stays clean in Git.

## Managing feed credentials

To view, add, or update credentials at any time:

1. Open the **NuGet Package Manager** and click the gear icon in the top-right corner to open **C# Dev Tools > NuGet Configuration**.
2. Switch to the **Feed Credentials** tab.

The tab is split into two sections:

- **Local Credentials**: Credentials currently defined inside the active `nuget.config` file, with buttons to edit, copy, or remove them.
- **Global Credentials**: Credentials stored securely in VS Code's encrypted Secret Storage and shared across solutions. Click **+** to add credentials for a feed (for example, an Azure DevOps PAT with *Packaging (Read)* scope).

## Persisting credentials (optional)

By default, `csharp-dev-tools.nuget.persistNuGetCredentials` is `false`, meaning injected credentials are removed as soon as each `dotnet` operation completes.

If you run external CLI tools outside VS Code that also need those credentials in `nuget.config`, you can toggle **Persist NuGet Credentials** on in **NuGet Configuration** (or set `csharp-dev-tools.nuget.persistNuGetCredentials` to `true` in VS Code settings).

:::caution
Enabling **Persist NuGet Credentials** writes credentials in plain text to your `nuget.config` file. Never enable this on a repository-tracked `nuget.config` without ensuring secrets are not committed.
:::

Whenever you want to strip any persisted credentials back out of your workspace's `nuget.config` files, open the Command Palette (`Ctrl+Shift+P`) and run **Clear Persisted NuGet Credentials**.

## Troubleshooting authentication

- **401 Unauthorized errors**: Confirm your Personal Access Token has not expired and includes read access for packages (for Azure DevOps, the **Packaging (Read)** scope; for GitHub Packages, `read:packages`).
- **Feed URL mismatch**: Make sure the feed key in your credentials matches the `<packageSources>` entry in `nuget.config`. See [NuGet Configuration Management](/csharp/nuget-management/nuget-configuration/) to inspect your active sources.
- **Refreshing credentials**: After updating a PAT, click **Refresh Credentials** in the **Feed Credentials** tab and retry restoring packages.
