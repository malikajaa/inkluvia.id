# IMPLEMENTASI PROGRESS

Dokumen ini mencatat progres implementasi prototype frontend Inkluvia.id berdasarkan `PRD.md`.

## Prinsip Implementasi

- Bahasa website menggunakan Bahasa Indonesia.
- Istilah produk penting tetap dipertahankan, seperti Skill Classification, Smart Match, Trust Evidence, dan Smart Skill Pathway.
- Prototype bersifat frontend only.
- Data sementara menggunakan dummy data dan local state.
- Desain dibuat minimalis, clean, accessible, dan responsive.
- Color palette utama: Soft Blue, White, dan Navy.

## Tahap 1 - Foundation, Landing Page, dan Auth

Status: Ready for review

Yang dikerjakan:

- Setup struktur React + Vite.
- Setup Tailwind CSS.
- Membuat layout dasar website.
- Membuat landing page Inkluvia.id.
- Membuat preview konsep Smart Match Dashboard.
- Membuat halaman Login/Register dummy.
- Membuat pilihan tipe akun: Job Seeker dan Company.
- Menyiapkan navigasi responsive untuk desktop dan mobile.

Catatan:

- Form login/register belum terhubung ke backend.
- Tombol submit masih dummy dan akan diarahkan ke onboarding pada tahap berikutnya.
- Dev server aktif untuk uji coba lokal pada `http://localhost:5173`.

## Tahap 2 - Onboarding dan Skill Assessment

Status: Ready for review

Yang dikerjakan:

- Membuat QuickStart Onboarding.
- Menambahkan pilihan tujuan: ingin bekerja langsung atau ingin belajar dulu.
- Menambahkan form profil awal.
- Membuat assessment skill sederhana.
- Menampilkan hasil level skill: Basic, Intermediate, Advanced.
- Menambahkan skill gap analysis sederhana.
- Menambahkan ringkasan profil kompetensi awal.
- Menghubungkan tombol Login/Register ke alur onboarding.
- Menambahkan navigasi cepat ke Onboarding dan Assessment.

Catatan:

- Assessment menggunakan slider dummy dengan local state.
- Rumus klasifikasi mengikuti PRD: 0-40 Basic, 41-70 Intermediate, 71-100 Advanced.
- Hasil tahap ini akan menjadi basis implementasi Smart Match pada Tahap 3.

## Tahap 3 - Smart Match

Status: Ready for review

Yang dikerjakan:

- Membuat dashboard rekomendasi pekerjaan.
- Menambahkan match percentage.
- Menambahkan filter pekerjaan.
- Menambahkan aksi save dan apply dummy.
- Membuat halaman detail pekerjaan.
- Menghubungkan hasil Skill Classification ke Smart Match.
- Menambahkan dummy job data dengan kategori, lokasi, salary, level, tag, dan accessibility accommodations.
- Menambahkan halaman Job Detail dengan deskripsi, tanggung jawab, kualifikasi, dan dukungan aksesibilitas.
- Menambahkan status tersimpan dan lamaran terkirim menggunakan local state.

Catatan:

- Match percentage masih simulasi frontend berdasarkan skill, minat pekerjaan, preferensi kerja, dan level assessment.
- Filter pekerjaan tersedia untuk Semua, Remote, Hybrid, dan On-site.
- Tahap berikutnya akan mengarah ke Training Recommendation dan Career Dashboard.

## Tahap 4 - Training Recommendation dan Career Dashboard

Status: Ready for review

Yang dikerjakan:

- Membuat rekomendasi pelatihan.
- Membuat learning roadmap.
- Membuat career progress dashboard.
- Membuat income progress dan skill development tracking dummy.
- Menghubungkan Smart Match ke Training Recommendation.
- Menambahkan dummy training data dengan provider, durasi, mode, level, progress, alasan rekomendasi, dan modul.
- Menambahkan dashboard karier dengan career readiness, top match, jumlah lamaran, dan income projection.
- Menambahkan career milestones untuk menggambarkan alur perkembangan pengguna.

Catatan:

- Training progress, income projection, dan career metrics masih simulasi frontend.
- Career Dashboard memakai data dari onboarding, assessment, Smart Match, saved jobs, dan applied jobs.
- Tahap berikutnya akan mengarah ke Community dan Employer Side.

## Tahap 5 - Community dan Employer Side

Status: Ready for review

Yang dikerjakan:

