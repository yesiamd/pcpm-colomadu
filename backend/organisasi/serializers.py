
from rest_framework import serializers
from .models import (
    ProfilOrganisasi,
    Bidang,
    Anggota,
    Berita,
    Agenda,
    PesanMasuk,
    TautanTerkait,
)


class ProfilOrganisasiSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProfilOrganisasi
        fields = "__all__"


class BidangSerializer(serializers.ModelSerializer):
    class Meta:
        model = Bidang
        fields = "__all__"


class AnggotaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Anggota
        fields = "__all__"


class BeritaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Berita
        fields = "__all__"


class AgendaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Agenda
        fields = "__all__"



class PesanMasukSerializer(serializers.ModelSerializer):
    class Meta:
        model = PesanMasuk
        fields = "__all__"
        read_only_fields = ["id", "waktu_kirim"]

    def get_fields(self):
        fields = super().get_fields()
        request = self.context.get("request")

        # Pengunjung tidak boleh menentukan status pesan.
        if request and request.method == "POST":
            fields["sudah_dibaca"].read_only = True

        return fields


class TautanTerkaitSerializer(serializers.ModelSerializer):
    class Meta:
        model = TautanTerkait
        fields = "__all__"
