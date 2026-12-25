# Ariyanto Sani — Portfolio

Website portfolio statis dengan Next.js App Router, TypeScript, dan Tailwind CSS. Konten dipisahkan dari UI agar pembaruan resume tidak menyentuh komponen. Website mendukung English (default) dan Bahasa Indonesia melalui toggle EN/ID di navbar.

## Menjalankan lokal

```powershell
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Verifikasi

```powershell
npm run typecheck
npm run build
```

Build menghasilkan rute statis untuk Home, About, Experience, Projects, Skills, Contact, enam detail project, 404, sitemap, dan robots.txt. Route `/sertifikat` sementara disembunyikan dan mengembalikan 404.

## Mengupdate konten

- `data/profile.ts`: nama, role, ringkasan, bio, email, LinkedIn, ketersediaan, dan aset.
- `data/experience.ts`: riwayat kerja dan pendidikan; sertifikasi dipisahkan ke `data/certifications.ts`.
- `data/certifications.ts`: data empat dokumen universitas, akademik, dan pendidikan tetap tersimpan; halaman `/sertifikat` dan seluruh tautannya disembunyikan sementara. Kursus online dan pelatihan yang tidak relevan tidak ditampilkan.
- `data/projects.ts`: project, case study, tech stack, hasil, status active/closed untuk referensi, dan link. Flag Active/Closed tidak ditampilkan lagi di UI.
- `data/english.ts`: terjemahan English untuk profil, project, pengalaman, dan kategori skill.
- `data/skills.ts`: kategori skill tanpa progress bar.
- `tailwind.config.ts` dan `app/globals.css`: design token light/dark yang terinspirasi dari `https://kentcdodds.com`—font system, palet putih/hitam/abu-abu, tombol utama hitam dengan tombol sekunder outline, spacing luas, dan tanpa gradient atau bayangan kartu yang berlebihan. Konten portfolio tetap ditulis sendiri.
- `components/ScrollAnimations.tsx`, `app/loading.tsx`, dan `components/LocalizedImage.tsx`: fade-in saat scroll, skeleton/shimmer loading, serta micro-interaction pada tombol, menu, dan formulir. Animasi tetap menghormati `prefers-reduced-motion` dan konten tetap terlihat tanpa JavaScript.

Nomor HP, alamat lengkap, dan tanggal lahir sengaja tidak ditampilkan di UI. Download CV memakai salinan exact `Ari Resume.pdf` (PDF 1) di `public/cv/Ari Resume.pdf`; isi PDF dipertahankan apa adanya.

## Sumber konten dan placeholder

