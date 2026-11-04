# 🌟 Portofolio Pribadi — M Farid Ikrom

Website portofolio pribadi modern, hangat, dan interaktif yang dibangun menggunakan **HTML5, CSS3, dan JavaScript murni (Vanilla)** tanpa dependensi build tools atau framework. Dirancang khusus untuk mahasiswa Ilmu Komputer di **Universitas Bumigora**, dengan perpaduan tema warna elegan **Burgundy & Emas**.

---

## 📁 Struktur Folder Proyek

```text
Ridzyy/
├── index.html                   # Halaman utama portofolio (semantic HTML5)
├── css/
│   └── style.css                # CSS Variables, tema Burgundy/Emas, layout, animasi, & responsive
├── js/
│   └── main.js                  # Efek ketik, dark/light theme toggle, mobile menu, scroll reveal
├── assets/
│   └── images/
│       ├── profile-placeholder.svg # Placeholder foto profil bergaya modern
│       ├── project-1.svg           # Mockup proyek EduPortal Kampus
│       ├── project-2.svg           # Mockup proyek Aplikasi TaskFlow
│       └── project-3.svg           # Mockup proyek Dashboard Mini Analytics
└── README.md                    # Dokumentasi lengkap & panduan kustomisasi
```

---

## 🚀 Cara Menjalankan Secara Lokal

Website ini **100% statis** dan tidak memerlukan instalasi Node.js, npm, atau server backend:

1. **Buka Langsung di Browser**:
   - Cukup klik dua kali (double-click) file `index.html` di File Explorer, dan website akan langsung terbuka di browser favorit kamu (Chrome, Edge, Firefox, dll).
2. **Menggunakan Ekstensi VS Code (Live Server)**:
   - Jika kamu membuka folder ini di VS Code, klik kanan `index.html` lalu pilih **"Open with Live Server"**.

---

## 🎨 Panduan Kustomisasi Konten

Semua bagian yang perlu diganti dengan data aslimu telah diberi komentar `<!-- TODO: ... -->` di file `index.html`.

### 1. Mengganti Foto Profil
1. Simpan foto profil aslimu ke dalam folder `assets/images/` (misalnya bernama `foto-farid.jpg`).
2. Buka `index.html` dan cari baris:
   ```html
   <!-- TODO: Ganti src gambar di bawah dengan foto profil aslimu -->
   <img src="assets/images/profile-placeholder.svg" alt="Foto Profil M Farid Ikrom" class="avatar-img" ...>
   ```
3. Ubah atribut `src` menjadi:
   ```html
   <img src="assets/images/foto-farid.jpg" alt="Foto Profil M Farid Ikrom" class="avatar-img" ...>
   ```

### 2. Mengubah Efek Ketik (Typing Words)
Buka file `js/main.js`, cari variabel `words` pada bagian hero typing effect:
```javascript
const words = [
  'Mahasiswa Ilmu Komputer',
  'Web Enthusiast',
  'Creative Problem Solver',
  'Front-End Explorer'
];
```
Kamu bisa menambah, menghapus, atau mengganti teks di atas sesuai minat dan keahlianmu.

### 3. Mengganti Proyek dengan Karya Asli
Pada `index.html` di dalam `<section id="proyek">`, terdapat 3 kartu proyek (`<article class="project-card">`):
- **Gambar**: Simpan screenshot proyekmu di `assets/images/` dan ubah tag `<img src="...">`.
- **Judul & Deskripsi**: Edit teks di dalam `<h3 class="project-title">` dan `<p class="project-desc">`.
- **Tag Teknologi**: Sesuaikan badge `<span class="tech-tag">HTML</span>`.
- **Link Tombol**:
  - Ganti `href="#"` pada tombol **Lihat Demo** dengan URL website proyekmu yang sudah online.
  - Ganti `href="#"` pada tombol **Kode** dengan tautan repository GitHub proyek tersebut.

### 4. Mengganti Tautan Kontak & Media Sosial
Di bagian `<section id="kontak">`:
- **Email**: Ganti `mailto:mfarid.ikrom@example.com` dengan alamat email aktifmu.
- **WhatsApp**: Ganti nomor pada `https://wa.me/6281234567890` (gunakan format kode negara tanpa tanda `+`, contoh: `6281907xxxxxx`).
- **GitHub**: Ganti `https://github.com/username` dengan username GitHub milikmu.
- **LinkedIn**: Ganti `https://linkedin.com/in/username` dengan profil LinkedIn kamu.
- **Instagram**: Ganti `https://instagram.com/username` dengan handle Instagram kamu.

