import { supabase } from "@/lib/supabase";

export async function uploadVoice(
  file: File
) {
  const fileName =
    `${Date.now()}-${file.name}`;

  const { data, error } =
    await supabase.storage
      .from("voice-feedback")
      .upload(
        fileName,
        file
      );

  if (error) {
    return null;
  }

  const { data: publicUrl } =
    supabase.storage
      .from("voice-feedback")
      .getPublicUrl(
        fileName
      );

  return publicUrl.publicUrl;
}