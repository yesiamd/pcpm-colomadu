
from django.conf import settings
from django.core.mail import send_mail
from django.utils import timezone

from rest_framework import viewsets, filters, status
from rest_framework.permissions import AllowAny, IsAdminUser
from rest_framework.pagination import PageNumberPagination
from rest_framework.mixins import CreateModelMixin
from rest_framework.viewsets import GenericViewSet
from rest_framework.decorators import action, api_view
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser


from .models import (
    ProfilOrganisasi,
    Bidang,
    Pengurus,
    Anggota,
    Layanan,
    Berita,
    Agenda,
    PesanMasuk,
    TautanTerkait,
)

from .serializers import (
    ProfilOrganisasiSerializer,
    BidangSerializer,
    PengurusSerializer,
    AnggotaSerializer,
    LayananSerializer,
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


class PengurusViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Pengurus.objects.all()
    serializer_class = PengurusSerializer
    permission_classes = [AllowAny]


class AnggotaViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Anggota.objects.all()
    serializer_class = AnggotaSerializer
    permission_classes = [AllowAny]


class LayananViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Layanan.objects.filter(aktif=True)
    serializer_class = LayananSerializer
    permission_classes = [AllowAny]
    lookup_field = "slug"


class BeritaPagination(PageNumberPagination):
    page_size = 6
    page_size_query_param = "page_size"
    max_page_size = 30


class BeritaViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Berita.objects.published().order_by("-tanggal_terbit")
    serializer_class = BeritaSerializer
    permission_classes = [AllowAny]
    lookup_field = "slug"
    pagination_class = BeritaPagination
    filter_backends = [filters.SearchFilter]
    search_fields = ["judul", "isi"]


class KelolaBeritaViewSet(viewsets.ModelViewSet):
    queryset = Berita.objects.all().order_by("-dibuat_pada")
    serializer_class = BeritaSerializer
    permission_classes = [IsAdminUser]
    parser_classes = [MultiPartParser, FormParser, JSONParser]


class AgendaViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Agenda.objects.all()
    serializer_class = AgendaSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Agenda.objects.all()
        waktu = self.request.query_params.get("waktu")
        sekarang = timezone.now()

        if waktu == "akan-datang":
            return queryset.filter(waktu_mulai__gte=sekarang)

        if waktu == "selesai":
            return queryset.filter(waktu_selesai__lt=sekarang)

        return queryset


class PesanMasukThrottle(AnonRateThrottle):
    scope = "pesan_masuk"


class PesanPublikViewSet(CreateModelMixin, GenericViewSet):
    queryset = PesanMasuk.objects.all()
    serializer_class = PesanMasukSerializer
    permission_classes = [AllowAny]
    throttle_classes = [PesanMasukThrottle]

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


class PesanKelolaViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = PesanMasuk.objects.all().order_by("-waktu_kirim")
    serializer_class = PesanMasukSerializer
    permission_classes = [IsAdminUser]

    @action(detail=True, methods=["post"], url_path="tandai-dibaca")
    def tandai_dibaca(self, request, pk=None):
        pesan = self.get_object()
        pesan.sudah_dibaca = True
        pesan.save(update_fields=["sudah_dibaca"])

        return Response(
            {"message": "Pesan berhasil ditandai sudah dibaca."},
            status=status.HTTP_200_OK,
        )


class TautanTerkaitViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = TautanTerkait.objects.all()
    serializer_class = TautanTerkaitSerializer
    permission_classes = [AllowAny]

@api_view(["GET"])
def api_home(request):
    return Response({
        "nama": "Backend API PCPM Colomadu",
        "status": "Aktif",
        "deskripsi": "REST API untuk website PCPM Colomadu",
        "endpoint": {
            "api": "/api/",
            "berita": "/api/berita/",
            "bidang": "/api/bidang/",
            "agenda": "/api/agenda/",
            "swagger": "/api/docs/",
            "admin": "/admin/",
        }
    })