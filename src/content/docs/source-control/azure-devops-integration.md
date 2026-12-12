---
title: Azure DevOps Integration
description: Connect Azure DevOps to manage pull requests, link work items, inspect pipeline checks, and complete merges from VS Code.
sidebar:
  order: 3
---

For teams hosted on **Azure Repos**, C# Dev Tools brings pull requests, work-item linking, review votes, and pipeline status right into VS Code.

## Connecting to Azure DevOps

1. Press `Ctrl+Shift+P` and run **Pull Request Manager: Open Connection Manager**.
2. Click **Add Connection** and choose **Azure DevOps**.
3. Enter your **organization** and **project** name, then pick an authentication method:
   - **OAuth (Recommended)** — Uses VS Code's built-in Microsoft authentication with automatic token refresh.
   - **Personal Access Token (PAT)** — Create a token in Azure DevOps (`User Settings → Personal Access Tokens`) with `Code (Read, write, & manage)` and `Work Items (Read & write)` scopes.

## Managing pull requests and work items

- **Create & link work items** — Push your branch to Azure Repos, click **Create Pull Request**, pick reviewers, and search/attach related Azure Boards work items.
- **Review & vote** — Inspect file diffs, add inline thread comments, check build/pipeline status, and cast standard Azure DevOps votes (**Approve**, **Approve with suggestions**, **Wait for Author**, or **Reject**).
- **Complete with branch policies** — Complete PRs using **Merge (no fast-forward)**, **Squash commit**, **Rebase and fast-forward**, or **Semi-linear merge**, respecting configured reviewer, comment-resolution, and build validation policies.

## Troubleshooting

- **Authentication failed** — Double-check the organization and project spelling, sign out and back into your Microsoft account in VS Code (for OAuth), or confirm your PAT has not expired.
- **Merge blocked** — Check active branch policies for unresolved comment threads, missing reviewer votes, or failing pipeline checks.

## Related pages

- [GitHub Integration](/csharp/source-control/github-integration/)
- [GitHub Copilot Code Review](/csharp/source-control/copilot-code-review/)
