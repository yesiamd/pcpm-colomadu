from django.core.exceptions import ValidationError
from django.db import models
from django.utils import timezone
from django.utils.text import slugify
from .storage import SupabaseStorage

def buat_slug_unik(instance, sumber, field_slug="slug"):
    """
    Membuat slug unik berdasarkan judul atau nama.
    Digunakan oleh model Berita dan Layanan.
    """
    nilai = getattr(instance, field_slug, None)

    if nilai:
        return nilai

    dasar = slugify(sumber) or "konten"
    slug = dasar
    nomor = 2

    Model = instance.__class__

    while Model.objects.filter(
        **{field_slug: slug}
    ).exclude(pk=instance.pk).exists():
        slug = f"{dasar}-{nomor}"
        nomor += 1

    return slug


class ProfilOrganisasi(models.Model):
    JENIS_CHOICES = [
        ("PRM", "Pimpinan Ranting Muhammadiyah"),
        ("AUM_PENDIDIKAN", "AUM Pendidikan"),
        ("AUM_KESEHATAN", "AUM Kesehatan"),
        ("AUM_SOSIAL", "AUM Sosial"),
        ("AUM_EKONOMI", "AUM Ekonomi"),
        ("AUM_LAINNYA", "AUM Lainnya"),
        ("PCPM", "Pimpinan Cabang Pemuda Muhammadiyah"),
    ]

    nama = models.CharField(max_length=200)
    nama_singkat = models.CharField(max_length=100, blank=True)

    jenis = models.CharField(
        max_length=30,
        choices=JENIS_CHOICES,
        default="PCPM",
    )

    organisasi_induk = models.CharField(max_length=200, blank=True)
    tagline = models.CharField(max_length=255, blank=True)
    tentang = models.TextField(blank=True)

    tingkat_organisasi = models.CharField(max_length=100, blank=True)
    wilayah = models.CharField(max_length=200, blank=True)
    periode_kepengurusan = models.CharField(max_length=100, blank=True)
    dasar_penetapan = models.CharField(max_length=200, blank=True)
    tanggal_penetapan = models.DateField(null=True, blank=True)

    sejarah = models.TextField(blank=True)
    visi = models.TextField(blank=True)

    misi = models.TextField(
        blank=True,
        help_text="Satu misi per baris agar mudah ditampilkan sebagai daftar."
    )

    nilai_dasar = models.TextField(blank=True)
    tujuan = models.TextField(blank=True)

    alamat = models.TextField(blank=True)

    nomor_kontak = models.CharField(
        max_length=30,
        blank=True,
        help_text="Isi hanya jika merupakan kontak resmi dan diizinkan untuk dipublikasikan."
    )

    email = models.EmailField(blank=True)
    jam_layanan = models.CharField(max_length=150, blank=True)

    logo = models.ImageField(
        upload_to="organisasi/logo/",
        blank=True,
        null=True
    )

    gambar_utama = models.ImageField(
        upload_to="organisasi/hero/",
        blank=True,
        null=True
    )

    dibuat_pada = models.DateTimeField(auto_now_add=True)
    diperbarui_pada = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Profil Organisasi"
        verbose_name_plural = "Profil Organisasi"

    def clean(self):
        super().clean()

        profil_lain = ProfilOrganisasi.objects.exclude(pk=self.pk)

        if profil_lain.exists():
            raise ValidationError(
                "Profil organisasi hanya boleh memiliki satu data."
            )

    def save(self, *args, **kwargs):
        self.full_clean()
        return super().save(*args, **kwargs)

    def __str__(self):
        return self.nama


class AngkaPenting(models.Model):
    """
    Maksimal tiga statistik utama yang ditampilkan pada halaman beranda.
    Jangan mengisi nilai yang belum didukung sumber data.
    """

    profil = models.ForeignKey(
        ProfilOrganisasi,
        on_delete=models.CASCADE,
        related_name="angka_penting"
    )

    label = models.CharField(max_length=100)
    nilai = models.CharField(max_length=50)
    urutan = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "id"]
        verbose_name = "Angka Penting"
        verbose_name_plural = "Angka Penting"

    def clean(self):
        super().clean()

        if self.profil_id:
            data_lain = AngkaPenting.objects.filter(
                profil_id=self.profil_id
            ).exclude(pk=self.pk)

            if data_lain.count() >= 3:
                raise ValidationError(
                    "Angka penting maksimal tiga data per profil."
                )

    def __str__(self):
        return f"{self.label}: {self.nilai}"


class Bidang(models.Model):
    nama = models.CharField(max_length=200, unique=True)
    penanggung_jawab = models.CharField(max_length=150, blank=True)
    deskripsi = models.TextField(blank=True)
    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "nama"]
        verbose_name = "Bidang"
        verbose_name_plural = "Bidang"

    def __str__(self):
        return self.nama


