
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiRequest } from '../services/api'

const bidangOrganisasi = [
  'Kaderisasi, Organisasi, dan Keanggotaan',
  'Hikmah, Dakwah, dan Kajian',
  'KOKAM dan SAR',
  'Ekonomi dan Kewirausahaan',
  'Pemuda, Olahraga, dan IT',
  'Hukum, HAM, dan Hubungan Antar Lembaga',
]

function Home() {
  const [berita, setBerita] = useState([])
  const [agenda, setAgenda] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function ambilData() {
      try {
        const [dataBerita, dataAgenda] = await Promise.all([
          apiRequest('/api/berita/'),
          apiRequest('/api/agenda/'),
        ])

        setBerita(dataBerita.results || dataBerita)
        setAgenda(dataAgenda.results || dataAgenda)
      } catch (err) {
        setError('Data belum dapat dimuat. Silakan coba kembali.')
      } finally {
        setLoading(false)
      }
    }

    ambilData()
  }, [])

  return (
    <div className="home-page">

      {/* HERO */}
      <section className="hero-section">
        <div className="container hero-container">

          <div className="hero-content">
            <span className="hero-badge">
              ★ ORGANISASI OTONOM MUHAMMADIYAH
            </span>

            <h1>
              Pemuda Muhammadiyah
              <span> Colomadu</span>
            </h1>

            <p className="hero-description">
              Pemuda berkeadaban, Meneguhkan Colomadu berkemajuan.
              Bersama membangun generasi muda yang beriman,
              berilmu, dan berakhlak mulia.
            </p>

            <div className="hero-buttons">
              <Link to="/profil" className="btn-primary">
                Tentang Kami
              </Link>

              <Link to="/bidang" className="btn-outline">
                Bidang Organisasi
              </Link>
            </div>
          </div>

          {/* STATISTIK ORGANISASI */}
          <div className="hero-stats">

            {/* ANGGOTA */}
            <div className="stat-card">
              <span className="stat-icon">
                <svg viewBox="0 0 48 48" aria-hidden="true">
                  <circle cx="17" cy="13" r="7" />
                  <circle cx="33" cy="13" r="7" />
                  <path d="M3 39c1-9 6-14 14-14 5 0 9 2 11 6" />
                  <path d="M21 39c1-9 6-14 14-14s11 5 12 14H21Z" />
                </svg>
              </span>
              <h2>31</h2>
              <p>Anggota</p>
            </div>

            {/* BIDANG ORGANISASI */}
            <div className="stat-card">
              <span className="stat-icon">
                <svg viewBox="0 0 48 48" aria-hidden="true">
                  <rect x="6" y="6" width="36" height="36" rx="4" />
                  <path d="M18 6v36M30 6v36M6 18h36M6 30h36" />
                </svg>
              </span>
              <h2>6</h2>
              <p>Bidang Organisasi</p>
            </div>

            {/* PERIODE KEPENGURUSAN */}
            <div className="stat-card">
              <span className="stat-icon">
                <svg viewBox="0 0 48 48" aria-hidden="true">
                  <rect x="6" y="10" width="36" height="32" rx="4" />
                  <path d="M15 5v10M33 5v10M6 20h36" />
                  <path d="M15 28h5M28 28h5M15 35h5M28 35h5" />
                </svg>
              </span>
              <h2>2025-2029</h2>
              <p>Periode Kepengurusan</p>
            </div>

            {/* NILAI ORGANISASI */}
            <div className="stat-card">
              <span className="stat-icon">
                <svg viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M8 25l10 10L40 11" />
                </svg>
              </span>
              <h2>4</h2>
              <p>Nilai Organisasi</p>
            </div>

          </div>
        </div>
      </section>

      {/* PROFIL SINGKAT */}
      <section className="home-section container intro-section">
        <div className="section-heading">
          <span>TENTANG ORGANISASI</span>
          <h2>Mengenal PCPM Colomadu</h2>
        </div>

        <p>
          Pimpinan Cabang Pemuda Muhammadiyah Kecamatan Colomadu
          merupakan bagian dari organisasi Pemuda Muhammadiyah
          yang berperan dalam membina kader muda serta mendorong
          kemajuan masyarakat melalui dakwah dan kegiatan organisasi.
        </p>

        <Link to="/profil" className="text-link">
          Selengkapnya tentang kami →
        </Link>
      </section>

      {/* BIDANG ORGANISASI */}
      <section className="home-section bidang-section">
        <div className="container">
          <div className="section-heading">
            <span>STRUKTUR ORGANISASI</span>
            <h2>Bidang Organisasi</h2>
            <p>
              Enam bidang yang menjadi bagian dari struktur
              kepengurusan PCPM Colomadu.
            </p>
          </div>

          <div className="bidang-grid">
            {bidangOrganisasi.map((bidang, index) => (
              <article className="bidang-card" key={bidang}>
                <span className="bidang-number">
                  0{index + 1}
                </span>
                <h3>{bidang}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BERITA TERBARU */}
      <section className="home-section container">
        <div className="section-heading">
          <span>INFORMASI TERKINI</span>
          <h2>Berita Terbaru</h2>
        </div>

        {loading && <p>Memuat berita...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && berita.length === 0 && (
          <p>Belum ada berita yang tersedia.</p>
        )}

        <div className="news-grid">
          {berita.slice(0, 3).map((item) => (
            <article className="news-card" key={item.id}>
              {item.gambar && (
                <img src={item.gambar} alt={item.judul} />
              )}

              <div className="news-content">
                <h3>{item.judul}</h3>
                <p>{item.ringkasan}</p>
              </div>
            </article>
          ))}
        </div>

        <Link to="/berita" className="text-link">
          Lihat semua berita →
        </Link>
      </section>

      {/* AGENDA */}
      <section className="home-section agenda-section">
        <div className="container">
          <div className="section-heading">
            <span>KEGIATAN ORGANISASI</span>
            <h2>Agenda Kegiatan</h2>
          </div>

          {loading && <p>Memuat agenda...</p>}

          {!loading && !error && agenda.length === 0 && (
            <p>Belum ada agenda yang tersedia.</p>
          )}

          {agenda.slice(0, 3).map((item) => (
            <article className="agenda-card" key={item.id}>
              <h3>{item.nama || item.judul}</h3>
            </article>
          ))}

          <Link to="/agenda" className="text-link">
            Lihat semua agenda →
          </Link>
        </div>
      </section>

    </div>
  )
}

export default Home
