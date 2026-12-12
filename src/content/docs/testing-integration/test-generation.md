---
title: Test Generation
description: Generate unit tests for c# methods with GitHub Copilot using xUnit, NUnit, or MSTest and your preferred assertion library.
sidebar:
  order: 2
---

Writing boilerplate unit test classes from scratch is repetitive, especially when a method takes injected interfaces and DTOs. **Test Generation** analyzes your C# method and its surrounding context, then uses GitHub Copilot to scaffold ready-to-run tests matching your solution's framework, assertion style, and namespace conventions.

![Test Generation dialog with framework, assertion library, and context options](../../../assets/img/test-generation.png)

## How to open it

- Click the **Create Tests** CodeLens above a C# method.
- Right-click a method in the editor and choose **Create Tests**.
- Open the Command Palette (`Ctrl+Shift+P`) and run **Create Tests**.

## Configuring what gets generated

In the Test Generation dialog, choose:

- **Test framework** — **xUnit**, **NUnit**, or **MSTest**.
- **Assertion library** — Built-in framework assertions, **FluentAssertions**, **Shouldly**, or **NFluent**.
- **Target test project** — Automatically detects matching test projects (`MyProject.Tests`, `MyProject.UnitTests`, `Tests.MyProject`) or lets you create a new test project wired to your source project.
- **File placement** — Create a new test file, append to an existing test class, or pick a custom folder (namespaces are aligned automatically).
- **Additional context** — Attach related interfaces, DTOs, or services (auto-suggested from `using` directives and references). If your repo has `.github/copilot-instructions.md`, C# Dev Tools includes it automatically so generated tests follow your team's conventions.

Your preferences (framework, assertion library, target project) are remembered per solution.

## Configuration

| Setting | Purpose |
| --- | --- |
| `csharp-dev-tools.testGeneration.enableCodeLens` | Show or hide the **Create Tests** CodeLens above C# methods. |
| `csharp-dev-tools.testGeneration.defaultFramework` | Default test framework (`xUnit`, `NUnit`, `MSTest`). |
| `csharp-dev-tools.testGeneration.includeContext` | Automatically include related context files by default. |

## Related pages

- [Running and Debugging Tests](/csharp/testing-integration/running-debugging-tests/)
- [Code Coverage Dashboard](/csharp/testing-integration/code-coverage/)
