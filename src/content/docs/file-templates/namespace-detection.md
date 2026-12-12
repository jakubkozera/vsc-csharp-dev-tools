---
title: Automatic Namespace Detection and Adjustment
description: Automatically generate accurate c# namespaces from project and folder structure and keep them synchronized when files move.
sidebar:
  order: 6
---

Every C# file you create through **Quick Add** (`Shift+F2`), the **Add >** submenu, or **JSON to C#** receives the right namespace automatically — without you having to check `.csproj` settings or type folder paths by hand.

![Generated MenuItemDto.cs in src/Restaurants.Application/Dtos showing file-scoped namespace Restaurants.Application.Dtos](./img/file-templates-generated-namespace.png)

## How Namespaces Are Calculated

When creating a C# file, C# Dev Tools builds the namespace from two sources:

1. **Project root namespace**: Reads `<RootNamespace>` from the owning `.csproj` file, falling back to the project's filename when `<RootNamespace>` is not explicitly set.
2. **Relative folder path**: Appends each subfolder between the `.csproj` directory and the new file, separated by dots (`.`).

| File location | Generated namespace |
| --- | --- |
| `src/Restaurants.Application/Startup.cs` | `Restaurants.Application` |
| `src/Restaurants.Application/Dtos/MenuItemDto.cs` | `Restaurants.Application.Dtos` |
| `src/Restaurants.Application/Dishes/Commands/CreateDish/CreateDishCommand.cs` | `Restaurants.Application.Dishes.Commands.CreateDish` |

## File-Scoped vs. Traditional Namespaces

By default, C# Dev Tools emits modern **file-scoped namespaces** (`namespace Restaurants.Application.Dtos;`) for .NET 6+ projects and falls back to **block-scoped namespaces** for older target frameworks.

You can toggle this behavior and configure your preferred Global Usings filename in **C# Dev Tools Settings → Templates**:

![Templates settings showing Use file-scoped namespaces for .NET 6+ and Preferred Global Usings File](./img/file-templates-settings-templates.png)

| Setting | Default | Description |
| --- | --- | --- |
| `csharp-dev-tools.templates.useFileScopedNamespaces` | `true` | Emit file-scoped namespaces (`namespace MyApp.Services;`) for .NET 6+ projects instead of block-scoped namespaces. |
| `csharp-dev-tools.templates.globalUsingsFileName` | `"GlobalUsings.cs"` | Default filename created when using the **Global usings** template. |
| `csharp-dev-tools.solutionExplorer.autoAdjustNamespaces` | `true` | Automatically update C# namespaces when moving or dragging files and folders in **Solution Explorer**. |

## Keeping Namespaces in Sync When Moving Files

Reorganizing folders is much safer when namespaces stay aligned with file locations:

- **Automatic adjustment on move**: When `csharp-dev-tools.solutionExplorer.autoAdjustNamespaces` is enabled, dragging or cutting-and-pasting `.cs` files (or entire folders) into a different directory in **Solution Explorer** updates their `namespace` declarations automatically.
- **Manual adjustment**: If you moved files outside Solution Explorer, right-click the file or folder and run the namespace adjustment action from the **Refactor** menu to sync it with its current folder.

## Related Pages

- [Quick Add New File (`Shift+F2`)](/csharp/file-templates/quick-add/) — Create files in nested folders with automatic namespaces.
- [Custom Templates](/csharp/file-templates/custom-templates/) — Use the `{namespace}` placeholder in your own templates.
