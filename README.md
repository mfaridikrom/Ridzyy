# ⚡ Portofolio Network Engineer — M Farid Ikrom

Website portofolio pribadi bertema **Dark Minimalist & Metallic Silver** untuk **M Farid Ikrom**, mahasiswa S1 Ilmu Komputer di **Universitas Bumigora**, Mataram, dengan fokus bidang **Network Engineer (Jaringan Komputer)**.

Dibangun dengan **100% Vanilla HTML5, CSS3, dan JavaScript murni** tanpa framework, tanpa build step, dan siap di-hosting langsung di **GitHub Pages**.

---

## 🎨 Karakter Desain & Palet Warna

- **Palet Warna Monokrom Gelap & Perak**:
  - `--bg: #12151B` (Latar utama gelap)
  - `--bg-elev: #1B1F27` (Latar panel kaca elevasi 1)
  - `--bg-elev-2: #232833` (Latar panel elevasi 2 / tile tools)
  - `--border: rgba(255,255,255,0.08)` (Border halus)
  - `--border-strong: rgba(255,255,255,0.18)` (Border highlight)
  - `--text: #E8EAEE` (Teks utama bersih)
  - `--muted: #9AA0AB` (Teks sekunder)
  - `--silver-gradient: linear-gradient(135deg, #FFFFFF 0%, #C9CDD4 45%, #8A909B 100%)` (Aksen metalik perak)
- **Tipografi Kontras Tinggi**:
  - `Bebas Neue` untuk headline raksasa bertekstur perak metalik (`background-clip: text`).
  - `Plus Jakarta Sans` untuk teks isi, label kapital berjarak (*wide letter-spacing*), dan angka statistik tipis berukuran besar.
- **Glassmorphism Elegan**:
  - Panel kaca semi-transparan dengan `backdrop-filter: blur(16px)` dan sudut membulat 14–20px.
- **Toggle Mode Terang**:
  - Tersedia tombol toggle di pojok kanan atas untuk beralih ke mode terang (latar `#F2F3F5`, panel putih, teks gelap), dengan status tersimpan di `localStorage`.

---

## 🎬 15 Sistem Animasi Terintegrasi (60fps)

1. **Preloader Singkat (Maks 1.1s)**: Monogram "MFI" terlukis dengan garis perak sebelum tirai terangkat membuka halaman.
2. **Masked Headline Reveal & Shimmer**: Tulisan raksasa "NETWORK ENGINEER" terungkap dari bawah dalam mask, disusul sapuan kilau (*shimmer*) perak halus.
3. **Hero Photo Parallax & Arc**: Foto potret fade-in zoom-out dengan parallax mouse/scroll, garis busur tipis berputar, dan bintang kecil berkedip.
4. **Canvas Jaringan Node**: Latar belakang interaktif berupa titik node dan garis topologi perak yang melayang dan terhubung secara dinamis.
5. **Cursor Spotlight Glow**: Lingkaran cahaya perak lembut yang mengikuti posisi kursor (hanya pada perangkat desktop).
6. **Magnetic Button**: Tombol utama tertarik secara elastis ke arah kursor saat didekati, dilengkapi kilau sapuan saat hover.
7. **Project Cards 3D Tilt**: Kartu karya kaca miring secara 3D mengikuti kursor, gambar zoom halus, dan tombol panah berputar 45° sambil terisi perak.
8. **Scroll Reveal & Title Lines**: Elemen naik bertahap (*staggered fade-up*) saat di-scroll, dan garis judul section memanjang dari sisi kiri.
9. **Statistics Count-Up**: Angka statistik berhitung naik secara halus dengan kurva *cubic easing*.
10. **Horizontal Workflow Progress**: Garis putus-putus penghubung antar-langkah tergambar seiring scroll, dan bubble nomor menyala bergantian.
11. **Tools Tiles Hover Glow**: Tile software & hardware terangkat 4px dengan pendaran perak saat disentuh kursor.
12. **Scroll Progress Bar**: Garis indikator perak di puncak layar yang memanjang 0% hingga 100% mengikuti scroll halaman.
13. **Navbar Dynamic Glass & Scrollspy**: Navbar transparan di posisi atas dan berubah menjadi panel kaca buram saat di-scroll, dengan indikator aktif yang mengikuti section.
14. **CTA Banner Animated Gradient**: Gradasi metalik bergerak pelan (*infinite animated gradient*) pada sisi kiri banner ajakan.
15. **Native Smooth Scroll**: Navigasi halaman yang mulus dan bebas lag tanpa *scroll-jacking*.

> **Catatan Aksesibilitas**: Sistem menghormati preferensi `@media (prefers-reduced-motion: reduce)`. Jika pengguna menyalakan opsi kurangi gerakan di sistem operasi mereka, semua animasi berat otomatis dinonaktifkan dan konten langsung ditampilkan.

---

## 📁 Struktur File Proyek

```text
Ridzyy/
├── index.html                   # Halaman portofolio utama (Semantic HTML5)
├── css/
│   └── style.css                # Variabel warna perak, layout kaca, clamp(), animasi
├── js/
│   └── main.js                  # Canvas node, preloader, count-up, tilt 3D, magnetik
├── assets/
│   └── images/
│       ├── favicon.svg          # Favicon monogram MFI
│       ├── profile.png          # Foto cutout transparan (dengan fade bawah)
│       ├── profile-cutout.svg   # Fallback ilustrasi vektor potret
│       ├── topology-1.svg       # Diagram simulasi jaringan kampus (Packet Tracer)
│       ├── topology-2.svg       # Diagram konfigurasi MikroTik & Firewall
│       └── topology-3.svg       # Blueprint subnetting VLSM & dokumentasi IP
└── README.md                    # Dokumentasi lengkap & panduan kustomisasi
```

