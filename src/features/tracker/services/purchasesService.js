import { getSupabase } from "@/shared/lib/supabase/client";

export async function addPurchase(shopId, { coffeeType, isFree = false }) {
  const { error } = await getSupabase()
    .from("purchases")
    .insert({ shop_id: shopId, coffee_type: coffeeType, is_free: isFree });
  if (error) throw error;
}

export async function deletePurchase(id) {
  const { error } = await getSupabase().from("purchases").delete().eq("id", id);
  if (error) throw error;
}
