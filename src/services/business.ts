import { supabase } from "@/lib/supabase";

export async function createBusiness(data: any) {
  const result = await supabase
    .from("businesses")
    .insert([data])
    .select();

  console.log("CREATE BUSINESS RESULT:", result);

  return result;
}

export async function getBusinessByUser(
  userId: string
) {
  const { data, error } =
    await supabase
      .from("businesses")
      .select("*")
      .eq("user_id", userId)
      .single();

  return { data, error };
}

export async function getBusinessBySlug(
  slug: string
) {
  const { data, error } =
    await supabase
      .from("businesses")
      .select("*")
      .eq("slug", slug)
      .single();

  return { data, error };
}