---
title: Advanced Search
description: Jump straight to any c# type, method, property, constant, or enum member across your solution with alt+p.
sidebar:
  order: 8
---

In a large `.NET` solution, knowing a class or method name shouldn't mean opening three files or waiting on a full-text grep. **Advanced Search** maintains a fast, persistent symbol index across your solution so you can jump straight to any type, method, property, constant, or enum member in a couple of keystrokes.

![Using Alt+P Advanced Search to jump directly to RestaurantsController](./img/solution-explorer-advanced-search.gif)

## Opening Advanced Search

- Press `Alt+P` from anywhere in VS Code (default shortcut).
- Open the Command Palette (`Ctrl+Shift+P`) and run **Advanced Search: Types & Symbols**.
- Click the search icon in the **Solution Explorer** title bar.

## Search syntax

Advanced Search understands C# symbol structure, so you can narrow results without leaving the keyboard:

| What you want to find | What to type | Example |
| --- | --- | --- |
| Any class, interface, struct, record, or enum | Type name (partial or wildcard) | `RestaurantsController`, `*Service` |
| Any member (method, property, field, constant, enum value) | `@MemberName` | `@GetAll`, `@MaxRetryCount`, `@_` |
| A specific member inside a specific type | `TypeName@MemberName` | `ShoppingCart@AddItem`, `OrderStatus@Pending` |

Matching is case-insensitive, supports partial names (`Rest` matches `RestaurantsController`), and shows each result's symbol kind, containing type, namespace, and file path. Press `Enter` to open the file with the cursor placed directly on the declaration.

## Keeping the index fresh

The symbol index builds automatically when a solution loads, updates incrementally as you edit files, and persists between VS Code sessions so subsequent searches feel instant.

If you ever make large external changes (such as switching branches across hundreds of files) and want a clean rebuild, open the Command Palette (`Ctrl+Shift+P`) and run **C# Solution Explorer: Rebuild Search Index**.

## Related pages

- [Solution Explorer](/csharp/solution-explorer/)
- [C# Support](/csharp/code-navigation/)
- [Keyboard Shortcuts](/csharp/getting-started/keyboard-shortcuts/)