class Pengurus(models.Model):
    nama = models.CharField(max_length=150)
    jabatan = models.CharField(max_length=180)
    periode = models.CharField(max_length=30, blank=True)

    bidang = models.ForeignKey(
        Bidang,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="pengurus"
    )

    foto = models.ImageField(
        upload_to="pengurus/",
        blank=True,
        null=True
    )

    urutan_tampil = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["urutan_tampil", "nama"]
        verbose_name = "Pengurus"
        verbose_name_plural = "Pengurus"

    def __str__(self):
        return f"{self.nama} - {self.jabatan}"


class Anggota(models.Model):
    """
    Data anggota organisasi.
    Pengurus menyimpan struktur jabatan,
    sedangkan Anggota menyimpan daftar anggota.
    """

    nama = models.CharField(max_length=150)
    jabatan = models.CharField(max_length=150, blank=True)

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
        verbose_name = "Anggota"
        verbose_name_plural = "Anggota"

    def __str__(self):
        if self.jabatan:
            return f"{self.nama} - {self.jabatan}"

        return self.nama


class Layanan(models.Model):
    nama = models.CharField(max_length=200)

    slug = models.SlugField(
        max_length=220,
        unique=True,
        blank=True,
        null=True
    )

    ringkasan = models.CharField(max_length=255, blank=True)
    deskripsi = models.TextField(blank=True)

    gambar = models.ImageField(
    storage=SupabaseStorage(),
    upload_to="layanan/",
    blank=True,
    null=True
)

    urutan = models.PositiveIntegerField(default=0)
    aktif = models.BooleanField(default=True)

    dibuat_pada = models.DateTimeField(auto_now_add=True)
    diperbarui_pada = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["urutan", "nama"]
        verbose_name = "Layanan/Program"
        verbose_name_plural = "Layanan/Program"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = buat_slug_unik(self, self.nama)

        return super().save(*args, **kwargs)

    def __str__(self):
        return self.nama


class BeritaQuerySet(models.QuerySet):
    def published(self):
        return self.filter(
            status="terbit",
            tanggal_terbit__isnull=False,
            tanggal_terbit__lte=timezone.now(),
        )


class Berita(models.Model):
    STATUS_CHOICES = [
        ("draf", "Draf"),
        ("terbit", "Terbit"),
    ]

    judul = models.CharField(max_length=200)

    slug = models.SlugField(
        max_length=220,
        unique=True,
        blank=True,
        null=True
    )

    ringkasan = models.CharField(max_length=300, blank=True)
    isi = models.TextField()

    gambar = models.ImageField(
    storage=SupabaseStorage(),
    upload_to="berita/",
    blank=True,
    null=True
    )

    sumber_url = models.URLField(blank=True)

    status = models.CharField(
        max_length=10,
        choices=STATUS_CHOICES,
        default="draf"
    )

    tanggal_publikasi = models.DateField(null=True, blank=True)
    dibuat_pada = models.DateTimeField(auto_now_add=True)

    tanggal_terbit = models.DateTimeField(
        null=True,
        blank=True,
        help_text="Tanggal dan waktu publikasi."
    )

    objects = BeritaQuerySet.as_manager()

    class Meta:
        ordering = ["-tanggal_terbit", "-dibuat_pada"]
        verbose_name = "Berita"
        verbose_name_plural = "Berita"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = buat_slug_unik(self, self.judul)

        return super().save(*args, **kwargs)

    @property
    def sudah_boleh_ditampilkan(self):
        return (
            self.status == "terbit"
            and self.tanggal_terbit is not None
            and self.tanggal_terbit <= timezone.now()
        )

    def __str__(self):
        return self.judul



class Agenda(models.Model):
    nama_kegiatan = models.CharField(max_length=200)
    deskripsi = models.TextField(blank=True)

    gambar = models.ImageField(
        upload_to="agenda/",
        blank=True,
        null=True
    )

    waktu_mulai = models.DateTimeField(
        null=True,
        blank=True,
        help_text="Tanggal dan waktu mulai kegiatan."
    )

    waktu_selesai = models.DateTimeField(
        null=True,
        blank=True,
        help_text="Tanggal dan waktu selesai kegiatan."
    )

    lokasi = models.CharField(max_length=200, blank=True)
    keterangan = models.TextField(blank=True)

    class Meta:
        ordering = ["waktu_mulai"]
        verbose_name = "Agenda"
        verbose_name_plural = "Agenda"

    def __str__(self):
        return self.nama_kegiatan


class PesanMasuk(models.Model):
    nama = models.CharField(max_length=150)
    email = models.EmailField()
    subjek = models.CharField(max_length=200)
    pesan = models.TextField()

    waktu_kirim = models.DateTimeField(auto_now_add=True)
    sudah_dibaca = models.BooleanField(default=False)

    class Meta:
        ordering = ["-waktu_kirim"]
        verbose_name = "Pesan Masuk"
        verbose_name_plural = "Pesan Masuk"

    def __str__(self):
        return f"{self.nama} - {self.subjek}"


class TautanTerkait(models.Model):
    nama = models.CharField(max_length=150)
    url = models.URLField()
    deskripsi = models.CharField(max_length=250, blank=True)
    urutan = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["urutan", "nama"]
        verbose_name = "Tautan Terkait"
        verbose_name_plural = "Tautan Terkait"

    def __str__(self):
        return self.nama
