---
title: Playwright Integration
description: Discover, run, and debug .NET Playwright end-to-end browser tests directly from VS Code Test Explorer.
sidebar:
  order: 4
---

End-to-end browser tests shouldn't require a separate CLI workflow from your unit tests. C# Dev Tools discovers **Playwright for .NET** test projects automatically and lists them right alongside your xUnit, NUnit, and MSTest suites in **Test Explorer**.

## Running and debugging browser tests

1. Open the **Testing** view in the Activity Bar — your Playwright test classes and methods appear automatically.
2. Click **Run Test** to launch the configured browser (Chromium, Firefox, or WebKit) and execute the test.
3. Click **Debug Test** with breakpoints set in your C# test code to pause mid-interaction and inspect DOM locators, page state, and variables.

```csharp
await page.GotoAsync("https://localhost:5001");
await page.FillAsync("#username", "testuser");
await page.ClickAsync("#submit-button");
await Expect(page.Locator("h1")).ToHaveTextAsync("Welcome");
```

## Creating Playwright test files

Use **Quick Add** (`Shift+F2`) or right-click a folder in Solution Explorer → **Add → New File** to add new C# test files to your Playwright project, keeping Page Object Models and test fixtures neatly organized in the tree.

## Related pages

- [Running and Debugging Tests](/csharp/testing-integration/running-debugging-tests/)
- [File Templates & Quick File Creation](/csharp/file-templates/)
