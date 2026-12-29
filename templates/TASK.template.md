# Task Index - [Project Name]

> **Canonical Registry:** `TASK.md` in the repository root is the single source of truth for active task state. Detailed per-ticket specs (optional) live in `docs/70-work/tasks/task-xx-slug.md`.
>
> **Status Notation:** `[ ]` Pending, `[~]` In Progress, `[x]` Done & Verified, `[!]` Blocked.
>
> **Git Workflow:** Complete verification (lint, type-check, tests) -> mark `[x]` -> create one atomic conventional commit per finished task (`feat(scope): message (T-01)`).

---

## Milestone 1: Foundation & Initial Setup

- [ ] **T-01: Repository Initialization & Core Config**
  - Set up `AGENTS.md` (Single SSoT), `CLAUDE.md` (`@AGENTS.md`), `.gitignore`, and linters.
- [ ] **T-02: Architecture, Data Model & Blueprint v2.0 Setup**
  - Populate `docs/00-index.md`, `docs/10-product/prd.md`, and `docs/20-architecture/03-data-model.md`.
  - Validate documentation structure with `scripts/check-docs.mjs`.

---

## Milestone 2: Core Feature Implementation (P1)

- [ ] **T-03: Backend Services & API**
  - Implement domain services, input validation, and automated tests.
- [ ] **T-04: User Interface (If Applicable)**
  - Build UI components aligned with `DESIGN.md` and `docs/40-interfaces/frontend/`.

---

## Milestone 3: Verification & Release

- [ ] **T-05: Quality Gate & Hardening**
  - Run full test suites, security checks, and end-to-end runtime verification.
  - Synchronize canonical docs in `docs/` and record new ADRs under `docs/20-architecture/adr/`.
