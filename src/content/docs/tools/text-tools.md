---
title: Text Tools
description: Format JSON, sql, and XML, decode jwts and base64, test regular expressions, diff text, and generate hashes or uuids right inside VS Code.
sidebar:
  order: 4
---

Whenever you need to inspect a JWT from a failing API call, format a single-line JSON log entry, test a regular expression, or compare two config snippets, you don't need to paste production data into a random browser tool. Everything runs locally inside VS Code under **C# Dev Tools → Tools**.

![The built-in JSON Formatter webview with indentation, alphabetical property sorting, and side-by-side input/output](./img/tools-text-formatter.png)

## Formatters

Expand **Tools → Formatter** to open dedicated side-by-side formatters:

- **JSON** — Pretty-print or minify JSON, configure indentation (for example, 2 spaces, 4 spaces, or tabs), optionally sort properties alphabetically, and validate syntax. Need C# classes from a JSON payload? See [JSON to C# Conversion](/csharp/file-templates/json-to-csharp/).
- **SQL** — Clean up and indent raw SQL queries for readability.
- **XML** — Pretty-print, minify, and validate XML payloads and `.csproj` snippets.

## Text utilities

Expand **Tools → Text** for everyday string inspection and transformation:

- **Regex Tester** — Test patterns against sample text with live match highlighting and capture group inspection.
- **Text Comparer** — Paste two blocks of text side by side to spot exact line and character differences.
- **Text Analyzer & Utilities** — Convert casing (`camelCase`, `PascalCase`, `snake_case`, `kebab-case`, upper/lower), count characters/words, sort, and deduplicate lines.
- **String Escaper** — Escape or unescape strings for C#, JSON, and XML literals.

## Encoders & Decoders

Expand **Tools → Encoders / Decoders**:

- **JWT** — Paste a JSON Web Token to inspect its decoded header, payload claims, expiration timestamps, and signature details locally.
- **Base64** — Encode and decode Base64 strings cleanly.
- **URL** — Percent-encode or decode full URLs and query components.
- **HTML** — Encode and decode HTML entities (`&`, `<`, `>`, `"`, `'`).

## Generators

Expand **Tools → Generators**:

- **UUID Generator** — Generate fresh UUIDs/GUIDs on demand.
- **CRON Generator** — Build and verify CRON schedules visually.
- **Hash Generator** — Compute MD5, SHA-1, SHA-256, and SHA-512 hashes from input text.
- **Lorem Ipsum** — Generate placeholder copy for mockups and test fixtures.

## Related pages

- [Tools Overview](/csharp/tools/)
- [User Interface Tools](/csharp/tools/ui-tools/)
- [JSON to C# Conversion](/csharp/file-templates/json-to-csharp/)
