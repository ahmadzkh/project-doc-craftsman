# Universal Modular Project Docs Blueprint v2.0 (`docs/`)

Standardized repository documentation hierarchy that stays portable across IDEs and AI coding agents, automatically validated by `scripts/check-docs.mjs`.

## 1. Core Layout & Optional Domain Profiles

```text
[project-root]/
├── AGENTS.md                         # Single SSoT for agent engineering instructions
├── CLAUDE.md                         # Thin pointer (@AGENTS.md)
├── DESIGN.md                         # (Optional UI profile) 2-Layer YAML + Markdown tokens
├── README.md                         # Project overview & quick start
├── TASK.md                           # Canonical root task status registry
└── docs/                             # 100% lowercase-kebab-case + relative links
    ├── 00-index.md                   # Primary documentation navigation hub
    ├── 10-product/                   # Product specs & domain glossary
    │   ├── prd.md                    # Product Requirements Document
    │   └── glossary.md               # Canonical domain terminology
    ├── 20-architecture/              # Tech stack, topology, & decisions
    │   ├── 01-tech-stack.md          # Stack & runtime topology
    │   ├── 02-system-overview.md     # System diagrams & component boundaries
    │   ├── 03-data-model.md          # DB schema, ERD, & data invariants
    │   └── adr/                      # Architecture Decision Records (0001-*.md)
    │       └── readme.md             # ADR index
    ├── 30-domain/                    # Business rules, state machines, & formulas
    ├── 40-interfaces/                # Interface contracts (enable matching profiles)
    │   ├── api/                      # (Backend/Fullstack) api-overview.md & OpenAPI
    │   ├── frontend/                 # (Web/UI) component-map.md, information-arch.md, ui-standards.md
    │   ├── cli/                      # (Optional CLI/SDK) cli-reference.md
    │   └── mobile/                   # (Optional Mobile) mobile-targets.md
    ├── 50-security-quality/          # Authn/authz, security posture, test plans, & audit/
    ├── 60-operations/                # env-reference.md, deployment-runbook.md, handover.md
    ├── 70-work/tasks/                # Historical atomic ticket specs (task-01-*.md)
    ├── 90-meta/                      # doc-inventory.md & governance metadata
    └── 99-archive/                   # Frozen deprecated docs (status: archived)
```

## 2. Strict Blueprint v2.0 Rules

1. **`lowercase-kebab-case` Naming:** All tracked folders and filenames inside `docs/` must avoid spaces, uppercase letters, and underscores.
2. **100% Relative Markdown Links:** Always use `[Label](./path/to/file.md)`. Never use `[[wikilink]]` syntax in repository docs.
3. **Required YAML Frontmatter (`10-product/` through `60-operations/`):**
   ```yaml
   ---
   title: "Document Title"
   status: active
   owner: engineering
   last_verified: YYYY-MM-DD
   code_paths:
     - "src/..."
   ---
   ```
   Every path listed under `code_paths` must exist on disk.
4. **Archive & Repository Hygiene:**
   - Active docs outside `90-meta/doc-inventory.md` must not link into `99-archive/`.
   - Every Markdown file under `99-archive/` must declare `status: archived`, `replaced_by`, and an `ARCHIVED` warning banner.
   - Do not commit scratch logs, local editor state, or binary archives (such as `.zip` or `.docx`) to Git.
5. **Prose Clarity:** Keep prose direct and scannable; avoid em-dashes and redundant filler.
