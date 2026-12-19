
from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    ProfilOrganisasiViewSet,
    BidangViewSet,
    PengurusViewSet,
    AnggotaViewSet,
    LayananViewSet,
    BeritaViewSet,
    KelolaBeritaViewSet,
    AgendaViewSet,
    PesanPublikViewSet,
    PesanKelolaViewSet,
    TautanTerkaitViewSet,
)

router = DefaultRouter()

# API Publik
router.register("profil", ProfilOrganisasiViewSet, basename="profil")
router.register("bidang", BidangViewSet, basename="bidang")
router.register("pengurus", PengurusViewSet, basename="pengurus")
router.register("anggota", AnggotaViewSet, basename="anggota")
router.register("layanan", LayananViewSet, basename="layanan")
router.register("berita", BeritaViewSet, basename="berita")
router.register("agenda", AgendaViewSet, basename="agenda")
router.register("pesan", PesanPublikViewSet, basename="pesan")
router.register("tautan", TautanTerkaitViewSet, basename="tautan")

# API Khusus Admin
router.register(
    "kelola/berita",
    KelolaBeritaViewSet,
    basename="kelola-berita"
)
router.register(
    "kelola/pesan",
    PesanKelolaViewSet,
    basename="kelola-pesan"
)

urlpatterns = [
    path("", include(router.urls)),
]
