# Crimson Atelier Demo

Standalone marketing demo untuk `crimson-atelier@1.0.0` milik CheatTech.

Folder ini aman dijadikan repository Vercel tersendiri karena tidak memakai Firebase, database, API route, environment variable, analytics, autentikasi, atau data customer. Runtime production customer tetap berada di registry CheatTech.

Portrait pengguna sebaiknya memakai PNG atau WebP transparan yang background-nya sudah dihapus sebelum upload. Template hanya menempatkan cutout tersebut di atas panel burgundy; tidak ada proses background removal di browser maupun server demo.

## Local preview

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Deploy ke Vercel

1. Buat repository Git khusus dari folder ini.
2. Push ke GitHub/GitLab/Bitbucket.
3. Import repository tersebut di Vercel.
4. Framework preset: **Next.js**.
5. Build command: `npm run build`.
6. Tidak ada environment variable yang perlu diisi.

Atau gunakan Vercel CLI dari folder ini:

```bash
npx vercel
```

## Sinkronisasi dari CheatTech

CheatTech adalah source of truth. Setelah renderer atau default content berubah, jalankan dari folder ini sebelum commit ulang:

```bash
npm run sync:template
npm run typecheck
npm run build
```

Script sinkronisasi hanya dipakai saat kedua sibling folder tersedia secara lokal. Hasil sinkronisasi sudah disimpan di repository sehingga Vercel tidak membutuhkan folder CheatTech saat build.
