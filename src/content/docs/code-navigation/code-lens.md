---
title: Code Lens
description: Clickable CodeLens actions above c# types, methods, properties, and enums for references, implementations, assignments, tests, and runners.
sidebar:
  order: 6
---

**Code Lens** places lightweight, clickable annotations right above your C# declarations so you can see who calls a method, jump straight to interface implementations, trace where a property or enum value is assigned, or launch a unit test or runner — all with one click.

![Code Lens showing clickable references and implementations directly above IRestaurantsRepository and its methods](./img/csharp-code-lens.png)

## Available Code Lens providers

Each provider can be turned on or off independently in **C# Dev Tools Settings → Editor** (or in VS Code Settings):

| Code Lens | Where it appears | Setting |
| --- | --- | --- |
| **References** | Types and members (`12 references`) | `csharp-dev-tools.codeLens.enableReferences` |
| **Go to Implementation** | Interface methods (`1 implementation`) | `csharp-dev-tools.codeLens.enableGoToImplementation` |
| **Type Initializations** | Classes, structs, and interfaces (`7 initializations`) | `csharp-dev-tools.codeLens.enableTypeInitializations` |
| **Member Assignments** | Public properties and fields (`4 assignments`) | `csharp-dev-tools.codeLens.enableMemberAssignments` |
| **Enum Assignments** | Individual enum values (`5 assignments`) | `csharp-dev-tools.codeLens.enableEnumAssignments` |
| **Test Runner** | Test classes and methods (`Run \| Debug`) | `csharp-dev-tools.codeLens.enableTestRunner` |
| **Test Generation** | Public methods and classes (`Create Tests`) | `csharp-dev-tools.codeLens.enableTestGeneration` |
| **Runner Generation** | Public methods and services (`Create Runner`) | `csharp-dev-tools.codeLens.enableRunnerGeneration` |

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

- [C# Support](/csharp/code-navigation/)
- [Running and Debugging Tests](/csharp/testing-integration/running-debugging-tests/)
- [Runners](/csharp/tools/runners/)
