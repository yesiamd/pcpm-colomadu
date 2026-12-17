
from rest_framework.routers import DefaultRouter
from .views import (
    ProfilOrganisasiViewSet,
    BidangViewSet,
    AnggotaViewSet,
    BeritaViewSet,
    AgendaViewSet,
    PesanMasukViewSet,
    TautanTerkaitViewSet,
)

router = DefaultRouter()

router.register("profil", ProfilOrganisasiViewSet, basename="profil")
router.register("bidang", BidangViewSet, basename="bidang")
router.register("anggota", AnggotaViewSet, basename="anggota")
router.register("berita", BeritaViewSet, basename="berita")
router.register("agenda", AgendaViewSet, basename="agenda")
router.register("pesan-masuk", PesanMasukViewSet, basename="pesan-masuk")
router.register("tautan", TautanTerkaitViewSet, basename="tautan")

urlpatterns = router.urls
