import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { STORAGE_BUCKET } from "@/lib/env";

export async function uploadPhotoToStorage(
  file: Blob,
  folder: "fotos" | "blog"
): Promise<string> {
  const supabase = createAdminClient();
  const extension = "jpg";
  const path = `${folder}/${crypto.randomUUID()}.${extension}`;

  const { error } = await supabase.storage.from(STORAGE_BUCKET).upload(path, file, {
    contentType: "image/jpeg",
    upsert: false,
  });
  if (error) throw error;

  return path;
}

export async function deletePhotoFromStorage(path: string): Promise<void> {
  const supabase = createAdminClient();
  await supabase.storage.from(STORAGE_BUCKET).remove([path]);
}
