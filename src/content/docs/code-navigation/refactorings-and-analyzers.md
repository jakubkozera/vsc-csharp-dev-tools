---
title: Analyzers, Refactorings & Code Cleanup
description: Catch bugs early and refactor c# faster with built-in Roslyn, roslynator, and meziantou analyzers, quick fixes, and one-click code cleanup profiles.
sidebar:
  order: 3
---

Good C# tooling does more than underline syntax errors — it catches subtle async, nullable, and performance bugs as you type and lets you fix or reshape code in a single keystroke. **C# Dev Tools** bundles **Roslyn**, **Roslynator**, **Meziantou**, and **C# Dev Tools** analyzers together with one-click **Code Cleanup** profiles.

## Quick fixes and refactorings

Press `Ctrl+.` (Windows/Linux) or `Cmd+.` (macOS) — or click the lightbulb in the editor margin — to open context-aware quick fixes and refactorings for the symbol under your cursor.

![Opening the Quick Fix menu with Ctrl+. in C# and applying Use explicit type to replace var with CurrentUser?](./img/csharp-quick-fix.gif)

Common actions available out of the box:

- **Type & expression refactors** — Switch between `var` and explicit types, convert to expression-bodied members, simplify collection initializers, or invert `if` statements.
- **Missing imports & generation** — Add missing `using` directives, generate constructors, implement interface members, or extract local methods.
- **Analyzer fixes** — Apply automated code fixes from Roslyn (`IDE*`), Roslynator (`RCS*`), Meziantou (`MA*`), and custom NuGet analyzer packages referenced by your `.csproj`.

Watch Roslyn analyzers, quick fixes, and refactorings surfacing directly in the editor:

<video controls muted playsinline preload="metadata" style="width: 100%; height: auto; border-radius: 0.5rem; border: 1px solid var(--sl-color-gray-5);">
  <source src="/csharp/videos/c-sharp-devtools-refactorings2.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>

## One-click Code Cleanup

Click the **Run Cleanup Profile** (broom) icon in the editor title bar — or run **C# Dev Tools: Run Cleanup Profile** from the Command Palette — to apply your active cleanup profile across the current file, removing unused `using` directives and applying configured Roslyn fixes in one pass.

![Clicking Run Cleanup Profile in the editor title bar to remove unused using directives and clean up a C# file](./img/csharp-cleanup.gif)

To format the active document using your `.editorconfig` and Roslyn formatting rules, press:

- **Windows**: `Shift+Alt+F`
- **macOS**: `Shift+Option+F`
- **Linux**: `Ctrl+Shift+I`

## Built-in analyzer suites

You can turn each bundled analyzer suite on or off independently, or point the language server at additional custom analyzer assemblies:

| Setting | What it controls |
| --- | --- |
| `csharp-dev-tools.roslyn.roslynatorEnabled` | Master toggle for bundled Roslynator analyzers, code fixes, and refactorings. |
| `csharp-dev-tools.roslyn.roslynatorAnalyzersEnabled` | Enable or disable Roslynator diagnostics (`RCS*`). |
| `csharp-dev-tools.roslyn.roslynatorCodeFixesEnabled` | Enable or disable Roslynator quick fixes. |
| `csharp-dev-tools.roslyn.roslynatorRefactoringsEnabled` | Enable or disable Roslynator refactoring actions. |
| `csharp-dev-tools.roslyn.roslynatorFormattingAnalyzersEnabled` | Enable or disable Roslynator formatting analyzers. |
| `csharp-dev-tools.roslyn.meziantouAnalyzersEnabled` | Enable or disable bundled Meziantou best-practice analyzers (`MA*`). |
| `csharp-dev-tools.roslyn.csharpDevToolsAnalyzersEnabled` | Enable or disable built-in C# Dev Tools analyzers. |
| `csharp-dev-tools.roslyn.analyzerAssemblies` | Paths to additional custom analyzer DLLs to load alongside project analyzers. |
| `csharp-dev-tools.roslyn.compilerDiagnosticsScope` | Scope for compiler diagnostics (`openFiles` or `fullSolution`). |
| `csharp-dev-tools.roslyn.analyzerDiagnosticsScope` | Scope for analyzer diagnostics (`openFiles` or `fullSolution`). |

## Automation on save

Keep files tidy automatically whenever you save:

| Setting | What it controls |
| --- | --- |
| `csharp-dev-tools.cleanup.onFileSave` | Automatically run the active Code Cleanup profile on save. |
| `csharp-dev-tools.editor.organizeUsingsOnSave` | Sort `using` directives when saving a `.cs` file. |
| `csharp-dev-tools.editor.removeUnusedUsingsOnSave` | Remove unused `using` directives when saving a `.cs` file. |

## Related pages

- [C# Support](/csharp/code-navigation/)
- [IntelliSense & Hovers](/csharp/code-navigation/intellisense-and-hovers/)
- [Unused Symbol Detection](/csharp/code-navigation/unused-symbols/)
- [Blazor & Razor Analyzers & Quick Fixes](/csharp/blazor-razor/refactorings-and-analyzers/)
