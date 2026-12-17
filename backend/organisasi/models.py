
from django.db import models
from django.utils.text import slugify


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

    def save(self, *args, **kwargs):
        if not self.pk and ProfilOrganisasi.objects.exists():
            raise ValueError("Profil organisasi hanya boleh satu.")
        super().save(*args, **kwargs)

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
    STATUS_CHOICES = [
        ("draft", "Draft"),
        ("terbit", "Terbit"),
    ]

    judul = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True, blank=True)
    ringkasan = models.TextField(blank=True)
    isi = models.TextField()
    gambar = models.ImageField(
        upload_to="berita/",
        blank=True,
        null=True
    )
    sumber_url = models.URLField(blank=True)
    status = models.CharField(
        max_length=10,
        choices=STATUS_CHOICES,
        default="draft"
    )
    tanggal_publikasi = models.DateField(null=True, blank=True)
    dibuat_pada = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-tanggal_publikasi", "-dibuat_pada"]

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.judul)

        super().save(*args, **kwargs)

    def __str__(self):
        return self.judul


class Agenda(models.Model):
    nama_kegiatan = models.CharField(max_length=200)
    deskripsi = models.TextField(blank=True)
    tanggal = models.DateField(null=True, blank=True)
    waktu_mulai = models.TimeField(null=True, blank=True)
    waktu_selesai = models.TimeField(null=True, blank=True)
    lokasi = models.CharField(max_length=200, blank=True)

    class Meta:
        ordering = ["-tanggal"]

    def __str__(self):
        return self.nama_kegiatan


class PesanMasuk(models.Model):
    nama = models.CharField(max_length=150)
    email = models.EmailField()
    subjek = models.CharField(max_length=200)
    pesan = models.TextField()
    dibaca = models.BooleanField(default=False)
    dibuat_pada = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-dibuat_pada"]

    def __str__(self):
        return self.subjek


class TautanTerkait(models.Model):
    nama = models.CharField(max_length=150)
    url = models.URLField()
    deskripsi = models.CharField(max_length=250, blank=True)
    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "nama"]

    def __str__(self):
        return self.nama
