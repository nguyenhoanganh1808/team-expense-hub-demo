# Team Expense Hub

Team Expense Hub is a small TypeScript SaaS app for managing employee expenses and approval workflows.

It is intentionally sized for demos:

- readable source files
- a few tests
- realistic API and service boundaries
- enough activity to support GitHub + MCP walkthroughs

## Core Flows

- employees submit expenses
- managers review pending expenses
- finance exports approved expenses

## Project Layout

- `src/api/` request-facing handlers
- `src/services/` business logic
- `src/lib/` shared helpers and types
- `src/ui/` lightweight frontend components
- `tests/` unit-style coverage for core flows

## Commands

```bash
npm test
```

## Demo Notes

This repo is designed to support:

- listing and summarizing open pull requests
- identifying recently changed files
- reviewing a risky pull request
- posting a review comment through a GitHub MCP tool
