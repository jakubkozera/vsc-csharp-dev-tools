---
title: Support and Troubleshooting
description: Diagnose common Solution Explorer, language server, and NuGet issues, inspect logs, and report bugs for C# Dev Tools.
sidebar:
  order: 1
---

When something does not load, build, or highlight as expected, most issues come down to a competing C# extension, an un-restored solution, or a language server startup error. Here is how to diagnose and fix the most common problems quickly.

## Quick checks for common issues

- **Solution Explorer is empty or missing** — Confirm your workspace contains a `.sln` or `.slnx` file, click the **C#** icon in the Activity Bar, or run **C# Solution Explorer: Open Solution Explorer** from the Command Palette.
- **Projects fail to load or show missing references** — Right-click the solution root and run **Restore NuGet packages**, then click the refresh icon in Solution Explorer. Check that every `.csproj` path in the solution file exists on disk.
- **CodeLens, inlay hints, or unused symbols aren't showing** — Check that the C# language server is running (no red errors in the status bar), make sure conflicting extensions like Microsoft's **C#** or **C# Dev Kit** are disabled, and run **Developer: Reload Window** (`Ctrl+Shift+P`).
- **Offline / corporate firewall blocks download** — Follow the [Offline Installation](/csharp/advanced/offline-installation/) guide to install the Language Server zip manually.

## Checking extension logs

1. Open the **Output** panel (`Ctrl+Shift+U`).
2. Pick **C# Dev Tools** (or **C# Solution Explorer**) from the channel dropdown.
3. For verbose diagnostics, search VS Code Settings for `csharp-dev-tools.logging`, set the log level to **Debug** or **Trace**, reload VS Code, and reproduce the issue.

## Resetting a broken installation

If an update leaves corrupted state behind:

1. Close VS Code completely.
2. Open your extensions folder (`%USERPROFILE%\.vscode\extensions` on Windows, `~/.vscode/extensions` on macOS/Linux) and remove the `jakubkozera.csharp-dev-tools-*` folder.
3. Reopen VS Code and reinstall **C# Dev Tools** from the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=JakubKozera.csharp-dev-tools) or [Open VSX](https://open-vsx.org/extension/JakubKozera/csharp-dev-tools).

## Getting help & reporting bugs

- **Bug reports & feature requests** — Open an issue on [GitHub Issues](https://github.com/jakubkozera/vsc-csharp-dev-tools/issues) with your OS, VS Code version, extension version, steps to reproduce, and relevant Output logs.
- **Community Q&A** — Join [GitHub Discussions](https://github.com/jakubkozera/vsc-csharp-dev-tools/discussions).
