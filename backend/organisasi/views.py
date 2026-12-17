
from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from .models import (
    ProfilOrganisasi,
    Bidang,
    Anggota,
    Berita,
    Agenda,
    PesanMasuk,
    TautanTerkait,
)

from .serializers import (
    ProfilOrganisasiSerializer,
    BidangSerializer,
    AnggotaSerializer,
    BeritaSerializer,
    AgendaSerializer,
    PesanMasukSerializer,
    TautanTerkaitSerializer,
)


class ProfilOrganisasiViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = ProfilOrganisasi.objects.all()
    serializer_class = ProfilOrganisasiSerializer
    permission_classes = [AllowAny]


class BidangViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Bidang.objects.all()
    serializer_class = BidangSerializer
    permission_classes = [AllowAny]


class AnggotaViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Anggota.objects.all()
    serializer_class = AnggotaSerializer
    permission_classes = [AllowAny]


class BeritaViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Berita.objects.filter(status="terbit")
    serializer_class = BeritaSerializer
    permission_classes = [AllowAny]


class AgendaViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Agenda.objects.all()
    serializer_class = AgendaSerializer
    permission_classes = [AllowAny]


class PesanMasukViewSet(viewsets.ModelViewSet):
    queryset = PesanMasuk.objects.all()
    serializer_class = PesanMasukSerializer
    permission_classes = [AllowAny]


class TautanTerkaitViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = TautanTerkait.objects.all()
    serializer_class = TautanTerkaitSerializer
    permission_classes = [AllowAny]
