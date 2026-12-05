---
title: Code Navigation & IntelliSense
description: read and navigate c# code faster with inline type and parameter hints, unused symbol dimming, actionable codelens, and semantic colors.
sidebar:
  order: 1
---

Reading unfamiliar C# code is much faster when the editor answers small questions inline — what type `var` resolved to, which interface a parameter expects, where a method is called, or which private helper is dead code. C# Dev Tools layers four visual editor enhancements on top of the C# language server.

![C# editor showing inlay type hints, semantic colors for interfaces and types, and clean navigation in RestaurantsController.cs](./img/code-navigation-editor.png)

## Explore the features

- **[Inlay Hints](./inlay-hints/)** — Show inferred types next to `var` declarations (such as `var restaurants: PagedResult<RestaurantDto>`) and parameter names inline at call sites.
- **[Unused Symbol Detection](./unused-symbols/)** — Gently dim unreferenced private methods, fields, properties, and events so dead code stands out immediately.
- **[Code Lens](./code-lens/)** — Surface clickable references, interface implementations, type initializations, member/enum assignments, and test/runner actions right above declarations.
- **[Semantic Colors](./semantic-colors/)** — Give interfaces, enums, and namespaces distinct colors so abstractions pop out at a glance.

## Configuring everything in one place

Open **C# Dev Tools Settings → Editor** (via the gear icon in the Solution Explorer header) to toggle inlay hints, unused symbol highlighting, CodeLens providers, and semantic colors without hunting through raw JSON settings.

![C# Dev Tools Settings → Editor panel for toggling CodeLens, inlay hints, and editor enhancements](./img/code-navigation-settings.png)

You can also toggle features on the fly from the Command Palette (`Ctrl+Shift+P`):

- **Toggle C# Type Inlay Hints**
- **Toggle Unused Symbol Highlighting**
- **Toggle Code Lens**

## Related pages

- [Advanced Search](../solution-explorer/advanced-search/)
- [Bookmarks](../tools/bookmarks/)
- [Configuration & Settings](../configuration/settings/)
