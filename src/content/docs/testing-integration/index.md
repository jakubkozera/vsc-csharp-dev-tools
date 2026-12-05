---
title: Testing Integration
description: discover, run, debug, measure coverage, and generate .net unit, bdd, and playwright tests inside vs code.
sidebar:
  order: 1
---

Running `dotnet test` in a terminal works until you want to debug one `[Theory]` case, inspect a stack trace next to the failing line, or see which branches lack coverage. C# Dev Tools integrates directly with VS Code's native **Test Explorer** so xUnit, NUnit, MSTest, SpecFlow, and Playwright tests feel first-class.

![Testing Explorer showing discovered xUnit projects, gutter play icons, Run/Debug CodeLens, and the Test Coverage pane](./img/testing-explorer-overview.png)

## What is included

- **[Running and Debugging Tests](./running-debugging-tests/)** — Run or debug individual `[Fact]`/`[Theory]` methods, entire classes, or whole test projects from Test Explorer, CodeLens, or the gutter.
- **[Code Coverage Dashboard](./code-coverage/)** — Run tests with coverage and explore interactive line/branch gauges, package charts, and CRAP risk hotspots.
- **[Test Generation](./test-generation/)** — Generate unit tests for C# methods with GitHub Copilot using your preferred framework and assertion library.
- **[SpecFlow Support](./specflow-support/)** — Gherkin `.feature` syntax highlighting plus discovery and debugging for BDD scenarios.
- **[Playwright Integration](./playwright-integration/)** — Discover, run, and debug `.NET` Playwright browser tests alongside your unit tests.

## Quick workflow

1. Open the **Testing** view (beaker icon in the Activity Bar) — test projects across your solution are discovered automatically.
2. Click the play icon next to any project, class, or test method — or click **Run | Debug** in the CodeLens right above a test in the editor.
3. Click any failing test to jump straight to the assertion and inspect expected vs. actual output inline.

## Related pages

- [Running and Debugging](../solution-explorer/running-debugging/)
- [CodeLens](../code-navigation/code-lens/)
