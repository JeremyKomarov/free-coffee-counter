import { getSupabase } from "@/shared/lib/supabase/client";

const SHOP_FIELDS =
  "id, name, address, lat, lng, cups_required, created_at, purchases (id, coffee_type, is_free, purchased_at)";

// All shops with their purchases, oldest first.
export async function fetchShops() {
  const { data, error } = await getSupabase()
    .from("shops")
    .select(SHOP_FIELDS)
    .order("created_at", { ascending: true })
    .order("purchased_at", { referencedTable: "purchases", ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function createShop(values) {
  const { error } = await getSupabase().from("shops").insert(values);
  if (error) throw error;
}

export async function updateShop(id, values) {
  const { error } = await getSupabase().from("shops").update(values).eq("id", id);
  if (error) throw error;
}

export async function deleteShop(id) {
  const { error } = await getSupabase().from("shops").delete().eq("id", id);
  if (error) throw error;
}
