---
title: Source Control
description: review, create, and merge github and azure devops pull requests with inline comments and copilot code reviews inside vs code.
sidebar:
  order: 1
---

Switching to a browser to inspect a pull request breaks your mental model of the codebase — you lose Go to Definition, hover types, and your local search index. C# Dev Tools brings **GitHub** and **Azure DevOps** pull request management right into VS Code's **Source Control** sidebar.

![VS Code Source Control view with the Pull Requests pane integrated at the bottom](./img/source-control-view.png)

## Explore source control integrations

- **[GitHub Integration](./github-integration/)** — Connect via OAuth or Personal Access Token to browse, create, review, comment on, and merge GitHub pull requests.
- **[Azure DevOps Integration](./azure-devops-integration/)** — Manage Azure Repos pull requests, link Work Items, cast Azure DevOps review votes, and check branch policies.
- **[GitHub Copilot Code Review](./copilot-code-review/)** — Run an AI pass on any open pull request to catch bugs, async/disposal pitfalls, and readability issues before human review.

## Quick setup

1. Open the Command Palette (`Ctrl+Shift+P`) and run **Pull Request Manager: Open Connection Manager**.
2. Add a **GitHub** or **Azure DevOps** connection (OAuth is recommended so VS Code handles token refresh securely).
3. Expand the **Pull Requests** view to browse PRs assigned to you, created by you, or awaiting your review.
