
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiRequest } from '../services/api'

function Bidang() {
  const [daftarBidang, setDaftarBidang] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function ambilBidang() {
      try {
        setLoading(true)
        setError('')

        const data = await apiRequest('/api/bidang/')

        setDaftarBidang(
          Array.isArray(data) ? data : data.results || []
        )
      } catch (err) {
        setError('Gagal mengambil data bidang.')
      } finally {
        setLoading(false)
      }
    }

    ambilBidang()
  }, [])

  return (
    <div className="layanan-page">
      <section className="layanan-hero">
        <div className="container">
          <span>ORGANISASI PCPM COLOMADU</span>

          <h1>Bidang Organisasi</h1>

          <p>
            Mengenal enam bidang dalam struktur kepengurusan
            Pimpinan Cabang Pemuda Muhammadiyah Colomadu.
          </p>
        </div>
      </section>

      <section className="container layanan-content">
        <div className="section-heading">
          <span>STRUKTUR ORGANISASI</span>

          <h2>Bidang Kepengurusan</h2>

          <p>
            Setiap bidang memiliki ruang lingkup tugas
            dalam mendukung jalannya organisasi.
          </p>
        </div>

        {loading && <p>Memuat bidang...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
          <div className="layanan-grid">
            {daftarBidang.map((item, index) => {
              const slug = item.slug || item.nama
                ?.toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/^-|-$/g, '')

              return (
                <article className="layanan-card" key={item.id}>
                  <span className="layanan-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <h3>{item.nama}</h3>

                  <p>{item.deskripsi}</p>

                  <Link to={`/bidang/${slug}`}>
                    Lihat detail →
                  </Link>
                </article>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}

export default Bidang
