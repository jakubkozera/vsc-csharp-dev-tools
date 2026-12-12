---
title: Quick Add New File (Shift+F2)
description: Create single files, multiple files, and nested folders in one keystroke using quick add in Solution Explorer.
sidebar:
  order: 2
---

When you already know the exact files you want to create, clicking through menus slows you down. **Quick Add New File** (`Shift+F2`) gives you a single input prompt that creates files, nested folders, and even JSON-derived C# classes in one shot.

![Quick Add workflow creating Services/IMenuService.cs and Services/MenuService.cs with Shift+F2](./img/file-templates-quick-add-workflow.gif)

## Opening Quick Add

You can launch **Quick Add New File(s) or Folder(s)** in three ways:

1. Select a project, folder, or file in **Solution Explorer** and press `Shift+F2`.
2. Right-click a project or folder in **Solution Explorer** and select **Add New File...**.
3. Open the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`) and run **C# Dev Tools: Add New File...**.

If you select an existing file instead of a folder, Quick Add targets that file's parent directory automatically.

## Creating Files and Folders

### Single File

Type a filename and press `Enter`:

```text
OrderService.cs
```

C# Dev Tools picks the right template from the filename, calculates the namespace from the project and folder path, and opens the new file in the editor.

### Multiple Files at Once

Separate filenames with commas to scaffold an entire set of related files in one go:

```text
IMenuService.cs, MenuService.cs, MenuItemDto.cs
```

### Nested Folders Automatically

Include forward slashes (`/`) to create any missing intermediate directories along with your files:

```text
Services/IMenuService.cs, Services/MenuService.cs
```

Need an empty folder? End the name with a trailing slash:

```text
Features/Menus/Commands/, Features/Menus/Queries/
```

## Automatic Template Detection

Quick Add inspects each filename you enter and applies the matching built-in template automatically:

| Filename pattern | Template applied | Example |
| --- | --- | --- |
| `*Controller.cs` | ASP.NET Core Controller | `MenusController.cs` |
| `I[A-Z]*.cs` | Interface | `IMenuService.cs` |
| `*Enum*.cs` | Enum | `OrderStatusEnum.cs` |
| `*Record*.cs` | Record | `CreateDishRecord.cs` |
| `*.cshtml` | Razor Page (`.cshtml` + `.cshtml.cs`) | `Details.cshtml` |
| `*.razor` | Razor Component | `MenuCard.razor` |
| `*config*.json` / `*appsettings*.json` | Configuration JSON | `appsettings.Local.json` |
| `*.json` | JSON File | `schema.json` |
| `*.xml` | XML File | `manifest.xml` |
| `*.runsettings` | Test Run Settings | `local.runsettings` |
| `*.slnx` | XML Solution File | `Tools.slnx` |
| `*.cs` (anything else) | Class | `MenuService.cs` |

Any other extension (for example `.md`, `.txt`, or `.http`) is created as an empty file in the target folder.

## Practical Patterns

### Interface + Implementation Pair

```text
Services/IRestaurantService.cs, Services/RestaurantService.cs
```

### Vertical Feature Slice

```text
Dishes/Commands/CreateDishCommand.cs, Dishes/Commands/CreateDishCommandHandler.cs, Dishes/Dtos/DishDto.cs
```

### JSON Payload Straight to C#

You can also paste a JSON object directly into Quick Add — see [JSON to C# Conversion](/csharp/file-templates/json-to-csharp/) for full details:

```text
Dtos/{"id":1,"name":"Margherita","price":12.50,"isVegetarian":true}MenuItemDto.cs
```

## Troubleshooting

- **Nothing happens when pressing `Shift+F2`**: Make sure **Solution Explorer** has focus or that a solution is loaded in your workspace. You can always invoke **Add New File...** from the right-click context menu.
- **Wrong template chosen**: Quick Add matches patterns such as `I[A-Z]*` for interfaces or `*Controller.cs` for controllers. If you want a specific template regardless of filename, right-click the folder and use **Add >** instead.
- **File already exists**: Quick Add will not silently overwrite an existing file; choose a different name or open the existing file directly.

## Next Steps

- [JSON to C# Conversion](/csharp/file-templates/json-to-csharp/) — Turn API payloads into C# classes from the same `Shift+F2` prompt.
- [Available Templates](/csharp/file-templates/available-templates/) — Explore all built-in templates and solution-level items.
- [Automatic Namespace Detection](/csharp/file-templates/namespace-detection/) — Configure file-scoped vs. block-scoped namespaces.
