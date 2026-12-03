# AGENTS.md — Panduan Agent untuk Proyek hanifisty-portfolio

Dokumen ini dibaca otomatis oleh opencode (dan agent lain yang mendukung AGENTS.md). Isinya aturan kerja proyek, dengan fokus pada **review UI & konsistensi**, **aksesibilitas**, dan **scaffold komponen/halaman**.

**Sumber kebenaran desain:** [`DESIGN.md`](./DESIGN.md) — baca sebelum mengubah UI.
**Sumber kebenaran produk:** `PRD.md`.

---

## 1. Konteks Proyek

- **Produk:** website portofolio personal `hanifisty` (DevOps & IT Support).
- **Stack:** Next.js 16 App Router, React 19, TypeScript strict, Tailwind CSS v4, lucide-react, react-icons.
- **Bahasa UI default:** Indonesia (`DEFAULT_LOCALE = "id"`); kamus EN tersedia.
- **Tema default:** gelap; toggle disimpan di `localStorage.theme`; kelas `.dark` pada `<html>`.
- **Konten:** data pribadi/skill di `src/config/site.ts`; proyek MDX di `src/content/projects/*.mdx`; teks UI di `src/lib/i18n/{id,en}.ts`.
- **Deploy:** manual (Docker + Caddy di VPS / Vercel). Jangan menyentuh `Dockerfile`, `docker-compose.yml`, `Caddyfile`, `DEPLOY.md` kecuali diminta.

### Perintah verifikasi

```bash
npm run dev        # pengembangan
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
npm run build      # build produksi
```

Setelah setiap perubahan kode, jalankan minimal `npm run lint` dan `npm run typecheck`. Jika menyentuh halaman/routing, jalankan juga `npm run build`.

---

## 2. Aturan Wajib Saat Mengubah UI

1. **Baca `DESIGN.md`** dan patuhi token yang ada.
2. **Jangan hard-code warna.** Gunakan token: `bg-background`, `bg-surface`, `bg-surface-muted`, `text-foreground`, `text-muted-foreground`, `border-border`, `text-accent`, `bg-accent-soft`, `hover:bg-accent-hover`. Hex hanya boleh di `globals.css`.
3. **Satu aksen biru.** Jangan menambah warna aksen baru. Warna semantik hanya hijau/merah/amber untuk status.
4. **Gunakan primitif yang ada** sebelum membuat baru:
   - `Card`, `Input`, `Textarea`, `Skeleton` dari `src/components/ui/primitives.tsx`
   - `Button` / `buttonVariants` dari `src/components/ui/button.tsx`
   - `Badge` dari `src/components/ui/badge.tsx`
   - `cn()` dari `src/lib/utils.ts`
5. **Tipografi mengikuti skala DESIGN.md:** H1 `text-3xl sm:text-4xl font-bold tracking-tight`, section H2 `text-2xl sm:text-3xl font-semibold tracking-tight`, body `text-sm sm:text-base leading-relaxed text-muted-foreground`, eyebrow `text-xs font-semibold uppercase tracking-wider text-accent`.
6. **Kartu:** `rounded-xl border border-border bg-surface`, tanpa shadow; hover hanya untuk elemen interaktif (`hover:border-accent/50`, `hover:-translate-y-0.5`).
7. **Radius:** tombol/input `rounded-lg`, card/gambar `rounded-xl`, bingkai avatar `rounded-2xl`, badge `rounded-md`, pill `rounded-full`.
8. **Gambar:** selalu `next/image` dengan `width`/`height`; `priority` hanya untuk gambar utama/hero; thumbnail proyek rasio 16:9 `object-cover`.
9. **Ikon:** UI pakai `lucide-react`; ikon brand pakai `react-icons/fa6`. Ikon dekoratif diberi `aria-hidden="true"`.
10. **Layout:** container `max-w-6xl` (halaman umum), `max-w-5xl` (About/Contact), `max-w-4xl` (artikel proyek); padding `px-4 py-12 sm:px-6 sm:py-16`; jarak section `space-y-16`/`space-y-20`.
11. **Responsif:** mobile-first; grid 1 → `sm:grid-cols-2` → `lg:grid-cols-3`; tidak boleh horizontal scroll di 320px.
12. **Jangan menambah dependency** tanpa alasan kuat; gunakan yang sudah terpasang.

---

## 3. Checklist Aksesibilitas (wajib untuk setiap UI baru)

- [ ] Target sentuh minimal **44×44 px** (`min-h-[44px]`, tombol ikon `h-11 w-11`).
- [ ] Fokus keyboard terlihat — gunakan `focus-visible:ring-2 focus-visible:ring-accent` atau outline global; jangan hapus outline tanpa pengganti.
- [ ] Satu H1 per halaman; heading berurutan (H1 → H2 → H3).
- [ ] Semua tombol ikon punya `aria-label`; nav aktif memakai `aria-current="page"`.
- [ ] Menu mobile: `aria-expanded`, `aria-controls`, tutup dengan `Escape`.
- [ ] Gambar konten punya `alt` deskriptif; gambar dekoratif `alt=""` + `aria-hidden`.
- [ ] Form: `<label htmlFor>` untuk setiap field; pesan status `role="status" aria-live="polite"`.
- [ ] Link eksternal: `target="_blank" rel="noopener noreferrer"`.
- [ ] Hormati `prefers-reduced-motion` — animasi baru harus punya fallback (contoh: `Reveal`, `ScrambleText`).
- [ ] Kontras teks memenuhi WCAG AA di tema terang **dan** gelap.