- Membuat Community Page.
- Membuat forum, webinar, dan mentor consultation dummy.
- Membuat Employer Dashboard.
- Membuat Candidate List dan Candidate Detail.
- Membuat Recruitment Management dummy.
- Menambahkan aksi dummy gabung diskusi komunitas.
- Menambahkan aksi dummy pesan sesi mentor.
- Menambahkan data kandidat dengan match percentage, Trust Score, skill, Trust Evidence, dan kebutuhan akomodasi.
- Menambahkan aksi dummy shortlist kandidat dan invite interview.
- Menambahkan navigasi header untuk Community dan Employer.
- Merapikan flow Company agar setelah Login/Register langsung masuk ke Employer Dashboard.
- Mengganti placeholder Company lama dengan QuickStart Company berisi profil perusahaan, kebutuhan hiring, dan dukungan aksesibilitas.

Catatan:

- Semua aksi Community dan Employer masih menggunakan local state.
- Employer Side dibuat sebagai prototype company workflow tanpa backend.
- Company tidak lagi diarahkan ke Skill Assessment kandidat.
- Tahap berikutnya adalah Polish dan QA keseluruhan flow.

## Tahap 6 - Polish dan QA

Status: Ready for review

Yang dikerjakan:

- Mengecek responsive layout.
- Mengecek kontras dan aksesibilitas dasar.
- Merapikan copywriting dan spacing.
- Memastikan semua flow prototype mudah dicoba.
- Merapikan navigasi header agar tidak padat pada viewport tablet dan laptop kecil.
- Menambahkan state aktif pada menu navigasi.
- Menambahkan skip link ke konten utama.
- Menambahkan dukungan `prefers-reduced-motion`.
- Menghapus custom letter spacing agar typography lebih konsisten.

Catatan:

- Build production sudah digunakan sebagai verifikasi utama.
- Prototype sudah mencakup alur User Side dan Company Side sesuai MVP frontend.

## Refactor Struktur Project dan Role Separation

Status: Ready for review

Yang dikerjakan:

- Memecah `src/App.jsx` dari 2.293 baris menjadi orchestrator sekitar 366 baris.
- Memindahkan dummy data ke folder `src/data`.
- Memindahkan logic perhitungan ke folder `src/utils`.
- Memindahkan komponen reusable ke folder `src/components/common`.
- Memisahkan layout menjadi `PublicLayout`, `UserLayout`, dan `CompanyLayout`.
- Memisahkan halaman public, user, dan company ke folder `src/pages`.
- Memisahkan tampilan Job Seeker dan Company berdasarkan role aktif.
- Menghapus menu/admin company dari tampilan user disabilitas.
- Membuat Company menggunakan tampilan admin panel dengan sidebar dan navigasi khusus.

Struktur utama:

```txt
src/
  components/common/
  data/
  layouts/
  pages/company/
  pages/public/
  pages/user/
  utils/
  App.jsx
```

Validasi:

- `Job Seeker` masuk ke `UserLayout` dan hanya melihat menu user.
- `Company` masuk ke `CompanyLayout` dan hanya melihat menu admin company.
- `Company` tidak lagi diarahkan ke Skill Assessment kandidat.
- Build production sukses setelah refactor.

## Tahap 7 - Beranda, Riwayat, Subscription, dan Footer

Status: Ready for review

Yang dikerjakan:

- Membuat halaman Beranda (`BerandaPages.jsx`) sebagai landing page utama user setelah login.
- Menambahkan ringkasan kelengkapan profil dengan progress bar dan tombol aksi langsung.
- Menambahkan preview Smart Job Match (2 rekomendasi teratas) di Beranda.
- Menambahkan Skill Development Tracking (assessment score dan top job match) di Beranda.
- Menampilkan Career Milestones di Beranda.
- Menambahkan Riwayat Pendaftaran mini (filter Semua, Pelatihan, Pekerjaan) di Beranda.
- Menambahkan panel samping Beranda: Status Kompetensi, Saran Pelatihan, dan akses cepat Komunitas.
- Membuat halaman Riwayat Pendaftaran (`HistoryPage.jsx`) sebagai halaman dedicated dengan filter lengkap dan tampilan card.
- Membuat halaman Subscription (`SubscriptionPage.jsx`) dengan dua paket: Inkluvia Basic (gratis) dan Inkluvia Pro (Rp 49.000/bln).
- Menambahkan komponen `Footer.jsx` dengan branding Inkluvia.id dan copyright dinamis.
- Mengintegrasikan semua halaman baru ke `App.jsx` dengan routing: `beranda`, `history`, dan `subscription`.
- Menjadikan `beranda` sebagai view default setelah user login (menggantikan langsung ke onboarding).

