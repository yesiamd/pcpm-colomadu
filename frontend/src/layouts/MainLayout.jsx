
import { Link } from 'react-router-dom'

function MainLayout({ children }) {
  return (
    <>
      <header>
        <div className="container">
          <div className="brand">
            <Link to="/">PCPM Colomadu</Link>
          </div>

          <nav>
            <Link to="/">Beranda</Link>
            <Link to="/profil">Profil</Link>
            <Link to="/layanan">Layanan</Link>
            <Link to="/berita">Berita</Link>
            <Link to="/agenda">Agenda</Link>
            <Link to="/kontak">Kontak</Link>
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <footer>
        <div className="container">
          <p>
            Website ini dibuat untuk tugas kuliah Pemrograman Web
            berbasis Framework, bukan website resmi PCPM Colomadu.
          </p>
        </div>
      </footer>
    </>
  )
}

export default MainLayout
