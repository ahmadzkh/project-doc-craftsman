# Agent Instructions - [Project Name]

## 1. Required First Step

Before writing or editing code for any task:
1. Read `AGENTS.md` (this file, the single SSoT for agent instructions).
2. Inspect the relevant documentation from `docs/00-index.md`:
   - Product & Glossary: `docs/10-product/prd.md`, `docs/10-product/glossary.md`
   - Architecture & Data Model: `docs/20-architecture/`
   - Domain Rules: `docs/30-domain/`
   - Interfaces (API / UI / CLI): `docs/40-interfaces/`
   - Security & Quality: `docs/50-security-quality/`
3. Check active task status in `TASK.md` before proposing modifications.

---

## 2. Default Engineering Behaviors

- **Senior Advisor Posture:** Direct, analytical, objective. Flag technical debt and edge-case risks immediately without filler.
- **Karpathy Simplicity (YAGNI):** Minimum code required to solve the problem cleanly. No speculative abstractions.
- **Surgical Changes:** Modify only lines strictly required by the task. Preserve surrounding code and comments.

---

## 3. Work Rules & Guardrails

- Touch only files required by the current task; prefer targeted patches over full-file rewrites.
- Do not add external packages without explicit justification.
- Never insert placeholder comments (`// ... rest of code ...`) into source files.
- Do not commit or push unless explicitly requested. Never touch `.env` secrets or binary artifacts.
- **Frontend Styling (Web Projects):** Always use Tailwind CSS exclusively. Strictly never use Bootstrap.
- **Documentation Hygiene:** Keep `docs/` in `lowercase-kebab-case`, use relative Markdown links (`[Label](./path.md)`), and keep `code_paths` frontmatter synchronized.

---

## 4. Project Context, Stack & Architectural Boundaries

### System Overview
[Brief overview of what this project does, core tech stack, and primary runtime services.]

### Architectural Boundaries

| Directory | Role | Constraint |
|---|---|---|
| `[frontend-dir]/` | [UI layer] | [Communicate exclusively via API client] |
| `[backend-dir]/` | [API & domain services] | [Keep controllers thin; business logic in services] |
| `docs/` | [Blueprint v2.0 SSoT documentation] | [No scratch notes, local IDE state, or binary archives in Git] |

---

## 5. Data & Persistence Rules

- Single source of truth for runtime persistence: `[DB Name / Service]`.
- Frontend MUST NOT access databases or internal filesystem paths directly.
- Do not expose database schemas, internal stack traces, or credentials in client responses.
- Use database transactions (`DB::transaction()` / ACID) for multi-step mutations.

---

## 6. Task Tracking Protocol

All active progress is tracked in `TASK.md` (root). Atomic historical specs live in `docs/70-work/tasks/`.

1. Update status notation in `TASK.md`: `[ ]` pending, `[~]` in progress, `[x]` done & verified, `[!]` blocked.
2. Verify acceptance criteria and automated checks before marking `[x]`.
3. Create one atomic conventional commit per finished task (`feat(scope): ... (T-01)`).

---

## 7. Verification Protocol

```bash
# Backend / Core tests
[test command]

# Frontend / Type / Lint / Build
[type-check command] && [lint command] && [build command] && [unit test command]

# Documentation validator (Blueprint v2.0 - adjust path if installed project-locally)
node ~/.agents/skills/project-doc-craftsman/scripts/check-docs.mjs .
```

Clean up temporary caches after verification.

---

## 8. Response Rules

Final report MUST stay concise and structured:
1. **Changed Files:** Exact paths modified or created.
2. **Verification Result:** Exact commands executed and observed outcomes.
3. **Blockers / Next Steps:** Open questions or remaining items.
