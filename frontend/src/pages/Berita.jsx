
import { useEffect, useState } from 'react'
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
        params.append('search', keyword)
      }

      const data = await apiRequest(`/api/berita/?${params.toString()}`)

      setBerita(data.results || [])
      setTotal(data.count || 0)
      setHalaman(page)
    } catch (err) {
      setError('Gagal mengambil data berita. Silakan coba kembali.')
      console.error(err)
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
          <h1>Berita</h1>
          <p>Informasi dan kabar terbaru PCPM Colomadu.</p>
        </div>
      </section>

      <section className="berita-container berita-content">
        <form className="berita-search" onSubmit={cariBerita}>
          <input
            type="text"
            placeholder="Cari berita..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit">Cari</button>
        </form>

        {loading ? (
          <p className="berita-info">Memuat berita...</p>
        ) : error ? (
          <p className="berita-info">{error}</p>
        ) : berita.length === 0 ? (
          <div className="berita-kosong">
            <h3>Berita belum tersedia</h3>
            <p>Belum ada berita yang dapat ditampilkan.</p>
          </div>
        ) : (
          <>
            <div className="berita-grid">
              {berita.map((item) => (
                <article className="berita-card" key={item.id || item.slug}>
                  {item.gambar && (
                    <img
                      src={item.gambar}
                      alt={item.judul}
                      className="berita-image"
                    />
                  )}

                  <div className="berita-card-content">
                    <h2>{item.judul}</h2>
                    <p>{item.ringkasan}</p>
                    <a href={`/berita/${item.slug}`}>
                      Baca Selengkapnya →
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {totalHalaman > 1 && (
              <div className="berita-pagination">
                <button
                  disabled={halaman === 1}
                  onClick={() => ambilBerita(halaman - 1, search)}
                >
                  Sebelumnya
                </button>

                <span>
                  Halaman {halaman} dari {totalHalaman}
                </span>

                <button
                  disabled={halaman === totalHalaman}
                  onClick={() => ambilBerita(halaman + 1, search)}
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