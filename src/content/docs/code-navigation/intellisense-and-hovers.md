---
title: IntelliSense & Hovers
description: Write c# faster with Roslyn-powered autocomplete, unimported namespace suggestions, postfix templates, and rich inline hover tooltips.
sidebar:
  order: 2
---

Writing C# in VS Code should feel effortless — whether you are chaining LINQ queries, calling methods from namespaces you have not imported yet, or checking the exact signature and XML docs of a dependency without leaving your current line. **C# Dev Tools** ships a built-in Roslyn-powered language server that delivers responsive IntelliSense and detailed hover cards across `.cs` files.

## Context-aware autocomplete

Start typing a member name, extension method, or type and Roslyn ranks matching symbols with their return types, parameter signatures, and XML documentation right beside the completion list.

![Roslyn IntelliSense completing FirstOrDefault on a typed collection in C# with full XML documentation](./img/csharp-autocomplete.gif)

Key completion features built in:

- **Unimported namespace items** — Complete types and extension methods from packages and namespaces not yet imported at the top of the file; accepting an item automatically adds the matching `using` directive.
- **Target-typed filtering** — Prioritize symbols whose type matches the expected parameter, assignment, or return type.
- **Inline type hints & parentheses** — Display return types directly inside the completion list and optionally insert `()` automatically when completing methods.
- **Postfix templates** — Expand common patterns like `.var`, `.null`, `.notnull`, `.foreach`, or `.await` right after an expression.

## Rich LSP hovers

Hover over any class, interface, method, parameter, or `var` variable to inspect its full generic signature, XML summary, parameter descriptions, and return type — without jumping to another file.

![Rich C# hover tooltip showing method signature, XML documentation, and parameter details on GetAllMatchingAsync](./img/csharp-hover.png)

Watch rich LSP hovers with types, signatures, XML docs, and navigation links in action:

<video controls muted playsinline preload="metadata" style="width: 100%; height: auto; border-radius: 0.5rem; border: 1px solid var(--sl-color-gray-5);">
  <source src="/csharp/videos/csharp-dev-tools-lsp-hovers2.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>

## Configuration

Fine-tune IntelliSense behavior in **C# Dev Tools Settings → Editor** or directly in `settings.json`:

| Setting | Default | What it controls |
| --- | --- | --- |
| `csharp-dev-tools.roslyn.showItemsFromUnimportedNamespaces` | `true` | Include types and extension methods from unimported namespaces in completions and auto-import on accept. |
| `csharp-dev-tools.roslyn.targetTypedCompletionFilter` | `true` | Prioritize completion items matching the expected target type. |
| `csharp-dev-tools.roslyn.showCompletionTypeHints` | `true` | Show return and symbol types next to completion items. |
| `csharp-dev-tools.roslyn.addCompletionMethodParentheses` | `true` | Automatically insert `()` when accepting a method completion. |
| `csharp-dev-tools.roslyn.triggerCompletionOnSpace` | `false` | Open the completion list automatically after typing a space in expressions. |
| `csharp-dev-tools.roslyn.postfixTemplatesEnabled` | `true` | Enable postfix completion templates (such as `.var` and `.foreach`). |
| `csharp-dev-tools.editor.autoImportNamespace` | `true` | Automatically add missing `using` directives on paste or completion. |

## Related pages

- [C# Support](/csharp/code-navigation/)
- [Analyzers, Refactorings & Code Cleanup](/csharp/code-navigation/refactorings-and-analyzers/)
- [Inlay Hints](/csharp/code-navigation/inlay-hints/)
