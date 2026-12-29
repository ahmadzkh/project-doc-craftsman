---
name: project-doc-craftsman
description: Standardized architecture and validation system for AI-ready project documentation (single-SSoT AGENTS.md, thin CLAUDE.md pointer, DESIGN.md tokens, TASK.md registry, and modular Blueprint v2.0 docs/ hierarchy with zero-dependency check-docs.mjs validator). Use when initializing repository documentation, consolidating fragmented docs into AGENTS.md and docs/, scaffolding PRD/ADR/API/design specs, or auditing Markdown links, YAML frontmatter, and code_paths synchronization.
license: MIT
---

# Project Documentation Craftsman (Blueprint v2.0)

Standardized system for generating, organizing, and validating production-grade repository documentation so both human engineers and AI coding agents read architecture, interface contracts, domain invariants, and task state without drift or broken references.

## When to Use

Activate this skill when:
1. **Bootstrapping documentation** for a new repository (`AGENTS.md`, `CLAUDE.md`, `TASK.md`, `DESIGN.md`, and `docs/`).
2. **Consolidating or refactoring** scattered Markdown files into a modular, navigable hierarchy.
3. **Auditing documentation integrity** against actual source code using `scripts/check-docs.mjs`.

Do not use this skill for inline source code comments, changelogs, or personal scratch notes outside the repository.

## Core Principles

1. **Single SSoT + Thin Pointer (`AGENTS.md` + `CLAUDE.md`):**
   - `AGENTS.md` is the sole canonical reference for engineering constraints, stack boundaries, persistence invariants, and verification commands.
   - `CLAUDE.md` contains only `@AGENTS.md` and a brief pointer note so agent configurations never diverge.
2. **Modular Separation of Concerns (`docs/`):**
   - `docs/00-index.md`: Root navigation hub for humans and AI agents.
   - `docs/10-product/`: `prd.md` (what and why) and `glossary.md` (domain terminology).
   - `docs/20-architecture/`: Tech stack, system topology, data model, and numbered `adr/` decision records (`0001-*.md`).
   - `docs/30-domain/`: Core business rules, state machines, and calculation invariants.
   - `docs/40-interfaces/`: Interface contracts tailored to the project profile (`api/`, `frontend/`, `cli/`, `mobile/`).
   - `docs/50-security-quality/`: Authn/authz, security posture, test strategy, UAT, and audit reports (`audit/`).
   - `docs/60-operations/`: Environment variables, deployment runbooks, and operational handover.
   - `docs/70-work/tasks/`: Historical per-ticket specs; active task state stays exclusively in root `TASK.md`.
   - `docs/90-meta/`: `doc-inventory.md` and governance metadata.
   - `docs/99-archive/`: Frozen historical documents (`status: archived`, `replaced_by`, and an `ARCHIVED` banner).
3. **Optional Domain Profiles:**
   - Include only subdirectories under `40-interfaces/` and `50-security-quality/` that match the repository type (**Web/UI**, **Backend API**, **CLI/SDK**, **Mobile**, or **Data/AI**). Never scaffold empty placeholder directories.
4. **Portability and Hygiene:**
   - All tracked paths inside `docs/` must be `lowercase-kebab-case` (no spaces, uppercase letters, or underscores).
   - Use **100% relative Markdown links** (`[Label](./path.md)`). Never use wiki-style `[[wikilink]]` syntax inside repository docs.
   - Keep repository docs strictly project-scoped (no personal notes, local editor state, or binary archives).
5. **Verified YAML Frontmatter (`10-product/` through `60-operations/`):**
   - Every canonical document must declare `title`, `status`, `owner`, `last_verified`, and `code_paths` pointing to real files or directories in the repository.

## Template & Script Reference

| Artifact | Template / Script |
|---|---|
| `AGENTS.md` | [templates/AGENTS.template.md](./templates/AGENTS.template.md) |
| `CLAUDE.md` | [templates/CLAUDE.template.md](./templates/CLAUDE.template.md) |
| `DESIGN.md` | [templates/DESIGN.template.md](./templates/DESIGN.template.md) |
| `docs/10-product/prd.md` | [templates/PRD.template.md](./templates/PRD.template.md) |
| `docs/` Blueprint v2.0 | [templates/DOCS_STRUCTURE.template.md](./templates/DOCS_STRUCTURE.template.md) |
| `TASK.md` | [templates/TASK.template.md](./templates/TASK.template.md) |
| UI/UX & Motion References | [templates/UI_UX_REFERENCES.template.md](./templates/UI_UX_REFERENCES.template.md) |
| Automated Validator | [scripts/check-docs.mjs](./scripts/check-docs.mjs) |

## Workflow & Completion Criteria

1. **Inspect the Codebase:** Verify actual stack, scripts, and entrypoints from `package.json`, `composer.json`, `pyproject.toml`, `go.mod`, or equivalent manifests before writing any documentation.
2. **Generate Root Files:** Create `AGENTS.md`, `CLAUDE.md` (`@AGENTS.md`), `TASK.md`, and `DESIGN.md` (when the project has a UI surface).
3. **Scaffold `docs/` Blueprint v2.0:** Create only relevant profile folders, populate `docs/00-index.md`, `docs/10-product/prd.md`, and domain/architecture docs with valid YAML frontmatter and verified `code_paths`.
4. **Run the Validator (Mandatory Gate):**
   ```bash
   node ~/.agents/skills/project-doc-craftsman/scripts/check-docs.mjs "<repo-root>"
   ```
   *(Adjust the script path if installed inside a project-local `.agents/skills/` or another agent skill directory.)*
   The task is complete only when `check-docs.mjs` exits `0` with `0 errors, 0 warnings`.
