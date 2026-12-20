
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layanan from './pages/Layanan'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
<<<<<<< Updated upstream
import Berita from './pages/Berita'
=======
import Profil from './pages/Profil'
>>>>>>> Stashed changes

function HalamanSementara({ judul }) {
  return (
    <div className="container">
      <h1>{judul}</h1>
      <p>Halaman website PCPM Colomadu.</p>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* BERANDA */}
        <Route
          path="/"
          element={
            <MainLayout>
              <Home />
            </MainLayout>
          }
        />


        <Route path="/profil" element={<MainLayout><HalamanSementara judul="Profil Organisasi" /></MainLayout>} />
        <Route path="/layanan" element={<MainLayout><HalamanSementara judul="Layanan" /></MainLayout>} />
        <Route path="/layanan/:slug" element={<MainLayout><HalamanSementara judul="Detail Layanan" /></MainLayout>} />

        <Route
          path="/berita"
          element={
            <MainLayout>
              <Berita />
            </MainLayout>
          }
        />

        <Route path="/berita/:slug" element={<MainLayout><HalamanSementara judul="Detail Berita" /></MainLayout>} />
        <Route path="/agenda" element={<MainLayout><HalamanSementara judul="Agenda" /></MainLayout>} />
        <Route path="/kontak" element={<MainLayout><HalamanSementara judul="Kontak" /></MainLayout>} />
=======
        {/* PROFIL */}
        <Route
          path="/profil"
          element={
            <MainLayout>
              <Profil />
            </MainLayout>
          }
        />
>>>>>>> Stashed changes

        {/* LAYANAN */}
            <Route
        path="/layanan"
        element={
          <MainLayout>
            <Layanan />
          </MainLayout>
  }
/>

        <Route
          path="/layanan/:slug"
          element={
            <MainLayout>
              <HalamanSementara judul="Detail Layanan" />
            </MainLayout>
          }
        />

        {/* BERITA */}
        <Route
          path="/berita"
          element={
            <MainLayout>
              <HalamanSementara judul="Berita" />
            </MainLayout>
          }
        />

        <Route
          path="/berita/:slug"
          element={
            <MainLayout>
              <HalamanSementara judul="Detail Berita" />
            </MainLayout>
          }
        />

        {/* AGENDA */}
        <Route
          path="/agenda"
          element={
            <MainLayout>
              <HalamanSementara judul="Agenda" />
            </MainLayout>
          }
        />

        {/* KONTAK */}
        <Route
          path="/kontak"
          element={
            <MainLayout>
              <HalamanSementara judul="Kontak" />
            </MainLayout>
          }
        />

        {/* ADMIN */}
        <Route
          path="/masuk"
          element={<HalamanSementara judul="Masuk Admin" />}
        />

        <Route
          path="/kelola"
          element={<HalamanSementara judul="Dashboard Admin" />}
        />

        {/* 404 */}
        <Route
          path="*"
          element={
            <MainLayout>
              <HalamanSementara judul="404 - Halaman Tidak Ditemukan" />
            </MainLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
