
import { Link } from 'react-router-dom'

const daftarBidang = [
  {
    slug: 'kaderisasi-organisasi-keanggotaan',
    nomor: '01',
    nama: 'Kaderisasi, Organisasi, dan Keanggotaan',
    deskripsi:
      'Bidang yang berfokus pada penguatan kaderisasi, pengembangan organisasi, dan keanggotaan.',
  },
  {
    slug: 'hikmah-dakwah-kajian',
    nomor: '02',
    nama: 'Hikmah, Dakwah, dan Kajian',
    deskripsi:
      'Bidang yang berfokus pada kegiatan dakwah, kajian, dan penguatan nilai-nilai keislaman.',
  },
  {
    slug: 'kokam-dan-sar',
    nomor: '03',
    nama: 'KOKAM dan SAR',
    deskripsi:
      'Bidang yang berkaitan dengan Komando Kesiapsiagaan Angkatan Muda Muhammadiyah dan kegiatan SAR.',
  },
  {
    slug: 'ekonomi-kewirausahaan',
    nomor: '04',
    nama: 'Ekonomi dan Kewirausahaan',
    deskripsi:
      'Bidang yang berfokus pada pengembangan potensi ekonomi dan kewirausahaan kader.',
  },
  {
    slug: 'pemuda-olahraga-it',
    nomor: '05',
    nama: 'Pemuda, Olahraga, dan IT',
    deskripsi:
      'Bidang yang berkaitan dengan pengembangan pemuda, olahraga, dan teknologi informasi.',
  },
  {
    slug: 'hukum-ham-hubungan-antar-lembaga',
    nomor: '06',
    nama: 'Hukum, HAM, dan Hubungan Antar Lembaga',
    deskripsi:
      'Bidang yang berfokus pada hukum, hak asasi manusia, dan hubungan antar lembaga.',
  },
]

function Layanan() {
  return (
    <div className="layanan-page">

      <section className="layanan-hero">
        <div className="container">
          <span>ORGANISASI PCPM COLOMADU</span>
          <h1>Bidang Organisasi</h1>
          <p>
            Mengenal enam bidang dalam struktur kepengurusan
            Pimpinan Cabang Pemuda Muhammadiyah Colomadu.
          </p>
        </div>
      </section>

      <section className="container layanan-content">
        <div className="section-heading">
          <span>STRUKTUR ORGANISASI</span>
          <h2>Bidang Kepengurusan</h2>
          <p>
            Setiap bidang memiliki ruang lingkup tugas
            dalam mendukung jalannya organisasi.
          </p>
        </div>

        <div className="layanan-grid">
          {daftarBidang.map((item) => (
            <article className="layanan-card" key={item.slug}>
              <span className="layanan-number">
                {item.nomor}
              </span>

              <h3>{item.nama}</h3>
              <p>{item.deskripsi}</p>

              <Link to={`/layanan/${item.slug}`}>
                Lihat detail →
              </Link>
            </article>
          ))}
        </div>
      </section>

    </div>
  )
}

export default Layanan
