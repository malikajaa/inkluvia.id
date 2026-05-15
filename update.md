# UPDATE LOG — Inkluvia.id

Dokumen ini mencatat semua perubahan yang dilakukan untuk melengkapi kekurangan project berdasarkan analisis PRD dan revisi dosen pembimbing.

Build status setelah update: ✅ **Sukses** (839 kB, 1704 modules)

---

## 1. Halaman Mitra (Baru)

**File baru:**
- `src/data/mitra.js` — Data dummy 6 mitra platform
- `src/pages/public/MitraPage.jsx` — Halaman Mitra lengkap

**Yang ditambahkan:**
- 6 mitra dummy: Inkluvia Academy, Yayasan Karier Setara, PT Akses Digital Indonesia, Koperasi Maju Bersama, Inklusif Tech Nusantara, Studio Cerita Digital
- Pengelompokan mitra per tipe: Lembaga Pelatihan, Komunitas Disabilitas, Perusahaan Inklusif, UMKM
- Stats ringkasan (total mitra, perusahaan inklusif, lembaga pelatihan)
- Setiap mitra menampilkan: logo inisial, tipe, deskripsi, program, jenis kemitraan
- Tombol aksi: Hubungi (mailto dummy) dan Lihat Program
- Blok CTA "Ingin Menjadi Mitra" di bagian bawah halaman
- Navigasi Mitra ditambahkan di `PublicLayout` — desktop dan mobile

**Integrasi App.jsx:**
- Route `mitra` ditambahkan di public role view

---

## 2. Halaman Company Diperluas (Revisi Dosen)

**File baru:**
- `src/pages/company/CompanyExtendedPages.jsx` — Berisi `CompanyProfilePage` dan `PostJobPage`

**CompanyProfilePage:**
- Tampilan dan edit profil perusahaan: nama, lokasi, industri, mode kerja
- Edit kebutuhan hiring dengan tag selector
- Manajemen dukungan aksesibilitas (toggle chip per fitur)
- Inklusivitas Score — dihitung otomatis dari jumlah aksesibilitas yang dipilih
- Mode view dan edit dengan tombol simpan/batal

**PostJobPage:**
- Form posting lowongan: nama posisi, lokasi, mode kerja, range gaji, level, deskripsi
- Validasi: tombol posting disabled jika field wajib kosong
- Halaman sukses setelah posting berhasil dengan opsi posting lagi atau lihat kandidat

**CompanyLayout — navigasi diperbarui:**
- Menu baru: **Profil Perusahaan** (`company-profile`) dan **Posting Lowongan** (`post-job`)
- Urutan menu: Dashboard → Profil Perusahaan → Posting Lowongan → Candidate List → Recruitment → Company Setup

**Integrasi App.jsx:**
- Route `company-profile` dan `post-job` ditambahkan di company role view

---

## 3. Fitur Interview untuk User Side (Revisi Dosen)

**File baru:**
- `src/pages/user/InterviewPage.jsx`

**Yang ditambahkan:**
- Jadwal Interview: 2 undangan interview dummy (Menunggu Konfirmasi & Dikonfirmasi)
- Detail setiap jadwal: perusahaan, posisi, tanggal, waktu, tipe (Zoom/Meet), catatan aksesibilitas
- Tombol **Konfirmasi** dan **Tolak** untuk undangan yang masih menunggu
- Status tracking pipeline lamaran: **Dilamar → Shortlist → Diundang Interview → Penawaran**
- Visual pipeline dengan ikon dan progress per stage untuk setiap pekerjaan yang dilamar
- Empty state jika belum ada lamaran aktif

**UserLayout — navigasi diperbarui:**
- Menu baru: **Interview** (`interview`), **Karier** (`career-dashboard`), **Profil** (`profile`)
- Menu Riwayat dihapus dari navigasi (tetap bisa diakses dari Beranda)

**Integrasi App.jsx:**
- Route `interview` ditambahkan dengan props `appliedJobs` dan `jobs`

---

## 4. Komunitas Diperlengkapi (Revisi Dosen)

**File diperbarui:**
- `src/data/community.js` — Data diperkaya
- `src/pages/user/CommunityPage.jsx` — Komponen diperbarui + `ForumDetailPage` baru

**Data komunitas diperkaya:**
- Forum posts: dari 3 menjadi **5 post** dengan kategori beragam (Forum, Mentoring, Cerita Karier, Tips Karier)
- Setiap post kini punya array `comments` berisi balasan dummy
- Webinar: dari 2 menjadi **3 webinar** dengan tambahan field: `speakerRole`, `description`, `quota`, `registered`
- Mentor: dari 2 menjadi **3 mentor** dengan tambahan field: `organization`, `experience`, `specializations`, `slots`, `rating`

**CommunityPage diperbarui:**
- Tombol **Lihat Diskusi** di setiap forum post → membuka `ForumDetailPage`
- Webinar card menampilkan: deskripsi, nama jabatan speaker, progress bar kuota pendaftar
- Tombol **Daftar Webinar** dengan state terdaftar (✓ Terdaftar)
- Mentor card menampilkan: organisasi, rating bintang, spesialisasi, slot waktu tersedia

**ForumDetailPage (baru):**
- Halaman thread diskusi dengan judul, ringkasan, dan daftar komentar
- Komentar interaktif: form input + tombol kirim (state lokal)
- Avatar inisial user, nama, waktu komentar
- Tombol gabung/keluar diskusi tersedia

