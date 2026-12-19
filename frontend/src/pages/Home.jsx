
import { useEffect, useState } from 'react'
import { apiRequest } from '../services/api'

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
    <div className="container">
      <section className="hero-section">
        <p>PEMUDA MUHAMMADIYAH</p>
        <h1>Selamat Datang di Website PCPM Colomadu</h1>
        <p>
          Media informasi dan publikasi kegiatan Pimpinan Cabang
          Pemuda Muhammadiyah Colomadu.
        </p>
      </section>

      <section className="home-section">
        <h2>Berita Terbaru</h2>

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
      </section>

      <section className="home-section">
        <h2>Agenda Mendatang</h2>

        {!loading && agenda.length === 0 && (
          <p>Belum ada agenda yang tersedia.</p>
        )}

        {agenda.map((item) => (
          <article className="agenda-card" key={item.id}>
            <h3>{item.nama || item.judul}</h3>
          </article>
        ))}
      </section>
    </div>
  )
}

export default Home
