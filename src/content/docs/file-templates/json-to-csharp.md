---
title: JSON to C# Conversion
description: Paste a JSON object into quick add to generate strongly-typed c# classes or records with configurable serialization attributes.
sidebar:
  order: 3
---

Hand-writing DTOs and API response models from JSON payloads is tedious and error-prone. With **Quick Add** (`Shift+F2`), you can paste a JSON object directly into the input box and have C# Dev Tools generate clean, namespace-aware C# types on the spot.

![Converting a JSON payload into Dtos/MenuItemDto.cs with Shift+F2](./img/file-templates-json-to-csharp-workflow.gif)

## How to Convert JSON to C#

1. Select the target project or folder in **Solution Explorer**.
2. Press `Shift+F2` to open **Quick Add New File(s) or Folder(s)**.
3. Enter an optional folder path, your JSON object, and an optional class filename:
   ```text
   Dtos/{"id":1,"name":"Margherita","price":12.50,"isVegetarian":true}MenuItemDto.cs
   ```
4. Press `Enter`.

C# Dev Tools creates the `Dtos` folder (if needed), infers the C# property types, applies your configured namespace style and serialization attributes, and opens `MenuItemDto.cs`:

![Generated MenuItemDto.cs with automatic namespace and JsonPropertyName attributes](./img/file-templates-generated-namespace.png)

If you omit the filename after the closing brace (`}`), the generated class defaults to `RootObject.cs`.

## Type Inference & Nested Objects

The converter inspects each JSON value to pick an appropriate C# type:

- **Strings**: `"name": "Margherita"` → `string` (or `string?` when nullable types are enabled)
- **Integers**: `"id": 1` → `int` (or `long` for large integers)
- **Floating-point numbers**: `"price": 12.50` → `double`
- **Booleans**: `"isVegetarian": true` → `bool`
- **Arrays**: `["vegan", "spicy"]` → `List<string>` (or `IReadOnlyList<string>` when read-only lists are enabled)
- **Nested objects & object arrays**: Generates a dedicated child class for each nested object structure, either in separate `.cs` files or in the same file depending on your settings.

JSON property names such as `first_name`, `isVegetarian`, or `email-address` are automatically converted to PascalCase (`FirstName`, `IsVegetarian`, `EmailAddress`) when **Use Pascal Case** is enabled.

## Configuring Code Generation

Open **C# Dev Tools Settings** (click the gear icon in the **Solution Explorer** header) and select the **Quick Add** tab to tailor the generated C# output to your codebase:

![Quick Add Settings showing JSON to C# conversion, attribute decorators, and class options](./img/file-templates-json-settings.png)

| Setting | Default | Description |
| --- | --- | --- |
| `csharp-dev-tools.quickAdd.jsonToCsharp.usePascalCase` | `true` | Convert JSON property names to PascalCase. |
| `csharp-dev-tools.quickAdd.jsonToCsharp.useFields` | `false` | Generate public fields instead of properties. |
| `csharp-dev-tools.quickAdd.jsonToCsharp.useNullableTypes` | `true` | Emit nullable annotations (`?`) on generated properties. |
| `csharp-dev-tools.quickAdd.jsonToCsharp.addJsonPropertyAttributes` | `true` | Add `Newtonsoft.Json` `[JsonProperty]` attributes. |
| `csharp-dev-tools.quickAdd.jsonToCsharp.nullValueHandlingIgnore` | `false` | Add `NullValueHandling = NullValueHandling.Ignore` to `[JsonProperty]` attributes. |
| `csharp-dev-tools.quickAdd.jsonToCsharp.useJsonPropertyName` | `false` | Add `System.Text.Json.Serialization` `[JsonPropertyName]` attributes instead of `Newtonsoft.Json`. |
| `csharp-dev-tools.quickAdd.jsonToCsharp.generateImmutableClasses` | `false` | Generate immutable classes using constructor parameters and `get`-only properties. |
| `csharp-dev-tools.quickAdd.jsonToCsharp.useRecordTypes` | `false` | Generate C# `record` types instead of `class` types. |
| `csharp-dev-tools.quickAdd.jsonToCsharp.useReadOnlyLists` | `false` | Use `IReadOnlyList<T>` instead of `List<T>` for JSON arrays. |
| `csharp-dev-tools.quickAdd.jsonToCsharp.generateSeparateFiles` | `true` | Place nested classes in separate `.cs` files rather than a single file. |

:::tip[Using System.Text.Json?]
If your project uses `System.Text.Json` (the default in modern .NET) instead of `Newtonsoft.Json`, turn off **Add JsonProperty Attributes** and enable **Use JsonPropertyName (.NET Core)** so generated files compile cleanly without requiring the `Newtonsoft.Json` NuGet package.
:::

## Troubleshooting

- **JSON was treated as a regular filename**: Make sure the JSON starts with `{` and contains a matching `}` (with optional folder prefix ending in `/` before `{`).
- **Unexpected `Newtonsoft.Json` compiler error**: Disable `csharp-dev-tools.quickAdd.jsonToCsharp.addJsonPropertyAttributes` and enable `csharp-dev-tools.quickAdd.jsonToCsharp.useJsonPropertyName`, or install `Newtonsoft.Json` via the [NuGet Package Manager](/csharp/nuget-management/).
- **Missing or `object` property types**: Provide representative non-null sample values in your JSON payload so the converter can infer exact types.

## Related Pages

- [Quick Add New File (`Shift+F2`)](/csharp/file-templates/quick-add/) — Create regular files and folders from the same prompt.
- [Automatic Namespace Detection](/csharp/file-templates/namespace-detection/) — Control how namespaces are generated for new classes.
