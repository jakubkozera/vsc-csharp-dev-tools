---
title: Custom Templates
description: Create, edit, import, and export your own reusable file templates with placeholders in C# Dev Tools settings.
sidebar:
  order: 5
---

Every team has its own repeating patterns — MediatR command handlers, FluentValidation validators, Minimal API endpoint groups, or xUnit test fixtures. Instead of copy-pasting an existing file and renaming symbols by hand, you can define **Custom File Templates** directly inside **C# Dev Tools Settings**.

## Managing Custom Templates

1. Click the gear icon in the **Solution Explorer** pane header to open **C# Dev Tools Settings**.
2. Select **Templates** in the left navigation.
3. Scroll to **File Templates** to view built-in templates or manage your own with **New Template**, **Import Templates**, and **Export Templates**.

![C# Dev Tools Settings Templates view with New Template, Import Templates, and Export Templates actions](./img/file-templates-settings-templates.png)

## Creating a New Custom Template

Click **New Template** to open the template editor modal:

![New Template modal showing a MediatR Command Handler custom template with placeholders](./img/file-templates-custom-template-modal.png)

Fill in the template fields:

- **Name**: Display name for your template (for example, `MediatR Command Handler`).
- **Category**: Group name used to organize templates (for example, `CQRS`, `C# Files`, or `Testing`).
- **File Extension**: Extension applied to newly created files (for example, `.cs`, `.razor`, or `.json`).
- **Icon (optional)**: Optional icon filename from the extension's icon set (for example, `csharp.svg`).
- **Content**: The boilerplate text for the generated file, using placeholders that are substituted automatically when the file is created.

## Supported Placeholders

When a file is created from your custom template, C# Dev Tools replaces these placeholders automatically:

| Placeholder | Replaced with | Example |
| --- | --- | --- |
| `{namespace}` | Calculated C# namespace for the target project and folder | `Restaurants.Application.Dishes` |
| `{className}` | File name without extension | `CreateDishCommand` |
| `{interfaceName}` | Interface name derived from the file name | `IDishRepository` |
| `{componentName}` | Razor/Blazor component name | `MenuCard` |
| `{componentNameLower}` | Lowercase component name (useful for CSS/JS references) | `menucard` |

### Example: MediatR Command Handler

```csharp
using MediatR;

namespace {namespace};

public class {className}Handler : IRequestHandler<{className}>
{
    public Task Handle({className} request, CancellationToken cancellationToken)
    {
        throw new NotImplementedException();
    }
}
```

## Sharing Templates with Your Team

Custom templates are stored in VS Code's extension storage and can be shared across machines or teammates as JSON:

- **Export Templates**: Click **Export Templates** in **C# Dev Tools Settings → Templates** to save your custom templates to a JSON file.
- **Import Templates**: Click **Import Templates** and select a previously exported JSON file to load those templates into another workspace or machine.

## Using External `.NET` Item Templates

If your organization distributes templates via NuGet packages for the .NET CLI, install them once with:

```bash
dotnet new install <template-package>
```

Installed item templates are immediately available in **Solution Explorer** by right-clicking any project or folder and choosing **Add > Template Item**.

## Related Pages

- [Available Templates](/csharp/file-templates/available-templates/) — See all built-in templates included out of the box.
- [Automatic Namespace Detection](/csharp/file-templates/namespace-detection/) — Learn how `{namespace}` is calculated for your projects.
