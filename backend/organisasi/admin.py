
from django.contrib import admin
from .models import (
    ProfilOrganisasi,
    Bidang,
    Anggota,
    Berita,
    Agenda,
    PesanMasuk,
    TautanTerkait,
)


@admin.register(ProfilOrganisasi)
class ProfilOrganisasiAdmin(admin.ModelAdmin):
    list_display = ("nama", "wilayah", "periode_kepengurusan")
    search_fields = ("nama", "wilayah")


@admin.register(Bidang)
class BidangAdmin(admin.ModelAdmin):
    list_display = ("nama", "penanggung_jawab")
    search_fields = ("nama", "penanggung_jawab")


@admin.register(Anggota)
class AnggotaAdmin(admin.ModelAdmin):
    list_display = ("nama", "jabatan", "bidang")
    list_filter = ("bidang",)
    search_fields = ("nama", "jabatan")


@admin.register(Berita)
class BeritaAdmin(admin.ModelAdmin):
    list_display = ("judul", "tanggal_publikasi", "dibuat_pada")
    search_fields = ("judul",)


@admin.register(Agenda)
class AgendaAdmin(admin.ModelAdmin):
    list_display = ("nama_kegiatan", "tanggal", "lokasi")
    search_fields = ("nama_kegiatan", "lokasi")

@admin.register(PesanMasuk)
class PesanMasukAdmin(admin.ModelAdmin):
    list_display = ("nama", "email", "subjek", "dibaca", "dibuat_pada")
    search_fields = ("nama", "email", "subjek")
    list_filter = ("dibaca",)


@admin.register(TautanTerkait)
class TautanTerkaitAdmin(admin.ModelAdmin):
    list_display = ("nama", "url", "urutan")
    search_fields = ("nama",)