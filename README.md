# Website PCPM Colomadu

Website profil dan informasi Pimpinan Cabang Pemuda Muhammadiyah (PCPM) Kecamatan Colomadu, Kabupaten Karanganyar.

## 1. Deskripsi Proyek

Website PCPM Colomadu merupakan aplikasi berbasis web yang dikembangkan sebagai media informasi dan publikasi kegiatan organisasi. Website ini bertujuan memudahkan masyarakat dalam memperoleh informasi mengenai profil organisasi, struktur kepengurusan, bidang organisasi, layanan dan program kegiatan, berita, serta agenda kegiatan PCPM Colomadu.

Pengembangan website ini merupakan bagian dari tugas mata kuliah Pemrograman Web berbasis Framework (TIF1336). Objek pengembangan telah mendapatkan persetujuan dari dosen pengampu.

Aplikasi dikembangkan menggunakan arsitektur frontend dan backend yang terpisah. Backend menggunakan Django dan Django REST Framework (DRF) untuk mengelola data serta menyediakan REST API. Frontend menggunakan Vite dan React untuk menampilkan informasi kepada pengunjung melalui antarmuka website.

Pengelolaan konten organisasi dilakukan melalui Django Admin, sedangkan data aplikasi disimpan menggunakan database yang dikonfigurasi pada lingkungan pengembangan dan Docker.

## 2. Tujuan Pengembangan

1. Menyediakan media informasi digital untuk PCPM Colomadu.
2. Memudahkan masyarakat memperoleh informasi organisasi dan kegiatan.
3. Menyediakan media publikasi berita dan agenda organisasi.
4. Memudahkan pengurus memperbarui informasi melalui panel administrator.
5. Menerapkan arsitektur frontend dan backend menggunakan REST API.

## 3. Teknologi yang Digunakan

Teknologi yang digunakan dalam pengembangan website PCPM Colomadu terdiri dari:

### A. Backend
- **Python 3.13** sebagai bahasa pemrograman backend.
- **Django 6.1.4** sebagai framework backend.
- **Django REST Framework 3.18.3** untuk membangun REST API.
- **Django REST Framework Simple JWT** untuk autentikasi berbasis JSON Web Token.
- **django-cors-headers** untuk mengatur komunikasi antara frontend dan backend.
- **drf-spectacular** untuk dokumentasi API dan tampilan Swagger.
- **uv** untuk mengelola dependensi dan lingkungan Python.

### B. Frontend
- **React 19** untuk membangun antarmuka pengguna.
- **Vite 8** sebagai build tool dan development server.
- **React Router 7** untuk mengatur navigasi halaman.

### C. Database dan Penyimpanan
- **PostgreSQL** sebagai sistem manajemen basis data.
- **Neon** sebagai layanan database PostgreSQL yang digunakan pada konfigurasi lingkungan saat ini.
- **Supabase Storage** untuk menyimpan gambar berita.

### D. Deployment dan Infrastruktur
- **Docker** untuk menjalankan aplikasi dalam lingkungan container.
- **Docker Compose** untuk mengelola layanan backend, frontend, dan database.
- **Gunicorn** sebagai application server untuk Django.
- **Nginx** untuk melayani frontend dan menangani navigasi aplikasi React.

### E. Tools Pengembangan
- Visual Studio Code
- Git
- GitHub
- PowerShell
- Docker Desktop

## 3. Fitur Backend

Backend menyediakan beberapa pengelolaan data utama:

1. **Profil Organisasi** — mengelola identitas, sejarah, visi, misi, nilai dasar, tujuan, alamat, dan kontak organisasi.
2. **Bidang** — mengelola data bidang dalam struktur organisasi.
3. **Anggota** — mengelola data anggota dan jabatan.
4. **Berita** — mengelola publikasi berita organisasi dengan status draft dan terbit.
5. **Agenda** — mengelola informasi kegiatan organisasi.
6. **Pesan Masuk** — menyediakan penyimpanan pesan dari pengunjung.
7. **Tautan Terkait** — mengelola tautan menuju sumber atau media terkait organisasi.

## 4. Struktur Folder Proyek

Struktur folder repository website PCPM Colomadu adalah sebagai berikut:

pcpm-colomadu/
├── backend/
│   ├── config/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── asgi.py
│   │   └── wsgi.py
│   ├── organisasi/
│   │   ├── migrations/
│   │   ├── admin.py
│   │   ├── apps.py
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── storage.py
│   ├── Dockerfile
│   ├── manage.py
│   ├── pyproject.toml
│   └── uv.lock
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   └── package-lock.json
│
├── compose.yaml
├── .gitignore
└── README.md

### Keterangan Folder

