---
title: SpecFlow Support
description: Author gherkin .feature files with syntax highlighting and run or debug SpecFlow bdd scenarios in VS Code Test Explorer.
sidebar:
  order: 3
---

If your team uses Behavior-Driven Development (BDD) with **SpecFlow**, C# Dev Tools gives you Gherkin `.feature` syntax highlighting and integrates your generated scenarios directly into **Test Explorer**.

## Working with `.feature` files

- **Create feature files quickly** — Press `Shift+F2` (Quick Add) and type `MyFeature.feature`, or right-click a folder in Solution Explorer → **Add → New File**.
- **Gherkin syntax highlighting** — Keywords (`Feature`, `Scenario`, `Scenario Outline`, `Given`, `When`, `Then`, `And`, `But`, `Examples`) and `@tags` are highlighted cleanly in the editor.

## Running and debugging scenarios

1. Open the **Testing** view in the Activity Bar — SpecFlow scenarios are discovered automatically alongside your unit tests.
2. Drop a breakpoint inside your C# `[Binding]` step definitions:

```csharp
[Binding]
public class UserSteps
{
    [Given(@"a user named (.*)")]
    public void GivenAUserNamed(string name)
    {
        // Step implementation
    }
}
```

3. Click **Run** or **Debug** on any scenario in Test Explorer to execute it and step straight into the bound C# methods.

## Related pages

- [Running and Debugging Tests](/csharp/testing-integration/running-debugging-tests/)
- [Quick Add New File](/csharp/file-templates/quick-add/)
