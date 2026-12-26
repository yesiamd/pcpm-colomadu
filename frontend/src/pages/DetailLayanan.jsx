
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { apiRequest } from '../services/api'
import './DetailLayanan.css'

function DetailLayanan() {
  const { slug } = useParams()

  const [layanan, setLayanan] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const ambilDetail = async () => {
      try {
        const data = await apiRequest(`/api/layanan/${slug}/`)
        setLayanan(data)
      } catch (err) {
        setError('Detail layanan tidak ditemukan.')
      } finally {
        setLoading(false)
      }
    }

    ambilDetail()
  }, [slug])

  if (loading) {
    return (
      <div className="detail-layanan-message">
        Memuat detail layanan...
      </div>
    )
  }

  if (error || !layanan) {
    return (
      <div className="detail-layanan-message">
        <h2>{error || 'Layanan tidak ditemukan.'}</h2>
        <Link to="/layanan">Kembali ke Layanan</Link>
      </div>
    )
  }

  return (
    <div className="detail-layanan-page">
      <section className="detail-layanan-hero">
        <div className="detail-layanan-container">
          <Link to="/layanan" className="detail-layanan-back">
            ← Kembali ke Layanan
          </Link>

          <span>PCPM COLOMADU</span>
          <h1>{layanan.nama}</h1>
          {layanan.ringkasan && <p>{layanan.ringkasan}</p>}
        </div>
      </section>

      <section className="detail-layanan-section">
        <div className="detail-layanan-container">
          <article className="detail-layanan-content">
            {layanan.gambar && (
              <img
                src={layanan.gambar}
                alt={layanan.nama}
                className="detail-layanan-image"
              />
            )}

            <div className="detail-layanan-body">
              <span className="detail-layanan-category">
                LAYANAN ORGANISASI
              </span>

              <h2>{layanan.nama}</h2>

              <div className="detail-layanan-description">
                {layanan.deskripsi ? (
                  layanan.deskripsi.split('\n').map((paragraf, index) => (
                    <p key={index}>{paragraf}</p>
                  ))
                ) : (
                  <p>Informasi layanan belum tersedia.</p>
                )}
              </div>

              <Link to="/layanan" className="detail-layanan-button">
                ← Kembali ke Daftar Layanan
              </Link>
            </div>
          </article>
        </div>
      </section>
    </div>
  )
}

export default DetailLayanan
