
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { apiRequest } from '../services/api'
import './DetailBidang.css'

function DetailBidang() {
  const { slug } = useParams()

  const [bidang, setBidang] = useState(null)
  const [pengurus, setPengurus] = useState([])
  const [anggota, setAnggota] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function ambilData() {
      try {
        setLoading(true)
        setError('')

        const dataBidang = await apiRequest('/api/bidang/')

        const daftarBidang = Array.isArray(dataBidang)
          ? dataBidang
          : dataBidang.results || []

        const data = daftarBidang.find((item) => {
          const namaSlug = item.slug || item.nama
            ?.toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '')

          return namaSlug === slug
        })

        if (!data) {
          throw new Error('Bidang tidak ditemukan.')
        }

        setBidang(data)

        const [dataPengurus, dataAnggota] = await Promise.all([
          apiRequest('/api/pengurus/'),
          apiRequest('/api/anggota/'),
        ])

        const daftarPengurus = Array.isArray(dataPengurus)
          ? dataPengurus
          : dataPengurus.results || []

        const daftarAnggota = Array.isArray(dataAnggota)
          ? dataAnggota
          : dataAnggota.results || []

        setPengurus(
          daftarPengurus.filter(
            (item) =>
              item.bidang === data.id ||
              item.bidang?.id === data.id
          )
        )

        setAnggota(
          daftarAnggota.filter(
            (item) =>
              item.bidang === data.id ||
              item.bidang?.id === data.id
          )
        )
      } catch (err) {
        setError(err.message || 'Gagal mengambil data bidang.')
      } finally {
        setLoading(false)
      }
    }

    ambilData()
  }, [slug])

  if (loading) {
    return (
      <div className="detail-layanan-page">
        <p>Memuat data bidang...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="detail-layanan-page">
        <div className="container">
          <p>{error}</p>
          <Link to="/bidang">Kembali ke daftar bidang</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="detail-layanan-page">
      <section className="detail-layanan-hero">
        <div className="container">
          <span>ORGANISASI PCPM COLOMADU</span>
          <h1>{bidang.nama}</h1>
          <p>
            {bidang.deskripsi || 'Informasi bidang belum tersedia.'}
          </p>
        </div>
      </section>

      <section className="container detail-layanan-content">
        <Link to="/bidang" className="detail-back">
          ← Kembali ke daftar bidang
        </Link>

        <h2>Penanggung Jawab Bidang</h2>
        <p>{bidang.penanggung_jawab || 'Belum diisi'}</p>

        <h2>Pengurus Bidang</h2>

        {pengurus.length === 0 ? (
          <p>Data pengurus belum tersedia.</p>
        ) : (
          <div className="detail-person-list">
            {pengurus.map((item) => (
              <article key={item.id}>
                <h3>{item.nama}</h3>
                <p>{item.jabatan || 'Pengurus'}</p>
              </article>
            ))}
          </div>
        )}

        <h2>Anggota Bidang</h2>

        {anggota.length === 0 ? (
          <p>Data anggota belum tersedia.</p>
        ) : (
          <div className="detail-person-list">
            {anggota.map((item) => (
              <article key={item.id}>
                <h3>{item.nama}</h3>
                {item.jabatan && <p>{item.jabatan}</p>}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default DetailBidang
