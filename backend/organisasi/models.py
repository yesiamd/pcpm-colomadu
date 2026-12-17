
from django.db import models


class ProfilOrganisasi(models.Model):
    nama = models.CharField(max_length=200)
    tingkat_organisasi = models.CharField(max_length=100, blank=True)
    wilayah = models.CharField(max_length=200, blank=True)
    periode_kepengurusan = models.CharField(max_length=100, blank=True)
    dasar_penetapan = models.CharField(max_length=200, blank=True)
    tanggal_penetapan = models.DateField(null=True, blank=True)

    sejarah = models.TextField(blank=True)
    visi = models.TextField(blank=True)
    misi = models.TextField(blank=True)
    nilai_dasar = models.TextField(blank=True)
    tujuan = models.TextField(blank=True)

    alamat = models.TextField(blank=True)
    nomor_kontak = models.CharField(max_length=30, blank=True)
    logo = models.ImageField(
        upload_to="organisasi/",
        blank=True,
        null=True
    )

    class Meta:
        verbose_name = "Profil Organisasi"
        verbose_name_plural = "Profil Organisasi"

    def __str__(self):
        return self.nama


class Bidang(models.Model):
    nama = models.CharField(max_length=200, unique=True)
    penanggung_jawab = models.CharField(max_length=150, blank=True)
    deskripsi = models.TextField(blank=True)

    class Meta:
        ordering = ["nama"]

    def __str__(self):
        return self.nama


class Anggota(models.Model):
    nama = models.CharField(max_length=150)
    jabatan = models.CharField(max_length=150)
    bidang = models.ForeignKey(
        Bidang,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="anggota"
    )
    foto = models.ImageField(
        upload_to="anggota/",
        blank=True,
        null=True
    )
    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "nama"]

    def __str__(self):
        return f"{self.nama} - {self.jabatan}"


class Berita(models.Model):
    judul = models.CharField(max_length=200)
    isi = models.TextField()
    gambar = models.ImageField(
        upload_to="berita/",
        blank=True,
        null=True
    )
    sumber_url = models.URLField(blank=True)
    tanggal_publikasi = models.DateField(null=True, blank=True)
    dibuat_pada = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-tanggal_publikasi", "-dibuat_pada"]

    def __str__(self):
        return self.judul


class Agenda(models.Model):
    nama_kegiatan = models.CharField(max_length=200)
    deskripsi = models.TextField(blank=True)
    tanggal = models.DateField(null=True, blank=True)
    lokasi = models.CharField(max_length=200, blank=True)

    class Meta:
        ordering = ["-tanggal"]

    def __str__(self):
        return self.nama_kegiatan
