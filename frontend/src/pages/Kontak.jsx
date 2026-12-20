
import { useState } from 'react'
import './Kontak.css'

function Kontak() {
  const [form, setForm] = useState({
    nama: '',
    email: '',
    subjek: '',
    pesan: '',
  })

  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState('')
  const [tipeStatus, setTipeStatus] = useState('')

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus('')
    setTipeStatus('')

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/pesan/`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(form),
        }
      )

      if (!response.ok) {
        throw new Error('Pesan gagal dikirim. Silakan coba kembali.')
      }

      setStatus('Pesan berhasil dikirim! Terima kasih telah menghubungi kami.')
      setTipeStatus('sukses')

      setForm({
        nama: '',
        email: '',
        subjek: '',
        pesan: '',
      })
    } catch (error) {
      setStatus(error.message || 'Terjadi kesalahan saat mengirim pesan.')
      setTipeStatus('gagal')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="halaman-kontak">
      <section className="kontak-header">
        <h1>Hubungi Kami</h1>
        <p>
          Sampaikan pesan, pertanyaan, atau saran kepada PCPM Colomadu.
        </p>
      </section>

      <section className="kontak-container">
        <div className="kontak-info">
          <h2>Kontak PCPM Colomadu</h2>
          <p>
            Silakan gunakan formulir berikut untuk menghubungi
            pengelola website PCPM Colomadu.
          </p>
        </div>

        <form className="kontak-form" onSubmit={handleSubmit}>
          <label htmlFor="nama">Nama Lengkap</label>
          <input
            id="nama"
            name="nama"
            type="text"
            value={form.nama}
            onChange={handleChange}
            placeholder="Masukkan nama lengkap"
            required
          />

          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Masukkan alamat email"
            required
          />

          <label htmlFor="subjek">Subjek</label>
          <input
            id="subjek"
            name="subjek"
            type="text"
            value={form.subjek}
            onChange={handleChange}
            placeholder="Masukkan subjek pesan"
            required
          />

          <label htmlFor="pesan">Pesan</label>
          <textarea
            id="pesan"
            name="pesan"
            value={form.pesan}
            onChange={handleChange}
            placeholder="Tuliskan pesan kamu..."
            rows="5"
            required
          />

          {status && (
            <div
              className={`kontak-status ${tipeStatus}`}
              role="alert"
            >
              <span className="status-icon">
                {tipeStatus === 'sukses' ? '✓' : '!'}
              </span>
              <span>{status}</span>
            </div>
          )}

          <button type="submit" disabled={loading}>
            {loading ? 'Mengirim...' : 'Kirim Pesan'}
          </button>
        </form>
      </section>
    </main>
  )
}

export default Kontak