Catatan:

- `BerandaPages` menjadi pusat navigasi user setelah login.
- `HistoryPage` diakses dari Beranda dan menampilkan semua job yang dilamar dan pelatihan yang diikuti.
- `SubscriptionPage` tersedia sebagai flow upgrade akun dengan dummy payment action.
- Footer digunakan di `PublicLayout` untuk tampilan konsisten halaman publik.
- Semua data masih menggunakan local state dan dummy data.

---

## Kekurangan Project (Berdasarkan Analisis & Revisi Dosen)

Berikut daftar fitur dan halaman yang belum ada atau belum lengkap berdasarkan PRD dan masukan dari dosen pembimbing.

### 1. Halaman Mitra (Belum Ada)

Belum ada halaman khusus untuk mitra platform, seperti lembaga pelatihan, UMKM, dan komunitas disabilitas.

Yang dibutuhkan:
- Halaman daftar mitra (lembaga pelatihan, perusahaan inklusif, komunitas)
- Profil singkat mitra dan jenis kerja sama
- Tombol aksi dummy: hubungi mitra atau lihat program mitra

### 2. Halaman Company Kurang Lengkap (Revisi Dosen)

Sisi company saat ini hanya mencakup Employer Dashboard, Candidate List, Candidate Detail, dan Recruitment Management. Beberapa bagian yang masih kurang:

- Belum ada halaman profil perusahaan yang bisa diedit dan ditampilkan ke publik
- Belum ada halaman posting lowongan kerja oleh company
- Belum ada halaman manajemen aksesibilitas tempat kerja yang lebih detail
- Halaman Company tidak memiliki menu navigasi yang mencerminkan fitur lengkap (hanya 4 menu saat ini)

### 3. Fitur Interview untuk User Side (Revisi Dosen)

Saat ini user hanya bisa melamar pekerjaan (apply) dan melihat statusnya sebagai "Diproses". Belum ada:

- Halaman atau notifikasi undangan interview dari company
- Halaman konfirmasi kehadiran interview (accept/reject offer interview)
- Status tracking lamaran yang lebih detail: Dilamar → Shortlist → Diundang Interview → Penawaran
- Jadwal interview dummy yang bisa dilihat user

### 4. Konten Komunitas Belum Lengkap (Revisi Dosen)

Halaman komunitas saat ini hanya menampilkan forum post, webinar, dan mentor dengan data dummy statis. Yang belum ada:

- Konten diskusi forum yang lebih nyata dan bervariasi (lebih banyak post dummy)
- Halaman detail diskusi forum (thread view)
- Jadwal webinar yang lebih lengkap dengan tombol daftar/reminder dummy
- Profil mentor yang lebih detail (pengalaman, spesialisasi, slot waktu tersedia)
- Notifikasi atau konfirmasi setelah booking sesi mentor

### 5. Halaman Trust Evidence (Belum Ada)

Salah satu core solution PRD adalah Trust Evidence, namun belum ada halaman dedicated untuk ini.

Yang dibutuhkan:
- Halaman upload portofolio dan sertifikat (dummy/simulasi)
- Tampilan skill badge yang dihasilkan dari data profil
- Visualisasi Trust Score yang lebih jelas untuk user
- Koneksi antara Trust Evidence user dengan tampilan di sisi company (Candidate Detail)

### 6. Halaman Profil User (Belum Ada)

Tidak ada halaman profil khusus yang bisa diakses user kapan saja dari navigasi.

Yang dibutuhkan:
- Menu "Profil" di navigasi user
- Halaman yang menampilkan ringkasan profil: nama, lokasi, disability, skill, minat
- Tombol edit yang mengarah ke Onboarding untuk memperbarui data
- Tampilan Trust Score dan skill badge di profil

### 7. Career Dashboard Mandiri (Kurang Lengkap)

Career Dashboard sudah sebagian ada di Beranda, namun belum ada halaman mandiri seperti yang dirancang di Tahap 4.

Yang belum ada:
- Halaman Career Dashboard tersendiri dengan data yang lebih lengkap
- Income projection tracking
- Career readiness score
- Ringkasan jumlah lamaran, pelatihan selesai, dan pencapaian

### 8. Halaman 404 / Not Found (Minor)

Belum ada halaman fallback jika pengguna mengakses view yang tidak dikenal.
