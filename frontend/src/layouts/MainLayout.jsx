
import { Link, NavLink } from 'react-router-dom'

function MainLayout({ children }) {
  const menu = [
    { label: 'Beranda', path: '/' },
    { label: 'Profil', path: '/profil' },
    { label: 'Bidang', path: '/bidang' },
    { label: 'Layanan', path: '/layanan' },
    { label: 'Berita', path: '/berita' },
    { label: 'Agenda', path: '/agenda' },
    { label: 'Kontak', path: '/kontak' },
  ]

  return (
    <div className="site-wrapper">
      <div className="top-bar">
        <div className="container top-bar-content">
          <span>Pimpinan Cabang Pemuda Muhammadiyah</span>
          <span>Kecamatan Colomadu, Kabupaten Karanganyar</span>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-content">
          <Link to="/" className="brand">
            <img
              src="/logo_pemuda_muhammadiyah.png"
              alt="Logo Pemuda Muhammadiyah"
              className="brand-logo"
            />

            <div className="brand-text">
              <strong>PEMUDA MUHAMMADIYAH</strong>
              <span>PCPM COLOMADU</span>
            </div>
          </Link>

          <nav className="main-nav">
            {menu.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  isActive ? 'nav-link active' : 'nav-link'
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="main-content">
        {children}
      </main>

      <footer className="site-footer">
        <div className="container footer-content">
          <div className="footer-brand">
            <h3>PCPM COLOMADU</h3>
            <p>
              Pimpinan Cabang Pemuda Muhammadiyah
              Kecamatan Colomadu, Kabupaten Karanganyar.
            </p>
          </div>

          <div className="footer-contact">
            <h4>Informasi Kontak</h4>
            <p>
              Jl. Proklamasi, Gonggangan RT 02 / RW 01,
              Bolon, Colomadu, Karanganyar.
            </p>
            <p>+62 813-9149-6760</p>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container">
            <p>
              Website ini dibuat untuk tugas kuliah Pemrograman Web
              berbasis Framework, bukan website resmi PCPM Colomadu.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default MainLayout
