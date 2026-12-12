---
title: Diagrams
description: Create, edit, and version-control Excalidraw architecture and flow diagrams directly inside VS Code.
sidebar:
  order: 3
---

Architecture diagrams go stale fastest when they live in an external web app nobody remembers to update. C# Dev Tools embeds a full **Excalidraw** whiteboard right inside VS Code so you can sketch system flows, deployment topologies, and class diagrams alongside your code — and even commit them to Git with the PR that changed the architecture.

## Global vs. workspace diagrams

Expand **C# Dev Tools → Tools → Diagrams** to create or open two kinds of diagrams:

- **Workspace diagrams** — Saved as `.excalidraw` JSON files under `.vscodecsdt/Diagrams` at the workspace root. Commit this folder to source control to share diagrams with your team (or add `.vscodecsdt/Diagrams/` to `.gitignore` if you want them local-only). Existing diagrams from the legacy global path (`~/.vscode-csharp-dev-tools/diagrams/workspace/`) remain readable alongside new ones.
- **Global diagrams** — Stored in your user profile so they stay available across every workspace for personal notes and reusable templates.

## Creating and editing diagrams

1. Open **C# Dev Tools → Tools → Diagrams**.
2. Click **Create Workspace Diagram** or **Create Global Diagram** and give it a name.
3. Draw using Excalidraw's shapes, bound arrows, freehand strokes, grouping, and styling tools. Edits save automatically, and you can export to **PNG**, **SVG**, or **JSON** from the Excalidraw menu.

Right-click any diagram in the **Diagrams** tree to **Rename** or **Delete** it.

## Generating diagrams with AI agents

If you use VS Code chat agents, you can ask an agent to draw an architecture, flow, sequence, deployment, or class diagram for your codebase. The built-in `createDiagram` tool:

- Saves an editable `.excalidraw` file under `.vscodecsdt/Diagrams` and opens it immediately in the built-in editor.
- Updates the open canvas live using stable element IDs (`merge`, `replace`, or `delete`) so you can iterate without creating duplicate files.
- Embeds matching **Azure** and **Tabler** SVG icons and uses native two-way arrow bindings so connectors stay attached when you drag blocks around manually.
- Runs layout checks (label fit, overlaps, connector crossings) and inspects a rendered PNG on supported VS Code versions before finishing.

To refine an existing diagram later, mention the file name so the agent edits the same canvas instead of creating a new one.

## Offline and CJK font note

Standard Excalidraw fonts ship inside the VSIX. The extra **Xiaolai** font used for Chinese, Japanese, and Korean glyphs is downloaded on first use and cached by the browser engine. If you are completely offline, diagram editing and saving still work normally, with CJK text falling back to locally available fonts until Xiaolai can be fetched.

## Related pages

- [AI Agents & MCP Tools](/csharp/ai-agents/)
- [Tools Overview](/csharp/tools/)
