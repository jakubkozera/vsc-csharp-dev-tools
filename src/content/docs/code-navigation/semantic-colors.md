---
title: Semantic Colors
description: visually distinguish c# interfaces, enums, and namespaces with semantic syntax highlighting in vs code.
sidebar:
  order: 5
---

Many VS Code themes color classes, interfaces, and enums identically, making constructor dependency lists harder to scan. **Semantic Colors** assign distinct token colors to **interfaces**, **enums**, and **namespaces** so you can tell abstractions from concrete types immediately.

![Semantic highlighting distinguishing interfaces like IMediator from concrete classes in RestaurantsController.cs](./img/code-navigation-editor.png)

## Enabling and configuring

Semantic colors are enabled by default and respect your active VS Code theme (dark, light, or high contrast). You can toggle each category individually under `csharp-dev-tools.editor.semanticColors`:

- `csharp-dev-tools.editor.semanticColors.interface`
- `csharp-dev-tools.editor.semanticColors.enum`
- `csharp-dev-tools.editor.semanticColors.namespace`

## Customizing per theme

To override the default colors for a specific theme, add rules to `editor.tokenColorCustomizations` in `settings.json`:

```json
{
  "editor.tokenColorCustomizations": {
    "[Default Dark Modern]": {
      "textMateRules": [
        {
          "scope": "entity.name.type.interface.cs",
          "settings": { "foreground": "#b8d7a3" }
        },
        {
          "scope": "entity.name.type.enum.cs",
          "settings": { "foreground": "#4ec9b0" }
        },
        {
          "scope": "entity.name.type.namespace.cs",
          "settings": { "foreground": "#dcdcaa" }
        }
      ]
    }
  }
}
```

## Related pages

- [Code Navigation & IntelliSense](./index/)
- [Inlay Hints](./inlay-hints/)
