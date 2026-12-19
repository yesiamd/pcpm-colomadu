
from django.contrib import admin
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


@admin.register(ProfilOrganisasi)
class ProfilOrganisasiAdmin(admin.ModelAdmin):
    list_display = ("nama", "nama_singkat", "jenis", "wilayah")
    search_fields = ("nama", "nama_singkat")

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(AngkaPenting)
class AngkaPentingAdmin(admin.ModelAdmin):
    list_display = ("label", "nilai", "urutan")
    list_display_links = ("label",)


@admin.register(Bidang)
class BidangAdmin(admin.ModelAdmin):
    list_display = ("nama", "penanggung_jawab", "urutan")
    search_fields = ("nama", "penanggung_jawab")


@admin.register(Pengurus)
class PengurusAdmin(admin.ModelAdmin):
    list_display = ("nama", "jabatan", "periode", "bidang")
    search_fields = ("nama", "jabatan")


@admin.register(Anggota)
class AnggotaAdmin(admin.ModelAdmin):
    list_display = ("nama", "jabatan", "bidang")
    search_fields = ("nama", "jabatan")


@admin.register(Layanan)
class LayananAdmin(admin.ModelAdmin):
    list_display = ("nama", "aktif", "urutan")
    list_filter = ("aktif",)
    search_fields = ("nama",)
    prepopulated_fields = {"slug": ("nama",)}

@admin.register(Berita)
class BeritaAdmin(admin.ModelAdmin):
    list_display = ("judul", "status", "tanggal_terbit")
    list_filter = ("status",)
    search_fields = ("judul", "ringkasan")
    prepopulated_fields = {"slug": ("judul",)}
    date_hierarchy = "tanggal_terbit"


@admin.register(Agenda)
class AgendaAdmin(admin.ModelAdmin):
    list_display = ("nama_kegiatan", "waktu_mulai", "waktu_selesai", "lokasi")


@admin.register(PesanMasuk)
class PesanMasukAdmin(admin.ModelAdmin):
    list_display = ("nama", "email", "subjek", "waktu_kirim", "sudah_dibaca")
    list_filter = ("sudah_dibaca",)
    search_fields = ("nama", "email", "subjek")

    readonly_fields = (
        "nama",
        "email",
        "subjek",
        "pesan",
        "waktu_kirim",
        "sudah_dibaca",
    )

    def has_add_permission(self, request):
        return False

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(TautanTerkait)
class TautanTerkaitAdmin(admin.ModelAdmin):
    list_display = ("nama", "url", "urutan")

    search_fields = ("nama",)

