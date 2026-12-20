
import { Link } from 'react-router-dom'

const sejarah = [
  {
    tahun: '1932',
    judul: 'Kelahiran Pemuda Muhammadiyah',
    deskripsi:
      'Pemuda Muhammadiyah lahir pada 2 Mei 1932, berawal dari gerakan Siswo Proyo Priyo (SPP) yang dirintis oleh KH Ahmad Dahlan.',
  },
  {
    tahun: '1957',
    judul: 'Cikal Bakal di Karanganyar',
    deskripsi:
      'Perintisan gerakan Pemuda Muhammadiyah di Karanganyar dipelopori oleh Achmad Samsuri di bawah Cabang Muhammadiyah Karanganyar.',
  },
  {
    tahun: '1966',
    judul: 'Pembentukan KOKAM',
    deskripsi:
      'KOKAM terbentuk sebagai bagian dari perkembangan gerakan Pemuda Muhammadiyah. Salah satu peristiwa pentingnya adalah Apel Akbar di Stadion 45 Karanganyar.',
  },
  {
    tahun: '1979',
    judul: 'Pembentukan Struktur Organisasi',
    deskripsi:
      'Struktur Pemuda Muhammadiyah Karanganyar mulai terbentuk dan terus mengalami perkembangan hingga sekarang.',
  },
]

const misi = [
  'Peningkatan kualitas kader melalui penguatan spiritual, intelektual, dan moral.',
  'Pengembangan potensi ekonomi dan kemandirian kader.',
  'Melaksanakan dakwah amar ma’ruf nahi munkar secara aktif.',
  'Membangun jaringan dan kerja sama strategis.',
]

const tujuan = [
  'Membentuk generasi muda Islam yang beriman, berilmu, dan berakhlak mulia.',
  'Meningkatkan kualitas kader dalam aspek spiritual, intelektual, dan moral.',
  'Mengembangkan potensi dan kemandirian ekonomi kader.',
  "Mengembangkan dakwah amar ma'ruf nahi munkar.",
  'Membangun kerja sama dengan berbagai pihak untuk mendukung kemajuan organisasi dan masyarakat.',
]

const nilai = ['Iman', 'Ilmu', 'Amal', 'Akhlaq']

const pengurus = [
  { jabatan: 'Ketua', nama: 'Dedy Suwarto' },
  { jabatan: 'Sekretaris', nama: 'Asykar Alam H.' },
  { jabatan: 'Bendahara', nama: 'Yonanda' },
]

const bidang = [
  { nama: 'Kaderisasi, Organisasi, dan Keanggotaan', ketua: 'Darmadi' },
  { nama: 'Hikmah, Dakwah, dan Kajian', ketua: 'Mulyana' },
  { nama: 'KOKAM dan SAR', ketua: 'Qomarudin' },
  { nama: 'Ekonomi dan Kewirausahaan', ketua: 'Faizal Ahmad Dena' },
  { nama: 'Pemuda, Olahraga, dan IT', ketua: 'Arrijal Amar Ma’ruf' },
  { nama: 'Hukum, HAM, dan Hubungan Antar Lembaga', ketua: 'Shandy Surya Sihdarma' },
]

