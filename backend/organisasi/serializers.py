
from rest_framework import serializers

from .models import (
    ProfilOrganisasi,
    AngkaPenting,
    Bidang,
    Pengurus,
    Anggota,
    Layanan,
    Berita,
    Agenda,
    PesanMasuk,
    TautanTerkait,
)


class AngkaPentingSerializer(serializers.ModelSerializer):
    class Meta:
        model = AngkaPenting
        fields = "__all__"


class ProfilOrganisasiSerializer(serializers.ModelSerializer):
    angka_penting = AngkaPentingSerializer(many=True, read_only=True)

    class Meta:
        model = ProfilOrganisasi
        fields = "__all__"


class BidangSerializer(serializers.ModelSerializer):
    class Meta:
        model = Bidang
        fields = "__all__"


class PengurusSerializer(serializers.ModelSerializer):
    class Meta:
        model = Pengurus
        fields = "__all__"


class AnggotaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Anggota
        fields = "__all__"


class LayananSerializer(serializers.ModelSerializer):
    gambar = serializers.ImageField(
        required=False,
        allow_null=True
    )

    class Meta:
        model = Layanan
        fields = "__all__"
        read_only_fields = ["id", "dibuat_pada", "diperbarui_pada"]


class BeritaSerializer(serializers.ModelSerializer):
    gambar = serializers.ImageField(
        required=False,
        allow_null=True
    )

    class Meta:
        model = Berita
        fields = "__all__"
        read_only_fields = ["id", "dibuat_pada"]


class AgendaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Agenda
        fields = "__all__"

    def validate(self, data):
        waktu_mulai = data.get(
            "waktu_mulai",
            getattr(self.instance, "waktu_mulai", None)
        )

        waktu_selesai = data.get(
            "waktu_selesai",
            getattr(self.instance, "waktu_selesai", None)
        )

        if waktu_mulai and waktu_selesai:
            if waktu_selesai < waktu_mulai:
                raise serializers.ValidationError({
                    "waktu_selesai": (
                        "Waktu selesai tidak boleh lebih awal dari waktu mulai."
                    )
                })

        return data


class PesanMasukSerializer(serializers.ModelSerializer):
    class Meta:
        model = PesanMasuk
        fields = "__all__"
        read_only_fields = ["id", "waktu_kirim"]

    def get_fields(self):
        fields = super().get_fields()
        request = self.context.get("request")

        if request and request.method == "POST":
            fields["sudah_dibaca"].read_only = True

        return fields

    def validate_pesan(self, value):
        if len(value.strip()) < 10:
            raise serializers.ValidationError(
                "Pesan harus berisi minimal 10 karakter."
            )

        return value


class TautanTerkaitSerializer(serializers.ModelSerializer):
    class Meta:
        model = TautanTerkait
        fields = "__all__"
