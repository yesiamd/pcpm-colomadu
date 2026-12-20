
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { apiRequest } from '../services/api'
import './DetailBerita.css'

function DetailBerita() {
  const { slug } = useParams()

  const [berita, setBerita] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const ambilDetailBerita = async () => {
      try {
        setLoading(true)
        setError('')

        const data = await apiRequest(`/api/berita/${slug}/`)
        setBerita(data)
      } catch (err) {
        console.error(err)
        setError('Berita tidak ditemukan atau gagal dimuat.')
      } finally {
        setLoading(false)
      }
    }

    ambilDetailBerita()
  }, [slug])

  if (loading) {
    return <div className="detail-berita-info">Memuat berita...</div>
  }

  if (error || !berita) {
    return (
      <div className="detail-berita-info">
        <h2>{error || 'Berita tidak ditemukan.'}</h2>
        <Link to="/berita">← Kembali ke daftar berita</Link>
      </div>
    )
  }

  return (
    <main className="detail-berita">
      <div className="detail-berita-container">
        <Link to="/berita" className="detail-berita-kembali">
          ← Kembali ke Berita
        </Link>

        <article className="detail-berita-artikel">
          <h1>{berita.judul}</h1>

          {berita.tanggal_publikasi && (
            <p className="detail-berita-tanggal">
              {new Date(berita.tanggal_publikasi).toLocaleDateString(
                'id-ID',
                {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                }
              )}
            </p>
          )}

          {berita.gambar && (
            <img
              src={berita.gambar}
              alt={berita.judul}
              className="detail-berita-gambar"
            />
          )}

          <div className="detail-berita-isi">
            {berita.isi}
          </div>

          {berita.sumber_url && (
            <p className="detail-berita-sumber">
              Sumber:{' '}
              <a
                href={berita.sumber_url}
                target="_blank"
                rel="noreferrer"
              >
                Baca sumber berita
              </a>
            </p>
          )}
        </article>
      </div>
    </main>
  )
}

export default DetailBerita
