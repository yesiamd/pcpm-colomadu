from django.conf import settings
from django.core.mail import send_mail

from rest_framework import viewsets, filters
from rest_framework.permissions import AllowAny, IsAdminUser
from rest_framework.pagination import PageNumberPagination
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
class BeritaPagination(PageNumberPagination):
    page_size = 6
    page_size_query_param = "page_size"
    max_page_size = 30

class BeritaViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Berita.objects.published().order_by("-tanggal_terbit")
    serializer_class = BeritaSerializer
    permission_classes = [AllowAny]

    # Pagination berita
    pagination_class = BeritaPagination

    # Search berita
    filter_backends = [filters.SearchFilter]
    search_fields = ["judul", "ringkasan", "isi"]


class AgendaViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Agenda.objects.all()
    serializer_class = AgendaSerializer
    permission_classes = [AllowAny]



class PesanMasukViewSet(viewsets.ModelViewSet):
    queryset = PesanMasuk.objects.all().order_by("-waktu_kirim")
    serializer_class = PesanMasukSerializer

    def get_permissions(self):
        if self.action == "create":
            permission_classes = [AllowAny]
        else:
            permission_classes = [IsAdminUser]

        return [permission() for permission in permission_classes]

    def perform_create(self, serializer):
        pesan = serializer.save()

        subject = f"Pesan Baru dari Website PCPM: {pesan.subjek}"

        message = f"""
Ada pesan baru dari website PCPM Colomadu.

Nama     : {pesan.nama}
Email    : {pesan.email}
Subjek   : {pesan.subjek}

Isi Pesan:
{pesan.pesan}

Waktu    : {pesan.waktu_kirim}
"""

        send_mail(
            subject=subject,
            message=message,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=["colomadupcpm@gmail.com"],
            fail_silently=False,
        )


class TautanTerkaitViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = TautanTerkait.objects.all()
    serializer_class = TautanTerkaitSerializer
    permission_classes = [AllowAny]
