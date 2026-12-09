# Planning: Inisialisasi Backend Project (Bun + ElysiaJS + Drizzle + MySQL)

## 1. Ringkasan & Tujuan
Membuat pondasi project backend baru di direktori root ini menggunakan **Bun** sebagai runtime dan package manager, **ElysiaJS** sebagai web framework, **Drizzle ORM** untuk layer database, serta **MySQL** sebagai database utama.

Dokumen ini disusun secara *high-level* sebagai panduan implementasi agar developer atau AI model dapat mengeksekusi setup dengan arsitektur yang rapi, modular, dan siap dikembangkan.

---

## 2. Tech Stack & Dependencies
- **Runtime & Package Manager:** Bun
- **Web Framework:** ElysiaJS (`elysia`) *(catatan: tertulis "lysiaJS" di brief awal)*
- **ORM & Migration Tool:** Drizzle ORM (`drizzle-orm`) & Drizzle Kit (`drizzle-kit`)
- **Database & Driver:** MySQL menggunakan driver `mysql2` (kompatibel dengan Bun & Drizzle MySQL)
- **Validation & Type Safety:** Manfaatkan built-in TypeBox validation dari ElysiaJS dan type inference dari Drizzle

---

## 3. Target Struktur Direktori (High-Level)
Struktur dibuat modular dan terpisah berdasarkan tanggung jawabnya:

```text
.
├── src/
│   ├── db/           # Koneksi database, definisi schema Drizzle, & migrasi
│   ├── routes/       # Definisi endpoint / modular Elysia plugins
│   ├── services/     # Business logic (opsional, dipisah dari route handler)
│   ├── config/       # Loader & validasi environment variables
│   └── index.ts      # Entry point aplikasi & setup server ElysiaJS
├── drizzle.config.ts # Konfigurasi Drizzle Kit untuk schema & migrasi MySQL
├── .env.example      # Template environment variables (DB credentials, PORT, dll.)
├── package.json      # Dependencies & scripts
└── tsconfig.json     # Konfigurasi TypeScript untuk Bun
```

---

## 4. Rencana Implementasi (Checklist)

### Phase 1: Inisialisasi Project & Environment
- [ ] Inisialisasi project Bun baru di folder ini (`bun init` atau setup manual `package.json` & `tsconfig.json`).
- [ ] Install core dependencies (`elysia`, `drizzle-orm`, `mysql2`) dan dev dependencies (`drizzle-kit`, `@types/bun` jika diperlukan).
- [ ] Siapkan `.env.example` dan `.gitignore` (pastikan `node_modules`, `.env`, dan output build tidak ter-commit).
- [ ] Buat modul konfigurasi sederhana untuk membaca dan memvalidasi environment variables (`DATABASE_URL` atau komponen `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, serta `PORT`).

### Phase 2: Setup Database & Drizzle (MySQL)
- [ ] Konfigurasikan koneksi pool MySQL (`mysql2/promise`) dan integrasikan dengan instance `drizzle()` dari `drizzle-orm/mysql2`.
- [ ] Buat file `drizzle.config.ts` yang mengarah ke lokasi schema dan folder output migrasi dengan dialect `mysql`.
- [ ] Definisikan minimal satu schema contoh (misalnya tabel `users` atau `items`) untuk membuktikan integrasi Drizzle & MySQL berjalan.
- [ ] Tambahkan script di `package.json` untuk workflow database (seperti `db:generate`, `db:migrate`, `db:push`, `db:studio`).

### Phase 3: Setup Server ElysiaJS & Routing Dasar
- [ ] Inisialisasi instance Elysia di `src/index.ts` dan jalankan HTTP server pada port dari env.
- [ ] Implementasikan endpoint `GET /health` yang mengecek status server sekaligus koneksi ke MySQL (mis. query ringan `SELECT 1`).
- [ ] Terapkan pola modular routing (Elysia plugin/group) dengan contoh endpoint CRUD sederhana menggunakan schema yang sudah dibuat dan validasi payload bawaan Elysia.
- [ ] Tambahkan global error handling dasar agar response error API konsisten (format JSON).

### Phase 4: Scripts, Verifikasi & Dokumentasi
- [ ] Lengkapi `package.json` dengan script standar (`dev` dengan `--watch`, `start`, `typecheck`, serta script `db:*`).
- [ ] Buat `README.md` singkat yang menjelaskan cara setup `.env`, menjalankan migrasi/push database, dan menjalankan server secara lokal.
- [ ] Verifikasi server bisa menyala tanpa error, tipe TypeScript bersih, dan koneksi/migrasi ke MySQL berfungsi sesuai ekspektasi.

---

## 5. Acceptance Criteria (Definition of Done)
1. Project dapat dijalankan dengan `bun run dev` tanpa error TypeScript maupun runtime.
2. Konfigurasi Drizzle + MySQL terbaca dengan benar dari environment variables dan `drizzle-kit` dapat melakukan `generate` / `push` ke MySQL.
3. Endpoint `/health` merespons status sehat beserta verifikasi koneksi database MySQL.
4. Minimal terdapat satu contoh alur endpoint CRUD yang terhubung ke MySQL via Drizzle dengan struktur folder yang rapi dan mudah diperluas.
5. Tersedia `.env.example` dan `README.md` agar developer lain dapat langsung menjalankan project.

---

## 6. Catatan untuk Implementer
- **Jaga tetap sederhana (KISS):** Jangan menambahkan abstraksi berlebihan (seperti repository pattern yang kompleks atau auth/Docker/CI) kecuali diminta di iterasi berikutnya.
- **Native Bun:** Gunakan API dan fitur bawaan Bun (seperti `bun --watch` dan built-in `.env` loading) sehingga tidak perlu dependency tambahan seperti `nodemon` atau `dotenv`.
- **Naming package:** Pastikan framework yang di-install adalah **`elysia`** (ElysiaJS).
