# Stories English Monorepo

Dokumentasi ini menjelaskan setup dan cara pakai project `stories-english` dengan arsitektur monorepo:

- `apps/web` (React + Vite + TypeScript)
- `apps/api` (Express + TypeScript)
- `packages/shared-types`
- `packages/shared-utils`

Project ini mengacu pada rules di `file.md`:
- Fokus MVP: story list, story detail, audio player, vocabulary interaction
- Tanpa quiz/gamification kompleks
- Clean code, SOLID, separation of concern
- Penamaan file/folder kebab-case

## 1) Prasyarat

Pastikan tool berikut sudah terpasang:

- Node.js 20+ (disarankan LTS terbaru)
- pnpm 10+
- MySQL 8+
- Git

## 2) Struktur Project

```txt
stories-english/
  apps/
    web/
    api/
  packages/
    shared-types/
    shared-utils/
  file.md
  README.md
```

## 3) Setup Awal

### A. Clone / buka project

```bash
cd stories-english
```

### B. Install dependencies workspace

```bash
pnpm install
```

### C. Setup environment backend

Copy file contoh:

```bash
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
```

Isi/cek `apps/api/.env`:

```env
PORT=3001
NODE_ENV=development

DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=stories_english
```

### D. Siapkan database

1. Buat database `stories_english`
2. Jalankan migration/schema SQL (jika sudah disediakan)
3. Jalankan seed data stories (A1, A2, B1)

Jalankan script:

```bash
pnpm --filter @stories/api db:migrate
pnpm --filter @stories/api db:seed
```

## 4) Menjalankan Project

### A. Jalankan semua app dari root

```bash
pnpm dev
```
Root script akan menjalankan API (`http://localhost:3001`) dan Web (`http://localhost:5173`) secara bersamaan.

## 5) Endpoint API MVP

Base URL default: `http://localhost:3001`

- `GET /stories`
  - Mengembalikan list story yang dikelompokkan berdasarkan level (A1/A2/B1)
- `GET /stories/:id`
  - Mengembalikan detail story: content, audio URL, sentence timestamps, vocabulary
- `GET /progress/:user-id`
  - Mengembalikan progress terakhir user (returning user)
- `PUT /progress/:user-id`
  - Menyimpan/update progress baca/listen user
- `GET /health`
  - Health check server

## 6) Cara Pakai Aplikasi (Flow User)

### A. First-time user

1. Buka halaman web
2. Lihat daftar stories per level
3. Klik `Start Reading` pada salah satu story
4. Masuk ke detail story
5. Tekan play audio, baca konten sambil listening
6. Klik kata yang di-highlight untuk melihat arti dan contoh

### B. Returning user

1. Buka aplikasi
2. Sistem mengambil progress terakhir dari backend
3. User klik `Continue reading` (atau otomatis diarahkan sesuai implementasi)
4. Lanjut membaca/listening dari posisi terakhir

## 7) Standar Coding dan Arsitektur

## Penamaan

- Wajib kebab-case untuk file/folder
- Nama fungsi/variabel tetap idiomatik TypeScript (camelCase/PascalCase sesuai konteks)

## Separation of concern

- UI component presentational dipisah dari logic/data fetching
- Data fetching dan cache state di-handle oleh TanStack Query
- Form validation menggunakan Zod + React Hook Form

## API MVC

- `routes`: definisi endpoint
- `controllers`: parsing request/response HTTP
- `services`: business logic
- `repositories`: akses MySQL
- `models`: type/contract domain

## SOLID & clean code

- Single Responsibility: fungsi kecil, 1 tanggung jawab
- Open/Closed: extensible tanpa ubah besar komponen existing
- Dependency Inversion: logic bergantung pada abstraction/type, bukan implementasi konkret
- Hindari duplikasi dan fungsi panjang
- Gunakan nama yang jelas dan konsisten

## 8) Troubleshooting

## API tidak bisa konek DB

- Cek nilai `.env` di `apps/api`
- Pastikan MySQL service aktif
- Pastikan user/password punya akses ke `stories_english`

## CORS error dari web ke api

- Pastikan API mengizinkan origin web (mis. `http://localhost:5173`)
- Cek konfigurasi CORS middleware di `apps/api`

## Data stories kosong

- Pastikan migration dan seed sudah dijalankan
- Cek tabel stories/sentences/vocabulary terisi

## 9) Roadmap Lanjutan (Opsional)

- Auto-scroll konten mengikuti audio
- Save vocabulary personal list
- Spaced repetition untuk vocabulary review
- Optimasi sinkronisasi kalimat-audio agar lebih presisi

## 10) Command Referensi

Jalankan dari root `stories-english`:

```bash
pnpm dev
pnpm typecheck
pnpm build
pnpm lint
```

Khusus API database:

```bash
pnpm --filter @stories/api db:migrate
pnpm --filter @stories/api db:seed
```
