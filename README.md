# project-doc-craftsman

[![skills.sh](https://skills.sh/b/ahmadzkh/project-doc-craftsman)](https://skills.sh/ahmadzkh/project-doc-craftsman)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Standardized Agent Skill for generating, structuring, and validating AI-ready project documentation (**Universal Modular Project Docs Blueprint v2.0**).

Designed so human engineers and AI coding agents (`Antigravity`, `Claude Code`, `Codex`, `OpenCode`, `Cursor`) read architecture, interface contracts, domain invariants, and task state from a verified single source of truth without drift.

## Install

```bash
npx skills add ahmadzkh/project-doc-craftsman
```

Install globally across compatible agents:

```bash
npx skills add ahmadzkh/project-doc-craftsman -g -y
```

## Package Contents

```text
project-doc-craftsman/
├── SKILL.md                               # Core workflow, rules, and validation gate
├── scripts/
│   └── check-docs.mjs                     # Zero-dependency Node.js documentation validator
└── templates/
    ├── AGENTS.template.md                 # Single SSoT engineering instructions
    ├── CLAUDE.template.md                 # Thin @AGENTS.md pointer
    ├── DESIGN.template.md                 # 2-Layer YAML + Markdown design system
    ├── DOCS_STRUCTURE.template.md         # Modular docs/ Blueprint v2.0 hierarchy
    ├── PRD.template.md                    # Product Requirements Document template
    ├── TASK.template.md                   # Canonical root task tracker
    └── UI_UX_REFERENCES.template.md       # Curated UI/UX & motion engineering references
```

## Key Capabilities

1. **Single SSoT + Thin Pointer (`AGENTS.md` + `CLAUDE.md`):** Consolidates operational rules, stack boundaries, and test commands in `AGENTS.md` while keeping `CLAUDE.md` as a minimal `@AGENTS.md` pointer.
2. **Modular `docs/` Hierarchy (`10-product/` through `99-archive/`):** Separates product specs, ADRs, domain rules, interface contracts, security/QA, operations, and frozen archives using strict `lowercase-kebab-case` paths and relative Markdown links.
3. **Zero-Dependency Validator ([scripts/check-docs.mjs](./scripts/check-docs.mjs)):** Verifies Git tracking hygiene, `lowercase-kebab-case` naming, absence of `[[wikilink]]` syntax, relative link integrity, required YAML frontmatter (`title`, `status`, `owner`, `last_verified`, and real `code_paths`), and archive banners.

## Running the Validator

```bash
node ~/.agents/skills/project-doc-craftsman/scripts/check-docs.mjs .
```

## License

[MIT](./LICENSE)
