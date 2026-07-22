import { supabase } from "@/lib/supabase";

export async function getBusinessDetails(
  id: string
) {
  return await supabase
    .from("businesses")
    .select("*")
    .eq("id", id)
    .single();
}