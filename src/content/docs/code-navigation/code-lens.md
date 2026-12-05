---
title: Code Lens
description: clickable codelens actions above c# types, methods, properties, and enums for references, implementations, assignments, tests, and runners.
sidebar:
  order: 4
---

**Code Lens** places lightweight, clickable annotations right above your C# declarations so you can see who calls a method, jump to interface implementations, trace where a property or enum value is assigned, or run a unit test — all with one click.

## Available Code Lens providers

Each provider can be turned on or off independently in **C# Dev Tools Settings → Editor** (or in VS Code Settings):

| Code Lens | Where it appears | Setting |
| --- | --- | --- |
| **References** | Types and members (`12 references`) | `csharp-dev-tools.codeLens.enableReferences` |
| **Go to Implementation** | Interface methods (`3 implementations`) | `csharp-dev-tools.codeLens.enableGoToImplementation` |
| **Type Initializations** | Classes, structs, and interfaces (`7 initializations`) | `csharp-dev-tools.codeLens.enableTypeInitializations` |
| **Member Assignments** | Public properties and fields (`4 assignments`) | `csharp-dev-tools.codeLens.enableMemberAssignments` |
| **Enum Assignments** | Individual enum values (`5 assignments`) | `csharp-dev-tools.codeLens.enableEnumAssignments` |
| **Test Runner** | Test classes and methods (`Run \| Debug`) | `csharp-dev-tools.codeLens.enableTestRunner` |
| **Test Generation** | Public methods and classes (`Create Tests`) | `csharp-dev-tools.codeLens.enableTestGeneration` |

![C# Dev Tools Settings → Editor panel showing Code Lens and editor toggles](./img/code-navigation-settings.png)

## Global toggle and styling

VS Code's master `editor.codeLens` setting must be enabled for any Code Lens to render. You can also customize font family and size in `settings.json`:

```json
{
  "editor.codeLens": true,
  "editor.codeLensFontFamily": "monospace",
  "editor.codeLensFontSize": 12
}
```

## Troubleshooting

If Code Lens counts are missing or stale, verify that `editor.codeLens` is enabled, give the C# language server a moment to finish indexing after opening a solution, and save any unsaved edits.

## Related pages

- [Code Navigation & IntelliSense](./index/)
- [Running and Debugging Tests](../testing-integration/running-debugging-tests/)
- [Runners](../tools/runners/)
