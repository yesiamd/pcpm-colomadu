
import { useEffect, useState } from 'react'
import { apiRequest } from '../services/api'
import { getImageUrl } from '../services/image'
import './Agenda.css'

function Agenda() {
  const [agendaAkanDatang, setAgendaAkanDatang] = useState([])
  const [agendaSelesai, setAgendaSelesai] = useState([])
  const [kategori, setKategori] = useState('akan-datang')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const ambilAgenda = async () => {
      try {
        setLoading(true)
        setError('')

        const [akanDatang, selesai] = await Promise.all([
          apiRequest('/api/agenda/?waktu=akan-datang'),
          apiRequest('/api/agenda/?waktu=selesai'),
        ])

        setAgendaAkanDatang(
          Array.isArray(akanDatang)
            ? akanDatang
            : akanDatang.results || []
        )

        setAgendaSelesai(
          Array.isArray(selesai)
            ? selesai
            : selesai.results || []
        )
      } catch (err) {
        console.error('Error agenda:', err)
        setError('Gagal mengambil data agenda.')
      } finally {
        setLoading(false)
      }
    }

    ambilAgenda()
  }, [])

  const daftarAgenda =
    kategori === 'akan-datang'
      ? agendaAkanDatang
      : agendaSelesai

  const formatTanggal = (tanggal) => {
    if (!tanggal) return '-'

    return new Date(tanggal).toLocaleString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <main className="halaman-agenda">
      <section className="agenda-header">
        <div className="agenda-container">
          <h1>Agenda Kegiatan</h1>
          <p>Informasi jadwal kegiatan PCPM Colomadu.</p>
        </div>
      </section>

      <section className="agenda-container agenda-content">
        <div className="agenda-tabs">
          <button
            className={kategori === 'akan-datang' ? 'aktif' : ''}
            onClick={() => setKategori('akan-datang')}
          >
            Agenda Mendatang
          </button>

          <button
            className={kategori === 'selesai' ? 'aktif' : ''}
            onClick={() => setKategori('selesai')}
          >
            Agenda Selesai
          </button>
        </div>

        {loading ? (
          <p className="agenda-info">Memuat agenda...</p>
        ) : error ? (
          <p className="agenda-info">{error}</p>
        ) : daftarAgenda.length === 0 ? (
          <div className="agenda-kosong">
            <h3>Belum ada agenda kegiatan.</h3>
            <p>Informasi kegiatan akan ditampilkan di halaman ini.</p>
          </div>
        ) : (
          <div className="agenda-list">
            {daftarAgenda.map((item) => (
              <article className="agenda-card" key={item.id}>
                {item.gambar && (
                  <img
                    src={getImageUrl(item.gambar)}
                    alt={`Dokumentasi ${item.nama_kegiatan}`}
                    className="agenda-image"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                )}

                <div className="agenda-card-content">
                  <h2>{item.nama_kegiatan}</h2>

                  <p>{item.deskripsi}</p>

                  <div className="agenda-detail">
                    <p>
                      <strong>Mulai:</strong>{' '}
                      {formatTanggal(item.waktu_mulai)}
                    </p>

                    <p>
                      <strong>Selesai:</strong>{' '}
                      {formatTanggal(item.waktu_selesai)}
                    </p>

                    <p>
                      <strong>Lokasi:</strong> {item.lokasi || '-'}
                    </p>

                    {item.keterangan && (
                      <p>
                        <strong>Keterangan:</strong> {item.keterangan}
                      </p>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default Agenda
