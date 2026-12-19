
from datetime import timedelta

from django.contrib.auth import get_user_model
from django.core import mail
from django.test import override_settings
from django.utils import timezone

from rest_framework import status
from rest_framework.test import APITestCase
from rest_framework.reverse import reverse

from .models import Berita, PesanMasuk


User = get_user_model()


@override_settings(
    REST_FRAMEWORK={
        "DEFAULT_SCHEMA_CLASS": "drf_spectacular.openapi.AutoSchema",
        "DEFAULT_AUTHENTICATION_CLASSES": [
            "rest_framework_simplejwt.authentication.JWTAuthentication",
        ],
        "DEFAULT_THROTTLE_RATES": {
            "pesan_masuk": "100/hour",
        },
    },
    EMAIL_BACKEND="django.core.mail.backends.locmem.EmailBackend",
)
class PengujianAPI(APITestCase):

    def setUp(self):
        self.admin = User.objects.create_superuser(
            username="admin_test",
            email="admin@test.com",
            password="AdminTest123!"
        )

        self.pengunjung = User.objects.create_user(
            username="user_test",
            email="user@test.com",
            password="UserTest123!"
        )

        self.berita_url = reverse("berita-list")
        self.kelola_berita_url = reverse("kelola-berita-list")
        self.pesan_url = reverse("pesan-list")
        self.kelola_pesan_url = reverse("kelola-pesan-list")

        self.berita_terbit = Berita.objects.create(
            judul="Berita Terbaru",
            isi="Isi berita terbaru untuk pengujian API.",
            status="terbit",
            tanggal_terbit=timezone.now() - timedelta(days=1),
        )

        self.berita_draf = Berita.objects.create(
            judul="Berita Draft",
            isi="Isi berita yang masih berupa draft.",
            status="draf",
        )

        self.berita_mendatang = Berita.objects.create(
            judul="Berita Mendatang",
            isi="Isi berita yang belum waktunya diterbitkan.",
            status="terbit",
            tanggal_terbit=timezone.now() + timedelta(days=2),
        )

    # 1. Pengunjung dapat melihat berita publik
    def test_berita_dapat_diakses_publik(self):
        response = self.client.get(self.berita_url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["count"], 1)
        self.assertEqual(
            response.data["results"][0]["judul"],
            "Berita Terbaru"
        )

    # 2. Berita draft tidak ditampilkan
    def test_berita_draft_tidak_ditampilkan(self):
        response = self.client.get(self.berita_url)

        judul_berita = [
            berita["judul"]
            for berita in response.data["results"]
        ]

        self.assertNotIn("Berita Draft", judul_berita)

    # 3. Berita yang belum waktunya terbit tidak ditampilkan
    def test_berita_mendatang_tidak_ditampilkan(self):
        response = self.client.get(self.berita_url)

        judul_berita = [
            berita["judul"]
            for berita in response.data["results"]
        ]

        self.assertNotIn("Berita Mendatang", judul_berita)

    # 4. Pengunjung dapat mengirim pesan valid
    def test_pengiriman_pesan_valid(self):
        data = {
            "nama": "Pengunjung Test",
            "email": "pengunjung@test.com",
            "subjek": "Pertanyaan Organisasi",
            "pesan": "Saya ingin mengetahui informasi kegiatan organisasi."
        }

        response = self.client.post(
            self.pesan_url,
            data,
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(PesanMasuk.objects.count(), 1)
        self.assertEqual(len(mail.outbox), 1)

    # 5. Pengiriman pesan tidak valid ditolak
    def test_pengiriman_pesan_tidak_valid(self):
        data = {
            "nama": "Pengunjung Test",
            "email": "email-tidak-valid",
            "subjek": "Pertanyaan",
            "pesan": "Pendek"
        }

        response = self.client.post(
            self.pesan_url,
            data,
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertEqual(PesanMasuk.objects.count(), 0)

    # 6. Pengunjung tanpa login tidak boleh mengelola berita
    def test_pengunjung_tidak_bisa_mengelola_berita(self):
        response = self.client.get(self.kelola_berita_url)

        self.assertEqual(
            response.status_code,
            status.HTTP_401_UNAUTHORIZED
        )

    # 7. Admin dapat mengakses pengelolaan berita
    def test_admin_dapat_mengelola_berita(self):
        self.client.force_authenticate(user=self.admin)

        response = self.client.get(self.kelola_berita_url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)

    # 8. Pengunjung yang sudah login tetapi bukan admin ditolak
    def test_non_admin_tidak_bisa_mengelola_berita(self):
        self.client.force_authenticate(user=self.pengunjung)

        response = self.client.get(self.kelola_berita_url)

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN
        )

    # 9. Pengunjung tidak boleh melihat daftar pesan masuk admin
    def test_pengunjung_tidak_bisa_mengelola_pesan(self):
        response = self.client.get(self.kelola_pesan_url)

        self.assertEqual(
            response.status_code,
            status.HTTP_401_UNAUTHORIZED
        )
