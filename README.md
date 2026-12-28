# project-doc-craftsman

[![skills.sh](https://skills.sh/b/ahmadzkh/project-doc-craftsman)](https://skills.sh/ahmadzkh/project-doc-craftsman)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Standardized Agent Skill for generating and validating production-grade, AI-ready project documentation (**Universal Modular Project Docs Blueprint v2.0**).

Designed so both human engineers and AI coding agents (`Antigravity`, `Claude Code`, `Codex`, `OpenCode`, `Cursor`) read architecture, interface contracts, domain rules, and active task tracking without drift or broken references.

## Install via Skills CLI (`skills.sh`)

```bash
npx skills add ahmadzkh/project-doc-craftsman
```

Install globally for all compatible agents:

```bash
npx skills add ahmadzkh/project-doc-craftsman -g -y
```

## What Is Included

```text
project-doc-craftsman/
├── SKILL.md                               # Core skill workflow & Blueprint v2.0 rules
├── scripts/
│   └── check-docs.mjs                     # Zero-dependency Node.js documentation validator
└── templates/
    ├── AGENTS.template.md                 # Single SSoT operational instructions
    ├── CLAUDE.template.md                 # Thin pointer (@AGENTS.md)
    ├── DESIGN.template.md                 # 2-Layer YAML + Markdown design system
    ├── DOCS_STRUCTURE.template.md         # Modular docs/ Blueprint v2.0 hierarchy
    ├── PRD.template.md                    # Product Requirements Document template
    ├── TASK.template.md                   # Canonical root task tracker
    └── UI_UX_REFERENCES.template.md       # Curated UI/UX & motion engineering references
```

## Key Standards (Blueprint v2.0)

1. **Single SSoT + Thin Pointer (`AGENTS.md` + `CLAUDE.md`):** Keeps all agent operational rules in `AGENTS.md` and reduces `CLAUDE.md` to `@AGENTS.md` to prevent drift.
2. **Modular `docs/` Hierarchy (`10-product/` through `99-archive/`):** Clean separation between product goals, architecture ADRs, domain rules, interface contracts, security/QA, operations, and frozen archives.
3. **Zero-Dependency Validator ([scripts/check-docs.mjs](./scripts/check-docs.mjs)):** Enforces Git tracking hygiene, `lowercase-kebab-case` paths inside `docs/`, relative Markdown links (no `[[wikilink]]` syntax), required YAML frontmatter (`title`, `status`, `owner`, `last_verified`, `code_paths` verified against actual files), and archive hygiene.

## Running the Validator

```bash
node ~/.agents/skills/project-doc-craftsman/scripts/check-docs.mjs .
```

## License

[MIT](./LICENSE)
