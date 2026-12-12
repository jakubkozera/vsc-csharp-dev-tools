---
title: Bookmarks
description: Mark important lines across your .NET workspace and jump between bookmarks and breakpoints with keyboard shortcuts.
sidebar:
  order: 2
---

When you are tracing a bug through four services, a controller, and a repository, scrolling back and forth or keeping ten tabs pinned gets old fast. **Bookmarks** let you drop named markers on any line in your workspace and cycle through them — or jump between both bookmarks and active breakpoints from one quick-pick menu.

![Bookmarks tree view and gutter markers in VS Code](../../../assets/img/bookmarks.png)

## Dropping and labeling bookmarks

You can mark any line in three ways:

- **Keyboard** — Put your cursor on a line and press `Alt+Shift+Down` to toggle a bookmark.
- **Editor gutter** — Right-click a line number and choose **Toggle Bookmark** or **Add Labeled Bookmark** (great for notes like `Entry point for checkout` or `Check null handling here`).
- **Command Palette** — Press `Ctrl+Shift+P` and run **Toggle Bookmark**.

Bookmarked lines display a gutter icon and automatically appear grouped by file under **C# Dev Tools → Tools → Bookmarks**.

## Navigating across files

Unlike file-local bookmarks, C# Dev Tools navigates **globally across your entire workspace** and wraps around automatically:

| Shortcut | Action |
| --- | --- |
| `Alt+Shift+Down` | Toggle bookmark at the current line |
| `Alt+Shift+Right` | Jump to the next bookmark across all files |
| `Alt+Shift+Left` | Jump to the previous bookmark across all files |
| `Alt+Shift+Up` | Open the unified quick-pick of all bookmarks **and** active debugging breakpoints |

## Managing and clearing bookmarks

- **Remove a single bookmark** — Press `Alt+Shift+Down` on the bookmarked line, right-click the gutter and choose **Remove Bookmark**, or click the `×` icon on hover in the **Bookmarks** tree.
- **Clear a single file** — Hover over a file in the **Bookmarks** tree and click `×` (or right-click → **Clear File Bookmarks**).
- **Clear everything** — Click **Clear All** in the **Bookmarks** view header or run **Clear All Bookmarks** from the Command Palette.

The tree stays in sync automatically as you add, edit, move, or rename files across projects in your solution.

## Related pages

- [Tools Overview](/csharp/tools/)
- [Keyboard Shortcuts](/csharp/getting-started/keyboard-shortcuts/)
