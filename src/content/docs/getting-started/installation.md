---
title: Installation
description: install c# dev tools from the vs code marketplace or open vsx and verify your .net sdk setup.
sidebar:
  order: 1
---

Installing **C# Dev Tools** takes less than a minute and works in both VS Code and Open VSX-based editors such as VS Codium, Cursor, and Gitpod.

## Prerequisites

- **Visual Studio Code** `1.100.0` or newer (or a compatible editor).
- **.NET SDK** — Install any supported [.NET SDK](https://dotnet.microsoft.com/download) and make sure `dotnet` is on your `PATH`.

> **Avoid conflicting C# extensions:** Other extensions that run a C# language server or debugger — especially Microsoft's **C#** and **C# Dev Kit** — can conflict with C# Dev Tools. Disable or uninstall competing C# extensions for the cleanest experience.

## Install from the Marketplace or Open VSX

| Registry | Link |
| --- | --- |
| **VS Code Marketplace** | [JakubKozera.csharp-dev-tools](https://marketplace.visualstudio.com/items?itemName=JakubKozera.csharp-dev-tools) |
| **Open VSX Registry** (VS Codium, Cursor, Gitpod) | [JakubKozera/csharp-dev-tools](https://open-vsx.org/extension/JakubKozera/csharp-dev-tools) |

1. Open the **Extensions** view (`Ctrl+Shift+X`).
2. Search for **C# Dev Tools**.
3. Click **Install**.

Need to install in an air-gapped environment? See [Offline Installation](/vsc-csharp-dev-tools/advanced/offline-installation/).

## Verify your setup

Open any folder containing a `.sln` or `.slnx` solution and click the **C#** icon in the Activity Bar. You should see **Solution Explorer** load your projects alongside the **Tools** pane and clean IntelliSense in `.cs` files.

![C# Dev Tools loaded on the Restaurants solution with Solution Explorer, Tools, and C# IntelliSense active](./img/getting-started-workspace.png)

If something looks off, reload VS Code (`Ctrl+Shift+P` → **Developer: Reload Window**) and check **Output (`Ctrl+Shift+U`) → C# Dev Tools**, or visit [Support](/vsc-csharp-dev-tools/advanced/support/).
