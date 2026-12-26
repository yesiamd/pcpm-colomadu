
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiRequest } from '../services/api'
import { getImageUrl } from '../services/image'
import './Layanan.css'

function Layanan() {
  const [layanan, setLayanan] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const ambilLayanan = async () => {
      try {
        const data = await apiRequest('/api/layanan/')
        setLayanan(Array.isArray(data) ? data : data.results || [])
      } catch (err) {
        setError('Layanan belum dapat dimuat. Silakan coba kembali.')
      } finally {
        setLoading(false)
      }
    }

    ambilLayanan()
  }, [])

  return (
    <div className="layanan-page">
      <section className="layanan-hero">
        <div className="layanan-container">
          <span className="layanan-eyebrow">PCPM COLOMADU</span>
          <h1>Layanan Organisasi</h1>
          <p>
            Bentuk pengabdian dan kontribusi Pemuda Muhammadiyah
            Colomadu dalam memberikan manfaat bagi masyarakat.
          </p>
        </div>
      </section>

      <section className="layanan-section">
        <div className="layanan-container">
          <div className="layanan-heading">
            <div>
              <span className="layanan-label">PROGRAM KAMI</span>
              <h2>Layanan dan Pengabdian</h2>
              <p>
                Berbagai kegiatan dan program pengabdian PCPM Colomadu
                untuk masyarakat.
              </p>
            </div>
          </div>

          {loading && (
            <div className="layanan-message">
              Memuat data layanan...
            </div>
          )}

          {error && (
            <div className="layanan-message layanan-error">
              {error}
            </div>
          )}

          {!loading && !error && layanan.length === 0 && (
            <div className="layanan-message">
              Belum ada layanan yang dipublikasikan.
            </div>
          )}

          {!loading && !error && layanan.length > 0 && (
            <div className="layanan-grid">
              {layanan.map((item) => (
                <article className="layanan-card" key={item.id}>
                  <Link
                    to={`/layanan/${item.slug}`}
                    className="layanan-image-link"
                  >
                    {item.gambar ? (
                      <img
                        src={getImageUrl(item.gambar)}
                        alt={item.nama}
                        className="layanan-image"
                      />
                    ) : (
                      <div className="layanan-image-placeholder">
                        PCPM COLOMADU
                      </div>
                    )}
                  </Link>

                  <div className="layanan-card-content">
                    <span className="layanan-card-category">
                      Layanan Organisasi
                    </span>

                    <h3>{item.nama}</h3>

                    <p>
                      {item.ringkasan ||
                        item.deskripsi?.slice(0, 150) ||
                        'Program layanan dan pengabdian PCPM Colomadu.'}
                    </p>

                    <Link
                      to={`/layanan/${item.slug}`}
                      className="layanan-detail-link"
                    >
                      Lihat Selengkapnya <span>→</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Layanan