---

## 🚀 Cara Menjalankan Secara Lokal

Website ini **100% statis** dan tidak memerlukan instalasi backend:

1. **Buka Langsung di Browser**:
   - Di File Explorer, buka folder `D:\Ridzyy`, lalu klik dua kali pada file `index.html`.
2. **Via Live Server (VS Code)**:
   - Klik kanan file `index.html` → pilih **"Open with Live Server"**.

---

## ✏️ Panduan Kustomisasi Data Asli (Daftar TODO)

Semua bagian yang perlu kamu sesuaikan dengan data aslimu telah ditandai dengan komentar `<!-- TODO: ... -->` di dalam [index.html](file:///D:/Ridzyy/index.html):

### 1. Mengganti Foto Profil Hero (Baris ~110)
- Simpan foto potret kamu berlatar transparan (cutout PNG) di `assets/images/profile.png`.
- Kamu bisa menghapus background foto secara gratis menggunakan tools seperti [remove.bg](https://www.remove.bg).

### 2. Tautan File CV (Baris ~98)
- Simpan file CV dalam format PDF di folder `assets/` (misalnya: `assets/CV_M_Farid_Ikrom.pdf`).
- Ubah baris:
  ```html
  <a href="assets/CV_M_Farid_Ikrom.pdf" download class="link-download-cv">
  ```

### 3. Angka Statistik (Baris ~135 – 175)
Cari elemen `.stat-num-value` dan ubah atribut `data-target`:
```html
<span class="stat-num-value" data-target="5">0</span>  <!-- Semester kamu -->
<span class="stat-num-value" data-target="12">0</span> <!-- Jumlah lab/simulasi -->
<span class="stat-num-value" data-target="8">0</span>  <!-- Jumlah tools/perangkat -->
<span class="stat-num-value" data-target="1">0</span>  <!-- Sertifikat/kursus -->
```

### 4. Kartu Karya Simulasi Jaringan (Baris ~205 – 315)
Pada section `01 / KARYA PILIHAN`:
- Ganti gambar topologi `assets/images/topology-1.svg` dengan screenshot file `.pkt` (Cisco Packet Tracer) atau diagram aslimu.
- Sesuaikan judul, deskripsi, dan tag teknologi.
- Ganti tautan pada tombol panah bundar (`<a class="btn-circle-arrow" href="...">`) ke repositori GitHub atau dokumentasi Google Drive proyekmu.

### 5. Tahun Kuliah & Sertifikat (Baris ~415 – 450)
Pada section `02 / KEMAMPUAN & TOOLS`:
- Sesuaikan rentang tahun kuliah (contoh: `2023 — Sekarang`).
- Pada kartu *Pendidikan & Sertifikat*, sesuaikan nama kursus/pelatihan jaringan yang pernah kamu ikuti (Dicoding, Cisco Networking Academy, Coursera, dll) atau hapus baris kedua jika belum ada.

### 6. Tautan Kontak & Media Sosial (Baris ~530 – 625)
Pada section `KONTAK` dan `FOOTER`:
- **Email**: Ganti `href="mailto:mfarid.ikrom@example.com"` dengan email aslimu.
- **WhatsApp**: Ganti nomor pada `https://wa.me/6281234567890` (gunakan kode negara `62`, contoh: `6281907xxxxxx`).
- **GitHub**: Ganti `https://github.com/username` dengan username akun GitHub kamu.
- **LinkedIn**: Ganti tautan profil LinkedIn kamu.
- **Instagram**: Ganti tautan akun Instagram kamu.

---

## 🎨 Mengubah Variabel Warna (CSS Variables)

Jika ingin menyesuaikan nuansa warna monokrom atau perak, cukup edit variabel di awal file `css/style.css`:

```css
:root {
  --bg: #12151B;             /* Latar utama */
  --bg-elev: #1B1F27;        /* Panel kartu kaca */
  --border: rgba(255,255,255,0.08);
  --silver-gradient: linear-gradient(135deg, #FFFFFF 0%, #C9CDD4 45%, #8A909B 100%);
}
```

---

## 🌐 Langkah-Langkah Deploy ke GitHub Pages

Karena proyek ini 100% statis dengan path relatif, kamu bisa langsung mempublikasikannya secara gratis di GitHub Pages:

1. **Buat Repository di GitHub**:
   - Buka [github.com/new](https://github.com/new).
   - Beri nama repository (misalnya: `ridzyy-portfolio` atau `network-portfolio`).
   - Pilih visibilitas **Public**, jangan centang opsi inisialisasi README.
2. **Push File dari Komputer**:
   Buka terminal di folder `D:\Ridzyy`, lalu jalankan:
   ```bash
   git init
   git add .
   git commit -m "feat: rebuild total portofolio network engineer dark minimalist silver"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPO_NAME.git
   git push -u origin main
   ```
3. **Aktifkan GitHub Pages**:
   - Masuk ke tab **Settings** di repository GitHub kamu.
   - Di menu sebelah kiri, klik **Pages**.
   - Pada **Build and deployment** > **Source**, pilih **Deploy from a branch**.
   - Branch: pilih **main** dan folder **/(root)**.
   - Klik **Save**. Dalam 1–2 menit, portofolio kamu akan online di:
     `https://USERNAME.github.io/REPO_NAME/`

---
*Dibuat untuk M Farid Ikrom — Mahasiswa S1 Ilmu Komputer, Universitas Bumigora.*
