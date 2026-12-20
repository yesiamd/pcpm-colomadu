
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import Berita from './pages/Berita'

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

        <Route path="/masuk" element={<HalamanSementara judul="Masuk Admin" />} />
        <Route path="/kelola" element={<HalamanSementara judul="Dashboard Admin" />} />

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