- Home, About, dan Skills menggunakan positioning yang lebih general: fokus saat ini di iOS/mobile, tetapi tetap terbuka untuk teknologi dan bahasa pemrograman baru. Home dan About tetap berbasis teks tanpa foto profil; aset ilustrasi lama tidak ditampilkan.
- Screenshot case study AmarBank dan Konekzy diambil dari `Ariyanto Sani Portfolio (1).pdf`; galeri hanya memuat gambar yang dipilih untuk membatasi data pribadi sensitif. Hero detail memakai logo bila tersedia, sedangkan composite Figma dan foto QRIS mentah AmarBank dipisahkan ke `RawProjectGallery`. Gallery project dan Figma/raw AmarBank disembunyikan sementara karena app masih tersedia; screenshot resmi App Store/Google Play tetap ditampilkan, dan data serta asetnya tetap tersimpan.
- Growin dan HealthMii menggunakan screenshot resmi App Store. AmarBank menambahkan screenshot resmi App Store/Play Store pada section store terpisah dari gallery case study.
- URL resmi Growin, AmarBank, dan HealthMii disimpan di `store.links` pada `data/projects.ts`. HealthMii hanya memiliki listing App Store yang dikonfirmasi; Konekzy Mobile tidak memakai listing Weddingzy sebagai pengganti.
- `demoUrl` dan `repoUrl` di `data/projects.ts` tetap `null`; isi bila tautan demo atau repository pribadi tersedia.
- `githubUrl` di `data/profile.ts` sudah mengarah ke `https://github.com/AriyantoSani`.
- Project i2C menggunakan judul **i2C Studio**, slug `i2c-studio`, dan peran **Web Developer (Part Time)**. URL `/projects/i2c-assessment` dialihkan ke URL baru. Logo i2C tidak dipakai pada kartu; ilustrasi placeholder dari `project.image` tetap digunakan.
- Status active/closed tetap tersimpan di data, tetapi badge Active/Closed dihapus dari kartu dan detail project. Tautan App Store/Play Store tetap dapat ditampilkan.
- Domain default `https://ariyantosani.dev` dipakai untuk sitemap/OG. Setel `NEXT_PUBLIC_SITE_URL` ke custom domain production.
- Data empat sertifikat terpilih tetap tersimpan: Student Activity In Blended Learning — Copyright Registration, Dean’s List — Odd Semester 2018/2019, Best Final Project — Odd Semester 2017/2018, dan Red Hat Enterprise Linux System Administration I (RH124). Aset di `public/certificates` dan folder `Sertifikat` dikecualikan dari tracking Git pada commit ini dan dari artifact Pages; file lokal tetap dipertahankan. Halaman `/sertifikat` tetap disembunyikan dan mengembalikan 404.
- Status ketersediaan dapat disesuaikan di `data/profile.ts`.

## Lokalisasi

- Bahasa awal adalah English (`en`); toggle **EN / ID** di navbar beralih ke Bahasa Indonesia (`id`).
- Preferensi disimpan di `localStorage` dengan key `locale`, dan atribut `html lang` ikut diperbarui.
- `components/LocaleProvider.tsx` menyediakan context dan hook terjemahan; `LocalizedText` serta `LocalizedImage` digunakan pada komponen server agar prerendering tetap statis.
- Metadata awal memakai English. Terjemahan konten project dan pengalaman berada di `data/english.ts`, sedangkan teks Indonesia yang lama tetap menjadi sumber versi `id`.

## Form kontak dan analytics

Form kontak memakai FormSubmit AJAX dengan validasi, honeypot, minimum fill time, dan state loading/success/error. FormSubmit mungkin memerlukan aktivasi pertama ke alamat email. Analytics memakai Plausible tanpa cookie; domain diambil dari `NEXT_PUBLIC_SITE_URL`.

## GitHub Pages

Workflow `.github/workflows/deploy.yml` menyiapkan static export Next.js dan deploy folder `out` setiap kali ada push ke `main`. Tidak diperlukan hosting terpisah. Buka **Settings → Pages → Build and deployment → Source** dan pilih **GitHub Actions** jika belum aktif.

Website kemudian tersedia di:

```text
https://ariyantosani.github.io/my-portfolio/
```

URL `https://github.com/AriyantoSani/my-portfolio/index.html` hanya menampilkan source di GitHub, bukan website yang dirender. Workflow memakai output resmi `configure-pages` untuk `PAGES_BASE_PATH`, `NEXT_PUBLIC_BASE_PATH`, dan `NEXT_PUBLIC_SITE_URL`. Build lokal tetap memakai mode Next.js biasa; static export hanya aktif ketika `STATIC_EXPORT=true`. Artifact Pages juga menghapus `out/sertifikat`, `out/certificates`, dan CV lama agar route/aset yang belum di-upload tidak ikut dideploy, lalu menambahkan `.nojekyll` untuk aset `_next`.

## Vercel

Deploy folder ini ke Vercel jika tetap ingin menggunakan custom domain. Tambahkan environment variable:

```text
NEXT_PUBLIC_SITE_URL=https://domain-anda.example
```

Kemudian arahkan custom domain ke deployment Vercel. `app/sitemap.ts`, `app/robots.ts`, metadata per halaman, Open Graph image, dan structured data Person sudah disertakan.