---

## 🎨 Mengubah Tema Warna (CSS Variables)

Seluruh skema warna dikelola secara terpusat di awal file `css/style.css` menggunakan CSS Custom Properties:

```css
:root {
  /* Tema Utama: Burgundy & Emas */
  --bg-primary: #4A0E1C;         /* Latar utama */
  --bg-secondary: #2E0812;       /* Latar kartu / section selang-seling */
  --accent-gold: #D4AF37;        /* Aksen emas utama & tombol */
  --accent-gold-soft: #F0D98C;   /* Emas terang & gradasi */
  --accent-secondary: #7B1E34;   /* Burgundy cerah */
  --text-primary: #F5EBDD;       /* Teks krem hangat */
  --text-secondary: #D8C3B0;     /* Teks deskripsi */
}
```

Jika kamu ingin bereksperimen dengan nuansa warna lain, cukup ubah nilai HEX di atas dan seluruh tampilan website akan berganti secara otomatis dan konsisten.

---

## 🌐 Langkah-Langkah Deploy ke GitHub Pages

Karena proyek ini 100% menggunakan file statis dengan path relatif, kamu bisa langsung mempublikasikannya secara gratis melalui GitHub Pages:

### Langkah 1: Buat Repository di GitHub
1. Masuk ke akun [GitHub](https://github.com).
2. Klik tombol **New Repository**.
3. Beri nama repository (misalnya: `portofolio` atau `farid-portfolio`).
4. Atur visibilitas menjadi **Public**.
5. Jangan centang "Add a README file" (karena kita sudah punya README lokal).
6. Klik **Create repository**.

### Langkah 2: Upload / Push Kode dari Komputer
Buka terminal (PowerShell atau Git Bash) di folder `Ridzyy`, lalu jalankan perintah berikut secara berurutan:

```bash
# Inisialisasi git lokal
git init

# Tambahkan semua file
git add .

# Simpan perubahan pertama
git commit -m "feat: inisialisasi portofolio pribadi M Farid Ikrom"

# Ganti nama branch utama menjadi main
git branch -M main

# Hubungkan ke repository GitHub kamu (ganti USERNAME dan REPO_NAME)
git remote add origin https://github.com/USERNAME/REPO_NAME.git

# Unggah file ke GitHub
git push -u origin main
```

### Langkah 3: Aktifkan GitHub Pages
1. Di halaman repository GitHub kamu, buka tab **Settings** (ikon gerigi).
2. Di menu sebelah kiri, pilih bagian **Pages**.
3. Di bawah judul **Build and deployment**:
   - **Source**: Pilih **Deploy from a branch**.
   - **Branch**: Pilih **main** dan folder **/(root)**.
4. Klik tombol **Save**.
5. Tunggu 1–2 menit, lalu refresh halaman. GitHub akan memberikan tautan aktif situsmu, misalnya:
   `https://USERNAME.github.io/REPO_NAME/`

Website portofolio kamu kini sudah online dan siap dibagikan ke teman, dosen, atau recruiter! 🚀

---

## 📝 Fitur Teknis Utama

- **Zero-Dependency**: Cepat, ringan, dan tidak membutuhkan build process.
- **Theme Switcher**: Mode gelap (Burgundy/Emas) & Mode terang (Krem/Burgundy) dengan penyimpanan status di `localStorage`.
- **Responsive Mobile-First**: Tampilan optimal di smartphone (360px) hingga layar monitor widescreen (1440px+).
- **Aksesibilitas & Motion Preference**: Mendukung navigasi keyboard (`:focus-visible`) serta preferensi pengguna `@media (prefers-reduced-motion)`.
- **Micro-Interactions**: Hover lift dengan bayangan glow emas halus dan animasi navigasi aktif saat halaman di-scroll.

---
*Dibuat dengan bangga untuk M Farid Ikrom — Mahasiswa S1 Ilmu Komputer, Universitas Bumigora.*

