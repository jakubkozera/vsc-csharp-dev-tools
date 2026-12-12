---
title: GitHub Copilot Code Review
description: Run AI-powered code reviews on open pull requests using GitHub Copilot to catch bugs, async pitfalls, and quality issues early.
sidebar:
  order: 4
---

Before asking teammates for a review, run **Review with Copilot** on your pull request to catch obvious null-reference risks, undisposed resources, missing `async`/`await` best practices, and readability issues while the changes are still fresh.

## Prerequisites

- The **GitHub Copilot** extension installed with an active subscription.
- A pull request opened in C# Dev Tools (from GitHub or Azure DevOps).

## Running a review

1. Open a pull request from the **Pull Requests** view.
2. Click **Review with Copilot**.
3. Review the line-specific findings grouped by severity (**Critical**, **Warning**, **Suggestion**, **Info**).
4. Apply any improvements you agree with, commit, and request human review.

> **Keep in mind:** Copilot is great at spotting mechanical bugs, style drift, and common `.NET` pitfalls, but it does not replace human review for domain rules, architecture trade-offs, or business logic.

## Related pages

- [Source Control Overview](/csharp/source-control/)
- [GitHub Integration](/csharp/source-control/github-integration/)
- [Azure DevOps Integration](/csharp/source-control/azure-devops-integration/)
