---
title: C# and .NET in Cursor, VSCodium, and Windsurf
description: Set up full C# and .NET support in Cursor, VSCodium, and Windsurf using C# Dev Tools from Open VSX — Roslyn LSP, Solution Explorer, NuGet, Tests, Blazor, and MCP.
sidebar:
  label: Cursor, VSCodium & Windsurf
  order: 5
---

If you write C# or .NET in **Cursor**, **VSCodium**, **Windsurf**, or **Gitpod**, you have likely hit a frustrating wall: Microsoft's C# Dev Kit is licensed exclusively for official Microsoft VS Code builds and will not run in Open VSX editors.

**C# Dev Tools** is officially published on the **Open VSX Registry** and works natively across all VS Code forks — giving you a complete, free C# and .NET setup in under a minute.

## What you get out of the box

Installing `JakubKozera.csharp-dev-tools` in Cursor, VSCodium, or Windsurf gives you:

- **Roslyn C# Language Server** — fast IntelliSense, rich hover docs, go-to-definition, find all usages, inlay hints, CodeLens, and built-in Roslynator & Meziantou analyzers.
- **Solution Explorer** — full `.sln` and `.slnx` tree view, add/remove projects, drag-and-drop project references, and file templates with automatic namespace detection.
- **NuGet Package Manager** — visual NuGet search, install, update, restore, and private Azure Artifacts/GitHub Packages credential support.
- **Test Explorer & Code Coverage** — run and debug MSTest, xUnit, NUnit, Playwright, and SpecFlow tests directly from the sidebar.
- **Blazor & Razor support** — component/parameter autocomplete, `@code` refactorings, analyzers, and formatting.
- **Built-in MCP Server for Cursor & Claude Code** — expose Roslyn `get_diagnostics`, `usages`, `cleanup`, `format_document`, `build_dotnet`, `test_dotnet`, `add_ef_migration`, and live debugging tools directly to your AI agent.

## Installation (Cursor, VSCodium, Windsurf)

### Prerequisites
- Any recent **.NET SDK** (`dotnet --version` works in your terminal) — download from [dotnet.microsoft.com/download](https://dotnet.microsoft.com/download).

### Step 1: Install from Open VSX
1. Open the Extensions panel (`Ctrl+Shift+X` / `Cmd+Shift+X`) in **Cursor**, **VSCodium**, or **Windsurf**.
2. Search for **`C# Dev Tools`** (publisher: **JakubKozera**).
3. Click **Install**.

You can also install directly from the Open VSX page: [open-vsx.org/extension/JakubKozera/csharp-dev-tools](https://open-vsx.org/extension/JakubKozera/csharp-dev-tools).

### Step 2: Open your .NET solution
1. Open a folder containing a `.sln` or `.slnx` file.
2. Click the **C# Dev Tools** icon in the Activity Bar to open **Solution Explorer**.
3. Open any `.cs` or `.razor` file — the built-in Roslyn language server starts automatically.

### Step 3 (Optional): Connect Cursor or Claude Code to the C# MCP Server
C# Dev Tools runs a workspace-scoped **Model Context Protocol (MCP)** server so your AI coding agent in Cursor or Claude Code can:
- Check fresh Roslyn compiler and analyzer errors without running a full build
- Find exact symbol usages across `.cs` and `.razor` files
- Build solutions, run specific unit tests, and debug with breakpoints

Follow the [AI Agents and MCP setup guide](/csharp/ai-agents/) to connect your client in one click.

## Related Guides

- [C# Dev Kit Alternative Comparison](/csharp/getting-started/csharp-dev-kit-alternative/)
- [Quick Start Guide](/csharp/getting-started/quick-start/)
- [Offline Installation (air-gapped networks)](/csharp/advanced/offline-installation/)
