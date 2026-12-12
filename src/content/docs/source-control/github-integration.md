---
title: GitHub Integration
description: Connect GitHub via oauth or PAT to create, review, comment on, and merge pull requests directly in VS Code.
sidebar:
  order: 2
---

Manage GitHub pull requests without leaving your editor — from creating draft PRs on your current branch to leaving line-level review comments and squashing merges.

## Connecting to GitHub

1. Press `Ctrl+Shift+P` and run **Pull Request Manager: Open Connection Manager**.
2. Click **Add Connection** and pick **GitHub**.
3. Choose an authentication method:
   - **OAuth (Recommended)** — Uses VS Code's built-in GitHub sign-in with automatic token refresh and secure credential storage.
   - **Personal Access Token (PAT)** — Generate a classic token on GitHub (`Settings → Developer settings → Personal access tokens`) with `repo` and `read:org` scopes and paste it into the connection form.

## Creating and reviewing pull requests

- **Browse queues** — Expand **Pull Requests** in the sidebar to see PRs assigned to you, created by you, or requesting your review.
- **Create a PR** — Commit and push your branch, click **Create Pull Request**, enter the title, description, base branch, reviewers, and labels (optionally checking **Create as draft**).
- **Review changes** — Open any PR to inspect changed files in unified or split diff view, leave inline or overall comments, and submit **Approve**, **Request changes**, or **Comment only**.
- **Merge** — Once checks pass and approvals are in place, merge with **Merge commit**, **Squash and merge**, or **Rebase and merge**.

## Troubleshooting

- **Authentication failed** — For OAuth, sign out and back into your GitHub account in VS Code or recreate the connection. For PATs, verify the token has not expired and still has `repo` and `read:org` scopes.
- **Cannot create PR** — Make sure your local branch has been pushed to `origin` and that the target base branch exists.

## Related pages

- [Azure DevOps Integration](/csharp/source-control/azure-devops-integration/)
- [GitHub Copilot Code Review](/csharp/source-control/copilot-code-review/)
