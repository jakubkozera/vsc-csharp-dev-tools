---
title: Running and Debugging Tests
description: Run and debug individual .NET tests, classes, or full projects from VS Code Test Explorer, gutter icons, and CodeLens.
sidebar:
  order: 2
---

Open any xUnit, NUnit, or MSTest file and C# Dev Tools lights up green gutter play icons, **Run | Debug** CodeLens links above every test class and method, and the hierarchical **Testing** sidebar — so you can execute or step through tests without leaving your code.

![Running and debugging tests from Test Explorer, gutter icons, and CodeLens](./img/testing-explorer-overview.png)

## Running tests

Pick whichever entry point fits your flow:

- **In the editor** — Click the green play icon in the gutter or the **Run** CodeLens above a `[Fact]`, `[Theory]`, `[Test]`, or test class.
- **In Test Explorer** — Click the **Testing** (beaker) icon in the Activity Bar to run all tests, a single test project, a namespace, a class, or an individual test method.
- **From Solution Explorer** — Right-click any test project and choose **Run Tests**.
- **From the Command Palette** — Press `Ctrl+Shift+P` and run **Test: Run All Tests**.
- **Auto-run on save** — Run **Test: Toggle Auto Run** from the Command Palette to re-execute tests automatically whenever you save a file.

## Debugging tests

When a test fails and the assertion message isn't enough:

1. Drop a breakpoint in your test method or the production code it exercises.
2. Click the **Debug** CodeLens above the test (or the debug icon next to the test in Test Explorer).
3. Step through code with `F10` / `F11`, inspect local variables, and evaluate expressions in the Debug Console.

## Inspecting results, filtering, and `.runsettings`

- **Inline failure details** — Failed assertions display expected vs. actual values and clickable stack traces right in the editor and **Test Results** panel.
- **Quick filtering** — Use the filter box at the top of Test Explorer to narrow by test name, project, class, or outcome (`@failed`, `@passed`, `@skipped`).
- **Detailed logs** — Open the **Output** panel (`Ctrl+Shift+U`) and select the test output channel for full runner logs.
- **Custom `.runsettings`** — Add a `.runsettings` file to configure timeouts, parallel workers, or target frameworks:

```xml
<?xml version="1.0" encoding="utf-8"?>
<RunSettings>
  <RunConfiguration>
    <MaxCpuCount>1</MaxCpuCount>
    <ResultsDirectory>.\TestResults</ResultsDirectory>
    <TargetFramework>net8.0</TargetFramework>
  </RunConfiguration>
</RunSettings>
```

## Framework notes (xUnit, NUnit, MSTest)

C# Dev Tools discovers `[Fact]`/`[Theory]` (xUnit), `[Test]`/`[TestCase]` (NUnit), and `[TestClass]`/`[TestMethod]`/`[DataRow]` (MSTest) automatically.

> **xUnit v3 & Microsoft.Testing.Platform v2 note:** For xUnit v3 4.0.3 or later with the Microsoft.Testing.Platform v2 runner, select a single target framework to match theory rows using full string values. No project configuration change is needed. The runner enumerates theory data at execution time in this mode, so custom case ordering can differ from a command-line run with pre-enumeration enabled. In other runner modes, when Test Explorer cannot tell which source row owns a result, it leaves that row unmarked rather than assigning another row's status — run the whole theory and check the test output for details.

## Troubleshooting

- **Tests don't appear in Test Explorer** — Confirm the test project references its test framework and adapter NuGet packages, build the project (`Ctrl+Shift+B`), and check the **Output** panel.
- **Debugger won't attach** — Ensure you are building in **Debug** configuration and that the project compiles cleanly.

## Related pages

- [Code Coverage Dashboard](/csharp/testing-integration/code-coverage/)
- [Test Generation](/csharp/testing-integration/test-generation/)
- [SpecFlow Support](/csharp/testing-integration/specflow-support/)
- [Playwright Integration](/csharp/testing-integration/playwright-integration/)
