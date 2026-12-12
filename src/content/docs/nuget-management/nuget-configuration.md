---
title: NuGet Configuration Management
description: Manage NuGet.config files, package sources, package source mappings, and security settings from the C# Dev Tools UI.
sidebar:
  order: 8
---

Instead of hunting down XML files across your filesystem, C# Dev Tools gives you a visual **NuGet Configuration** panel where you can inspect which `nuget.config` files are active, toggle or edit package sources, configure package source mappings, and manage credentials.

To open it, click the **gear icon** in the top-right corner of the **NuGet Package Manager** (or open **C# Dev Tools Settings** and choose **NuGet** in the left navigation).

![NuGet Configuration > Package Sources tab showing nuget.org, a private Azure Artifacts feed, and enable/disable toggles](./img/nuget-package-sources.png)

## Configuration files and hierarchy

NuGet merges settings from multiple configuration files in order of specificity:

- **Solution / repository level**: `nuget.config` in your repository or solution directory (recommended for sharing team feeds in source control).
- **User level**: `~/.nuget/NuGet/NuGet.Config` on Linux/macOS or `%AppData%\NuGet\NuGet.Config` on Windows.
- **Machine level**: System-wide NuGet config directory.

In the **Configuration File** tab, C# Dev Tools lists the discovered `nuget.config` files so you can switch which file you are editing, click **Open nuget.config** to inspect the raw XML directly in the editor, or click **Refresh Status** after making external changes.

## Managing package sources

Switch to the **Package Sources** tab to control where C# Dev Tools searches for and restores packages:

- **Enable or disable a source**: Flip the toggle switch on any source without deleting it—useful when a corporate VPN is disconnected and you only want to query `nuget.org`.
- **Add a source**: Click **Add Source** and enter a display name and feed URL (or local directory path).
- **Edit or remove a source**: Use the edit (pencil) or delete (trash) icons on each source row.
- **Inherited source clearing**: If a solution-level `nuget.config` contains `<clear />`, the UI highlights it at the top of the list so you know inherited user/machine sources are ignored.

Common source URLs include:

| Feed type | Example URL / Path |
|---|---|
| nuget.org (default) | `https://api.nuget.org/v3/index.json` |
| Azure Artifacts | `https://pkgs.dev.azure.com/{org}/_packaging/{feed}/nuget/v3/index.json` |
| GitHub Packages | `https://nuget.pkg.github.com/{owner}/index.json` |
| Local folder | `/path/to/local-packages` or `C:\LocalPackages` |

## Package Source Mappings and security

- **Package Source Mappings**: Use the **Package Source Mappings** tab to pin package ID prefixes (for example, `Contoso.*`) to specific feeds. This prevents dependency-confusion attacks and speeds up restores by avoiding unnecessary requests to unrelated feeds.
- **Security notifications**: Toggle **Show Vulnerability Notification** right at the top of the **NuGet Configuration** page (maps to `csharp-dev-tools.nuget.showVulnerabilityNotification`) to control whether VS Code notifies you when a loaded solution references packages with known vulnerabilities.

## Example `nuget.config`

Keep your solution's `nuget.config` in source control **without** plaintext passwords, and let [Credential Injection](/csharp/nuget-management/credential-injection/) supply tokens from VS Code Secret Storage at runtime:

```xml
<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <packageSources>
    <clear />
    <add key="nuget.org" value="https://api.nuget.org/v3/index.json" />
    <add key="ContosoPackages" value="https://pkgs.dev.azure.com/contoso/_packaging/ContosoFeed/nuget/v3/index.json" />
  </packageSources>
</configuration>
```

## Troubleshooting configuration issues

- **Changes not taking effect**: Click **Refresh Sources** in **Package Sources** (or the refresh icon in the NuGet Package Manager) after editing `nuget.config` manually.
- **Invalid XML**: Open the file with **Open nuget.config** and check for unclosed tags or duplicate `<add key="..." />` entries.
- **Unexpected feed being queried**: Check whether a user-level `NuGet.Config` is being inherited; add `<clear />` inside `<packageSources>` in your solution's `nuget.config` if you want strictly isolated sources.