- **backend/**: Berisi kode backend menggunakan Django dan Django REST Framework.
- **backend/config/**: Berisi konfigurasi utama proyek Django, termasuk pengaturan aplikasi dan URL.
- **backend/organisasi/**: Berisi aplikasi organisasi yang mengelola model, serializer, API, dan penyimpanan gambar.
- **frontend/**: Berisi kode frontend menggunakan React dan Vite.
- **frontend/src/pages/**: Berisi halaman-halaman website.
- **frontend/src/components/**: Berisi komponen antarmuka yang digunakan kembali.
- **frontend/src/services/**: Berisi layanan untuk menghubungkan frontend dengan backend.
- **compose.yaml**: Berisi konfigurasi Docker Compose untuk menjalankan layanan aplikasi.
- **README.md**: Berisi dokumentasi proyek dan petunjuk penggunaan.
- 
## 5. Instalasi dan Menjalankan Proyek

### 5.1 Persyaratan Sistem

Sebelum melakukan instalasi dan menjalankan website PCPM Colomadu, pastikan perangkat telah memenuhi persyaratan berikut:

| No. | Perangkat Lunak | Kegunaan |
|---|---|---|
| 1. | Git | Mengunduh repository proyek dari GitHub. |
| 2. | Docker Desktop | Menjalankan aplikasi menggunakan container Docker. |
| 3. | Docker Compose | Mengelola dan menjalankan beberapa layanan aplikasi dalam satu konfigurasi. |
| 4. | Web Browser | Mengakses website, API, dokumentasi Swagger, dan Django Admin. |

Pastikan Docker Desktop telah terinstal dan berjalan sebelum melanjutkan ke tahap berikutnya.

### 5.2 Mengunduh Repository dari GitHub

Langkah pertama adalah mengunduh repository proyek PCPM Colomadu dari GitHub menggunakan Git.

Buka terminal atau PowerShell, kemudian jalankan perintah berikut:

```bash
git clone https://github.com/yesiamd/pcpm-colomadu.git

### 5.3 Masuk ke Direktori Proyek

Setelah proses clone repository selesai, masuk ke direktori utama proyek menggunakan perintah:

```bash
cd pcpm-colomadu

### 5.4 Menyiapkan File Environment (.env)

Sebelum menjalankan aplikasi, siapkan file environment dengan nama `.env` di dalam folder `backend/`.

Lokasi file:

```text
backend/.env

### 5.5 Menjalankan Docker Desktop

Sebelum menjalankan aplikasi, pastikan Docker Desktop telah terinstal dan berjalan pada komputer.

Langkah-langkahnya adalah sebagai berikut:

1. Buka aplikasi Docker Desktop.
2. Tunggu hingga proses inisialisasi Docker selesai.
3. Pastikan status Docker menunjukkan bahwa engine sedang berjalan (*Engine running*).
4. Buka terminal atau PowerShell.
5. Pastikan Docker dapat digunakan dengan menjalankan perintah:

```bash
docker --version

### 5.6 Membangun dan Menjalankan Aplikasi dengan Docker Compose

Setelah Docker Desktop berhasil dijalankan, buka terminal atau PowerShell dan pastikan posisi direktori berada di folder utama proyek `pcpm-colomadu`.

Jalankan perintah berikut:

```bash
docker compose up -d --build

### 5.7 Memeriksa Status Container

Setelah aplikasi dijalankan menggunakan Docker Compose, lakukan pemeriksaan untuk memastikan container backend, frontend, dan database berjalan dengan baik.

Jalankan perintah berikut melalui terminal atau PowerShell dari direktori utama proyek:

```bash
docker compose ps

### 5.8 Mengakses Website PCPM Colomadu

Setelah seluruh container berhasil berjalan, buka web browser dan akses layanan aplikasi melalui alamat berikut:

| No. | Layanan | URL |
|---|---|---|
| 1. | Website PCPM Colomadu | http://localhost:3000 |
| 2. | Backend API | http://localhost:8000/api/ |
| 3. | Dokumentasi API (Swagger) | http://localhost:8000/api/docs/ |
| 4. | Django Admin | http://localhost:8000/admin/ |

#### A. Mengakses Website

Buka alamat berikut pada browser:

http://localhost:3000

Halaman tersebut merupakan antarmuka utama website PCPM Colomadu yang digunakan pengunjung untuk memperoleh informasi mengenai organisasi, layanan, berita, dan agenda kegiatan.

#### B. Mengakses Backend API

Buka alamat:

http://localhost:8000/api/

Alamat tersebut digunakan untuk mengakses endpoint REST API yang disediakan oleh backend Django REST Framework.

#### C. Mengakses Dokumentasi API

Buka alamat:

http://localhost:8000/api/docs/

Halaman Swagger digunakan untuk melihat dokumentasi endpoint API, metode HTTP, parameter, serta mencoba permintaan API yang tersedia.

#### D. Mengakses Django Admin

Buka alamat:

http://localhost:8000/admin/

Django Admin digunakan oleh administrator untuk masuk ke panel pengelolaan data organisasi, seperti profil, bidang atau layanan, berita, agenda, dan data lainnya sesuai konfigurasi aplikasi.

Untuk masuk ke Django Admin, gunakan akun administrator (superuser) yang telah dibuat pada database aplikasi.

### 5.9 Menghentikan Aplikasi

Setelah selesai menggunakan website PCPM Colomadu, aplikasi dapat dihentikan melalui terminal atau PowerShell.

Pastikan terminal berada di direktori utama proyek `pcpm-colomadu`, kemudian jalankan perintah:

```bash
docker compose down

### 5.10 Menjalankan Kembali Aplikasi

Jika aplikasi PCPM Colomadu sebelumnya telah dihentikan, aplikasi dapat dijalankan kembali tanpa harus membangun ulang Docker image.

Pastikan Docker Desktop sudah berjalan dan terminal berada di direktori utama proyek `pcpm-colomadu`.

Jalankan perintah berikut:

```bash
docker compose up -d

## 6. Fitur Website PCPM Colomadu

Website PCPM Colomadu memiliki halaman publik yang dapat diakses oleh pengunjung serta halaman pengelolaan yang digunakan administrator untuk mengelola informasi organisasi.

### 6.1 Halaman Beranda

Halaman beranda merupakan halaman utama website yang menampilkan pengenalan PCPM Colomadu dan menyediakan navigasi menuju berbagai halaman informasi lainnya.

### 6.2 Profil Organisasi

Halaman profil organisasi menyediakan informasi mengenai identitas dan gambaran umum PCPM Colomadu sebagai organisasi kepemudaan Muhammadiyah di tingkat cabang.

### 6.3 Bidang atau Layanan

Halaman bidang atau layanan menampilkan informasi mengenai bidang-bidang organisasi beserta deskripsi dan informasi terkait. Pengunjung dapat memilih bidang untuk melihat informasi lebih lanjut.

### 6.4 Berita

Fitur berita digunakan untuk menyampaikan informasi dan publikasi kegiatan PCPM Colomadu. Informasi berita dapat dikelola oleh administrator melalui panel Django Admin.

### 6.5 Agenda Kegiatan

Fitur agenda digunakan untuk menampilkan informasi kegiatan PCPM Colomadu, termasuk nama kegiatan, deskripsi, jadwal, dan gambar kegiatan apabila tersedia.

### 6.6 Pesan Masuk

Fitur pesan masuk digunakan untuk menerima pesan dari pengunjung melalui website. Data pesan dapat dikelola oleh administrator melalui backend aplikasi.

### 6.7 Tautan Terkait

Fitur tautan terkait menyediakan akses menuju sumber informasi atau website lain yang berhubungan dengan organisasi Muhammadiyah.

### 6.8 Pengelolaan Data melalui Django Admin

Website dilengkapi dengan Django Admin sebagai panel pengelolaan data. Administrator yang memiliki akun dapat masuk ke halaman admin untuk mengelola informasi yang tersedia pada backend.

Pengelolaan data meliputi:
- Data profil organisasi.
- Data bidang atau layanan.
- Data berita.
- Data agenda kegiatan.
- Data pesan masuk.
- Data tautan terkait.

### 6.9 Autentikasi dan Keamanan API

Backend menyediakan mekanisme autentikasi menggunakan JSON Web Token (JWT) melalui Django REST Framework Simple JWT.

Autentikasi digunakan untuk membatasi akses terhadap endpoint API yang memerlukan izin tertentu. Pengaturan hak akses diterapkan pada backend sesuai konfigurasi masing-masing endpoint.

## 7. Dokumentasi REST API

Backend website PCPM Colomadu menggunakan Django REST Framework (DRF) untuk menyediakan REST API yang menghubungkan frontend dengan backend.

REST API digunakan untuk mengambil, mengirim, dan mengelola data organisasi melalui komunikasi HTTP.

### 7.1 Base URL API

Alamat dasar REST API pada lingkungan pengembangan lokal adalah:

http://localhost:8000/api/

### 7.2 Dokumentasi API dengan Swagger

Dokumentasi API dibuat menggunakan drf-spectacular dan dapat diakses melalui Swagger UI.

Alamat dokumentasi Swagger:

http://localhost:8000/api/docs/

Swagger digunakan untuk:
- Melihat daftar endpoint yang tersedia.
- Mengetahui metode HTTP yang digunakan.
- Melihat parameter dan struktur data yang diperlukan.
- Melihat respons yang diberikan oleh API.
- Mencoba permintaan API secara langsung.

Schema API juga dapat diakses melalui:

http://localhost:8000/api/schema/

### 7.3 Daftar Endpoint API

Berikut merupakan daftar endpoint REST API yang tersedia pada backend PCPM Colomadu.

| No. | Endpoint | Keterangan |
|---|---|---|
| 1. | `/api/profil/` | Mengakses data profil organisasi. |
| 2. | `/api/bidang/` | Mengakses data bidang organisasi. |
| 3. | `/api/pengurus/` | Mengakses data pengurus organisasi. |
| 4. | `/api/anggota/` | Mengakses data anggota organisasi. |
| 5. | `/api/layanan/` | Mengakses data layanan organisasi. |
| 6. | `/api/berita/` | Mengakses data berita. |
| 7. | `/api/agenda/` | Mengakses data agenda kegiatan. |
| 8. | `/api/pesan/` | Mengakses layanan pesan publik. |
| 9. | `/api/tautan/` | Mengakses data tautan terkait. |
| 10. | `/api/kelola/berita/` | Mengelola data berita melalui API khusus administrator. |
| 11. | `/api/kelola/pesan/` | Mengelola data pesan melalui API khusus administrator. |

### 7.4 Endpoint Autentikasi JWT

Backend menggunakan JSON Web Token (JWT) melalui Django REST Framework Simple JWT untuk menyediakan autentikasi API.

Endpoint autentikasi yang tersedia:

| No. | Endpoint | Keterangan |
|---|---|---|
| 1. | `/api/auth/token/` | Memperoleh access token dan refresh token. |
| 2. | `/api/auth/token/refresh/` | Memperbarui access token menggunakan refresh token. |

Token digunakan pada permintaan API yang membutuhkan autentikasi dengan menambahkan header Authorization.

Format header:

`Authorization: Bearer <access_token>`

### 7.5 Pengelompokan API

Endpoint API dikelompokkan menjadi dua bagian:

**A. API Publik**

API publik digunakan untuk menyediakan data organisasi yang dapat diakses oleh pengunjung website, seperti profil, bidang, pengurus, anggota, layanan, berita, agenda, pesan publik, dan tautan terkait.

**B. API Khusus Pengelolaan**

API khusus pengelolaan digunakan untuk mendukung proses pengelolaan berita dan pesan melalui backend. Akses terhadap endpoint ini mengikuti pengaturan autentikasi dan hak akses yang diterapkan pada masing-masing ViewSet.

### 7.6 Pengujian API

Pengujian API dapat dilakukan melalui Swagger UI dengan langkah berikut:

1. Jalankan backend melalui Docker Compose.
2. Buka alamat `http://localhost:8000/api/docs/`.
3. Pilih endpoint yang ingin diuji.
4. Periksa metode HTTP dan parameter yang diperlukan.
5. Jalankan permintaan menggunakan fitur Try it out.
6. Periksa kode status HTTP dan respons JSON yang diberikan oleh API.

Pengujian ini dilakukan untuk memastikan endpoint dapat diakses dan memberikan respons sesuai dengan fungsi yang telah ditentukan.

## 8. Struktur Database dan Model

Website PCPM Colomadu menggunakan PostgreSQL sebagai sistem manajemen basis data. Backend Django mengelola struktur data melalui model yang terdapat pada aplikasi `organisasi`.

Model digunakan untuk merepresentasikan data organisasi dan mengatur penyimpanan informasi ke dalam database.

### 8.1 Model Profil Organisasi

Model Profil Organisasi digunakan untuk menyimpan informasi utama mengenai PCPM Colomadu.

Data yang dikelola meliputi:
- Nama organisasi.
- Deskripsi atau gambaran umum organisasi.
- Sejarah organisasi.
- Visi dan misi.
- Informasi identitas organisasi.
- Informasi kontak dan alamat organisasi.

### 8.2 Model Bidang

Model Bidang digunakan untuk menyimpan informasi mengenai bidang-bidang yang terdapat dalam struktur organisasi PCPM Colomadu.

Data yang dikelola meliputi:
- Nama bidang.
- Penanggung jawab.
- Deskripsi bidang.
- Urutan tampilan.

### 8.3 Model Pengurus dan Anggota

Model Pengurus dan Anggota digunakan untuk menyimpan informasi mengenai susunan kepengurusan dan anggota organisasi.

Informasi yang dikelola disesuaikan dengan struktur model yang diterapkan pada backend.

### 8.4 Model Layanan

Model Layanan digunakan untuk menyimpan informasi mengenai layanan atau program organisasi yang ditampilkan pada halaman website.

Data layanan dapat dilengkapi dengan deskripsi dan gambar pendukung.

### 8.5 Model Berita

Model Berita digunakan untuk menyimpan informasi publikasi dan berita kegiatan PCPM Colomadu.

Data yang dikelola meliputi:
- Judul berita.
- Isi berita.
- Gambar berita.
- Informasi tanggal publikasi.
- Status publikasi sesuai konfigurasi model.

### 8.6 Model Agenda

Model Agenda digunakan untuk menyimpan informasi kegiatan yang diselenggarakan oleh PCPM Colomadu.

Data agenda dapat mencakup:
- Nama kegiatan.
- Deskripsi kegiatan.
- Tanggal dan waktu kegiatan.
- Lokasi kegiatan.
- Gambar pendukung.

### 8.7 Model Pesan Masuk

Model Pesan Masuk digunakan untuk menyimpan pesan yang dikirimkan pengunjung melalui website.

Data pesan digunakan sebagai sarana komunikasi antara pengunjung dan pengelola website.

### 8.8 Model Tautan Terkait

Model Tautan Terkait digunakan untuk menyimpan alamat website atau sumber informasi lain yang berhubungan dengan PCPM Colomadu dan organisasi Muhammadiyah.

### 8.9 Pengelolaan Database

Pengelolaan struktur database dilakukan menggunakan fitur migration Django.

Migration digunakan untuk menerapkan perubahan model ke dalam database tanpa harus membuat tabel secara manual.

Perintah untuk membuat migration:

```bash
uv run python manage.py makemigrations

## 9. Pengujian Sistem

Pengujian sistem dilakukan untuk memastikan bahwa fitur-fitur website PCPM Colomadu dapat berjalan dengan baik. Pengujian mencakup backend, frontend, REST API, dan fungsi pengelolaan data.

### 9.1 Pengujian Backend

Pengujian backend dilakukan menggunakan fitur pengujian otomatis yang disediakan oleh Django.

Untuk menjalankan pengujian melalui Docker, gunakan perintah:

```bash
docker compose exec api python manage.py test organisasi

## 10. Keamanan dan Pengelolaan Data

Keamanan merupakan salah satu aspek yang diperhatikan dalam pengembangan website PCPM Colomadu. Pengaturan keamanan diterapkan pada backend, database, API, dan pengelolaan informasi organisasi.

### 10.1 Pengelolaan Environment Variable

Informasi konfigurasi dan kredensial aplikasi disimpan dalam file environment (`.env`).

File tersebut digunakan untuk menyimpan informasi seperti:
- Django Secret Key.
- Konfigurasi database.
- Pengaturan mode debug.
- Konfigurasi host dan CORS.
- Kredensial Supabase Storage.

File `.env` tidak disertakan dalam repository publik untuk menghindari penyebaran informasi rahasia.

### 10.2 Autentikasi JWT

Backend menggunakan Django REST Framework Simple JWT untuk menyediakan autentikasi berbasis JSON Web Token.

Token digunakan untuk mengidentifikasi permintaan pengguna pada endpoint API yang membutuhkan autentikasi.

Token dikirim melalui header Authorization dengan format:

`Authorization: Bearer <access_token>`

### 10.3 Pengaturan Hak Akses API

Setiap endpoint API memiliki pengaturan hak akses sesuai kebutuhan fungsinya.

Endpoint yang digunakan untuk pengelolaan data perlu dilindungi agar tidak dapat diakses secara bebas oleh pengguna yang tidak memiliki izin.

### 10.4 Pengelolaan Data Administrator

Pengelolaan data organisasi dilakukan melalui Django Admin dan endpoint pengelolaan yang tersedia pada backend.

Akses ke panel administrator memerlukan akun yang memiliki hak akses sesuai pengaturan Django.

### 10.5 Perlindungan Data Pengguna

Data yang ditampilkan pada website harus memperhatikan privasi dan keamanan informasi.

Informasi pribadi yang bersifat sensitif, seperti nomor identitas, alamat rumah, dan nomor telepon pribadi, tidak ditampilkan kepada publik tanpa izin dari pihak terkait.

### 10.6 Pengelolaan File dan Gambar

Penyimpanan gambar berita menggunakan Supabase Storage, sedangkan beberapa gambar layanan dan agenda menggunakan penyimpanan media lokal.

Kredensial layanan penyimpanan dikelola melalui environment variable dan tidak dituliskan secara langsung pada kode sumber yang dipublikasikan.

## 11. Deployment dan Konfigurasi Docker

Website PCPM Colomadu menggunakan Docker dan Docker Compose untuk menjalankan aplikasi dalam lingkungan container. Konfigurasi ini memisahkan layanan backend, frontend, dan database agar setiap layanan dapat dikelola secara terstruktur.

### 11.1 Arsitektur Deployment

Aplikasi terdiri dari tiga layanan utama:

1. **Backend (API)**

   Backend menggunakan Django dan Django REST Framework. Aplikasi dijalankan menggunakan Gunicorn untuk menangani permintaan API dari frontend.

2. **Frontend (Web)**

   Frontend menggunakan React dan Vite. Hasil build frontend disajikan melalui Nginx sebagai web server.

3. **Database**

   Aplikasi menggunakan PostgreSQL sebagai sistem manajemen basis data. Konfigurasi backend saat ini menggunakan Neon sebagai layanan database PostgreSQL eksternal.

### 11.2 Konfigurasi Docker Compose

Pengelolaan container dilakukan menggunakan file `compose.yaml` yang berada di direktori utama proyek.

File tersebut mengatur beberapa layanan berikut:

| Layanan | Fungsi |
|---|---|
| `api` | Menjalankan backend Django menggunakan Gunicorn. |
| `web` | Menyajikan frontend React menggunakan Nginx. |
| `db` | Menyediakan layanan PostgreSQL melalui container Docker. |

Docker Compose juga mengatur jaringan komunikasi antarlayanan, port aplikasi, ketergantungan layanan, dan penyimpanan data menggunakan Docker volume.

### 11.3 Konfigurasi Port

Port yang digunakan untuk mengakses aplikasi pada lingkungan lokal adalah:

| Layanan | Port |
|---|---|
| Frontend | 3000 |
| Backend API | 8000 |
| PostgreSQL Docker | 5432 |

### 11.4 Penyimpanan Data

Docker Compose menggunakan named volume untuk mempertahankan data meskipun container dihentikan atau dibuat ulang.

Volume yang digunakan meliputi:

- `postgres_data`: Menyimpan data PostgreSQL pada layanan database Docker.
- `media_data`: Menyimpan file media lokal yang digunakan oleh aplikasi.

Gambar berita disimpan menggunakan Supabase Storage sesuai konfigurasi backend.

### 11.5 Menjalankan Deployment

Untuk membangun image dan menjalankan seluruh layanan, gunakan perintah:

```bash
docker compose up -d --build

## 12. Sumber Data, Atribusi, dan Kredit

Informasi yang ditampilkan pada website PCPM Colomadu dikumpulkan dari sumber yang relevan dengan organisasi. Pencantuman sumber dilakukan untuk menjaga keakuratan informasi dan memberikan penghargaan kepada pemilik informasi maupun materi visual yang digunakan.

### 12.1 Sumber Data Organisasi

Data organisasi diperoleh melalui sumber informasi yang dapat dipertanggungjawabkan, seperti dokumen organisasi, media informasi resmi, publikasi kegiatan, dan informasi yang diberikan oleh pengurus.

Berikut merupakan tabel pencatatan sumber data yang digunakan dalam website:

| No. | Data | Sumber Informasi | Tanggal Pengambilan |
|---|---|---|---|
| 1. | Profil organisasi | [Isi sumber data] | [Tanggal] |
| 2. | Sejarah organisasi | [Isi sumber data] | [Tanggal] |
| 3. | Visi dan misi | [Isi sumber data] | [Tanggal] |
| 4. | Data pengurus | [Isi sumber data] | [Tanggal] |
| 5. | Data bidang atau layanan | [Isi sumber data] | [Tanggal] |
| 6. | Berita kegiatan | [Isi sumber data] | [Tanggal] |
| 7. | Agenda kegiatan | [Isi sumber data] | [Tanggal] |

Keterangan: Setiap sumber informasi harus disesuaikan dengan sumber yang benar-benar digunakan dalam pengumpulan data.

### 12.2 Izin Penggunaan Data dan Foto

Penggunaan foto atau informasi yang belum dipublikasikan harus memperoleh izin dari pihak terkait.

Informasi pemberian izin dicatat sebagai berikut:

- Nama pemberi izin: [Nama pengurus, jika ada]
- Jabatan: [Jabatan pengurus]
- Informasi atau foto yang diizinkan: [Jenis informasi atau foto]
- Tanggal pemberian izin: [Tanggal]

Apabila tidak menggunakan data atau foto yang memerlukan izin khusus, bagian ini disesuaikan dengan kondisi sebenarnya.

### 12.3 Atribusi Logo Muhammadiyah

Logo Muhammadiyah yang digunakan pada website harus mempertahankan bentuk aslinya dan mencantumkan atribusi sesuai ketentuan lisensi.

Atribusi logo:

Logo Muhammadiyah: K. H. Siradj Dahlan, vektor oleh Hibensis, via Wikimedia Commons, lisensi CC BY-SA 4.0.

### 12.4 Kredit Foto dan Gambar

Foto dan gambar yang digunakan dalam website diberikan keterangan sumber atau kredit sesuai dengan asal materi.

Penggunaan gambar dari pihak lain harus memperhatikan izin penggunaan dan ketentuan lisensi yang berlaku.

### 12.5 Keterangan Website

Website PCPM Colomadu dikembangkan sebagai bagian dari tugas mata kuliah Pemrograman Web berbasis Framework.

Website ini merupakan proyek akademik dan bukan website resmi organisasi, kecuali telah memperoleh persetujuan tertulis dari pihak organisasi terkait.

## 13. Kontributor dan Pembagian Tugas

Proyek website PCPM Colomadu dikembangkan oleh mahasiswa sebagai bagian dari tugas mata kuliah Pemrograman Web berbasis Framework (TIF1336).

### 13.1 Identitas Kelompok

| No. | Nama Anggota | NIM | Akun GitHub |
|---|---|---|---|
| 1. | [Nama anggota 1] | [NIM] | [Username GitHub] |
| 2. | [Nama anggota 2] | [NIM] | [Username GitHub] |

### 13.2 Pembagian Tugas

| No. | Nama Anggota | Tugas dan Kontribusi |
|---|---|---|
| 1. | [Nama anggota 1] | [Isi kontribusi yang benar-benar dikerjakan] |
| 2. | [Nama anggota 2] | [Isi kontribusi yang benar-benar dikerjakan] |

Pembagian tugas disesuaikan dengan kontribusi masing-masing anggota selama proses analisis, perancangan, implementasi, pengujian, dan dokumentasi website.

## 14. Identitas PRM/AUM yang Dipilih

Objek yang dipilih dalam pengembangan website ini adalah:

| Keterangan | Informasi |
|---|---|
| Nama organisasi | Pimpinan Cabang Pemuda Muhammadiyah (PCPM) Colomadu |
| Jenis organisasi | Organisasi otonom Muhammadiyah |
| Wilayah | Kecamatan Colomadu, Kabupaten Karanganyar, Jawa Tengah |
| Organisasi induk | Pimpinan Cabang Muhammadiyah (PCM) Colomadu |

## 15. Penggunaan Ulang Kode dari Tugas 1

Dalam pengembangan website PCPM Colomadu, penggunaan kembali kode dari Tugas 1 dicatat untuk menunjukkan bagian implementasi yang dikembangkan berdasarkan pekerjaan sebelumnya.

| No. | Bagian Kode | Sumber dari Tugas 1 | Bentuk Penggunaan |
|---|---|---|---|
| 1. | [Nama file atau komponen] | [Repository/file Tugas 1] | [Jelaskan bagian yang digunakan kembali] |
| 2. | [Nama file atau komponen] | [Repository/file Tugas 1] | [Jelaskan bagian yang digunakan kembali] |

Apabila tidak terdapat kode dari Tugas 1 yang digunakan kembali, tuliskan: "Tidak terdapat penggunaan ulang kode dari Tugas 1. Implementasi website dikembangkan untuk kebutuhan proyek ini."

## 16. Diagram Arsitektur Sistem Produksi

Arsitektur website PCPM Colomadu menggunakan pemisahan frontend dan backend. Frontend berkomunikasi dengan backend melalui REST API, sedangkan backend mengakses database dan layanan penyimpanan objek.

```mermaid
flowchart TD
    A[Pengunjung / Browser] --> B[Frontend React + Vite]
    B --> C[Backend Django REST Framework]
    C --> D[(Neon PostgreSQL)]
    C --> E[Supabase Storage]

    B -.-> F[Vercel - Frontend]
    C -.-> G[Vercel - Backend]

    F --- H[Domain Website]
    G --- I[Domain API]
```

### 16.1 Platform dan Domain

| Komponen | Platform | Domain/Alamat |
|---|---|---|
| Frontend | Vercel | https://pcpm-colomadu-web.vercel.app |
| Backend API | Vercel | https://pcpm-colomadu-api.vercel.app |
| Database | Neon | PostgreSQL |
| Object Storage | Supabase | Supabase Storage |
| Repository | GitHub | https://github.com/yesiamd/pcpm-colomadu |

### 16.2 Alasan Pemilihan Platform

- **Vercel:** digunakan untuk deployment frontend dan backend serta integrasi dengan repository GitHub.
- **Neon:** digunakan sebagai layanan PostgreSQL berbasis cloud agar database dapat diakses oleh backend produksi.
- **Supabase Storage:** digunakan untuk penyimpanan gambar dan file pendukung.
- **GitHub:** digunakan untuk pengelolaan kode sumber dan riwayat perubahan proyek.

## 17. Menjalankan Proyek Tanpa Docker

Selain menggunakan Docker Compose, proyek dapat dijalankan secara terpisah melalui backend dan frontend.

### 17.1 Menjalankan Backend dengan uv

Masuk ke direktori backend:

```bash
cd backend
```

Instal dependensi:

```bash
uv sync
```

Jalankan migrasi database:

```bash
uv run python manage.py migrate
```

Jalankan server backend:

```bash
uv run python manage.py runserver
```

Backend dapat diakses melalui:

```text
http://127.0.0.1:8000/
```

Pastikan file environment backend telah disiapkan dan konfigurasi database sudah sesuai.

### 17.2 Menjalankan Frontend dengan npm

Buka terminal baru, kemudian masuk ke direktori frontend:

```bash
cd frontend
```

Instal dependensi:

```bash
npm install
```

Pastikan variabel `VITE_API_URL` pada file environment frontend mengarah ke alamat backend yang digunakan.

Jalankan frontend:

```bash
npm run dev
```

Frontend dapat diakses melalui alamat yang ditampilkan oleh Vite pada terminal, umumnya:

```text
http://localhost:5173/
```

## 18. Informasi Domain dan Konfigurasi DNS

Domain digunakan untuk menghubungkan alamat website dengan layanan deployment yang digunakan.

Informasi domain dan konfigurasi DNS dicatat sebagai berikut:

| No. | Host/Name | Type | Value/Target | Keterangan |
|---|---|---|---|---|
| 1. | @ | A | [Isi IP tujuan sesuai dashboard DNS] | Mengarahkan domain utama |
| 2. | www | CNAME | [Isi target CNAME sesuai dashboard Vercel] | Mengarahkan subdomain www |
| 3. | api | CNAME | [Isi target sesuai konfigurasi backend jika digunakan] | Mengarahkan subdomain API jika digunakan |

Konfigurasi DNS harus disesuaikan dengan record yang benar-benar aktif pada penyedia domain dan platform deployment. Apabila suatu record tidak digunakan, baris tersebut dapat dihapus.

## 19. Environment Variable dan Penyimpanan Token

Konfigurasi aplikasi disimpan melalui environment variable agar informasi yang bersifat rahasia tidak dituliskan secara langsung pada kode sumber.

Daftar variabel yang digunakan dapat dilihat pada file `.env.example` di repository. File `.env.example` hanya berisi nama variabel dan contoh nilai nonrahasia, sedangkan nilai sebenarnya disimpan pada file `.env` lokal atau pengaturan environment variable di dashboard platform deployment.

Variabel yang perlu dikonfigurasi antara lain:

| Variabel | Fungsi |
|---|---|
| `SECRET_KEY` | Secret key Django |
| `DEBUG` | Mengatur mode debug Django |
| `ALLOWED_HOSTS` | Mengatur host yang diizinkan |
| `DATABASE_URL` | Alamat koneksi database PostgreSQL |
| `CORS_ALLOWED_ORIGINS` | Mengatur origin frontend yang diizinkan |
| `CSRF_TRUSTED_ORIGINS` | Mengatur origin yang dipercaya untuk CSRF |
| `SUPABASE_URL` | Alamat proyek Supabase |
| `SUPABASE_KEY` | Kredensial akses Supabase sesuai konfigurasi backend |
| `SUPABASE_BUCKET` | Nama bucket penyimpanan gambar |

Nama variabel di atas harus dicocokkan dengan implementasi aktual pada `.env.example` dan kode backend sebelum digunakan sebagai daftar final.

### 19.1 Penyimpanan Token Autentikasi

Autentikasi pada aplikasi menggunakan JSON Web Token (JWT). Token digunakan untuk mengakses layanan yang memerlukan autentikasi.

Penyimpanan token pada sisi frontend mengikuti implementasi autentikasi yang digunakan pada aplikasi. Token tidak boleh dituliskan secara langsung pada kode sumber atau repository publik.

## 20. Akun Demo untuk Penilaian

Akun demo staf disediakan untuk membantu dosen melakukan pengujian fitur pengelolaan website.

Informasi akun demo dikirimkan secara terpisah melalui media yang ditentukan oleh dosen dan tidak dicantumkan dalam repository GitHub.

Kredensial akun demo tidak boleh dimasukkan ke dalam `README.md`, `.env.example`, maupun file lain yang dipublikasikan pada repository.