**State baru di App.jsx:**
- `registeredWebinars` — menyimpan ID webinar yang didaftarkan
- `selectedPostId` — mengontrol post forum mana yang sedang dibuka thread-nya
- `registerWebinar()` — fungsi toggle pendaftaran webinar

---

## 5. Halaman Trust Evidence (Baru)

**File baru:**
- `src/pages/user/TrustEvidencePage.jsx`

**Yang ditambahkan:**
- Visualisasi **Trust Score** dengan progress bar (dihitung dari `assessmentResult.trustSeed`)
- Manajemen **Portofolio**: list, tambah (input teks dummy), hapus
- Manajemen **Sertifikat**: list, tambah (input nama + lembaga), hapus
- **Skill Badge otomatis**: badge muncul sesuai skill yang dipilih di profil
  - Desain UI → UI Designer Badge
  - Administrasi → Admin Profesional Badge
  - Customer Service → Customer Champion Badge
  - Data Entry → Data Expert Badge
  - Copywriting → Content Creator Badge
- Panel tips Trust Evidence di sidebar
- Tombol Perbarui Skill → ke halaman Onboarding

**Integrasi App.jsx:**
- Route `trust-evidence` dengan props `profile` dan `assessmentResult`

---

## 6. Halaman Profil User (Baru)

**File baru:**
- `src/pages/user/ProfilePage.jsx`

**Yang ditambahkan:**
- Tampilan avatar inisial, nama, lokasi, preferensi kerja
- Info tambahan: tipe disabilitas dan tujuan karier
- Progress bar kelengkapan profil (25% per field terisi)
- Tombol **Edit Profil** → ke halaman Onboarding
- Tampilan **skill** (chip navy) dan **minat pekerjaan** (chip softBlue)
- Sidebar: **Trust Score** (card navy dengan angka besar), hasil assessment (skor, level, gap), dan skill badge
- Tombol "Kelola Trust Evidence" → ke `trust-evidence`
- Tombol "Ulangi Assessment" → ke `assessment`

**Navigasi:**
- Menu **Profil** ditambahkan di `UserLayout`

---

## 7. Career Dashboard Mandiri (Baru)

**File baru:**
- `src/pages/user/CareerDashboardPage.jsx`

**Yang ditambahkan:**
- **4 metric utama**: Career Readiness, Pekerjaan Dilamar, Pelatihan Diikuti, Top Match %
- **Career Readiness Score** dengan donut chart CSS (conic-gradient) + breakdown komponen (assessment, trust score, pelatihan)
- **Income Projection** dengan bar chart dummy 4 titik waktu (Bln 1 → Rp 0 hingga Bln 12 → Rp 6 jt)
- **Career Milestones** dinamis: 5 milestone dengan status done/belum berdasarkan state aktual user
- **Skill Development** dengan 3 progress bar: Assessment Score, Trust Score, Career Readiness
- **Ringkasan Aktivitas**: lamaran dikirim, pelatihan aktif, skill level, skill gap — dalam grid 2×2

**Integrasi App.jsx:**
- Route `career-dashboard` dengan props lengkap: profile, assessmentResult, appliedJobs, enrolledTrainings, jobs, trainings

---

## 8. Halaman 404 (Built-in Fallback)

Karena project ini menggunakan single-page routing berbasis `activeView` state (bukan URL routing), halaman 404 klasik tidak relevan. Penanganan view tidak dikenal sudah ditangani oleh:

- `case "beranda": default:` di `renderUserView` → fallback ke Beranda
- `case "company-dashboard": default:` di `renderCompanyView` → fallback ke Dashboard
- `return null` di App function untuk role yang tidak dikenal

---

## File yang Diubah

| File | Jenis | Keterangan |
|------|-------|------------|
| `src/data/mitra.js` | Baru | Data 6 mitra platform |
| `src/data/community.js` | Diperbarui | +2 forum post, +1 webinar, +1 mentor, data diperkaya |
| `src/pages/public/MitraPage.jsx` | Baru | Halaman Mitra lengkap |
| `src/pages/user/TrustEvidencePage.jsx` | Baru | Halaman Trust Evidence |
| `src/pages/user/ProfilePage.jsx` | Baru | Halaman Profil User |
| `src/pages/user/InterviewPage.jsx` | Baru | Halaman Interview & Status Lamaran |
| `src/pages/user/CareerDashboardPage.jsx` | Baru | Halaman Career Dashboard mandiri |
| `src/pages/user/CommunityPage.jsx` | Diperbarui | Konten lebih kaya + ForumDetailPage baru |
| `src/pages/company/CompanyExtendedPages.jsx` | Baru | CompanyProfilePage + PostJobPage |
| `src/layouts/UserLayout.jsx` | Diperbarui | +3 menu: Interview, Karier, Profil |
| `src/layouts/CompanyLayout.jsx` | Diperbarui | +2 menu: Profil Perusahaan, Posting Lowongan |
| `src/layouts/PublicLayout.jsx` | Diperbarui | +1 menu: Mitra (desktop & mobile) |
| `src/App.jsx` | Diperbarui | Import baru, state baru, 7+ route baru |

---

## Validasi Build

```
✓ 1704 modules transformed
✓ built in 8.46s
Exit code: 0
```

Semua kekurangan yang tercatat di `IMPLEMENTASI_PROGRESS.md` section **Kekurangan Project** telah diimplementasikan dan build production berhasil.
