import { supabase } from "@/lib/supabase";

export async function getNotifications(
  businessId: string
) {
  return await supabase
    .from("notifications")
    .select("*")
    .eq("business_id", businessId)
    .order("created_at", {
      ascending: false,
    });
}

export async function markNotificationRead(
  id: string
) {
  return await supabase
    .from("notifications")
    .update({
      is_read: true,
    })
    .eq("id", id);
}

export async function createNotification(
  business_id: string,
  title: string,
  description: string
) {
  return await supabase
    .from("notifications")
    .insert([
      {
        business_id,
        title,
        description,
      },
    ]);
}