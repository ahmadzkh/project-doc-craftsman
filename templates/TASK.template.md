# Task Index - [Project Name]

> **Registri Kanonik Tunggal:** File `TASK.md` di root repositori adalah satu-satunya registri status tiket aktif. Rincian atomik per tiket (opsional) disimpan pada `docs/70-work/tasks/task-xx-nama-tiket.md`.
>
> **Notasi Status:** `[ ]` Belum dimulai, `[~]` Sedang dikerjakan, `[x]` Selesai & terverifikasi, `[!]` Terblokir.
>
> **Mandatory Git Workflow:** Selesaikan verifikasi (lint, type-check, test) -> ubah status ke `[x]` -> lakukan atomic commit per task (`feat(scope): pesan (T-01)`).

---

## Sprint / Milestone 1: Fondasi & Setup Awal

- [ ] **T-01: Inisialisasi Repository & Konfigurasi Dasar**
  - Pasang `AGENTS.md` (Single SSoT), `CLAUDE.md` (`@AGENTS.md`), `.gitignore`, dan linter.
- [ ] **T-02: Setup Arsitektur, Skema Data & Blueprint v2.0**
  - Lengkapi `docs/00-index.md`, `docs/10-product/prd.md`, dan `docs/20-architecture/03-data-model.md`.
  - Validasi struktur docs dengan `scripts/check-docs.mjs`.

---

## Sprint / Milestone 2: Implementasi Fitur Inti (P1)

- [ ] **T-03: Implementasi Backend Service & API**
  - Bangun service domain, validasi input, dan test otomatis.
- [ ] **T-04: Implementasi Antarmuka Pengguna (Jika Web/Mobile)**
  - Bangun UI sesuai `DESIGN.md` dan `docs/40-interfaces/frontend/`.

---

## Sprint / Milestone 3: Verifikasi & Rilis

- [ ] **T-05: Quality Gate & Hardening**
  - Jalankan full suite test, audit keamanan, dan verifikasi runtime end-to-end.
  - Perbarui dokumen kanonik di `docs/` dan catat ADR baru di `docs/20-architecture/adr/`.
