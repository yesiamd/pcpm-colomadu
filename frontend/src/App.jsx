
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import MainLayout from './layouts/MainLayout.jsx'

import Home from './pages/Home.jsx'
import Profil from './pages/Profil.jsx'
import Bidang from './pages/Bidang.jsx'
import DetailBidang from './pages/DetailBidang.jsx'

import Layanan from './pages/Layanan.jsx'
import DetailLayanan from './pages/DetailLayanan.jsx'

import Berita from './pages/Berita.jsx'
import DetailBerita from './pages/DetailBerita.jsx'
import Agenda from './pages/Agenda.jsx'
import Kontak from './pages/Kontak.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<MainLayout><Home /></MainLayout>}
        />

        <Route
          path="/profil"
          element={<MainLayout><Profil /></MainLayout>}
        />

        <Route
          path="/bidang"
          element={<MainLayout><Bidang /></MainLayout>}
        />

        <Route
          path="/bidang/:slug"
          element={<MainLayout><DetailBidang /></MainLayout>}
        />

        <Route
          path="/layanan"
          element={<MainLayout><Layanan /></MainLayout>}
        />

        <Route
          path="/layanan/:slug"
          element={<MainLayout><DetailLayanan /></MainLayout>}
        />

        <Route
          path="/berita"
          element={<MainLayout><Berita /></MainLayout>}
        />

        <Route
          path="/berita/:slug"
          element={<MainLayout><DetailBerita /></MainLayout>}
        />

        <Route
          path="/agenda"
          element={<MainLayout><Agenda /></MainLayout>}
        />

        <Route
          path="/kontak"
          element={<MainLayout><Kontak /></MainLayout>}
        />

        <Route
          path="/masuk"
          element={<MainLayout><Login /></MainLayout>}
        />

        <Route
          path="/kelola"
          element={<Dashboard />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
