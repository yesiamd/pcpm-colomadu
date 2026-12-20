
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import Berita from './pages/Berita'
import DetailBerita from './pages/DetailBerita'
import Agenda from './pages/Agenda'
import Kontak from './pages/Kontak'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'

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

        <Route
          path="/berita"
          element={
            <MainLayout>
              <Berita />
            </MainLayout>
          }
        />

        <Route
          path="/berita/:slug"
          element={
            <MainLayout>
              <DetailBerita />
            </MainLayout>
          }
        />

        <Route
          path="/agenda"
          element={
            <MainLayout>
              <Agenda />
            </MainLayout>
          }
        />

        <Route
          path="/kontak"
          element={
            <MainLayout>
              <Kontak />
            </MainLayout>
          }
        />
        <Route
          path="/masuk"
          element={
            <MainLayout>
              <Login />
            </MainLayout>
          }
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
