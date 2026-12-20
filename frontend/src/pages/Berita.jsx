
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiRequest } from '../services/api'
import './Berita.css'

function Berita() {
  const [berita, setBerita] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [halaman, setHalaman] = useState(1)
  const [total, setTotal] = useState(0)

  const ambilBerita = async (page = 1, keyword = '') => {
    try {
      setLoading(true)
      setError('')

      const params = new URLSearchParams()
      params.append('page', page)

      if (keyword.trim()) {
        params.append('search', keyword.trim())
      }

      const data = await apiRequest(
        `/api/berita/?${params.toString()}`
      )

      setBerita(data.results || [])
      setTotal(data.count || 0)
      setHalaman(page)
    } catch (err) {
      console.error(err)
      setError('Gagal mengambil berita. Silakan coba kembali.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    ambilBerita()
  }, [])

  const cariBerita = (e) => {
    e.preventDefault()
    ambilBerita(1, search)
  }

  const totalHalaman = Math.ceil(total / 6)

  return (
    <main className="halaman-berita">
      <section className="berita-header">
        <div className="berita-container">
          <h1>Berita Terbaru</h1>
          <p>
            Informasi, kegiatan, dan kabar terbaru
            PCPM Colomadu.
          </p>
        </div>
      </section>

      <section className="berita-container berita-content">

        {/* Pencarian Berita */}
        <form className="berita-search" onSubmit={cariBerita}>
          <input
            type="text"
            placeholder="Cari berita..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button type="submit">
            Cari
          </button>
        </form>

        {/* Loading */}
        {loading && (
          <p className="berita-info">
            Memuat berita...
          </p>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="berita-info">
            <p>{error}</p>
            <button onClick={() => ambilBerita(halaman, search)}>
              Coba Lagi
            </button>
          </div>
        )}

        {/* Berita Kosong */}
        {!loading && !error && berita.length === 0 && (
          <div className="berita-kosong">
            <h3>Belum ada berita yang tersedia.</h3>
            <p>
              Silakan kunjungi kembali halaman ini
              untuk mendapatkan informasi terbaru.
            </p>
          </div>
        )}

        {/* Daftar Berita */}
        {!loading && !error && berita.length > 0 && (
          <>
            <div className="berita-grid">
              {berita.map((item) => (
                <article
                  className="berita-card"
                  key={item.id || item.slug}
                >
                  {item.gambar ? (
                    <img
                      src={item.gambar}
                      alt={item.judul}
                      className="berita-image"
                    />
                  ) : (
                    <div className="berita-image-placeholder">
                      Berita PCPM Colomadu
                    </div>
                  )}

                  <div className="berita-card-content">
                    {item.tanggal_publikasi && (
                      <p className="berita-tanggal">
                        {new Date(
                          item.tanggal_publikasi
                        ).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </p>
                    )}

                    <h2>{item.judul}</h2>

                    <p className="berita-ringkasan">
                      {item.ringkasan}
                    </p>

                    <Link to={`/berita/${item.slug}`}>
                      Baca Selengkapnya →
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            {totalHalaman > 1 && (
              <div className="berita-pagination">
                <button
                  disabled={halaman === 1}
                  onClick={() =>
                    ambilBerita(halaman - 1, search)
                  }
                >
                  Sebelumnya
                </button>

                <span>
                  Halaman {halaman} dari {totalHalaman}
                </span>

                <button
                  disabled={halaman === totalHalaman}
                  onClick={() =>
                    ambilBerita(halaman + 1, search)
                  }
                >
                  Berikutnya
                </button>
              </div>
            )}
          </>
        )}

      </section>
    </main>
  )
}

export default Berita
