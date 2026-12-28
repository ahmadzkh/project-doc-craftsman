---
name: project-doc-craftsman
description: Standardized system for generating and validating production-grade, AI-ready project documentation (AGENTS.md Single SSoT, thin CLAUDE.md, DESIGN.md, TASK.md, and Blueprint v2.0 docs/ hierarchy with check-docs.mjs validator).
---

# Project Documentation Craftsman (Blueprint v2.0)

## 1. Overview & Purpose

Skill ini menetapkan standar baku dokumentasi proyek (**Universal Modular Project Docs Blueprint v2.0**) agar pengembang manusia dan agen AI dapat membaca arsitektur, kontrak antarmuka, aturan domain, dan status pekerjaan tanpa drift atau halusinasi.

## 2. Trigger Conditions

Aktifkan skill ini secara otomatis ketika:
1. Menginisiasi proyek baru atau menata ulang dokumentasi proyek (`"setup dokumentasi"`, `"buat AGENTS.md"`, `"buat PRD"`, `"buat DESIGN.md"`, `"buat TASK.md"`).
2. Memvalidasi integritas dokumentasi terhadap kode dengan `scripts/check-docs.mjs`.

## 3. Core Principles (Blueprint v2.0)

1. **Single SSoT + Thin Pointer (`AGENTS.md` + `CLAUDE.md`):**
   - `AGENTS.md` adalah satu-satunya sumber kebenaran instruksi operasional, stack, arsitektur, dan perintah verifikasi.
   - `CLAUDE.md` cukup berisi `@AGENTS.md` (thin pointer anti-drift) tanpa duplikasi teks panjang.
2. **Pemisahan Tanggung Jawab Modular (`docs/`):**
   - `docs/00-index.md` : Hub navigasi utama untuk manusia dan agen AI.
   - `docs/10-product/` : `prd.md` (WHAT & WHY) dan `glossary.md` (kamus domain).
   - `docs/20-architecture/` : Tech stack, system overview, data model, serta `adr/` (Architecture Decision Records bernomor 4 digit `0001-...md`).
   - `docs/30-domain/` : Aturan bisnis inti, state machine, dan formula domain.
   - `docs/40-interfaces/` : Kontrak API (`api/`), spesifikasi antarmuka (`frontend/`), CLI, atau SDK sesuai profil proyek.
   - `docs/50-security-quality/` : Autentikasi, otorisasi, keamanan, skenario uji, UAT, dan laporan audit (`audit/`).
   - `docs/60-operations/` : Referensi environment, deployment runbook, dan handover.
   - `docs/70-work/tasks/` : Spesifikasi atomik historis per tiket (sementara registri status tunggal berada di root `TASK.md`).
   - `docs/90-meta/` : `doc-inventory.md` dan papan pelacakan opsional.
   - `docs/99-archive/` : Dokumen historis yang dibekukan (`status: archived`, `replaced_by`, banner `ARCHIVED`).
3. **Optional Domain Profiles:**
   - Tambahkan sub-dokumen di `40-interfaces/` dan `50-security-quality/` sesuai profil proyek: **Web/ERP** (`DESIGN.md`, `frontend/`), **Backend API** (`api/`, OpenAPI), **CLI/SDK** (`cli-reference.md`), **Mobile** (`mobile-targets.md`), atau **Data/AI** (`pipelines.md`, `evals.md`). Jangan membuat folder kosong untuk profil yang tidak dipakai.
4. **Portabilitas & Hygienes:**
   - Seluruh folder dan berkas tertrack di `docs/` wajib `lowercase-kebab-case` (tanpa spasi, huruf kapital, atau underscore).
   - Gunakan **100% Relative Markdown Links** (`[Label](./path.md)`). Dilarang menyematkan `[[wikilink]]` di dalam repositori kode.
   - Dilarang menulis karakter em-dash atau menyertakan catatan pribadi/magang di dalam `docs/` repo proyek.
5. **Verified YAML Frontmatter (`10-product/` s.d. `60-operations/`):**
   - Setiap dokumen kanonik wajib memuat `title`, `status`, `owner`, `last_verified`, dan `code_paths` yang menunjuk path nyata di repositori.

## 4. Template & Validator Reference

| Artefak | Lokasi Acuan |
|---|---|
| `AGENTS.md` | `templates/AGENTS.template.md` |
| `CLAUDE.md` | `templates/CLAUDE.template.md` |
| `DESIGN.md` | `templates/DESIGN.template.md` |
| `docs/10-product/prd.md` | `templates/PRD.template.md` |
| `docs/` Blueprint v2.0 | `templates/DOCS_STRUCTURE.template.md` |
| `TASK.md` | `templates/TASK.template.md` |
| Referensi UI/UX (Opsional Web) | `templates/UI_UX_REFERENCES.template.md` |
| Validator Otomatis | `scripts/check-docs.mjs` |

## 5. Execution & Verification Workflow

1. **Eksplorasi Codebase:** Verifikasi stack, scripts, dan struktur aktual dari `package.json`, `composer.json`, `pyproject.toml`, atau `go.mod`.
2. **Generate Root Files:** Buat `AGENTS.md`, `CLAUDE.md` (`@AGENTS.md`), `TASK.md`, dan `DESIGN.md` (bila proyek memiliki antarmuka UI).
3. **Scaffold `docs/` Blueprint v2.0:** Buat folder inti + profil yang relevan, isi `docs/00-index.md`, `docs/10-product/prd.md`, dan dokumen domain/arsitektur dengan frontmatter valid dan `code_paths` nyata.
4. **Jalankan Validator (Wajib Exit 0):**
   ```bash
   # Jalankan check-docs.mjs dari direktori skill (global ~/.agents/skills/ atau project-local .agents/skills/)
   node ~/.agents/skills/project-doc-craftsman/scripts/check-docs.mjs "<repo-root>"
   ```
   *(Jika skill terpasang di lokasi agen lain atau direktori proyek lokal, arahkan ke `scripts/check-docs.mjs` di dalam folder skill tersebut).*
   Pastikan output menunjukkan `0 errors, 0 warnings` sebelum menyelesaikan tugas.
