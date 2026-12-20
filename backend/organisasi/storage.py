import os
import uuid
from pathlib import Path

from django.core.files.storage import Storage
from django.utils.deconstruct import deconstructible
from supabase import create_client


@deconstructible
class SupabaseStorage(Storage):
    def __init__(self):
        supabase_url = os.getenv("SUPABASE_URL")
        supabase_key = os.getenv("SUPABASE_SECRET_KEY")
        self.bucket = os.getenv("SUPABASE_BUCKET", "berita")

        if not supabase_url or not supabase_key:
            raise ValueError("Konfigurasi Supabase belum lengkap.")

        self.client = create_client(supabase_url, supabase_key)

    def _save(self, name, content):
        path = Path(name)
        filename = f"{uuid.uuid4().hex}_{path.name}"
        folder = str(path.parent)

        if folder == ".":
            storage_path = filename
        else:
            storage_path = f"{folder}/{filename}"

        content_type = getattr(
            content,
            "content_type",
            "application/octet-stream"
        )

        content.seek(0)

        self.client.storage.from_(self.bucket).upload(
            storage_path,
            content.read(),
            file_options={
                "content-type": content_type,
                "upsert": "false"
            }
        )

        return storage_path

    def exists(self, name):
        return False

    def url(self, name):
        return self.client.storage.from_(self.bucket).get_public_url(name)

    def delete(self, name):
        if name:
            self.client.storage.from_(self.bucket).remove([name])