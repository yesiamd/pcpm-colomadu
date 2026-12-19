
from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    ProfilOrganisasiViewSet,
    BidangViewSet,
    AnggotaViewSet,
    BeritaViewSet,
    KelolaBeritaViewSet,
    AgendaViewSet,
    PesanPublikViewSet,
    PesanKelolaViewSet,
    TautanTerkaitViewSet,
)

router = DefaultRouter()

router.register("profil", ProfilOrganisasiViewSet, basename="profil")
router.register("bidang", BidangViewSet, basename="bidang")
router.register("anggota", AnggotaViewSet, basename="anggota")
router.register("berita", BeritaViewSet, basename="berita")
router.register("kelola/berita", KelolaBeritaViewSet, basename="kelola-berita")
router.register("agenda", AgendaViewSet, basename="agenda")
router.register("pesan", PesanPublikViewSet, basename="pesan")
router.register("kelola/pesan", PesanKelolaViewSet, basename="kelola-pesan")
router.register("tautan", TautanTerkaitViewSet, basename="tautan")

urlpatterns = [
    path("", include(router.urls)),
]
