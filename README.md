# Website PCPM Colomadu

Website resmi Pimpinan Cabang Pemuda Muhammadiyah (PCPM) Kecamatan Colomadu, Kabupaten Karanganyar. Website ini dikembangkan sebagai media informasi organisasi untuk menyampaikan profil, struktur kepengurusan, berita, agenda kegiatan, serta menyediakan layanan komunikasi dengan masyarakat.

## 1. Deskripsi Proyek

Proyek ini bertujuan membangun website PCPM Colomadu sebagai sarana informasi dan publikasi kegiatan organisasi. Website dirancang agar masyarakat dapat memperoleh informasi mengenai organisasi dengan lebih mudah melalui media digital.

Pengembangan dilakukan menggunakan arsitektur frontend dan backend yang terpisah. Backend dibangun menggunakan Django dan Django REST Framework untuk mengelola data serta menyediakan layanan API yang dapat diakses oleh frontend.

## 2. Teknologi yang Digunakan

### Backend
- Python
- Django
- Django REST Framework
- SQLite
- Django CORS Headers
- Simple JWT
- drf-spectacular
- Swagger UI
- uv

### Tools Pengembangan
- Visual Studio Code
- Git
- GitHub
- PowerShell

## 3. Fitur Backend

Backend menyediakan beberapa pengelolaan data utama:

1. **Profil Organisasi** — mengelola identitas, sejarah, visi, misi, nilai dasar, tujuan, alamat, dan kontak organisasi.
2. **Bidang** — mengelola data bidang dalam struktur organisasi.
3. **Anggota** — mengelola data anggota dan jabatan.
4. **Berita** — mengelola publikasi berita organisasi dengan status draft dan terbit.
5. **Agenda** — mengelola informasi kegiatan organisasi.
6. **Pesan Masuk** — menyediakan penyimpanan pesan dari pengunjung.
7. **Tautan Terkait** — mengelola tautan menuju sumber atau media terkait organisasi.

## 4. Struktur Folder Backend

```text
backend/
├── config/
│   ├── settings.py
│   ├── urls.py
│   ├── asgi.py
│   └── wsgi.py
├── organisasi/
│   ├── migrations/
│   ├── admin.py
│   ├── apps.py
│   ├── models.py
│   ├── serializers.py
│   ├── views.py
│   └── urls.py
├── manage.py
├── db.sqlite3
└── pyproject.toml
```

## 5. Instalasi dan Konfigurasi

### Persyaratan
- Python
- uv
- Git

### Clone Repository

```bash
git clone https://github.com/yesiamd/pcpm-colomadu.git
```

Masuk ke folder proyek:

```bash
cd pcm-colomadu
```

Masuk ke folder backend:

```bash
cd backend
```

### Instalasi Dependensi

```bash
uv sync
```

Jika dependensi belum tercatat lengkap dalam file konfigurasi proyek, pastikan paket yang diperlukan sudah ditambahkan.

### Migrasi Database

```bash
uv run python manage.py migrate
```

### Membuat Akun Administrator

```bash
uv run python manage.py createsuperuser
```

Ikuti instruksi terminal untuk membuat username, email, dan password administrator.

## 6. Menjalankan Backend

Jalankan perintah:

```bash
uv run python manage.py runserver
```

Backend berjalan secara lokal pada:

```text
http://127.0.0.1:8000/
```

## 7. Dokumentasi API

Dokumentasi API menggunakan Swagger UI.

Alamat Swagger:

```text
http://127.0.0.1:8000/api/docs/
```

Schema API:

```text
http://127.0.0.1:8000/api/schema/
```

### Daftar Endpoint

| Endpoint | Metode | Keterangan |
|---|---|---|
| `/api/profil/` | GET | Data profil organisasi |
| `/api/bidang/` | GET | Data bidang organisasi |
| `/api/anggota/` | GET | Data anggota |
| `/api/berita/` | GET | Data berita terbit |
| `/api/agenda/` | GET | Data agenda kegiatan |
| `/api/pesan-masuk/` | GET, POST* | Data pesan masuk |
| `/api/tautan/` | GET | Data tautan terkait |

*Metode dan hak akses pesan masuk masih perlu disempurnakan sebelum website dipublikasikan.

## 8. Django Admin

Halaman administrator dapat diakses melalui:

```text
http://127.0.0.1:8000/admin/
```

Login menggunakan akun superuser yang telah dibuat.

Django Admin digunakan untuk mengelola data organisasi, bidang, anggota, berita, agenda, pesan masuk, dan tautan terkait.

## 9. Pengujian Backend

Pengujian dilakukan menggunakan Swagger UI dengan menjalankan endpoint GET.

Hasil pengujian awal:
- Profil: 200 OK
- Bidang: 200 OK
- Anggota: 200 OK
- Berita: 200 OK
- Agenda: 200 OK
- Pesan Masuk: 200 OK
- Tautan: 200 OK

Status 200 menunjukkan endpoint berhasil memberikan respons terhadap permintaan.

## 10. Status Pengembangan

- [x] Inisialisasi proyek Django
- [x] Instalasi dependensi backend
- [x] Konfigurasi Django
- [x] Pembuatan aplikasi organisasi
- [x] Pembuatan model database
- [x] Konfigurasi Django Admin
- [x] Pembuatan serializer
- [x] Pembuatan ViewSet
- [x] Pembuatan URL API
- [x] Integrasi dokumentasi Swagger
- [x] Pengujian awal endpoint API
- [ ] Penyempurnaan autentikasi dan hak akses
- [ ] Pengembangan frontend
- [ ] Integrasi frontend dengan backend
- [ ] Pengujian sistem secara menyeluruh
- [ ] Deployment website

## 11. Keamanan

Sebelum website digunakan secara publik, perlu dilakukan penyempurnaan keamanan, antara lain:
- Membatasi akses pengelolaan data untuk administrator.
- Membatasi akses baca pesan masuk agar tidak dapat dilihat oleh pengguna umum.
- Mengatur CORS sesuai domain frontend.
- Menyimpan konfigurasi rahasia menggunakan environment variable.
- Menggunakan HTTPS saat deployment.
- Melakukan validasi file dan perlindungan terhadap spam.

## 12. Pengembang

**Proyek:** Website PCPM Colomadu  
**Organisasi:** Pimpinan Cabang Pemuda Muhammadiyah Kecamatan Colomadu  
**Repository:** https://github.com/yesiamd/pcpm-colomadu

---