---

## 4. Alur Review UI & Konsistensi

Saat diminta mereview UI, lakukan berurutan:

1. **Token & warna** — cari hex/`rgb()` hard-code di komponen; pastikan memakai token. Cek mode terang dan gelap.
2. **Tipografi** — cocokkan skala heading/body dengan DESIGN.md; tidak ada heading lompat level.
3. **Spacing & radius** — konsisten dengan container, padding, gap, dan radius yang ditetapkan.
4. **Komponen** — pastikan memakai primitif yang ada, bukan duplikasi gaya.
5. **State** — setiap data dinamis punya loading (skeleton/spinner), empty, dan error/fallback. Widget GitHub memakai `null` saat tidak tersedia.
6. **Interaksi** — hover/focus/active konsisten; animasi tidak berlebihan; tidak ada animasi loop dekoratif.
7. **Responsif** — uji mental di 320px, 768px, 1024px; grid dan teks tidak pecah.
8. **Aksesibilitas** — jalankan checklist Bagian 3.
9. **i18n** — tidak ada teks UI hard-code; semua lewat kamus.
10. **Verifikasi** — `npm run lint`, `npm run typecheck`, lalu `npm run build` bila perlu.

**Format laporan review:** daftar temuan per file dengan level `[P0]` (merusak/aksesibilitas), `[P1]` (inkonsistensi desain), `[P2]` (polish), disertai lokasi baris dan saran perbaikan. Jangan menulis ulang file tanpa diminta.

---

## 5. Alur Scaffold Komponen/Halaman Baru

### Komponen
1. Tentukan tipe: server component (default) atau client (`"use client"` hanya jika butuh state/effect/event).
2. Letakkan di `src/components/` dengan nama `kebab-case.tsx`; primitif UI di `src/components/ui/`.
3. Gunakan `Card`/`Button`/`Badge` yang ada; props bertipe eksplisit.
4. Tambahkan teks lewat props kamus (`Dictionary[...]`), bukan hard-code.
5. Tambahkan state loading/empty/error bila memuat data.
6. Pastikan `min-h-[44px]`, focus ring, dan `aria-*` sesuai checklist.

### Halaman
1. Buat folder di `src/app/<route>/page.tsx` (App Router).
2. Ekspor `metadata` (title, description, `alternates.canonical`).
3. Bungkus konten dengan container dan spacing standar.
4. Tambahkan entri navigasi di `src/lib/i18n/id.ts` + `en.ts` dan `src/lib/i18n/types.ts` jika perlu menu baru.
5. Jika halaman proyek: hormati `siteConfig.features.showProjects` (gunakan `notFound()` saat nonaktif).
6. Verifikasi build dan metadata.

### Teks / i18n
- Jangan menulis teks UI langsung di JSX. Tambahkan key ke `src/lib/i18n/id.ts` dan `src/lib/i18n/en.ts`, lalu perbarui `types.ts`.
- Teks panjang (bio, pengalaman) tetap di `src/config/site.ts` dalam bentuk `{ id, en }`.
- Proyek baru: MDX di `src/content/projects/` sesuai schema `src/lib/projects.ts`; thumbnail 16:9 di `public/images/projects/`.

---

## 6. Larangan

- ❌ Menambah warna aksen/tema baru di luar token.
- ❌ Hard-code teks Indonesia/Inggris di komponen.
- ❌ Menghapus honeypot, validasi, atau rate limit form kontak.
- ❌ Menampilkan API key/secret di client (`NEXT_PUBLIC_*` untuk secret).
- ❌ Mengganti `next/image` dengan `<img>`.
- ❌ Menghapus skip link, focus style, atau atribut ARIA yang sudah ada.
- ❌ Menambah animasi loop/autoplay atau shadow/gradient tebal di luar pola yang ada.
- ❌ Mengubah konfigurasi deploy tanpa diminta.

---

## 7. Definition of Done Perubahan UI

- [ ] Sesuai DESIGN.md (token, tipografi, spacing, komponen).
- [ ] Berfungsi di tema terang dan gelap.
- [ ] Responsif 320px–1280px, tanpa horizontal scroll.
- [ ] Checklist aksesibilitas Bagian 3 terpenuhi.
- [ ] Teks melalui kamus i18n; tidak ada hard-code.
- [ ] `npm run lint` dan `npm run typecheck` lulus.
- [ ] `npm run build` lulus jika menyentuh routing/halaman.
