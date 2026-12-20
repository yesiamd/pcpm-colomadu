
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Dashboard.css'

function Dashboard() {
  const navigate = useNavigate()
  const API_URL = import.meta.env.VITE_API_URL

  const [berita, setBerita] = useState([])
  const [pesan, setPesan] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [halamanAktif, setHalamanAktif] = useState('berita')

  const [formTerbuka, setFormTerbuka] = useState(false)
  const [sedangMenyimpan, setSedangMenyimpan] = useState(false)
  const [editId, setEditId] = useState(null)
  const [pesanSukses, setPesanSukses] = useState('')

  const formAwal = {
    judul: '',
    ringkasan: '',
    isi: '',
    sumber_url: '',
    status: 'draf',
    tanggal_publikasi: '',
    tanggal_terbit: '',
    gambar: null,
  }

  const [form, setForm] = useState(formAwal)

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

  const bukaFormTambah = () => {
    setEditId(null)
    setForm(formAwal)
    setPesanSukses('')
    setError('')
    setFormTerbuka(true)
  }

  const bukaFormEdit = (item) => {
    setEditId(item.id)

    setForm({
      judul: item.judul || '',
      ringkasan: item.ringkasan || '',
      isi: item.isi || '',
      sumber_url: item.sumber_url || '',
      status: item.status || 'draf',
      tanggal_publikasi: item.tanggal_publikasi || '',
      tanggal_terbit: item.tanggal_terbit
        ? item.tanggal_terbit.slice(0, 16)
        : '',
      gambar: null,
    })

    setPesanSukses('')
    setError('')
    setFormTerbuka(true)
  }

  const tutupForm = () => {
    setFormTerbuka(false)
    setEditId(null)
    setForm(formAwal)
    setError('')
  }

  const ubahForm = (e) => {
    const { name, value, files } = e.target

    setForm((sebelumnya) => ({
      ...sebelumnya,
      [name]: name === 'gambar' ? files[0] || null : value,
    }))
  }

  const simpanBerita = async (e) => {
    e.preventDefault()

    const token = localStorage.getItem('access_token')

    if (!token) {
      navigate('/masuk')
      return
    }

    if (form.status === 'terbit' && !form.tanggal_terbit) {
      setError('Isi tanggal dan waktu terbit jika berita akan dipublikasikan.')
      return
    }

    setSedangMenyimpan(true)
    setError('')
    setPesanSukses('')

    try {
      const data = new FormData()

      data.append('judul', form.judul)
      data.append('ringkasan', form.ringkasan)
      data.append('isi', form.isi)
      data.append('sumber_url', form.sumber_url)
      data.append('status', form.status)
      data.append('tanggal_publikasi', form.tanggal_publikasi)
      data.append('tanggal_terbit', form.tanggal_terbit
        ? new Date(form.tanggal_terbit).toISOString()
        : '')

      if (form.gambar) {
        data.append('gambar', form.gambar)
      }

      const response = await fetch(
        editId
          ? `${API_URL}/api/kelola/berita/${editId}/`
          : `${API_URL}/api/kelola/berita/`,
        {
          method: editId ? 'PATCH' : 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: data,
        }
      )

      if (response.status === 401) {
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        navigate('/masuk')
        return
      }

      if (!response.ok) {
        const hasil = await response.json()
        const detail = Object.entries(hasil)
          .map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : value}`)
          .join('\n')

        throw new Error(detail || 'Gagal menyimpan berita.')
      }

      setPesanSukses(
        editId
          ? 'Berita berhasil diperbarui.'
          : 'Berita berhasil ditambahkan.'
      )

      setFormTerbuka(false)
      setEditId(null)
      setForm(formAwal)

      await ambilData()
    } catch (err) {
      setError(err.message || 'Terjadi kesalahan saat menyimpan berita.')
    } finally {
      setSedangMenyimpan(false)
    }
  }

  const hapusBerita = async (id) => {
    const yakin = window.confirm(
      'Apakah kamu yakin ingin menghapus berita ini?'
    )

    if (!yakin) return

    const token = localStorage.getItem('access_token')

    try {
      const response = await fetch(
        `${API_URL}/api/kelola/berita/${id}/`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      if (response.status === 401) {
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        navigate('/masuk')
        return
      }

      if (!response.ok) {
        throw new Error('Gagal menghapus berita.')
      }

      setPesanSukses('Berita berhasil dihapus.')
      await ambilData()
    } catch (err) {
      setError(err.message)
    }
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

        {pesanSukses && (
          <div className="dashboard-sukses">
            {pesanSukses}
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
            onClick={() => {
              setHalamanAktif('berita')
              setFormTerbuka(false)
            }}
          >
            Kelola Berita
          </button>

          <button
            className={halamanAktif === 'pesan' ? 'aktif' : ''}
            onClick={() => {
              setHalamanAktif('pesan')
              setFormTerbuka(false)
            }}
          >
            Pesan Masuk
          </button>
        </div>

        {halamanAktif === 'berita' && (
          <section className="dashboard-tabel">
            <div className="dashboard-judul-berita">
              <h2>Daftar Berita</h2>

              {!formTerbuka && (
                <button
                  className="dashboard-tambah"
                  onClick={bukaFormTambah}
                >
                  + Tambah Berita
                </button>
              )}
            </div>

            {formTerbuka && (
              <form
                className="dashboard-form-berita"
                onSubmit={simpanBerita}
              >
                <h3>
                  {editId ? 'Edit Berita' : 'Tambah Berita Baru'}
                </h3>

                <label htmlFor="judul">Judul Berita *</label>
                <input
                  id="judul"
                  name="judul"
                  type="text"
                  value={form.judul}
                  onChange={ubahForm}
                  maxLength={200}
                  required
                />

                <label htmlFor="ringkasan">Ringkasan</label>
                <textarea
                  id="ringkasan"
                  name="ringkasan"
                  value={form.ringkasan}
                  onChange={ubahForm}
                  maxLength={300}
                  rows="3"
                />

                <label htmlFor="isi">Isi Berita *</label>
                <textarea
                  id="isi"
                  name="isi"
                  value={form.isi}
                  onChange={ubahForm}
                  rows="8"
                  required
                />

                <label htmlFor="gambar">Gambar Berita</label>
                <input
                  id="gambar"
                  name="gambar"
                  type="file"
                  accept="image/*"
                  onChange={ubahForm}
                />

                <label htmlFor="sumber_url">URL Sumber Berita</label>
                <input
                  id="sumber_url"
                  name="sumber_url"
                  type="url"
                  value={form.sumber_url}
                  onChange={ubahForm}
                  placeholder="https://contoh.com"
                />

                <label htmlFor="tanggal_publikasi">
                  Tanggal Publikasi
                </label>
                <input
                  id="tanggal_publikasi"
                  name="tanggal_publikasi"
                  type="date"
                  value={form.tanggal_publikasi}
                  onChange={ubahForm}
                />

                <label htmlFor="status">Status Berita</label>
                <select
                  id="status"
                  name="status"
                  value={form.status}
                  onChange={ubahForm}
                >
                  <option value="draf">Draf</option>
                  <option value="terbit">Terbit</option>
                </select>

                <label htmlFor="tanggal_terbit">
                  Tanggal dan Waktu Terbit
                </label>
                <input
                  id="tanggal_terbit"
                  name="tanggal_terbit"
                  type="datetime-local"
                  value={form.tanggal_terbit}
                  onChange={ubahForm}
                />

                <p className="dashboard-bantuan">
                  Berita dengan status Terbit hanya akan muncul di halaman
                  publik jika tanggal terbit sudah tiba.
                </p>

                <div className="dashboard-aksi-form">
                  <button
                    type="submit"
                    className="dashboard-simpan"
                    disabled={sedangMenyimpan}
                  >
                    {sedangMenyimpan
                      ? 'Menyimpan...'
                      : editId
                        ? 'Simpan Perubahan'
                        : 'Simpan Berita'}
                  </button>

                  <button
                    type="button"
                    className="dashboard-batal"
                    onClick={tutupForm}
                    disabled={sedangMenyimpan}
                  >
                    Batal
                  </button>
                </div>
              </form>
            )}

            {berita.length === 0 ? (
              <p className="dashboard-info">
                Belum ada berita yang tersedia. Klik Tambah Berita untuk
                membuat berita pertama.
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
                      <th>Aksi</th>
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
                        <td>
                          <div className="dashboard-aksi-tabel">
                            <button
                              className="dashboard-edit"
                              onClick={() => bukaFormEdit(item)}
                            >
                              Edit
                            </button>

                            <button
                              className="dashboard-hapus"
                              onClick={() => hapusBerita(item.id)}
                            >
                              Hapus
                            </button>
                          </div>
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
