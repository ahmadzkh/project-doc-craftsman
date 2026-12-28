---
version: alpha
name: "[Project Name] Design System"
description: "Design rules, design tokens, and UI guidelines for humans and AI coding agents."

colors:
  primary: "#2563EB"
  primary-hover: "#1D4ED8"
  primary-focus: "#3B82F6"
  on-primary: "#FFFFFF"
  secondary: "#1E293B"
  canvas: "#FFFFFF"
  surface-1: "#F8FAFC"
  surface-2: "#F1F5F9"
  ink: "#0F172A"
  ink-muted: "#64748B"
  hairline: "#E2E8F0"
  success: "#10B981"
  warning: "#F59E0B"
  error: "#EF4444"

typography:
  font-family-display: "Inter, sans-serif"
  font-family-body: "Inter, sans-serif"
  h1:
    fontFamily: "{typography.font-family-display}"
    fontSize: 2.5rem
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  h2:
    fontFamily: "{typography.font-family-display}"
    fontSize: 2.0rem
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  h3:
    fontFamily: "{typography.font-family-display}"
    fontSize: 1.5rem
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "{typography.font-family-body}"
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "{typography.font-family-body}"
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "{typography.font-family-body}"
    fontSize: 0.75rem
    fontWeight: 500
    lineHeight: 1.4

rounded:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  pill: 9999px
  full: 9999px

spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    padding: "10px 18px"
    fontWeight: 500
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  button-secondary:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "10px 18px"
    borderColor: "{colors.hairline}"
  card:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "24px"
    borderColor: "{colors.hairline}"
  text-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
  status-badge:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
---

# Design System Guidelines - [Project Name]

> **Standard:** Google DESIGN.md Specification (`google-labs-code` / `VoltAgent/awesome-design-md`).
> **Tujuan:** Menjaga konsistensi visual di seluruh halaman agar AI tidak membuat layout, warna, dan sudut acak.

---

## 1. Overview
[Jelaskan karakter visual, kepribadian merek, dan suasana antarmuka.]

- **Aksen Utama:** Biru modern `{colors.primary}` untuk elemen interaktif dan fokus.
- **Latar Belakang:** Kanvas bersih `{colors.canvas}` dengan permukaan lapis kedua `{colors.surface-1}` untuk kartu konten.
- **Konsistensi Visual:** Menggunakan token referensi di seluruh komponen agar perubahan warna cukup dilakukan di satu tempat.

---

## 2. Colors
- **Primary (`{colors.primary}`):** Tombol CTA utama, link aktif, focus ring.
- **Secondary (`{colors.secondary}`):** Teks judul sekunder atau tombol sekunder.
- **Surface Ladder:** `canvas`, `surface-1`, `surface-2`.
- **Hairline (`{colors.hairline}`):** Border pembatas halus 1px antar kontainer.

---

## 3. Typography
- **Font Display & Headline:** `{typography.font-family-display}` bobot 600-700.
- **Font Body & UI:** `{typography.font-family-body}` bobot 400.

---

## 4. Layout & Grid
- **Grid System:** 12 kolom responsif pada desktop dengan gap `{spacing.lg}` (24px).
- **Padding Kontainer:** `{spacing.lg}` (24px) desktop/tablet, `{spacing.md}` (16px) mobile.
- **Breakpoints:** Mobile `< 640px`, Tablet `640px - 1024px`, Desktop `> 1024px`.

---

## 5. Elevation & Depth
- **Elevasi Permukaan:** Utamakan border halus 1px `{colors.hairline}` atau variasi permukaan (`surface-1`).
- **Shadow Halus:** Hanya untuk elemen mengambang sementara (dropdown, modal, popover).

---

## 6. Shapes & Geometry
| Token | Nilai | Penggunaan Khusus |
| :--- | :--- | :--- |
| `{rounded.xs}` | 4px | Tag kecil, status chip, tooltip |
| `{rounded.md}` | 8px | Tombol, input teks, form fields |
| `{rounded.lg}` | 12px | Kartu konten, kontainer modular, dialog |
| `{rounded.pill}` | 9999px | Badge status, pill toggle filter |
| `{rounded.full}` | 9999px | Foto profil avatar lingkaran |

---

## 7. Components
- **`button-primary`**: Tombol aksi utama (maksimal 1 per viewport/halaman).
- **`button-secondary`**: Tombol tindakan pendukung.
- **`card`**: Permukaan dasar pengelompokan informasi dengan `{colors.surface-1}`, sudut `{rounded.lg}`, dan border 1px `{colors.hairline}`.
- **`text-input`**: Latar belakang `{colors.canvas}` dengan focus ring 2px `{colors.primary-focus}`.

---

## 8. Do's and Don'ts
### DO
- Gunakan token referensi `{colors.primary}` dan `{rounded.md}`.
- Pertahankan rasio kontras minimal 4.5:1 (WCAG AA) dan tap target minimal 44x44px.

### DON'T
- Jangan menambahkan warna baru di luar palet token tanpa memperbarui YAML di atas.
- Jangan menggunakan styling inline sembarangan atau drop shadow hitam pekat.
