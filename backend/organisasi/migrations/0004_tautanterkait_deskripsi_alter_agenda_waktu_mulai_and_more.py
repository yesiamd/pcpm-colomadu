
from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('organisasi', '0003_merge_20261217_2044'),
    ]

    operations = [
        migrations.RemoveField(
            model_name='agenda',
            name='waktu_mulai',
        ),
        migrations.RemoveField(
            model_name='agenda',
            name='waktu_selesai',
        ),
        migrations.AddField(
            model_name='agenda',
            name='waktu_mulai',
            field=models.DateTimeField(
                blank=True,
                help_text='Tanggal dan waktu mulai kegiatan.',
                null=True,
            ),
        ),
        migrations.AddField(
            model_name='agenda',
            name='waktu_selesai',
            field=models.DateTimeField(
                blank=True,
                help_text='Tanggal dan waktu selesai kegiatan.',
                null=True,
            ),
        ),
        migrations.AlterField(
            model_name='berita',
            name='tanggal_terbit',
            field=models.DateTimeField(
                blank=True,
                help_text='Tanggal dan waktu publikasi.',
                null=True,
            ),
        ),
    ]
