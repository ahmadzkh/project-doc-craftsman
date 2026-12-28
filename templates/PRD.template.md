---
title: "Product Requirements Document (PRD) - [Product Name]"
status: active
owner: engineering
last_verified: YYYY-MM-DD
code_paths:
  - "[src/or/app/entrypoint]"
---

# PRD - [Product Name]

Dokumen ini berada pada `docs/10-product/prd.md` dan mendefinisikan **WHAT** dan **WHY** dari sistem berdasarkan implementasi aktual atau target rilis terukur.

## 1. Problem Statement & Core Objectives

- **Background:** [Konteks masalah dan siapa yang terdampak.]
- **Core Problem:** [Masalah inti tanpa melompat ke detail implementasi.]
- **Success Metrics:**

| ID | Objective | Success Metric | Target |
| :--- | :--- | :--- | :--- |
| **G1** | [Sasaran utama] | [Metrik kuantitatif] | [Target waktu] |

## 2. Target Users / Personas

| Persona | Profil & Peran | Kebutuhan Utama | Batas Otorisasi |
| :--- | :--- | :--- | :--- |
| **[Role 1]** | [Deskripsi peran] | [Kebutuhan inti] | [Hak akses] |

## 3. Functional Requirements (FR)

> Prioritas: **P1** (Launch blocker), **P2** (Fast follow), **P3** (Nice-to-have).

| ID | Modul | Deskripsi Kebutuhan Fungsional | Prioritas |
| :--- | :--- | :--- | :---: |
| **FR-01** | [Core] | [Spesifikasi perilaku teruji] | P1 |
| **FR-02** | [Auth] | [Spesifikasi autentikasi & otorisasi] | P1 |

## 4. Non-Functional Requirements (NFR)

| ID | Dimensi | Spesifikasi & Kriteria Pengujian | Prioritas |
| :--- | :--- | :--- | :---: |
| **NFR-01** | Performa | API response p95 < 300ms | P1 |
| **NFR-02** | Keamanan | Zero secret leak, validasi server-side, RBAC/PBAC ketat | P1 |

## 5. Scope Boundaries

### In-Scope
- [Fitur inti v1.0]

### Out-of-Scope
- [Fitur yang dipisahkan atau ditunda]
