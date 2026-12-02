# hanifisty — Portofolio DevOps & IT Support

Website portofolio personal **hanifisty** (**DevOps & IT Support**) yang dibangun dengan **Next.js 16 (App Router)**, **React 19**, **TypeScript (strict)**, dan **Tailwind CSS v4**, siap untuk deployment manual ke **VPS (Docker + Caddy)**.

## Fitur Utama

- **Profil & Layanan**: Beranda ringkas (*Hero*, *About* singkat, kompetensi *DevOps & Infrastruktur*, *Monitoring & Keamanan*, serta *IT Support & Jaringan*) dan halaman `/about` lengkap dengan linimasa pengalaman.
- **Halaman Proyek (`/projects`) & Detail (`/projects/[slug]`)**: Berbasis file **MDX** tervalidasi `zod`. Saat belum ada file `.mdx`, beranda dan `/projects` otomatis menampilkan *empty state* yang rapi; saat proyek ditambahkan, filter teknologi dan pencarian judul langsung aktif.
- **Kontak (`/contact`)**: Form dengan validasi client/server (`zod`), proteksi *honeypot*, *rate limit* per IP (3 pesan/jam), pengiriman email via **Resend** (dengan mode simulasi saat development), serta fallback `mailto:`.
- **Tema & Aksesibilitas**: *Dark-first* dengan aksen biru dan toggle mode terang tanpa FOUC (`localStorage`), navigasi keyboard penuh, dan menghormati `prefers-reduced-motion`.
- **Widget GitHub Opsional**: Menampilkan statistik repositori, pengikut, dan total bintang melalui `/api/proxy/github` (cache 1 jam; otomatis tersembunyi bila `GITHUB_USERNAME` belum diisi).
- **SEO & Operasional**: Metadata per halaman, Open Graph, `sitemap.xml`, `robots.txt`, JSON-LD (`WebSite` & `Person`), serta endpoint `/api/health`.

## Struktur Proyek

```text
src/
├── app/                  # App Router pages, layout, SEO (sitemap/robots), & API routes
├── components/           # Komponen UI, header, footer, explorer proyek, form kontak, MDX
├── config/site.ts        # Profil, bio, email, sosial media, skills, pengalaman, feature flags
├── content/projects/     # File studi kasus proyek (*.mdx)
└── lib/
    ├── i18n/             # Kamus bahasa Indonesia (utama) & Inggris (siap diperluas)
    ├── projects.ts       # Loader & validasi schema Zod untuk MDX
    └── rate-limit.ts     # Rate limiter in-memory per IP
```

## Menjalankan Secara Lokal

1. Instal dependensi (jika belum):
   ```bash
   npm install
   ```
2. Salin file environment contoh:
   ```bash
   cp .env.example .env.local
   ```
3. Jalankan development server:
   ```bash
   npm run dev
   ```
4. Buka `http://localhost:3000`.

## Kustomisasi Konten

- **Profil, Bio, Email, Sosial Media, Pengalaman & Skills**: edit [src/config/site.ts](file:///d:/Self%20Project/hanifisty/src/config/site.ts).
  - Untuk menampilkan tautan sosial media, ubah `enabled: true` dan isi URL pada properti `href`.
  - Untuk menyembunyikan/menampilkan halaman Proyek, atur `siteConfig.features.showProjects` (`true` / `false`).
- **Bahasa**: bahasa utama adalah Indonesia (`src/lib/i18n/id.ts`). Kamus bahasa Inggris tersedia di `src/lib/i18n/en.ts` dan dapat diganti lewat `DEFAULT_LOCALE` di `src/lib/i18n/index.ts`.
- **Menambah Proyek Baru**: buat file `.mdx` di `src/content/projects/` dengan frontmatter berikut:
  ```mdx
  ---
  title: "Nama Proyek"
  summary: "Ringkasan singkat proyek (10–240 karakter)."
  year: 2026
  role: "DevOps Engineer"
  techStack:
    - "Docker"
    - "Linux"
  featured: true
  thumbnail: "/images/projects/analytics-hub.svg"
  gallery:
    - "/images/projects/analytics-hub.svg"
  demoUrl: "https://contoh-demo.com"
  repoUrl: "https://github.com/username/repo"
  order: 1
  ---

  ## Masalah
  ...
  ```

## Skrip

- `npm run dev` — menjalankan mode development
- `npm run typecheck` — validasi TypeScript (`tsc --noEmit`)
- `npm run lint` — pemeriksaan ESLint
- `npm run build` — build produksi (`output: "standalone"`)

## Deployment VPS

Lihat panduan lengkap langkah deploy, konfigurasi Caddy HTTPS, update, dan rollback di [DEPLOY.md](./DEPLOY.md).
