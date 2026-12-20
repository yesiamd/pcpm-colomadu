
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Dashboard.css'

function Dashboard() {
  const navigate = useNavigate()

  const [berita, setBerita] = useState([])
  const [pesan, setPesan] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [halamanAktif, setHalamanAktif] = useState('berita')

  const API_URL = import.meta.env.VITE_API_URL

  const ambilData = async () => {
    setLoading(true)
    setError('')

    const token = localStorage.getItem('access_token')

    if (!token) {
      navigate('/masuk')
      return
    }

    try {
      const headers = {
        Authorization: `Bearer ${token}`,
      }

      const [resBerita, resPesan] = await Promise.all([
        fetch(`${API_URL}/api/kelola/berita/`, { headers }),
        fetch(`${API_URL}/api/kelola/pesan/`, { headers }),
      ])

      if (resBerita.status === 401 || resPesan.status === 401) {
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        navigate('/masuk')
        return
      }

      if (!resBerita.ok || !resPesan.ok) {
        throw new Error('Gagal mengambil data dashboard.')
      }

      const dataBerita = await resBerita.json()
      const dataPesan = await resPesan.json()

      setBerita(
        Array.isArray(dataBerita)
          ? dataBerita
          : dataBerita.results || []
      )

      setPesan(
        Array.isArray(dataPesan)
          ? dataPesan
          : dataPesan.results || []
      )
    } catch (err) {
      setError(err.message || 'Terjadi kesalahan saat mengambil data.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    ambilData()
  }, [])

  const logout = () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    navigate('/masuk')
  }

  const tandaiDibaca = async (id) => {
    const token = localStorage.getItem('access_token')

    try {
      const response = await fetch(
        `${API_URL}/api/kelola/pesan/${id}/tandai-dibaca/`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      if (!response.ok) {
        throw new Error('Gagal menandai pesan.')
      }

      await ambilData()
    } catch (err) {
      alert(err.message)
    }
  }

  const jumlahBelumDibaca = pesan.filter(
    (item) => !item.sudah_dibaca
  ).length

  if (loading) {
    return (
      <main className="dashboard-halaman">
        <p className="dashboard-info">Memuat dashboard...</p>
      </main>
    )
  }

  return (
    <main className="dashboard-halaman">
      <header className="dashboard-header">
        <div>
          <h1>Dashboard Admin</h1>
          <p>Panel pengelolaan website PCPM Colomadu</p>
        </div>

        <button className="dashboard-logout" onClick={logout}>
          Keluar
        </button>
      </header>

      <section className="dashboard-container">
        {error && (
          <div className="dashboard-error">
            {error}
          </div>
        )}

        <div className="dashboard-ringkasan">
          <div className="dashboard-box">
            <h3>Total Berita</h3>
            <p>{berita.length}</p>
          </div>

          <div className="dashboard-box">
            <h3>Total Pesan</h3>
            <p>{pesan.length}</p>
          </div>

          <div className="dashboard-box">
            <h3>Pesan Belum Dibaca</h3>
            <p>{jumlahBelumDibaca}</p>
          </div>
        </div>

        <div className="dashboard-menu">
          <button
            className={halamanAktif === 'berita' ? 'aktif' : ''}
            onClick={() => setHalamanAktif('berita')}
          >
            Kelola Berita
          </button>

          <button
            className={halamanAktif === 'pesan' ? 'aktif' : ''}
            onClick={() => setHalamanAktif('pesan')}
          >
            Pesan Masuk
          </button>
        </div>

        {halamanAktif === 'berita' && (
          <section className="dashboard-tabel">
            <h2>Daftar Berita</h2>

            {berita.length === 0 ? (
              <p className="dashboard-info">
                Belum ada berita yang tersedia.
              </p>
            ) : (
              <div className="dashboard-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>No.</th>
                      <th>Judul Berita</th>
                      <th>Status</th>
                      <th>Tanggal</th>
                    </tr>
                  </thead>

                  <tbody>
                    {berita.map((item, index) => (
                      <tr key={item.id || item.slug || index}>
                        <td>{index + 1}</td>
                        <td>{item.judul}</td>
                        <td>{item.status || '-'}</td>
                        <td>
                          {item.tanggal_publikasi
                            ? new Date(
                                item.tanggal_publikasi
                              ).toLocaleDateString('id-ID')
                            : '-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {halamanAktif === 'pesan' && (
          <section className="dashboard-tabel">
            <h2>Pesan dari Pengunjung</h2>

            {pesan.length === 0 ? (
              <p className="dashboard-info">
                Belum ada pesan masuk.
              </p>
            ) : (
              <div className="dashboard-daftar-pesan">
                {pesan.map((item) => (
                  <article
                    className="dashboard-pesan"
                    key={item.id}
                  >
                    <div className="dashboard-pesan-header">
                      <div>
                        <h3>{item.subjek}</h3>
                        <p>
                          {item.nama} ({item.email})
                        </p>
                      </div>

                      <span
                        className={
                          item.sudah_dibaca
                            ? 'status-dibaca'
                            : 'status-belum'
                        }
                      >
                        {item.sudah_dibaca
                          ? 'Sudah dibaca'
                          : 'Belum dibaca'}
                      </span>
                    </div>

                    <p className="dashboard-isi-pesan">
                      {item.pesan}
                    </p>

                    <small>
                      {item.waktu_kirim
                        ? new Date(
                            item.waktu_kirim
                          ).toLocaleString('id-ID')
                        : '-'}
                    </small>

                    {!item.sudah_dibaca && (
                      <button
                        className="dashboard-tandai"
                        onClick={() => tandaiDibaca(item.id)}
                      >
                        Tandai Sudah Dibaca
                      </button>
                    )}
                  </article>
                ))}
              </div>
            )}
          </section>
        )}
      </section>
    </main>
  )
}

export default Dashboard
