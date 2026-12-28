# Universal Modular Project Docs Blueprint v2.0 (`docs/`)

Standar struktur dokumentasi proyek yang terukur, portabel lintas IDE/agen AI, dan tervalidasi otomatis oleh `scripts/check-docs.mjs`.

## 1. Struktur Inti (Core + Optional Profiles)

```text
[project-root]/
├── AGENTS.md                         # Single SSoT instruksi agen AI
├── CLAUDE.md                         # Thin pointer (@AGENTS.md)
├── DESIGN.md                         # (Opsional Web/Mobile) Google 2-Layer Design System
├── README.md                         # Gambaran umum proyek & quick start
├── TASK.md                           # Satu-satunya registri status tiket aktif
└── docs/                             # 100% lowercase-kebab-case + relative links
    ├── 00-index.md                   # Hub navigasi utama dokumentasi
    ├── 10-product/                   # Product specs & domain terms
    │   ├── prd.md                    # Product Requirements Document
    │   └── glossary.md               # Kamus istilah resmi proyek
    ├── 20-architecture/              # Arsitektur teknis, stack, & keputusan
    │   ├── 01-tech-stack.md          # Stack aktual & runtime topology
    │   ├── 02-system-overview.md     # Diagram sistem & batas komponen
    │   ├── 03-data-model.md          # Skema DB, ERD, & invariant data
    │   └── adr/                      # Architecture Decision Records (0001-*.md)
    │       └── readme.md             # Indeks ADR
    ├── 30-domain/                    # Aturan bisnis, state machine, & formula
    ├── 40-interfaces/                # Kontrak antarmuka (pilih profil relevan)
    │   ├── api/                      # (Backend/Fullstack) api-overview.md & OpenAPI
    │   ├── frontend/                 # (Web/ERP) component-map.md, information-arch.md, ui-standards.md
    │   ├── cli/                      # (Opsional CLI/SDK) cli-reference.md
    │   └── mobile/                   # (Opsional Mobile) mobile-targets.md
    ├── 50-security-quality/          # Auth, otorisasi, keamanan, pengujian, & audit/
    ├── 60-operations/                # env-reference.md, deployment-runbook.md, handover.md
    ├── 70-work/tasks/                # Spesifikasi atomik tiket (task-01-*.md)
    ├── 90-meta/                      # doc-inventory.md & metadata tata kelola
    └── 99-archive/                   # Dokumen usang dibekukan (status: archived)
```

## 2. Aturan Mutlak Blueprint v2.0

1. **Penamaan `lowercase-kebab-case`:** Seluruh folder dan berkas tertrack di dalam `docs/` tidak boleh mengandung spasi, huruf kapital, atau underscore.
2. **100% Relative Markdown Links:** Gunakan `[Label](./path/to/file.md)`. Dilarang menggunakan `[[wikilink]]` pada dokumen repo.
3. **YAML Frontmatter Wajib (`10-product/` sampai `60-operations/`):**
   ```yaml
   ---
   title: "Judul Dokumen"
   status: active
   owner: engineering
   last_verified: YYYY-MM-DD
   code_paths:
     - "src/..."
   ---
   ```
   Setiap path di `code_paths` harus eksis di repositori.
4. **Kebersihan Arsip & Isolasi Pribadi:**
   - Dokumen aktif di luar `90-meta/doc-inventory.md` dilarang menautkan ke `99-archive/`.
   - Setiap berkas `.md` di `99-archive/` wajib memiliki `status: archived`, `replaced_by`, dan banner `> [!CAUTION] ARCHIVED - DO NOT CITE AS SSOT`.
   - Dilarang men-track `.obsidian/`, log harian pribadi, atau biner duplikat `.zip`/`.docx` di Git.
5. **Nol Em-Dash:** Hindari tanda pisah em-dash pada prosa baru; gunakan titik atau koma.