function Profil() {
  return (
    <div className="profil-page">

      {/* HEADER PROFIL */}
      <section className="profil-hero">
        <div className="container">
          <span>PROFIL ORGANISASI</span>
          <h1>Mengenal PCPM Colomadu</h1>
          <p>
            Pimpinan Cabang Pemuda Muhammadiyah
            Kecamatan Colomadu, Kabupaten Karanganyar.
          </p>
          <Link to="/" className="profil-back">
            Beranda / Profil
          </Link>
        </div>
      </section>

      {/* IDENTITAS */}
      <section className="container profil-section">
        <div className="section-heading">
          <span>IDENTITAS ORGANISASI</span>
          <h2>Pimpinan Cabang Pemuda Muhammadiyah Colomadu</h2>
        </div>

        <p className="profil-description">
          PCPM Colomadu merupakan Pimpinan Cabang Pemuda
          Muhammadiyah yang berada di wilayah Kecamatan
          Colomadu, Kabupaten Karanganyar. Organisasi ini
          menjadi wadah pembinaan kader muda Muhammadiyah
          dalam bidang dakwah, organisasi, dan pengembangan
          potensi generasi muda.
        </p>
      </section>

      {/* SEJARAH */}
      <section className="profil-section sejarah-section">
        <div className="container">
          <div className="section-heading">
            <span>PERJALANAN ORGANISASI</span>
            <h2>Sejarah Pemuda Muhammadiyah</h2>
            <p>
              Perkembangan Pemuda Muhammadiyah secara nasional
              dan di wilayah Karanganyar.
            </p>
          </div>

          <div className="timeline">
            {sejarah.map((item) => (
              <article className="timeline-item" key={item.tahun}>
                <div className="timeline-year">{item.tahun}</div>
                <div className="timeline-content">
                  <h3>{item.judul}</h3>
                  <p>{item.deskripsi}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* VISI MISI DAN TUJUAN */}
      <section className="container profil-section">
        <div className="visi-box">
          <span>VISI ORGANISASI</span>
          <h2>
            "Pemuda berkeadaban, Meneguhkan Colomadu berkemajuan"
          </h2>
          <p>
            Membangun generasi muda yang berkarakter,
            berakhlak mulia, dan memberikan kontribusi nyata
            bagi kemajuan Colomadu.
          </p>
        </div>

        {/* MISI */}
        <div className="misi-content">
          <div className="section-heading">
            <span>ARAH PERJUANGAN</span>
            <h2>Misi Organisasi</h2>
          </div>

          <div className="misi-list">
            {misi.map((item, index) => (
              <article className="misi-item" key={index}>
                <span>{index + 1}</span>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </div>

        {/* TUJUAN ORGANISASI */}
        <div className="tujuan-content">
          <div className="section-heading">
            <span>ARAH DAN SASARAN ORGANISASI</span>
            <h2>Tujuan Organisasi</h2>
            <p>
              Tujuan yang menjadi arah dalam pengembangan
              organisasi dan pembinaan kader.
            </p>
          </div>

          <div className="tujuan-list">
            {tujuan.map((item, index) => (
              <article className="tujuan-item" key={index}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* NILAI ORGANISASI */}
      <section className="nilai-section">
        <div className="container">
          <div className="section-heading">
            <span>LANDASAN ORGANISASI</span>
            <h2>Nilai-Nilai Organisasi</h2>
          </div>

          <div className="nilai-grid">
            {nilai.map((item, index) => (
              <div className="nilai-card" key={item}>
                <span>0{index + 1}</span>
                <h3>{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PENGURUS */}
      <section className="container profil-section">
        <div className="section-heading">
          <span>KEPENGURUSAN</span>
          <h2>Pengurus Inti</h2>
        </div>

        <div className="pengurus-grid">
          {pengurus.map((item) => (
            <article className="pengurus-card" key={item.jabatan}>
              <div className="pengurus-avatar">
  <svg
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Foto profil belum tersedia"
  >
    <circle cx="12" cy="8" r="4" fill="currentColor" />
    <path
      d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"
      fill="currentColor"
    />
  </svg>
</div>
              <span>{item.jabatan}</span>
              <h3>{item.nama}</h3>
            </article>
          ))}
        </div>
      </section>

      {/* BIDANG */}
      <section className="bidang-section">
        <div className="container">
          <div className="section-heading">
            <span>PERANGKAT ORGANISASI</span>
            <h2>Bidang Kepengurusan</h2>
          </div>

          <div className="bidang-grid">
            {bidang.map((item, index) => (
              <article className="bidang-card" key={item.nama}>
                <span className="bidang-number">
                  0{index + 1}
                </span>
                <h3>{item.nama}</h3>
                <p>Wakil Ketua Bidang</p>
                <strong>{item.ketua}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}

export default Profil
